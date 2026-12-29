#!/usr/bin/env python3
"""Validate GitHub Actions workflow files for basic safety and structure."""
from pathlib import Path
import argparse
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]


def check_workflows(wf_dir: Path) -> list[str]:
    errors: list[str] = []
    if not wf_dir.is_dir():
        return [f"Missing workflow dir: {wf_dir}"]
    files = sorted(wf_dir.glob("*.yml")) + sorted(wf_dir.glob("*.yaml"))
    if not files:
        return ["No workflow files found."]
    for p in files:
        txt = p.read_text(encoding="utf-8")
        if "name:" not in txt:
            errors.append(f"{p.name}: missing name:")
        if not re.search(r"""^(?:on|'on'|"on"):""", txt, re.M):
            errors.append(f"{p.name}: missing on: trigger")
        if "jobs:" not in txt:
            errors.append(f"{p.name}: missing jobs:")
        if "permissions:" not in txt:
            errors.append(f"{p.name}: missing explicit least-privilege permissions:")
        if re.search(r"uses:\s*[^@\s]+@main\b", txt):
            errors.append(f"{p.name}: avoid unpinned @main action ref")
        if "npm ci" in txt and not ((ROOT / "package-lock.json").is_file() or (ROOT / "npm-shrinkwrap.json").is_file()):
            errors.append(f"{p.name}: uses 'npm ci' without committed package-lock.json")
    return errors


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate .github/workflows YAML safety rules.")
    ap.add_argument("--dir", default=str(ROOT / ".github" / "workflows"))
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    errors = check_workflows(Path(args.dir))
    if args.json:
        print(json.dumps({"ok": not errors, "errors": errors}, indent=2))
    elif errors:
        for e in errors:
            print("FAIL:", e)
    else:
        print("PASS: GitHub Actions workflows pass safety and structure checks.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
