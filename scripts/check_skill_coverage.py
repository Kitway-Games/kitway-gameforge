#!/usr/bin/env python3
"""Verify 75 canonical skills, specialist guides, standards links, registry, dependency graph, and 244 eval scenarios."""
from pathlib import Path
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_skills import BASE, EXPECTED, validate


def _find_cycles(graph: dict[str, list[str]]) -> list[str]:
    errors: list[str] = []
    state: dict[str, int] = {}  # 0=unvisited, 1=visiting, 2=done

    def dfs(node: str, stack: list[str]) -> None:
        state[node] = 1
        for nxt in graph.get(node, []):
            if state.get(nxt, 0) == 1:
                cycle = " -> ".join(stack[stack.index(nxt):] + [nxt])
                errors.append(f"Circular required skill dependency: {cycle}")
            elif state.get(nxt, 0) == 0:
                dfs(nxt, stack + [nxt])
        state[node] = 2

    for node in sorted(graph):
        if state.get(node, 0) == 0:
            dfs(node, [node])
    return errors


def coverage() -> list[str]:
    errors = validate()
    if len(EXPECTED) != 75 or len(set(EXPECTED)) != 75:
        errors.append(f"Expected 75 unique canonical skills, got {len(EXPECTED)}")
    reg = json.loads((ROOT / "config" / "skills-registry.json").read_text(encoding="utf-8"))
    reg_ids = {entry["id"] for entry in reg.get("skills", [])}
    if reg_ids != set(EXPECTED):
        errors.append("config/skills-registry.json does not match scripts/inventory.json")
    if reg.get("count") != len(reg.get("skills", [])):
        errors.append(f"config/skills-registry.json count mismatch: {reg.get('count')} != {len(reg.get('skills', []))}")

    deps_data = json.loads((ROOT / "config" / "skill-dependencies.json").read_text(encoding="utf-8")).get("dependencies", {})
    if set(deps_data.keys()) != set(EXPECTED):
        errors.append("config/skill-dependencies.json keys do not match scripts/inventory.json")
    req_graph: dict[str, list[str]] = {}
    for sid, entry in deps_data.items():
        req = entry.get("required", [])
        rec = entry.get("recommended", [])
        for target in req + rec:
            if target not in EXPECTED:
                errors.append(f"Unknown dependency target '{target}' referenced by '{sid}'")
        req_graph[sid] = req
    errors.extend(_find_cycles(req_graph))

    for name in EXPECTED:
        guide = BASE / name / "references" / "specialist-guide.md"
        if not guide.is_file() or guide.stat().st_size < 120:
            errors.append(f"Missing substantial specialist guide for: {name}")
        skill_md = BASE / name / "SKILL.md"
        if skill_md.is_file() and "../../../standards/" not in skill_md.read_text(encoding="utf-8"):
            errors.append(f"Skill missing standards reference link: {name}")

    pos_covered, neg_covered, edge_covered = set(), set(), set()
    seen_eval_ids: dict[str, str] = {}
    for folder in ("scenarios", "negative-triggers", "multi-skill"):
        for p in sorted((ROOT / "evals" / folder).glob("*.json")):
            data = json.loads(p.read_text(encoding="utf-8"))
            eid = data.get("id")
            if not eid:
                errors.append(f"Missing eval id in {p.relative_to(ROOT)}")
            elif eid in seen_eval_ids:
                errors.append(f"Duplicate eval id '{eid}' in {p.relative_to(ROOT)} and {seen_eval_ids[eid]}")
            else:
                seen_eval_ids[eid] = str(p.relative_to(ROOT))
            if folder == "scenarios":
                if data["type"] == "positive-trigger":
                    pos_covered.add(data["skill"])
                elif data["type"] == "edge-case":
                    edge_covered.add(data["skill"])
            elif folder == "negative-triggers" and data["type"] == "negative-trigger":
                neg_covered.add(data["skill"])

    for label, s in (("positive", pos_covered), ("negative", neg_covered), ("edge-case", edge_covered)):
        if s != set(EXPECTED):
            errors.append(f"Missing {label} eval coverage for: {sorted(set(EXPECTED) - s)[:5]}")
    multi_count = len(list((ROOT / "evals" / "multi-skill").glob("*.json")))
    if multi_count < 15:
        errors.append(f"Expected >= 15 multi-skill eval scenarios, found {multi_count}")
    return errors


if __name__ == "__main__":
    issues = coverage()
    if issues:
        print("\n".join(f"FAIL: {e}" for e in issues))
        sys.exit(1)
    eval_total = sum(len(list((ROOT / "evals" / f).glob("*.json"))) for f in ("scenarios", "negative-triggers", "multi-skill"))
    print(f"PASS: {len(EXPECTED)} skills, registry, dependencies, specialist guides, and {eval_total} eval scenarios covered")
