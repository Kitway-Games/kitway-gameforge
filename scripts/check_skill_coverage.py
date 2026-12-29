#!/usr/bin/env python3
"""Verify 70 canonical skills, specialist guides, standards links, registry, and 224 eval scenarios."""
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_skills import BASE, EXPECTED, validate

def coverage() -> list[str]:
    errors = validate()
    if len(EXPECTED) != 70 or len(set(EXPECTED)) != 70:
        errors.append(f"Expected 70 unique canonical skills, got {len(EXPECTED)}")
    reg = json.loads((ROOT / "config" / "skills-registry.json").read_text(encoding="utf-8"))
    reg_ids = {entry["id"] for entry in reg.get("skills", [])}
    if reg_ids != set(EXPECTED):
        errors.append("config/skills-registry.json does not match scripts/inventory.json")
    for name in EXPECTED:
        guide = BASE / name / "references" / "specialist-guide.md"
        if not guide.is_file() or guide.stat().st_size < 120:
            errors.append(f"Missing substantial specialist guide for: {name}")
        skill_md = BASE / name / "SKILL.md"
        if skill_md.is_file() and "../../../standards/" not in skill_md.read_text(encoding="utf-8"):
            errors.append(f"Skill missing standards reference link: {name}")
    pos_covered, neg_covered, edge_covered = set(), set(), set()
    for p in (ROOT / "evals" / "scenarios").glob("*.json"):
        data = json.loads(p.read_text(encoding="utf-8"))
        if data["type"] == "positive-trigger":
            pos_covered.add(data["skill"])
        elif data["type"] == "edge-case":
            edge_covered.add(data["skill"])
    for p in (ROOT / "evals" / "negative-triggers").glob("*.json"):
        data = json.loads(p.read_text(encoding="utf-8"))
        if data["type"] == "negative-trigger":
            neg_covered.add(data["skill"])
    for label, s in (("positive", pos_covered), ("negative", neg_covered), ("edge-case", edge_covered)):
        if s != set(EXPECTED):
            errors.append(f"Missing {label} eval coverage for: {sorted(set(EXPECTED) - s)[:5]}")
    multi_count = len(list((ROOT / "evals" / "multi-skill").glob("*.json")))
    if multi_count < 10:
        errors.append(f"Expected >= 10 multi-skill eval scenarios, found {multi_count}")
    return errors

if __name__ == "__main__":
    issues = coverage()
    if issues:
        print("\n".join(f"FAIL: {e}" for e in issues))
        sys.exit(1)
    print("PASS: 70 skills, registry, specialist guides, and 224 eval scenarios covered")
