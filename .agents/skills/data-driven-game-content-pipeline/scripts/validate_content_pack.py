#!/usr/bin/env python3
"""Validate a data-driven game content pack JSON file.

Checks schema_version, unique IDs, cross-entity references, relative asset path
safety (no traversal/schemes), and numeric gameplay bounds.
"""

from __future__ import annotations

import json
import math
import re
import sys
from pathlib import Path
from typing import Any

ID_RE = re.compile(r"^[a-z0-9][a-z0-9_-]*$")
SCHEME_RE = re.compile(r"^[a-zA-Z][a-zA-Z0-9+.-]*:")
SUPPORTED_VERSIONS = {1}
TABLES = ("difficulty_tiers", "vehicles", "items", "rewards", "enemies", "missions", "levels")


def _is_pos_num(value: Any) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value) and value > 0


def _is_nonneg_num(value: Any) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value) and value >= 0


def _check_asset_path(val: Any, context: str, errors: list[str]) -> None:
    if not isinstance(val, str) or not val.strip():
        errors.append(f"{context}: asset_path must be a non-empty relative path.")
        return
    if val.startswith("/") or val.startswith("\\") or "\\" in val:
        errors.append(f"{context}: asset_path must be relative with forward slashes ('{val}').")
    if SCHEME_RE.match(val):
        errors.append(f"{context}: asset_path must not contain URL scheme ('{val}').")
    if ".." in val.split("/"):
        errors.append(f"{context}: asset_path must not contain path traversal ('{val}').")


