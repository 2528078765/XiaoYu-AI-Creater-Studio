"""Offline tests with synthetic inputs and optional local media packs."""
import argparse
from contextlib import redirect_stdout
from hashlib import sha256
import io
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.dont_write_bytecode = True
ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import studio

CUT = ROOT / "skills/xiaoyu-cut"
MEDIA = ROOT / "skills/xiaoyu-media"
sys.path.insert(0, str(CUT / "scripts"))
sys.path.insert(0, str(MEDIA / "scripts"))
import check_media
import cut
import handoff
import example as media_example
from search import search


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def put(path, data):
    path.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")


def links(case, path, root):
    for href in re.findall(r"\]\(([^)\n]+)\)", path.read_text(encoding="utf-8")):
        if href.startswith("https://"):
            continue
        target = (path.parent / href.split("#")[0]).resolve()
        if path == ROOT / "README.md" and href.startswith("assets/"):
            if not (ROOT / "assets" / href.split("/")[1]).exists():
                continue  # optional packs in a sparse checkout
        case.assertTrue(target.is_relative_to(root) and target.is_file(), f"{path.name} -> {href}")


class Local(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory(prefix="xiaoyu-")
        self.addCleanup(folder.cleanup)
        self.temp = Path(folder.name).resolve()
        self.work = self.temp / "本地 项目"
        self.skills = self.work / studio.SKILLS
        output = redirect_stdout(io.StringIO())
        output.__enter__()
        self.addCleanup(output.__exit__, None, None, None)

    def install(self, names=None, orca=False, dry=False):
        studio.install(self.work, names, orca, dry)

    def test_layers_and_local_rehearsal(self):
        self.install(["edit"], dry=True)
        self.assertFalse(self.work.exists())
        self.install(["edit"])
        self.assertEqual(set(studio.verify(self.work)), {"cut", "edit", "media", "compliance"})
        for md in self.skills.rglob("*.md"):
            links(self, md, self.work)
        self.install(orca=True)
        self.assertEqual(len(studio.verify(self.work)), 11)
        for md in self.work.rglob("*.md"):
            links(self, md, self.work)
        receipt = self.work / studio.RECEIPT
        first = receipt.stat().st_mtime_ns
        self.install(orca=True)
        self.assertEqual(receipt.stat().st_mtime_ns, first)
        studio.demo(self.work, self.temp / "模拟")
        sheet = read(self.temp / "模拟/R1/timeline.json")
        self.assertEqual(sheet["duration_ms"], 7000)
        self.assertEqual(len(sheet["pending"]), 1)
        links(self, self.temp / "模拟/episode.md", self.temp)
        with self.assertRaises(FileExistsError):
            studio.demo(self.work, self.temp / "模拟")
        local = self.skills / "xiaoyu-say/用户留存.md"
        local.write_text("手改", encoding="utf-8")
        studio.uninstall(self.work, True)
        self.assertTrue(receipt.exists())
        studio.uninstall(self.work, False)
        self.assertEqual(local.read_text(encoding="utf-8"), "手改")
        self.assertFalse(receipt.exists())
        self.assertFalse((self.skills / "xiaoyu-cut/SKILL.md").exists())

    def test_install_conflict_is_not_adopted(self):
        clash = self.skills / "xiaoyu-say/SKILL.md"
        clash.parent.mkdir(parents=True)
        clash.write_text("existing", encoding="utf-8")
        with self.assertRaises(ValueError):
            self.install()
        self.assertEqual(clash.read_text(encoding="utf-8"), "existing")
        self.assertFalse((self.work / studio.DATA).exists())
        self.assertEqual(len(list(self.skills.iterdir())), 1)

    def test_edit_blocks_reinstall_and_uninstall_before_writes(self):
        self.install(["cut"])
        path = self.skills / "xiaoyu-cut/SKILL.md"
        path.write_text("本地更改", encoding="utf-8")
        with self.assertRaises(ValueError):
            self.install(orca=True)
        with self.assertRaises(ValueError):
            studio.uninstall(self.work, False)
        self.assertEqual(path.read_text(encoding="utf-8"), "本地更改")
        self.assertFalse((self.skills / "xiaoyu-cover").exists())
        self.assertTrue((self.work / studio.DATA / "LICENSE").exists())

    def test_receipt_outside_allowlist(self):
        self.install(["say"])
        outside = self.temp / "keep.txt"
        outside.write_bytes(b"keep")
        path = self.work / studio.RECEIPT
        data = read(path)
        data["files"]["../keep.txt"] = studio.checksum(outside)
        put(path, data)
        with self.assertRaises(ValueError):
            studio.uninstall(self.work, False)
        self.assertEqual(outside.read_bytes(), b"keep")

    def test_link_stops_install(self):
        self.work.mkdir()
        other = self.temp / "outside"
        other.mkdir()
        try:
            (self.work / ".agents").symlink_to(other, target_is_directory=True)
        except OSError:
            if sys.platform != "win32" or not shutil.which("powershell"):
                self.skipTest("当前系统不能创建目录符号链接")
            # Some Windows accounts can create junctions but not symlinks.
            subprocess.run(["powershell", "-NoProfile", "-NonInteractive", "-Command",
                            "New-Item -ItemType Junction -Path '.agents' "
                            "-Target (Resolve-Path -LiteralPath '../outside').Path "
                            "-ErrorAction Stop | Out-Null"], cwd=self.work, check=True)
        with self.assertRaises(ValueError):
            self.install()
        self.assertEqual(list(other.iterdir()), [])

    def test_speech_and_operation_boundaries(self):
        data = read(CUT / "examples/takes.json")
        sheet, words = cut.plan(data)
        self.assertEqual([x["action"] for x in sheet["edits"]],
                         ["keep", "drop", "trim", "keep", "speed", "keep", "keep", "keep"])
        self.assertEqual(sheet["edits"][3]["target"], [2000, 3200])
        self.assertEqual(sheet["edits"][5]["target"], [4200, 5000])
        self.assertIn("00:00:05,000 --> 00:00:06,600", words)
        data["segments"][0]["best"] = False
        data["segments"][1].update(best=True, reason="第二遍完整")
        self.assertEqual(cut.plan(data)[0]["edits"][0]["action"], "drop")
        data["segments"][0]["unique"] = True
        data["segments"][3].update(silent=True, viewed=True, target_ms=100)
        data["segments"][4]["text"] = "此处有讲解"
        data["segments"][5].update(silent=True, viewed=True, target_ms=100)
        revised, _ = cut.plan(data)
        for n in (0, 1, 3, 4, 5):
            self.assertEqual(revised["edits"][n]["action"], "keep")
        self.assertGreaterEqual(len(revised["pending"]), 5)

    def test_incomplete_evidence_and_gaps(self):
        data = read(CUT / "examples/takes.json")
        data["segments"][0]["listened"] = False
        self.assertEqual(cut.plan(data)[0]["edits"][1]["action"], "keep")
        data["segments"][0]["listened"] = True
        data["segments"][0]["end"] = 1200
        with self.assertRaises(ValueError):
            cut.plan(data)
        data["segments"].insert(1, {"start": 1200, "end": 1600, "kind": "failed"})
        self.assertEqual(cut.plan(data)[0]["edits"][2]["action"], "keep")
        data["segments"][0]["listened"] = "false"
        with self.assertRaises(ValueError):
            cut.plan(data)

    def test_srt_checks(self):
        path = self.temp / "sample.srt"
        path.write_text("1\n00:00:00,000 --> 00:00:01,000\n一\n\n"
                        "2\n00:00:00,500 --> 00:00:01,600\n二\n", encoding="utf-8")
        with self.assertRaises(ValueError):
            check_media.check_srt(path, 2)
        path.write_text("1\n00:00:00,000 --> 00:00:02,000\n一\n", encoding="utf-8")
        with self.assertRaises(ValueError):
            check_media.check_srt(path, 1)

    def test_media_lookup_and_rights(self):
        index = self.temp / "index.json"
        entries = read(MEDIA / "examples/index.json")["items"]
        base = entries[0] | {"synthetic": False, "path": "practice.txt", "license": "own-approved",
                            "duration_ms": 600}
        (self.temp / "practice.txt").write_text("合成对比", encoding="utf-8")
        put(index, {"items": [base, base | {"license": "unknown"}, base | {"path": "missing.mp4"},
                              base | {"path": "../practice.txt"}]})
        found = search(index, ["对比"], 1200, 3000, [(2000, 3200)])
        self.assertEqual(len(found["candidates"]), 1)
        self.assertTrue(found["candidates"][0]["short"])
        self.assertFalse(found["full_frame_allowed"])
        self.assertEqual(found["protected"], [[2000, 3000]])
        self.assertTrue(search(index, ["对比"], 300, 900, [(900, 1800)])["full_frame_allowed"])

    def test_package_and_role_configuration(self):
        expected = set(studio.payload(studio.DEPS, True).values())
        actual = {p.relative_to(ROOT).as_posix() for directory in ("skills", "orca", "config")
                  for p in (ROOT / directory).rglob("*") if p.is_file() and "__pycache__" not in p.parts}
        self.assertEqual(actual, expected - {"LICENSE", "LICENSING.md"})
        for name in expected | {"README.md", "examples/episode.md"}:
            path = ROOT / name
            if path.suffix == ".md":
                links(self, path, ROOT)
            if path.suffix == ".json":
                read(path)
            if path.suffix == ".py":
                compile(path.read_bytes(), name, "exec")
            if path.name == "SKILL.md":
                body = path.read_text(encoding="utf-8")
                self.assertTrue(body.startswith("---\nname: " + path.parent.name + "\ndescription: "))
                self.assertRegex(path.parent.name, r"^xiaoyu-[a-z]+$")
        for name in studio.DEPS:
            subset = studio.payload(studio.closure([name]), False)
            for source in subset.values():
                if not source.startswith("skills/") or not source.endswith(".md"):
                    continue
                doc = ROOT / source
                for href in re.findall(r"\]\(([^)\n]+)\)", doc.read_text(encoding="utf-8")):
                    if not href.startswith("https://"):
                        ref = (doc.parent / href).resolve().relative_to(ROOT).as_posix()
                        self.assertIn(ref, subset.values())
        cfg = read(ROOT / "config/studio.example.json")
        self.assertEqual(set(cfg["roles"]), set(studio.ROLES))
        self.assertEqual(cfg["platforms_authorized"], [])
        self.assertEqual(cfg["mode"], "single")
        jobs = read(ROOT / "orca/automations.json")["templates"]
        self.assertEqual(len(jobs), 2)
        self.assertTrue(all(x["enabled"] is False for x in jobs))


class Assets(Local):
    def test_thumbnail_containers(self):
        for layer, count in (("b-roll", 22), ("motion", 60)):
            previews = sorted((ROOT / "assets" / layer / "preview").glob("*.jpg"))
            self.assertEqual(len(previews), count)
            for path in previews:
                with self.subTest(preview=path.name):
                    data = path.read_bytes()
                    self.assertTrue(data.startswith(b"\xff\xd8") and data.endswith(b"\xff\xd9"))
                    # ICC chunks in JPEG have the APP2 marker and this fixed identifier.
                    self.assertIsNone(re.search(rb"\xff\xe2..ICC_PROFILE\x00", data, re.DOTALL))

    def test_clip_preflight(self):
        assets = ROOT / "assets"
        dest = self.temp / "media-02"
        with patch.object(shutil, "which", return_value=None):
            with self.assertRaisesRegex(ValueError, "FFmpeg"):
                media_example.example(assets, dest, True)
        self.assertFalse(dest.exists())
        with patch.object(shutil, "which", return_value="ffmpeg"), patch.object(
                subprocess, "check_output", return_value=b" V....D libx264rgb RGB only\n"):
            with self.assertRaisesRegex(ValueError, "libx264"):
                media_example.example(assets, dest, True)
        self.assertFalse(dest.exists())
        with patch.object(media_example, "ffmpeg_encoder", return_value="ffmpeg"), patch.object(
                subprocess, "run", side_effect=subprocess.CalledProcessError(1, "ffmpeg")):
            with self.assertRaises(subprocess.CalledProcessError):
                media_example.example(assets, dest, True)
        self.assertFalse(dest.exists())
        media_example.example(assets, dest, False)
        before = {f.name: studio.checksum(f) for f in dest.iterdir()}
        with self.assertRaises(FileExistsError):
            media_example.example(assets, dest, True)
        self.assertEqual(before, {f.name: studio.checksum(f) for f in dest.iterdir()})

    def test_clip_retry(self):
        dest = self.temp / "media-02"
        args = [sys.executable, "-B", "-X", "utf8", MEDIA / "scripts/example.py",
                "--assets", ROOT / "assets", "--output", dest, "--clip"]
        with patch.object(shutil, "which", return_value=None):
            with self.assertRaisesRegex(ValueError, "FFmpeg"):
                media_example.example(ROOT / "assets", dest, True)
        self.assertFalse(dest.exists())
        subprocess.run(args, check=True)
        sample = dest / "B17-sample.mp4"
        result = subprocess.check_output(["ffprobe", "-v", "error", "-of", "json",
                                          "-show_streams", sample])
        stream, = json.loads(result)["streams"]
        self.assertEqual((stream["codec_name"], int(stream["nb_frames"])), ("h264", 90))
        self.assertAlmostEqual(float(stream["duration"]), 3.0, places=3)
        before = studio.checksum(sample)
        self.assertNotEqual(subprocess.run(args, capture_output=True).returncode, 0)
        self.assertEqual(studio.checksum(sample), before)

    def test_real_assets(self):
        packs = ["b-roll", "motion"]
        self.install(["media"])
        self.assertFalse((self.work / studio.DATA / "assets").exists())
        studio.install(self.work, ["media"], False, False, ["motion"])
        self.assertFalse((self.work / studio.DATA / "assets/b-roll").exists())
        studio.install(self.work, ["media"], False, False, packs)
        receipt = self.work / studio.RECEIPT
        modified = receipt.stat().st_mtime_ns
        studio.install(self.work, ["media"], False, False, packs)
        self.assertEqual(receipt.stat().st_mtime_ns, modified)
        self.assertEqual(studio.verify(self.work), ["media"])
        assets = self.work / studio.DATA / "assets"
        counts = {}
        for pack in packs:
            base = assets / pack
            data = read(base / "index.json")
            records = data["items"]
            self.assertEqual(data["count"], 22 if pack == "b-roll" else 59)
            self.assertEqual(len(records), data["count"])
            variants = [v for item in records for v in item.get("alternates", [])]
            library = (base / "index.html").read_text(encoding="utf-8")
            self.assertEqual(library.count("<article "), len(records))
            self.assertEqual([v["id"] for v in variants], [] if pack == "b-roll" else ["T06-R02"])
            self.assertEqual(len({r["id"] for r in records + variants}), len(records + variants))
            for file in ("README.md", "LICENSE.md"):
                links(self, base / file, self.work)
            for item in records + variants:
                counts[item["type"]] = counts.get(item["type"], 0) + 1
                self.assertEqual(item["license"], "CC-BY-4.0")
                self.assertEqual(item["code_license"], "MIT")
                self.assertIn(item["source"]["author"], item["attribution"])
                self.assertIn(item["license_url"], item["attribution"])
                self.assertTrue(item["changes"])
                self.assertEqual(library.count(item["attribution"] + " · " + item["changes"]), 1)
                self.assertIn(item["preview"], {entry["path"] for entry in item["files"]})
                if item["id"] == "P-A03":
                    options = read(base / item["parameters"])["properties"][0]["options"]
                    self.assertEqual({o["value"]: o["frames"] for o in options},
                                     {"usage": 459, "settings": 102})
                    self.assertEqual(item["example_host"], {"fps": 30, "durationInFrames": 102})
                self.assertFalse(item["audio"])
                self.assertEqual(studio.checksum(base / item["path"]), item["sha256"])
                for file in item["files"]:
                    path = (base / file["path"]).resolve()
                    self.assertTrue(path.is_relative_to(base))
                    self.assertEqual(path.stat().st_size, file["bytes"])
                    self.assertEqual(studio.checksum(path), file["sha256"])
        self.assertEqual(counts, {"video": 21, "interactive": 1, "motion-graphic": 59, "still": 1})
        output = self.temp / "插入建议"
        subprocess.run([sys.executable, "-B", "-X", "utf8", self.skills / "xiaoyu-media/scripts/example.py",
                        "--assets", assets, "--output", output], check=True)
        props = read(output / "T06-R02-props.json")["item"]["props"]
        self.assertEqual([props["artA"], props["artB"], props["artC"]], [3, 2, 1])
        credits = (output / "insert.md").read_text(encoding="utf-8")
        self.assertIn("B17", credits)
        self.assertIn("T06-R02", credits)
        studio.uninstall(self.work, False)
        self.assertFalse(assets.exists())


class Video(Local):
    """Synthetic rendering plus approval refusal and drift tests."""
    def test_video_handoff(self):
        self.install(["cut"])
        source = self.temp / "fixture.mp4"
        subprocess.run(["ffmpeg", "-nostdin", "-v", "error", "-n", "-f", "lavfi", "-i",
                        "testsrc2=size=640x360:rate=25:duration=10", "-f", "lavfi", "-i",
                        "sine=frequency=440:duration=10", "-c:v", "libx264", "-threads", "2",
                        "-c:a", "aac", source], check=True)
        src_hash = studio.checksum(source)
        installed = self.skills / "xiaoyu-cut"
        annotations = installed / "examples/takes.json"
        output = self.temp / "preview"
        cli = [sys.executable, "-B", "-X", "utf8", installed / "scripts/cut.py", annotations, output]
        subprocess.run(cli, check=True)
        subprocess.run(cli + ["--render", source], check=True)
        self.assertEqual(studio.checksum(source), src_hash)
        self.assertEqual(check_media.inspect(output / "preview.mp4", output / "preview.srt", 7)["captions"], 2)
        with self.assertRaises(ValueError):
            check_media.inspect(output / "preview.mp4", None, 10)
        meta = dict(episode="synthetic", round="R1", project="demo", timeline="candidate",
                    main_audio="tone", privacy="generated", editor_revision="demo-1")
        put(output / "round.json", meta)
        handoff.run("snapshot", output)
        stamp = sha256((output / "snapshot.json").read_bytes()).hexdigest()
        decision = dict(meta, snapshot=stamp, explicit_lock=True, writer_stopped=True,
                        editor_checked=True, viewed=True, listened=True, privacy_checked=True,
                        pending=[], pickup_pending=False, allow_transfer=True,
                        resolved=["模拟结清"], decisions=["模拟锁版"], facts=["仅测试音"])
        for invalid in ({"round": "R2"}, {"snapshot": "stale"}, {"explicit_lock": False},
                        {"listened": False}, {"writer_stopped": False}, {"pickup_pending": True},
                        {"pending": ["未结清"]}, {"resolved": []}):
            put(output / "decision.json", decision | invalid)
            with self.assertRaises(ValueError):
                handoff.run("prepare", output)
            self.assertFalse((output / "handoff.md").exists())
        paused = self.temp / "paused"
        shutil.copytree(output, paused)
        put(paused / "decision.json", decision | {"allow_transfer": False})
        handoff.run("prepare", paused)
        with self.assertRaises(ValueError):
            handoff.run("verify", paused)
        put(output / "decision.json", decision)
        handoff.run("prepare", output)
        handoff.run("verify", output)
        self.assertEqual((output / "preview.srt").read_bytes(), (output / "locked.srt").read_bytes())
        for file in ("preview.srt", "locked.srt", "review.md", "handoff.md"):
            path = output / file
            before = path.read_bytes()
            path.write_bytes(before + b"\n")
            with self.assertRaises(ValueError):
                handoff.run("verify", output)
            path.write_bytes(before)
        put(output / "decision.json", decision | {"decisions": ["changed"]})
        with self.assertRaises(ValueError):
            handoff.run("prepare", output)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--video", action="store_true", help="额外运行本地合成视频和锁版测试")
    parser.add_argument("--assets", action="store_true", help="额外核对两个素材包及其安装")
    args = parser.parse_args()
    suite = unittest.defaultTestLoader.loadTestsFromTestCase(Local)
    if args.video:
        suite.addTest(Video("test_video_handoff"))
    if args.assets:
        suite.addTest(Assets("test_real_assets"))
        suite.addTest(Assets("test_thumbnail_containers"))
        suite.addTest(Assets("test_clip_preflight"))
        if args.video:
            suite.addTest(Assets("test_clip_retry"))
    result = unittest.TextTestRunner(verbosity=2).run(suite)
    sys.exit(0 if result.wasSuccessful() else 1)
