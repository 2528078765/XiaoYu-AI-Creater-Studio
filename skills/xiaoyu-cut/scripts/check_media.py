"""Local MP4 and SRT technical checks. Requires ffprobe and ffmpeg for video."""
import argparse
import json
import math
from pathlib import Path
import re
import subprocess
import sys


def check_srt(path, duration):
    def stamp(value):
        if not re.fullmatch(r"\d{2,}:[0-5]\d:[0-5]\d,\d{3}", value):
            raise ValueError("字幕时码无效")
        h, m, s, ms = map(int, re.split("[:,]", value))
        return ((h * 60 + m) * 60 + s) * 1000 + ms

    last = 0
    for n, block in enumerate(re.split(r"\n\s*\n", path.read_text(encoding="utf-8-sig").strip()), 1):
        lines = block.splitlines()
        if len(lines) < 3 or lines[0] != str(n) or not "".join(lines[2:]).strip():
            raise ValueError(f"字幕 {n} 编号或内容无效")
        a, b = map(stamp, lines[1].split(" --> "))
        if not last <= a < b <= round(duration * 1000) + 100:
            raise ValueError(f"字幕 {n} 越界或重叠")
        last = b
    return n


def inspect(video, srt, expected):
    if not math.isfinite(expected) or expected <= 0 or not video.is_file():
        raise ValueError("时长或视频无效")
    src = str(video.resolve())
    flags = ["-v", "error", "-protocol_whitelist", "file"]
    raw = subprocess.check_output(["ffprobe", *flags, "-show_streams", "-show_format", "-of", "json", src])
    info = json.loads(raw)
    streams = info["streams"]
    seconds = float(info["format"]["duration"])
    if not math.isfinite(seconds) or abs(seconds - expected) > 0.1:
        raise ValueError("视频与时间线时长差超过 100 ms")
    for kind in ("audio", "video"):
        track = next((x for x in streams if x["codec_type"] == kind), None)
        if not track or track.get("disposition", {}).get("attached_pic"):
            raise ValueError(f"缺少有效 {kind} 轨")
        if "duration" in track and abs(float(track["duration"]) - expected) > 0.1:
            raise ValueError(f"{kind} 轨时长不符")
    subprocess.run(["ffmpeg", "-nostdin", "-xerror", *flags, "-i", src,
                    "-map", "0:v:0", "-map", "0:a:0", "-f", "null", "-"], check=True)
    return {"duration": seconds, "captions": check_srt(srt, expected) if srt else None}


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("video", type=Path)
    cli.add_argument("--srt", type=Path, required=True)
    cli.add_argument("--expected-duration", type=float, required=True)
    args = cli.parse_args()
    try:
        print(inspect(args.video, args.srt, args.expected_duration))
    except (ValueError, OSError, KeyError, subprocess.CalledProcessError) as exc:
        sys.exit(f"技术核验失败。{exc}")