def validate_content_pack(pack: dict[str, Any]) -> list[str]:
    errors: list[str] = []
    if not isinstance(pack, dict):
        return ["Content pack root must be a JSON object."]

    version = pack.get("schema_version")
    if version not in SUPPORTED_VERSIONS:
        errors.append(f"Unsupported schema_version: {version!r} (supported: {sorted(SUPPORTED_VERSIONS)}).")

    if not isinstance(pack.get("pack_id"), str) or not ID_RE.match(pack["pack_id"]):
        errors.append("pack_id must be a non-empty slug matching ^[a-z0-9][a-z0-9_-]*$.")

    ids_by_table: dict[str, set[str]] = {}
    global_ids: dict[str, str] = {}
    for table in TABLES:
        rows = pack.get(table, [])
        if not isinstance(rows, list):
            errors.append(f"Table '{table}' must be an array.")
            ids_by_table[table] = set()
            continue
        table_ids: set[str] = set()
        for idx, row in enumerate(rows):
            if not isinstance(row, dict):
                errors.append(f"{table}[{idx}]: entry must be an object.")
                continue
            eid = row.get("id")
            if not isinstance(eid, str) or not ID_RE.match(eid):
                errors.append(f"{table}[{idx}].id: invalid id {eid!r}.")
                continue
            if eid in table_ids:
                errors.append(f"{table}[{eid}]: duplicate id in table '{table}'.")
            elif eid in global_ids:
                errors.append(f"{table}[{eid}]: id collides with existing entry in '{global_ids[eid]}'.")
            else:
                table_ids.add(eid)
                global_ids[eid] = table
        ids_by_table[table] = table_ids

    # Table-specific bounds and cross-references
    for diff in pack.get("difficulty_tiers", []):
        if not isinstance(diff, dict):
            continue
        did = diff.get("id", "?")
        for mult in ("enemy_hp_mult", "enemy_speed_mult", "reward_mult", "time_limit_mult"):
            v = diff.get(mult)
            if not _is_pos_num(v) or v < 0.1 or v > 10.0:
                errors.append(f"difficulty_tiers[{did}].{mult}: must be within [0.1, 10.0].")

    for veh in pack.get("vehicles", []):
        if not isinstance(veh, dict):
            continue
        vid = veh.get("id", "?")
        _check_asset_path(veh.get("asset_path"), f"vehicles[{vid}].asset_path", errors)
        for field in ("mass_kg", "max_speed_mps", "accel_mps2", "brake_mps2", "turn_rate_deg_s"):
            if not _is_pos_num(veh.get(field)):
                errors.append(f"vehicles[{vid}].{field}: must be a positive finite number.")
        if not _is_nonneg_num(veh.get("unlock_cost")):
            errors.append(f"vehicles[{vid}].unlock_cost: must be non-negative.")

    for item in pack.get("items", []):
        if not isinstance(item, dict):
            continue
        iid = item.get("id", "?")
        stack = item.get("stack_max")
        if not isinstance(stack, int) or isinstance(stack, bool) or stack < 1:
            errors.append(f"items[{iid}].stack_max: must be an integer >= 1.")

    for rew in pack.get("rewards", []):
        if not isinstance(rew, dict):
            continue
        rid = rew.get("id", "?")
        for field in ("coins", "xp"):
            if not _is_nonneg_num(rew.get(field)):
                errors.append(f"rewards[{rid}].{field}: must be non-negative.")
        for grant in rew.get("item_grants", []):
            if not isinstance(grant, dict):
                errors.append(f"rewards[{rid}].item_grants: entry must be an object.")
                continue
            ref_id = grant.get("item_id")
            if ref_id not in ids_by_table["items"]:
                errors.append(f"rewards[{rid}].item_grants: unknown item_id '{ref_id}'.")
            qty = grant.get("qty")
            if not isinstance(qty, int) or isinstance(qty, bool) or qty < 1:
                errors.append(f"rewards[{rid}].item_grants[{ref_id}].qty: must be integer >= 1.")

    for enm in pack.get("enemies", []):
        if not isinstance(enm, dict):
            continue
        eid = enm.get("id", "?")
        _check_asset_path(enm.get("asset_path"), f"enemies[{eid}].asset_path", errors)
        for field in ("max_hp", "speed_mps", "detect_radius_m"):
            if not _is_pos_num(enm.get(field)):
                errors.append(f"enemies[{eid}].{field}: must be a positive finite number.")

    for mis in pack.get("missions", []):
        if not isinstance(mis, dict):
            continue
        mid = mis.get("id", "?")
        if mis.get("difficulty_id") not in ids_by_table["difficulty_tiers"]:
            errors.append(f"missions[{mid}].difficulty_id: unknown id '{mis.get('difficulty_id')}'.")
        if mis.get("vehicle_id") not in ids_by_table["vehicles"]:
            errors.append(f"missions[{mid}].vehicle_id: unknown id '{mis.get('vehicle_id')}'.")
        if mis.get("reward_id") not in ids_by_table["rewards"]:
            errors.append(f"missions[{mid}].reward_id: unknown id '{mis.get('reward_id')}'.")
        if not _is_pos_num(mis.get("time_limit_sec")):
            errors.append(f"missions[{mid}].time_limit_sec: must be positive.")

    for lvl in pack.get("levels", []):
        if not isinstance(lvl, dict):
            continue
        lid = lvl.get("id", "?")
        if lvl.get("difficulty_id") not in ids_by_table["difficulty_tiers"]:
            errors.append(f"levels[{lid}].difficulty_id: unknown id '{lvl.get('difficulty_id')}'.")
        if lvl.get("reward_id") not in ids_by_table["rewards"]:
            errors.append(f"levels[{lid}].reward_id: unknown id '{lvl.get('reward_id')}'.")
        if not _is_pos_num(lvl.get("par_time_sec")):
            errors.append(f"levels[{lid}].par_time_sec: must be positive.")
        for s_idx, sp in enumerate(lvl.get("spawns", [])):
            if not isinstance(sp, dict):
                errors.append(f"levels[{lid}].spawns[{s_idx}]: must be an object.")
                continue
            ref_e = sp.get("enemy_id")
            if ref_e not in ids_by_table["enemies"]:
                errors.append(f"levels[{lid}].spawns[{s_idx}]: unknown enemy_id '{ref_e}'.")
            if not _is_nonneg_num(sp.get("delay_sec")) or not _is_nonneg_num(sp.get("interval_sec")):
                errors.append(f"levels[{lid}].spawns[{s_idx}]: delay/interval must be non-negative.")
            cnt = sp.get("count")
            if not isinstance(cnt, int) or isinstance(cnt, bool) or cnt < 1:
                errors.append(f"levels[{lid}].spawns[{s_idx}].count: must be integer >= 1.")

    return errors


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print("Usage: validate_content_pack.py <content-pack.json>", file=sys.stderr)
        return 2
    path = Path(argv[1])
    if not path.is_file():
        print(f"ERROR: file not found: {path}", file=sys.stderr)
        return 2
    try:
        pack = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"ERROR: invalid JSON: {exc}", file=sys.stderr)
        return 1
    errs = validate_content_pack(pack)
    if errs:
        for err in errs:
            print(f"FAIL: {err}")
        return 1
    print(f"PASS: {path.name} validated (pack_id={pack.get('pack_id')}, schema_version={pack.get('schema_version')})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
