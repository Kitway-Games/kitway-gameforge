#!/usr/bin/env python3
"""Check all local Markdown links across repository docs and skills."""
from pathlib import Path
import argparse
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_skills import check_links  # noqa: E402

EXCLUDED = {".git", ".venv", "venv", "node_modules", "dist", "reports", "__pycache__", ".playwright-cli", "public", ".aistudio"}


def check_all_references(root: Path) -> tuple[int, list[str]]:
    checked = 0
    errors: list[str] = []
    for p in sorted(root.rglob("*.md")):
        rel = p.relative_to(root)
        if any(part in EXCLUDED for part in rel.parts):
            continue
        checked += 1
        errors.extend(check_links(p, root))
    return checked, errors


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate relative Markdown links across repository.")
    ap.add_argument("--root", default=str(ROOT))
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    checked, errors = check_all_references(Path(args.root).resolve())
    if args.json:
        print(json.dumps({"ok": not errors, "checked_files": checked, "errors": errors}, indent=2))
    elif errors:
        for e in errors:
            print("FAIL:", e)
    else:
        print(f"PASS: checked {checked} Markdown files with 0 broken local links.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
