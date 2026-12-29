#!/usr/bin/env python3
"""Validate a real-device game performance benchmark JSON report.

Enforces honest provenance, positive frame metrics, acceptance tier thresholds,
and blocks claiming physical-device pass when capture_mode is emulation/synthetic.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path
from typing import Any

VALID_CAPTURE_MODES = {"physical", "emulation", "synthetic"}
VALID_TIERS = {"30fps", "60fps", "90hz", "120hz", "sim-heavy"}
VALID_VERDICTS = {"PASS", "WARNING", "FAIL", "NOT VERIFIED"}

TIER_P95_FAIL_MS = {
    "30fps": 42.0,
    "60fps": 24.0,
    "90hz": 16.7,
    "120hz": 12.5,
    "sim-heavy": 36.0,
}

REQUIRED_TOP_KEYS = {
    "schema_version",
    "provenance",
    "device",
    "run_config",
    "metrics",
    "limitations",
    "claims_physical_device_pass",
    "verdict",
}


def validate_report(data: dict[str, Any]) -> list[str]:
    errors: list[str] = []
    if not isinstance(data, dict):
        return ["Report root must be a JSON object."]

    missing = REQUIRED_TOP_KEYS - set(data.keys())
    if missing:
        errors.append(f"Missing required top-level keys: {sorted(missing)}")
        return errors

    if data["schema_version"] != 1:
        errors.append("schema_version must be 1.")

    prov = data["provenance"]
    if not isinstance(prov, dict):
        errors.append("provenance must be an object.")
        return errors

    capture_mode = prov.get("capture_mode")
    if capture_mode not in VALID_CAPTURE_MODES:
        errors.append(f"provenance.capture_mode must be one of {sorted(VALID_CAPTURE_MODES)}.")

    tier = prov.get("acceptance_tier")
    if tier not in VALID_TIERS:
        errors.append(f"provenance.acceptance_tier must be one of {sorted(VALID_TIERS)}.")

    verdict = data.get("verdict")
    if verdict not in VALID_VERDICTS:
        errors.append(f"verdict must be one of {sorted(VALID_VERDICTS)}.")

    claims_physical = data.get("claims_physical_device_pass")
    if not isinstance(claims_physical, bool):
        errors.append("claims_physical_device_pass must be a boolean.")
    elif claims_physical and capture_mode != "physical":
        errors.append(
            "Cannot set claims_physical_device_pass=true when capture_mode is not 'physical'."
        )

    run_cfg = data["run_config"]
    if not isinstance(run_cfg, dict):
        errors.append("run_config must be an object.")
    else:
        dur = run_cfg.get("duration_seconds")
        if not isinstance(dur, (int, float)) or dur <= 0:
            errors.append("run_config.duration_seconds must be a positive number.")
        warm = run_cfg.get("warmup_seconds")
        if not isinstance(warm, (int, float)) or warm < 0:
            errors.append("run_config.warmup_seconds must be a non-negative number.")

    metrics = data["metrics"]
    if not isinstance(metrics, dict):
        errors.append("metrics must be an object.")
        return errors

    positive_fields = [
        "avg_fps",
        "p50_frame_ms",
        "p95_frame_ms",
        "p99_frame_ms",
        "max_frame_ms",
        "load_time_ms",
    ]
    for field in positive_fields:
        val = metrics.get(field)
        if val is not None and (not isinstance(val, (int, float)) or val <= 0):
            errors.append(f"metrics.{field} must be null or a positive number.")

    non_neg_fields = ["dropped_frame_pct", "long_task_count", "worst_long_task_ms", "input_latency_p95_ms"]
    for field in non_neg_fields:
        val = metrics.get(field)
        if val is not None and (not isinstance(val, (int, float)) or val < 0):
            errors.append(f"metrics.{field} must be null or a non-negative number.")

    p50 = metrics.get("p50_frame_ms")
    p95 = metrics.get("p95_frame_ms")
    p99 = metrics.get("p99_frame_ms")
    mx = metrics.get("max_frame_ms")
    if isinstance(p50, (int, float)) and isinstance(p95, (int, float)) and p95 < p50:
        errors.append("metrics.p95_frame_ms cannot be less than p50_frame_ms.")
    if isinstance(p95, (int, float)) and isinstance(p99, (int, float)) and p99 < p95:
        errors.append("metrics.p99_frame_ms cannot be less than p95_frame_ms.")
    if isinstance(p99, (int, float)) and isinstance(mx, (int, float)) and mx < p99:
        errors.append("metrics.max_frame_ms cannot be less than p99_frame_ms.")

    if verdict == "PASS":
        device = data.get("device", {})
        for req_field in ("device_name", "os", "browser"):
            val = device.get(req_field)
            if not isinstance(val, str) or not val.strip() or val.strip().upper() == "NOT VERIFIED":
                errors.append(f"verdict PASS requires concrete device.{req_field}.")
        if p95 is None or mx is None:
            errors.append("verdict PASS requires recorded p95_frame_ms and max_frame_ms.")
        elif tier in TIER_P95_FAIL_MS and p95 > TIER_P95_FAIL_MS[tier]:
            errors.append(
                f"verdict PASS contradicts tier '{tier}' failure limit "
                f"(p95_frame_ms={p95} > {TIER_P95_FAIL_MS[tier]})."
            )

    if not isinstance(data.get("limitations"), list):
        errors.append("limitations must be a list of strings.")

    return errors


def main(argv: list[str]) -> int:
    if len(argv) != 2:
        print("Usage: validate_device_report.py <report.json>", file=sys.stderr)
        return 2
    path = Path(argv[1])
    if not path.is_file():
        print(f"ERROR: file not found: {path}", file=sys.stderr)
        return 2
    try:
        payload = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        print(f"ERROR: invalid JSON: {exc}", file=sys.stderr)
        return 1
    errs = validate_report(payload)
    if errs:
        for err in errs:
            print(f"FAIL: {err}")
        return 1
    print(f"PASS: {path.name} is valid (verdict={payload['verdict']}, mode={payload['provenance']['capture_mode']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv))
