#!/usr/bin/env python3
"""Print Markdown catalog directly from validated canonical SKILL.md files."""
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_skills import BASE, EXPECTED, parse_frontmatter, validate


def main() -> int:
    errs = validate()
    if errs:
        print("\n".join(errs), file=sys.stderr)
        return 1
    print("# Kitway GameForge Skill Catalog\n")
    for i, name in enumerate(EXPECTED, 1):
        raw = (BASE / name / "SKILL.md").read_text(encoding="utf-8")
        fm = parse_frontmatter(raw.split("---", 2)[1])
        print(f"{i:02d}. [{name}](../.agents/skills/{name}/SKILL.md) — {fm['description']}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
