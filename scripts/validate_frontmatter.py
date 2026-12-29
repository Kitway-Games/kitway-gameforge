#!/usr/bin/env python3
"""Validate YAML frontmatter across all canonical SKILL.md files."""
from pathlib import Path
import argparse
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_skills import parse_frontmatter  # noqa: E402


def validate_all_frontmatter(skills_dir: Path) -> list[str]:
    errors: list[str] = []
    if not skills_dir.is_dir():
        return [f"Missing skills directory: {skills_dir}"]
    for d in sorted(skills_dir.iterdir()):
        if not d.is_dir():
            continue
        md = d / "SKILL.md"
        if not md.is_file():
            errors.append(f"{d.name}: missing SKILL.md")
            continue
        text = md.read_text(encoding="utf-8")
        if not text.startswith("---\n"):
            errors.append(f"{d.name}: missing opening YAML frontmatter delimiter")
            continue
        parts = text.split("\n---\n", 1)
        if len(parts) < 2:
            errors.append(f"{d.name}: missing closing YAML frontmatter delimiter")
            continue
        raw_fm = parts[0][4:]
        try:
            fm = parse_frontmatter(raw_fm)
        except Exception as exc:
            errors.append(f"{d.name}: frontmatter parse error: {exc}")
            continue
        if fm.get("name") != d.name:
            errors.append(f"{d.name}: name '{fm.get('name')}' != directory name")
        desc = fm.get("description")
        if not isinstance(desc, str) or len(desc.strip()) < 20:
            errors.append(f"{d.name}: description missing or too short")
    return errors


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate SKILL.md YAML frontmatter strictly.")
    ap.add_argument("--skills-dir", default=str(ROOT / ".agents" / "skills"))
    ap.add_argument("--json", action="store_true", help="Emit JSON output")
    args = ap.parse_args()
    errors = validate_all_frontmatter(Path(args.skills_dir))
    if args.json:
        print(json.dumps({"ok": not errors, "errors": errors}, indent=2))
    elif errors:
        for e in errors:
            print("FAIL:", e)
    else:
        print("PASS: frontmatter valid for all canonical skills.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
