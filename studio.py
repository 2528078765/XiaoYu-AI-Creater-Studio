"""Offline project installer and rehearsal for XiaoYu-AI-Creater-Studio."""
import argparse
from hashlib import sha256
import json
import os
from pathlib import Path
import stat
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parent
DATA = ".xiaoyu-studio"
RECEIPT = DATA + "/installed.json"
SKILLS = ".agents/skills"
DEPS = {
    "compliance": (), "say": (), "media": (), "review": (),
    "research": ("compliance",), "script": ("say", "compliance"),
    "cut": ("compliance",), "edit": ("cut", "compliance", "media"),
    "cover": ("compliance",), "publish": ("compliance",),
    "director": ("research", "script", "cut", "edit", "cover", "publish", "review"),
}
EXTRA = {
    "director": ("references/episode.md",),
    "compliance": ("references/platforms.md",),
    "cut": ("examples/takes.json", "references/judgment.md", "references/tools.md",
            "scripts/check_media.py", "scripts/cut.py", "scripts/handoff.py"),
    "media": ("examples/index.json", "scripts/search.py", "scripts/example.py"),
}
ROLES = ("director", "research", "script", "cut", "edit", "cover", "publish", "review")
PACKS = {
    "b-roll": "9fbfe2d54d7dff6c66c7f68754c88a909b040a961cbcd4e02ec3fd21c4c76abf",
    "motion": "eae54442fdca0417bae53b2580842d0556ec136cecac78bd92fbe9fb9896f8f3",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def closure(names):
    selected = set()
    todo = list(names)
    while todo:
        name = todo.pop()
        if name not in selected:
            selected.add(name)
            todo.extend(DEPS[name])
    return selected


def pack_files(layer):
    prefix = f"assets/{layer}/"
    data = checked(ROOT, prefix + "SHA256SUMS").read_bytes()
    require(sha256(data).hexdigest() == PACKS[layer], f"素材清单与当前安装包不匹配 {layer}")
    sums = {"SHA256SUMS": PACKS[layer]}
    for line in data.decode("utf-8").splitlines():
        digest, name = line.split("  ", 1)
        sums[name] = digest
    return {prefix + name: digest for name, digest in sums.items()}


def layers(files):
    return [layer for layer in PACKS if f"{DATA}/assets/{layer}/SHA256SUMS" in files]


def payload(names, orca, packs=()):
    """Exact source names only. Never glob the working tree for installation."""
    support = ["LICENSE", "LICENSING.md", "config/studio.example.json"]
    if orca:
        support.extend(["orca/assembly.md", "orca/automations.json"])
        support.extend(f"orca/roles/{role}.md" for role in ROLES)
    for layer in packs:
        support.extend(pack_files(layer))
    result = {f"{DATA}/{name}": name for name in support}
    for name in sorted(names):
        for file in ("SKILL.md", "agents/openai.yaml", *EXTRA.get(name, ())):
            relative = f"skills/xiaoyu-{name}/{file}"
            result[".agents/" + relative] = relative
    return result


def checked(base, relative):
    """Reject symlinks, Windows junctions, and traversal before opening files."""
    here = base
    for part in Path(relative).parts:
        require(part not in (".", "..") and ":" not in part and not Path(part).anchor, "路径无效")
        here = here / part
        try:
            info = here.lstat()
        except FileNotFoundError:
            continue
        require(not stat.S_ISLNK(info.st_mode) and
                not getattr(info, "st_file_attributes", 0) & stat.FILE_ATTRIBUTE_REPARSE_POINT,
                f"链接或重解析点，停止处理 {relative}")
    require(here.resolve().is_relative_to(base), "路径越界")
    return here


def checksum(path):
    with path.open("rb") as stream:
        value = sha256()
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            value.update(block)
    return value.hexdigest()


def manifest(base):
    record = checked(base, RECEIPT)
    if not record.exists():
        return {}
    data = json.loads(record.read_text(encoding="utf-8"))
    require(isinstance(data, dict) and data.get("format") == "xiaoyu-local-1", "安装记录冲突")
    files = data["files"]
    require(isinstance(files, dict) and files, "安装记录无效")
    known = payload(DEPS, True, layers(files))
    require(files.keys() <= known.keys(), "安装记录不在白名单内")
    for key, digest in files.items():
        path = checked(base, key)
        require(path.is_file() and checksum(path) == digest, f"文件变化或缺失，保留原样 {key}")
        require(checksum(checked(ROOT, known[key])) == digest, f"需用原安装包处理 {key}")
    return files


def install(base, names, orca, dry, packs=()):
    old = manifest(base)
    chosen = closure(["director"] if orca or not names else names)
    if packs:
        chosen.add("media")
    mapping = payload(chosen, orca, packs)
    sums = {path: value for layer in packs for path, value in pack_files(layer).items()}
    new = {}
    for skill in chosen:
        entry = f"{SKILLS}/xiaoyu-{skill}"
        if entry + "/SKILL.md" not in old:
            require(not checked(base, entry).exists(), f"检测到已有技能目录，保留原样 {entry}")
    if not old:
        require(not checked(base, DATA).exists(), f"已有 {DATA}，请选择其他目标")
    for key, source in mapping.items():
        if key in old:
            continue
        require(not checked(base, key).exists(), f"文件冲突 {key}")
        new[key] = checksum(checked(ROOT, source))
        if source in sums:
            require(new[key] == sums[source], f"素材不匹配 {source}")
    print("技能", ", ".join(sorted(chosen)), "新增文件", len(new))
    if dry or not new:
        return
    receipt = checked(base, RECEIPT)
    created = []
    temp = None
    try:
        for key, digest in new.items():
            path = checked(base, key)
            path.parent.mkdir(parents=True, exist_ok=True)
            with path.open("xb") as out:
                created.append(path)
                with checked(ROOT, mapping[key]).open("rb") as src:
                    for block in iter(lambda: src.read(1024 * 1024), b""):
                        out.write(block)
            require(checksum(path) == digest, f"复制期间源文件变化 {key}")
        with tempfile.NamedTemporaryFile(dir=receipt.parent, delete=False, mode="w",
                                         encoding="utf-8") as stream:
            temp = Path(stream.name)
            json.dump({"format": "xiaoyu-local-1", "files": old | new}, stream, indent=2)
        if old:
            require(manifest(base) == old, "安装期间记录发生变化")
            os.replace(temp, receipt)
        else:
            with receipt.open("xb") as stream:
                created.append(receipt)
                stream.write(temp.read_bytes())
    except BaseException:
        for path in reversed(created):
            if path.exists() and not path.is_symlink():
                path.unlink()
        raise
    finally:
        if temp is not None:
            temp.unlink(missing_ok=True)


def uninstall(base, dry):
    files = manifest(base)
    require(files, "没有本安装器的记录，不执行卸载")
    print("本次卸载文件", len(files), "仅匹配本地安装记录")
    if dry:
        return
    directories = set()
    for key in [*files, RECEIPT]:
        path = checked(base, key)
        path.unlink()
        directory = path.parent
        while directory not in (base, base / ".agents", base / SKILLS):
            directories.add(directory)
            directory = directory.parent
    for directory in sorted(directories, key=lambda p: -len(p.parts)):
        if not any(directory.iterdir()):
            directory.rmdir()


def verify(base):
    files = manifest(base)
    require(files, "缺少本地安装记录")
    names = [name for name in DEPS if f"{SKILLS}/xiaoyu-{name}/SKILL.md" in files]
    required = payload(closure(names), DATA + "/orca/assembly.md" in files, layers(files))
    require(names and required.keys() == files.keys(), "安装文件或依赖不完整")
    print(f"已校验 {len(names)} 个技能、{len(files)} 个文件")
    return names


def demo(base, output):
    require("director" in verify(base), "完整演练需要全套技能")
    cut = base / SKILLS / "xiaoyu-cut"
    media = base / SKILLS / "xiaoyu-media"
    python = [sys.executable, "-B", "-X", "utf8"]
    output.mkdir(parents=True, exist_ok=False)
    subprocess.run(python + [cut / "scripts/cut.py", cut / "examples/takes.json", output / "R1"],
                   check=True)
    result = subprocess.check_output(python + [
        media / "scripts/search.py", media / "examples/index.json", "--query", "差异", "对比",
        "--start", "1200", "--end", "3000", "--protect", "2000:3200"])
    match = json.loads(result)
    sheet = json.loads((output / "R1/timeline.json").read_text(encoding="utf-8"))
    require(sheet["duration_ms"] == 7000 and len(sheet["pending"]) == 1, "合成剪点结果不符")
    require(match["candidates"] and not match["full_frame_allowed"], "实操保护失效")
    (output / "media.json").write_bytes(result)
    (output / "episode.md").write_text(
        "# 合成练习 01 · 怎样发现转录漏掉的否定词\n\n"
        "选题依据为构造的转录差异，无真实产品测试或流量结论。\n\n"
        "第一镜让观众比较两行转录。操作卡要求回放原声、指向差异，听不清时标为待核。\n\n"
        f"粗剪 R1 为 {sheet['duration_ms']} ms，见 [灰区](R1/review.md) 与 [字幕](R1/preview.srt)。"
        "保留第一遍，独有条件交审。未做真人视听。\n\n"
        "后期建议保留点击与首次反馈，避开 2.0 至 3.2 秒保护段。见 [检索结果](media.json)。\n\n"
        "封面草案为「漏了一个字」，分端文案仅说明合成练习。待本人审片，未锁版、未导出、无投稿授权。\n\n"
        "复盘仅验证保护区和选择逻辑，不能推出真实字幕错误率。\n", encoding="utf-8")
    print("离线演练完成", output / "episode.md")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    sub = cli.add_subparsers(dest="cmd", required=True)
    for name in ("install", "verify", "demo", "uninstall"):
        parser = sub.add_parser(name)
        parser.add_argument("--target", type=Path, required=True, help="工作区根目录")
        if name in ("install", "uninstall"):
            parser.add_argument("--dry-run", action="store_true", help="仅预检")
        if name == "install":
            layer = parser.add_mutually_exclusive_group()
            layer.add_argument("--skill", action="append", choices=sorted(DEPS), help="可重复指定")
            layer.add_argument("--orca", action="store_true", help="加装八岗模板")
            parser.add_argument("--with-assets", choices=sorted(PACKS), action="append", default=[],
                                help="附带一组本地素材，可重复指定")
        if name == "demo":
            parser.add_argument("--output", type=Path, required=True, help="新的演练目录")
    args = cli.parse_args()
    selected = args.target.expanduser().absolute()
    base = selected.resolve()
    require(not selected.is_symlink() and base == selected.parent.resolve() / selected.name,
            "目标目录须为真实路径，不能为链接或重解析点")
    require(base != ROOT and base.parent != base, "请选择独立项目工作区")
    if args.cmd == "install":
        install(base, args.skill, args.orca, args.dry_run, args.with_assets)
    elif args.cmd == "verify":
        verify(base)
    elif args.cmd == "uninstall":
        uninstall(base, args.dry_run)
    else:
        demo(base, args.output.resolve())


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, KeyError, TypeError, subprocess.CalledProcessError) as exc:
        sys.exit(f"操作停止。{exc}")
