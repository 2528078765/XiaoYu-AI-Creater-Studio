"""Build a reversible edit list from reviewed, contiguous annotations (milliseconds)."""
import argparse
import json
from pathlib import Path
import subprocess
import sys

KINDS = {"speech", "operation", "wait", "pause", "failed", "discard", "reaction", "result"}


def require(ok, message):
    if not ok:
        raise ValueError(message)


def clock(ms):
    minutes, rest = divmod(ms, 60000)
    return f"{minutes // 60:02}:{minutes % 60:02}:{rest // 1000:02},{rest % 1000:03}"


def plan(data):
    rows, length = data["segments"], data["duration_ms"]
    require(isinstance(rows, list) and rows and type(length) is int, "缺失分段或时长")
    groups, protect, cursor = {}, [], 0
    for a, b in data["protected"]:
        require(type(a) is type(b) is int and 0 <= a < b <= length, "保护区间无效")
        protect.append((a, b))
    for i, row in enumerate(rows, 1):
        a, b, kind = row["start"], row["end"], row["kind"]
        require(type(a) is type(b) is int and cursor == a < b <= length, f"段 {i} 断档或重叠")
        require(kind in KINDS, f"段 {i} 分类未知")
        for key in ("unique", "uncertain", "silent", "viewed", "listened", "equivalent", "best"):
            require(key not in row or type(row[key]) is bool, f"段 {i} 的 {key} 应为布尔值")
        for key in ("text", "reason"):
            require(key not in row or isinstance(row[key], str), f"段 {i} 的 {key} 应为文字")
        cursor = b
        if "group" in row:
            require(kind == "speech" and isinstance(row["group"], str)
                    and row["group"].strip(), "仅对同义口播分组")
            groups.setdefault(row["group"], []).append(i)
        if kind == "speech":
            require(isinstance(row.get("text"), str) and row["text"].strip(), f"段 {i} 缺原话")
    require(cursor == length, "末段不完整")

    def guarded(row):
        return (row.get("unique", False) or row.get("uncertain", False)
                or any(a < row["end"] and row["start"] < b for a, b in protect))

    drop, gray = {}, {}
    for ids in groups.values():
        takes = [rows[i - 1] for i in ids]
        winners = [i for i in ids if rows[i - 1].get("best") is True]
        gaps = [rows[i - 1] for i in range(ids[0], ids[-1]) if i not in ids]
        if (len(ids) > 1 and len(winners) == 1 and
                all(r["kind"] in {"pause", "discard"} and not r.get("text") and
                    not guarded(r) for r in gaps) and
                all(r.get("equivalent") is True and r.get("listened") is True
                    and r.get("viewed") is True and not guarded(r) for r in takes)
                and str(rows[winners[0] - 1].get("reason", "")).strip()):
            for i in ids:
                if i != winners[0]:
                    drop[i] = f"同义完整重录，采用段 {winners[0]}"
        else:
            for i in ids:
                gray[i] = "重说范围、独有信息或视听择优待核，保留"

    edits, subtitles, pending, target = [], [], [], 0
    for i, row in enumerate(rows, 1):
        a, b, kind = row["start"], row["end"], row["kind"]
        duration, action = b - a, "keep"
        reason = row.get("reason", "")
        if row.get("uncertain"):
            gray[i] = "取舍待定，保留"
        if i in drop:
            action, duration, reason = "drop", 0, drop[i]
        elif kind == "discard" or "target_ms" in row:
            n = 0 if kind == "discard" else row["target_ms"]
            require(type(n) is int and 0 <= n <= duration, f"段 {i} 目标时长无效")
            if (guarded(row) or row.get("silent") is not True or row.get("viewed") is not True
                    or not reason or row.get("text") or kind not in {"discard", "pause", "wait"}
                    or (kind != "discard" and n == 0)):
                gray[i] = "有保护、讲解、反馈或证据不足，未缩短"
            elif kind == "discard":
                action, duration = "drop", 0
            elif n < duration:
                action, duration = ("trim" if kind == "pause" else "speed"), n
        edits.append(dict(segment=i, source=[a, b], target=[target, target + duration],
                          kind=kind, action=action, reason=reason))
        if i in gray:
            pending.append(f"段 {i} | {clock(target)} | 原片 {clock(a)}–{clock(b)} | {gray[i]}")
        if duration and row.get("text"):
            phrase = " ".join(row["text"].split())
            subtitles.append(f"{len(subtitles)+1}\n{clock(target)} --> {clock(target+duration)}\n{phrase}\n")
        target += duration
    require(target and subtitles, "需要带字幕的有效片段")
    return dict(duration_ms=target, source_ms=length, edits=edits, pending=pending), "\n".join(subtitles)


