#!/usr/bin/env python3
"""Check built HTML/CSS/JS files for unsafe root-relative (/assets) paths that break subpath hosting."""
from pathlib import Path
import argparse
import json
import re
import sys

ATTR_RE = re.compile(r"""(?:src|href|url\()\s*=\s*["'](/[^/"'][^"']*)["']|url\(["']?(/[^/"')][^"')]*)\)?""", re.I)


def check_paths(build_dir: Path) -> list[dict]:
    if not build_dir.is_dir():
        raise FileNotFoundError(f"Directory not found: {build_dir}")
    issues = []
    for p in sorted(build_dir.rglob("*")):
        if not p.is_file() or p.suffix.lower() not in {".html", ".css", ".js", ".mjs"}:
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        for lineno, line in enumerate(text.splitlines(), 1):
            for m in ATTR_RE.finditer(line):
                target = m.group(1) or m.group(2)
                issues.append({"file": p.relative_to(build_dir).as_posix(), "line": lineno, "path": target})
    return issues


def main() -> int:
    p = argparse.ArgumentParser(description="Detect non-relative root paths in a game build")
    p.add_argument("folder")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        issues = check_paths(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    ok = not issues
    if args.json:
        print(json.dumps({"ok": ok, "issues": issues}, indent=2))
    elif ok:
        print(f"PASS: No root-absolute asset paths found in {args.folder}")
    else:
        for i in issues:
            print(f"FAIL: {i['file']}:{i['line']} -> {i['path']}", file=sys.stderr)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
