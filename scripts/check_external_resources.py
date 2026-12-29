#!/usr/bin/env python3
"""Scan a standalone game build for external HTTP/CDN dependencies."""
from pathlib import Path
import argparse
import json
import re
import sys

EXT_RE = re.compile(r"""(?:src|href|import\s+[^"']*from|url\()\s*["']?(https?://[^"'\s)]+)""", re.I)


def scan_external(build_dir: Path) -> list[dict]:
    if not build_dir.is_dir():
        raise FileNotFoundError(f"Directory not found: {build_dir}")
    findings = []
    for p in sorted(build_dir.rglob("*")):
        if not p.is_file() or p.suffix.lower() not in {".html", ".css", ".js", ".mjs"}:
            continue
        text = p.read_text(encoding="utf-8", errors="ignore")
        for lineno, line in enumerate(text.splitlines(), 1):
            for m in EXT_RE.finditer(line):
                findings.append({"file": p.relative_to(build_dir).as_posix(), "line": lineno, "url": m.group(1)})
    return findings


def main() -> int:
    p = argparse.ArgumentParser(description="Find external HTTP(S) resource loads in a game build")
    p.add_argument("folder")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        findings = scan_external(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    ok = not findings
    if args.json:
        print(json.dumps({"ok": ok, "external_resources": findings}, indent=2))
    elif ok:
        print(f"PASS: No external HTTP(S) resource references in {args.folder}")
    else:
        for f in findings:
            print(f"FAIL: {f['file']}:{f['line']} -> {f['url']}", file=sys.stderr)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