def build(source, out):
    data = json.loads(source.read_text(encoding="utf-8-sig"))
    sheet, srt = plan(data)
    out.mkdir(parents=True, exist_ok=False)
    (out / "timeline.json").write_text(json.dumps(sheet, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (out / "preview.srt").write_text(srt, encoding="utf-8")
    issues = sheet["pending"] or ["无待选项，仍须本人确认本轮。"]
    (out / "review.md").write_text("# 待审剪点\n\n" + "\n\n".join(issues) +
                                  "\n\n未验证标注与真实音画。需逐刀原速回听，复查删段、遮挡和字幕。\n", encoding="utf-8")
    print(f"{sheet['duration_ms']} ms，灰区 {len(sheet['pending'])} 项，待审")


def reviewed_plan(source, out):
    sheet, srt = plan(json.loads(source.read_text(encoding="utf-8-sig")))
    require(json.loads((out / "timeline.json").read_text(encoding="utf-8")) == sheet
            and (out / "preview.srt").read_text(encoding="utf-8") == srt, "标注与本轮产物不一致")
    return sheet


def preview(annotations, out, video):
    from check_media import inspect
    sheet = reviewed_plan(annotations, out)
    video = video.resolve(strict=True)
    require(video.is_file() and video.suffix.lower() in (".mp4", ".mov", ".mkv"), "仅支持本地单轨合成视频")
    inspect(video, None, sheet["source_ms"] / 1000)
    filters, inputs = [], []
    for part in sheet["edits"]:
        if part["action"] == "drop":
            continue
        index = len(inputs)
        a, b = (x / 1000 for x in part["source"])
        start, end = part["target"]
        seconds = (end - start) / 1000
        ratio = seconds / (b - a) if part["action"] == "speed" else 1
        if part["action"] == "trim":
            b = a + seconds
        filters.append(f"[0:v:0]trim={a}:{b},setpts=(PTS-STARTPTS)*{ratio}[v{index}]")
        mute = ",volume=0" if part["action"] == "speed" else ""
        filters.append(f"[0:a:0]atrim=start={a}:duration={seconds},asetpts=PTS-STARTPTS{mute}[a{index}]")
        inputs.append(f"[v{index}][a{index}]")
    filters.append("".join(inputs) + f"concat=n={len(inputs)}:v=1:a=1[v][a]")
    filters.append("[v]subtitles=preview.srt[sub]")
    subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-n", "-protocol_whitelist", "file",
                    "-i", str(video), "-filter_complex", ";".join(filters), "-map", "[sub]", "-map", "[a]",
                    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-map_metadata", "-1",
                    "-movflags", "+faststart", "preview.mp4"], cwd=out, check=True)
    inspect(out / "preview.mp4", out / "preview.srt", sheet["duration_ms"] / 1000)
    print("预览技术检查通过，需核实画面、听感和隐私")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("annotations", type=Path)
    cli.add_argument("output", type=Path)
    cli.add_argument("--render", type=Path, metavar="VIDEO", help="从已生成的剪点表制作本地预览")
    args = cli.parse_args()
    try:
        if args.render:
            preview(args.annotations, args.output, args.render)
        else:
            build(args.annotations, args.output)
    except (OSError, ValueError, KeyError, TypeError, subprocess.CalledProcessError) as exc:
        sys.exit(f"未完成剪点或预览检查，请核对输入、依赖和时基。{exc}")
