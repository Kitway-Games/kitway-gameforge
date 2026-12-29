#!/usr/bin/env python3
"""Run full static portability checks (index.html, relative paths, no external CDNs) on a game build."""
from pathlib import Path
import argparse
import json
import sys
from check_relative_paths import check_paths
from check_external_resources import scan_external


def verify(build_dir: Path) -> dict:
    errors = []
    if not (build_dir / "index.html").is_file():
        errors.append("Missing index.html at build root")
    rel_issues = check_paths(build_dir)
    ext_issues = scan_external(build_dir)
    ok = not errors and not rel_issues and not ext_issues
    return {
        "folder": str(build_dir),
        "ok": ok,
        "errors": errors,
        "relative_path_issues": rel_issues,
        "external_resource_issues": ext_issues,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Verify standalone HTML5 game build portability")
    p.add_argument("folder")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = verify(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"[{'PASS' if res['ok'] else 'FAIL'}] Portability check for {args.folder}")
        for e in res["errors"]:
            print(f"  - {e}")
        if res["relative_path_issues"]:
            print(f"  - {len(res['relative_path_issues'])} root-absolute path issue(s)")
        if res["external_resource_issues"]:
            print(f"  - {len(res['external_resource_issues'])} external resource reference(s)")
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
