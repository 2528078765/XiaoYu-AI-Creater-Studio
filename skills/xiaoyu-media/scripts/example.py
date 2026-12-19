"""Read real B17 + T06-R02, export props and credits without writing a timeline."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tempfile

from search import search


def choose(base, identifier, interval):
    found = search(base / "index.json", [identifier], *interval, [(3000, 4500)])
    if not found["full_frame_allowed"]:
        raise ValueError("辅助画面与操作冲突")
    item = next((candidate["item"] for candidate in found["candidates"]
                 if candidate["item"]["id"] == identifier and not candidate["short"]), None)
    if not item or item["license"] != "CC-BY-4.0":
        raise ValueError("缺少符合时长与许可要求的项目")
    for entry in item["files"]:
        file = (base / entry["path"]).resolve()
        if not file.is_relative_to(base) or hashlib.sha256(file.read_bytes()).hexdigest() != entry["sha256"]:
            raise ValueError("文件校验失败")
    return item


def ffmpeg_encoder():
    program = shutil.which("ffmpeg")
    if not program:
        raise ValueError("未找到 FFmpeg。请准备带 libx264 的版本，再用原命令重试。")
    encoders = subprocess.check_output([program, "-nostdin", "-hide_banner", "-encoders"])
    if not any(fields[1:2] == [b"libx264"] for fields in (line.split() for line in encoders.splitlines())):
        raise ValueError("FFmpeg 缺少 libx264 编码器。更换版本后可用原命令重试。")
    return program


def example(assets, output, clip):
    if output.exists() or output.is_symlink():
        raise FileExistsError("输出目录已存在，请指定新目录。")
    program = ffmpeg_encoder() if clip else None
    roll = (assets / "b-roll").resolve()
    motion = (assets / "motion").resolve()
    b = choose(roll, "B17", [0, 3000])
    m = choose(motion, "T06-R02", [4500, 12500])
    if m.get("variant_of") != "T06":
        raise ValueError("变体索引异常")
    config = json.loads((motion / m["parameters"]).read_text(encoding="utf-8"))
    props = {p["key"]: p["defaultValue"] for p in config["properties"]}
    changes = {"title": "三步完成报名页", "artA": 3, "artB": 2, "artC": 1}
    if not changes.keys() <= props.keys():
        raise ValueError("模板参数不匹配")
    props.update(changes)
    lines = ["# 辅助画面插入建议", "合成场景，无真实上轨或实测结论。",
             "0–3 秒讲请求到达，取 B17 从 0.5 秒开始的三秒。标明芯片动画仅为示意。",
             "3–4.5 秒回到操作，点击提交及第一次反馈期间不插素材。",
             "4.5–12.5 秒说明分工，使用 T06 的插画变体。主讲音连续，回到结果再展示实拍。",
             "## 署名与改动"]
    for item, note in [(b, "本次计划取 0.5 到 3.5 秒，保留静音。"),
                       (m, "本次改标题，交换第一和第三栏插图。")]:
        lines.extend([item["attribution"], item["changes"] + " " + note])
    if program:
        # Only create the destination after the encoder actually produced a clip.
        with tempfile.TemporaryDirectory(prefix="xiaoyu-clip-") as scratch:
            sample = Path(scratch) / "B17-sample.mp4"
            subprocess.run([program, "-v", "error", "-nostdin", "-n", "-i", roll / b["path"],
                            "-ss", "0.5", "-t", "3", "-an", "-c:v", "libx264", "-map_metadata", "-1",
                            sample], check=True)
            if sample.stat().st_size == 0:
                raise ValueError("FFmpeg 返回空样片，请检查编码器。")
            output.mkdir(parents=True, exist_ok=False)
            with sample.open("rb") as src, (output / sample.name).open("xb") as target:
                shutil.copyfileobj(src, target)
        lines.append("已按计划另导 B17 的三秒片段。")
    else:
        output.mkdir(parents=True, exist_ok=False)
    with (output / "T06-R02-props.json").open("x", encoding="utf-8") as target:
        target.write(json.dumps({"item": {"props": props}}, ensure_ascii=False, indent=2) + "\n")
    with (output / "insert.md").open("x", encoding="utf-8") as target:
        target.write("\n\n".join(lines) + "\n")
    print("已读取 B17 与 T06-R02，交付插入建议、署名和参数。MG 未渲染。")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--assets", type=Path, required=True)
    cli.add_argument("--output", type=Path, required=True)
    cli.add_argument("--clip", action="store_true", help="用带 libx264 的 FFmpeg 在新目录交付三秒样片")
    args = cli.parse_args()
    try:
        example(args.assets, args.output, args.clip)
    except (ValueError, OSError, KeyError, TypeError, subprocess.CalledProcessError) as exc:
        sys.exit(f"演练停止。{exc}")
