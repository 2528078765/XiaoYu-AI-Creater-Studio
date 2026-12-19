"""Find licensed candidates, reporting protected intersections without editing."""
import argparse
import json
from pathlib import Path
import sys


def search(index, query, start, end, protect):
    if not 0 <= start < end or any(not 0 <= a < b for a, b in protect):
        raise ValueError("时码无效")
    conflict = [[max(start, a), min(end, b)] for a, b in protect if a < end and start < b]
    items = json.loads(index.read_text(encoding="utf-8-sig"))
    results = []
    primary = items if isinstance(items, list) else items["items"]
    records = list(primary)
    for item in primary:
        records.extend(dict(alt, variant_of=item["id"]) for alt in item.get("alternates", []))
    for original in records:
        item = dict(original)
        if isinstance(item.get("source"), dict):
            source = item["source"]
            if not source.get("url"):
                continue
            item["author"] = source.get("author")
        if not all(str(item.get(k) or "").strip() for k in ("id", "title", "author", "source")):
            continue
        if item.get("license") == "demo" and item.get("synthetic") is True:
            kind = "文字模拟"
        elif item.get("license") in {"CC BY 4.0", "CC-BY-4.0", "CC0-1.0", "own-approved"}:
            base = index.parent.resolve()
            entry = Path(item["path"])
            if entry.anchor or ".." in entry.parts or ":" in str(entry):
                continue
            path = (base / entry).resolve()
            if not path.is_relative_to(base) or not path.is_file():
                continue
            kind = "现场核验后可选"
        else:
            continue
        item["kind"] = item.get("kind") or item.get("type", "")
        if item.get("duration_seconds"):
            item["duration_ms"] = round(1000 * item["duration_seconds"])
        fields = [item["id"], item["title"], item["kind"], item.get("usage", ""), *item["tags"]]
        score = sum(2 if term == word.casefold() else int(term in word.casefold())
                    for term in {q.casefold() for q in query if q.strip()} for word in fields)
        if score:
            short = (item.get("duration_ms") or end - start) < end - start
            results.append({"score": score, "status": kind, "short": short, "item": item})
    return {"interval": [start, end], "protected": conflict, "full_frame_allowed": not conflict,
            "candidates": sorted(results, key=lambda x: -x["score"])}


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("index", type=Path)
    cli.add_argument("--query", nargs="+", required=True)
    cli.add_argument("--start", type=int, required=True)
    cli.add_argument("--end", type=int, required=True)
    cli.add_argument("--protect", action="append", default=[])
    args = cli.parse_args()
    try:
        result = search(args.index, args.query, args.start, args.end,
                        [tuple(map(int, item.split(":"))) for item in args.protect])
        print(json.dumps(result, ensure_ascii=False, indent=2))
    except (ValueError, KeyError, TypeError, OSError) as exc:
        sys.exit(f"无法检索，请核对索引与时码。{exc}")
