#!/usr/bin/env python3
"""Validate a packaged game ZIP archive for safety (no traversal, symlinks, root index.html)."""
from pathlib import Path
import argparse
import json
import stat
import sys
import zipfile


def validate_zip(zip_path: Path) -> dict:
    if not zip_path.is_file():
        raise FileNotFoundError(f"ZIP file not found: {zip_path}")
    issues = []
    has_index = False
    entries = 0
    total_uncompressed = 0
    with zipfile.ZipFile(zip_path, "r") as zf:
        for info in zf.infolist():
            entries += 1
            name = info.filename
            if name.startswith("/") or name.startswith("\\") or ".." in Path(name).parts:
                issues.append(f"Unsafe archive path: {name}")
            if stat.S_ISLNK(info.external_attr >> 16):
                issues.append(f"Symlink disallowed in package: {name}")
            if name == "index.html":
                has_index = True
            total_uncompressed += info.file_size
    if not has_index:
        issues.append("Archive missing root index.html")
    return {
        "zip": str(zip_path),
        "ok": not issues,
        "entries": entries,
        "zip_bytes": zip_path.stat().st_size,
        "uncompressed_bytes": total_uncompressed,
        "issues": issues,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Validate packaged game ZIP safety and structure")
    p.add_argument("zip_file")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = validate_zip(Path(args.zip_file))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"[{'PASS' if res['ok'] else 'FAIL'}] {res['zip']} ({res['entries']} entries, {res['zip_bytes']} B)")
        for issue in res["issues"]:
            print(f"  - {issue}", file=sys.stderr)
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
