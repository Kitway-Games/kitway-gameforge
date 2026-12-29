#!/usr/bin/env python3
"""Detect assets present on disk that are unreferenced by code, HTML, CSS, or JSON manifests."""
from pathlib import Path
import argparse
import json
import sys

ASSET_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".avif", ".ktx2", ".glb", ".gltf", ".bin", ".ogg", ".mp3", ".wav", ".woff2"}
TEXT_EXTS = {".html", ".js", ".mjs", ".ts", ".tsx", ".css", ".json", ".svg"}


def check_unused(folder: Path) -> dict:
    if not folder.is_dir():
        raise FileNotFoundError(f"Directory not found: {folder}")
    assets = []
    corpus_parts = []
    for p in sorted(folder.rglob("*")):
        if not p.is_file():
            continue
        if p.suffix.lower() in ASSET_EXTS:
            assets.append(p)
        if p.suffix.lower() in TEXT_EXTS and p.name != "asset-manifest.json":
            corpus_parts.append(p.read_text(encoding="utf-8", errors="ignore"))
    corpus = "\n".join(corpus_parts)

    unused = []
    for a in assets:
        rel = a.relative_to(folder).as_posix()
        if rel not in corpus and a.name not in corpus:
            unused.append(rel)

    return {
        "folder": str(folder),
        "total_assets": len(assets),
        "unused_count": len(unused),
        "unused": unused,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Find unreferenced assets in a game directory")
    p.add_argument("folder")
    p.add_argument("--fail-on-unused", action="store_true")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = check_unused(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    ok = not (args.fail_on_unused and res["unused_count"] > 0)
    if args.json:
        print(json.dumps({**res, "ok": ok}, indent=2))
    else:
        print(f"Scanned {res['total_assets']} binary/media assets; unused={res['unused_count']}")
        for item in res["unused"]:
            print(f"  - {item}")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
