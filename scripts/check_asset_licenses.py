#!/usr/bin/env python3
"""Verify asset-manifest.json contains complete provenance and redistribution permission fields."""
from pathlib import Path
import argparse
import json
import sys

REQUIRED_KEYS = ["path", "creator", "source", "license", "permission_basis", "modified", "redistribution_allowed"]
BLOCKED_LICENSES = {"unknown", "unverified", "tbd", "none", ""}


def check_licenses(manifest_path: Path) -> dict:
    if not manifest_path.is_file():
        raise FileNotFoundError(f"Manifest not found: {manifest_path}")
    data = json.loads(manifest_path.read_text(encoding="utf-8"))
    assets = data.get("assets")
    if not isinstance(assets, list):
        raise ValueError("Manifest must contain an 'assets' list")

    issues = []
    for idx, entry in enumerate(assets):
        missing = [k for k in REQUIRED_KEYS if k not in entry]
        if missing:
            issues.append(f"assets[{idx}] missing keys: {', '.join(missing)}")
            continue
        lic = str(entry["license"]).strip().lower()
        if lic in BLOCKED_LICENSES:
            issues.append(f"assets[{idx}] ({entry['path']}) has unresolved license '{entry['license']}'")
        if entry["redistribution_allowed"] is not True:
            issues.append(f"assets[{idx}] ({entry['path']}) redistribution_allowed is not true")

    return {"manifest": str(manifest_path), "asset_count": len(assets), "ok": not issues, "issues": issues}


def main() -> int:
    p = argparse.ArgumentParser(description="Check asset license and provenance manifest")
    p.add_argument("manifest")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = check_licenses(Path(args.manifest))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"[{'PASS' if res['ok'] else 'FAIL'}] {res['manifest']} ({res['asset_count']} assets)")
        for issue in res["issues"]:
            print(f"  - {issue}")
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
