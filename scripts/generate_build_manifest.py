#!/usr/bin/env python3
"""Generate a build manifest JSON with SHA-256 digests and total raw/gzipped sizes."""
from pathlib import Path
import argparse
import gzip
import hashlib
import json
import sys


def generate_build_manifest(build_dir: Path, version: str = "0.1.0") -> dict:
    if not build_dir.is_dir():
        raise FileNotFoundError(f"Build directory not found: {build_dir}")
    files = []
    raw_total = 0
    gz_total = 0
    for p in sorted(build_dir.rglob("*")):
        if not p.is_file():
            continue
        raw = p.read_bytes()
        gz = len(gzip.compress(raw, compresslevel=6))
        raw_total += len(raw)
        gz_total += gz
        files.append({
            "path": p.relative_to(build_dir).as_posix(),
            "bytes": len(raw),
            "gzip_bytes": gz,
            "sha256": hashlib.sha256(raw).hexdigest(),
        })
    return {
        "schema_version": 1,
        "version": version,
        "build_dir": build_dir.name,
        "file_count": len(files),
        "raw_total_bytes": raw_total,
        "gzip_total_bytes": gz_total,
        "files": files,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Generate deterministic build manifest JSON")
    p.add_argument("folder")
    p.add_argument("--version", default="0.1.0")
    p.add_argument("--out", default=None)
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        manifest = generate_build_manifest(Path(args.folder), args.version)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    text = json.dumps(manifest, indent=2) + "\n"
    if args.out:
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(text, encoding="utf-8")
        if not args.json:
            print(f"Wrote {out} ({manifest['file_count']} files, {manifest['raw_total_bytes']} B raw / {manifest['gzip_total_bytes']} B gzip)")
    if args.json or not args.out:
        print(text, end="")
    return 0


if __name__ == "__main__":
    sys.exit(main())
