#!/usr/bin/env python3
"""Verify config/skills-registry.json matches canonical skills on disk and inventory.json."""
from pathlib import Path
import argparse
import json
import sys

ROOT = Path(__file__).resolve().parents[1]


def check_registry(root: Path) -> list[str]:
    errors: list[str] = []
    reg_path = root / "config" / "skills-registry.json"
    inv_path = root / "scripts" / "inventory.json"
    if not reg_path.is_file():
        return ["Missing config/skills-registry.json"]
    reg = json.loads(reg_path.read_text(encoding="utf-8"))
    skills = reg.get("skills", [])
    if reg.get("count") != len(skills):
        errors.append(f"Registry count mismatch: count={reg.get('count')} vs len(skills)={len(skills)}")
    seen = set()
    reg_ids = []
    for s in skills:
        sid = s.get("id", "")
        reg_ids.append(sid)
        if sid in seen:
            errors.append(f"Duplicate registry skill id: {sid}")
        seen.add(sid)
        for key in ("skill_path", "guide_path", "standard"):
            rel = s.get(key)
            if rel and not (root / rel).is_file():
                errors.append(f"{sid}: missing {key} target -> {rel}")
    disk_ids = sorted(d.name for d in (root / ".agents" / "skills").iterdir() if d.is_dir())
    if sorted(reg_ids) != disk_ids:
        errors.append("Registry IDs differ from .agents/skills/ directories")
    if inv_path.is_file():
        inv = json.loads(inv_path.read_text(encoding="utf-8"))
        if sorted(inv) != disk_ids:
            errors.append("scripts/inventory.json differs from .agents/skills/ directories")
    return errors


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate config/skills-registry.json against disk.")
    ap.add_argument("--root", default=str(ROOT))
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    errors = check_registry(Path(args.root).resolve())
    if args.json:
        print(json.dumps({"ok": not errors, "errors": errors}, indent=2))
    elif errors:
        for e in errors:
            print("FAIL:", e)
    else:
        print("PASS: skills registry and inventory match .agents/skills/ exactly.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
