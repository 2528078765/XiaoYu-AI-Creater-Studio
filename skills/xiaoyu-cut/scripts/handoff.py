"""Snapshot, prepare and verify one round locally. No dispatch or editor writes."""
import argparse
from hashlib import sha256
import json
from pathlib import Path
import subprocess
import sys

from check_media import inspect
from cut import require


def digest(path):
    result = sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            result.update(chunk)
    return result.hexdigest()


def read(root, name):
    return json.loads((root / name).read_text(encoding="utf-8-sig"))


def freeze(path, content, verify=False):
    if path.exists() or verify:
        require(path.read_bytes() == content, f"{path.name} 已变化或版本冲突")
    else:
        with path.open("xb") as stream:
            stream.write(content)


def encode(value):
    return (json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True) + "\n").encode()


def check_text(values):
    return isinstance(values, list) and all(isinstance(v, str) and v.strip() for v in values)


def run(action, root):
    files = ("round.json", "timeline.json", "preview.mp4", "preview.srt", "review.md")
    for name in (*files, "snapshot.json", "decision.json", "handoff.md", "locked.srt"):
        path = root / name
        require(not path.is_symlink() and path.resolve().parent == root.resolve(), "轮次内不可使用链接")
    snapshot = {name: digest(root / name) for name in files}
    meta = read(root, "round.json")
    fields = ["episode", "round", "project", "timeline", "main_audio", "privacy", "editor_revision"]
    require(all(isinstance(meta.get(k), str) and meta[k].strip() for k in fields), "轮次信息不全")
    sheet = read(root, "timeline.json")
    require(type(sheet["duration_ms"]) is int and sheet["duration_ms"] > 0
            and check_text(sheet["pending"]) and isinstance(sheet["edits"], list)
            and sheet["edits"], "缺时长、灰区或剪辑记录")
    stamp = sha256(encode(snapshot)).hexdigest()
    inspect(root / "preview.mp4", root / "preview.srt", sheet["duration_ms"] / 1000)
    require(all(digest(root / name) == snapshot[name] for name in files), "核验期间文件变化")
    freeze(root / "snapshot.json", encode(snapshot), action != "snapshot")
    if action == "snapshot":
        print(f"本轮送审摘要 {stamp}，等本人审片")
        return

    approved = (root / "decision.json").read_bytes()
    decision = json.loads(approved.decode("utf-8-sig"))
    require(decision["snapshot"] == stamp and
            all(decision[k] == meta[k] for k in fields[:4]), "核准对象与送审记录不匹配")
    for flag in ("explicit_lock", "writer_stopped", "editor_checked", "listened", "viewed", "privacy_checked"):
        require(decision.get(flag) is True, f"尚未核实 {flag}")
    require(decision.get("pending") == [] and decision.get("pickup_pending") is False,
            "仍有未决项或待补录")
    require(type(decision["allow_transfer"]) is bool, "须注明是否允许转交")
    for key in ("decisions", "facts", "resolved"):
        require(check_text(decision[key]), f"{key} 应为文字列表")
    require(decision["decisions"] and decision["facts"], "需记录本人决定与实际剪辑事实")
    require(len(decision["resolved"]) == len(sheet["pending"]), "灰区须按原顺序逐项结清")
    status = "允许转交至精剪预览" if decision["allow_transfer"] else "只锁版，暂停交接"
    document = ["# 粗剪交接单", status, "本地记录，未派发。精剪用锁定工程副本，勿拿审片视频当作源片。",
                f"送审摘要 {stamp}", "决定文件摘要 " + sha256(approved).hexdigest()]
    document.extend(f"{key} · {meta[key]}" for key in fields)
    document.append(f"时长 {sheet['duration_ms']} ms。字幕见 locked.srt。")
    for title, key in (("本人决定", "decisions"), ("剪辑事实", "facts"), ("按序结清灰区", "resolved")):
        document.append("## " + title)
        document.extend("- " + line for line in decision[key])
    verify = action == "verify"
    outputs = {"locked.srt": (root / "preview.srt").read_bytes(),
               "handoff.md": ("\n\n".join(document) + "\n").encode()}
    require(sha256(outputs["locked.srt"]).hexdigest() == snapshot["preview.srt"], "字幕发生变化")
    for name, content in outputs.items():
        if (root / name).exists() or verify:
            freeze(root / name, content, True)
    if not verify:
        for name, content in outputs.items():
            freeze(root / name, content)
    if verify:
        require(decision["allow_transfer"], "只锁版，禁止接力")
    print(f"已核本地记录。{status}。未发送，仍需人工核对原决定和工程。")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("action", choices=("snapshot", "prepare", "verify"))
    cli.add_argument("round_dir", type=Path)
    args = cli.parse_args()
    try:
        run(args.action, args.round_dir)
    except (KeyError, OSError, ValueError, TypeError, subprocess.CalledProcessError) as exc:
        sys.exit(f"停止交接。{exc}")
