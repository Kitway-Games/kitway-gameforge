#!/usr/bin/env python3
"""Generate a deterministic SHA-256 manifest for a game project or build folder."""
from pathlib import Path
import argparse
import hashlib
import json
import sys


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as fh:
        for chunk in iter(lambda: fh.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def generate_manifest(folder: Path) -> dict:
    if not folder.is_dir():
        raise FileNotFoundError(f"Directory not found: {folder}")
    entries = []
    total = 0
    for p in sorted(folder.rglob("*")):
        if not p.is_file():
            continue
        size = p.stat().st_size
        total += size
        entries.append({
            "path": p.relative_to(folder).as_posix(),
            "bytes": size,
            "sha256": sha256_file(p),
        })
    return {
        "schema_version": 1,
        "root": folder.name,
        "file_count": len(entries),
        "total_bytes": total,
        "files": entries,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Generate SHA-256 game manifest JSON")
    p.add_argument("folder")
    p.add_argument("--out", default=None, help="Optional output JSON path")
    p.add_argument("--json", action="store_true", help="Print JSON to stdout")
    args = p.parse_args()

    try:
        manifest = generate_manifest(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    text = json.dumps(manifest, indent=2) + "\n"
    if args.out:
        out_path = Path(args.out)
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(text, encoding="utf-8")
        if not args.json:
            print(f"Wrote {out_path} ({manifest['file_count']} files, {manifest['total_bytes']} bytes)")
    if args.json or not args.out:
        print(text, end="")
    return 0


if __name__ == "__main__":
    sys.exit(main())
