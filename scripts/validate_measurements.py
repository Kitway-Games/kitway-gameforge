#!/usr/bin/env python3
"""Validate that a performance measurement JSON captures required provenance and honest metrics."""
from pathlib import Path
import argparse
import json
import sys

REQUIRED = ["device", "browser", "conditions", "frame_ms"]


def validate_measurements(data: dict) -> list[str]:
    errors = []
    for k in REQUIRED:
        if k not in data:
            errors.append(f"Missing required field '{k}'")
        elif k != "frame_ms" and (not isinstance(data[k], str) or not data[k].strip()):
            errors.append(f"Field '{k}' must be a non-empty string")
    frames = data.get("frame_ms")
    if not isinstance(frames, list) or not frames:
        errors.append("frame_ms must be a non-empty list")
    elif not all(isinstance(v, (int, float)) and not isinstance(v, bool) and v > 0 for v in frames):
        errors.append("All frame_ms entries must be positive numbers")
    for opt in ("load_ms", "playable_ms", "gpu_time_ms"):
        if opt in data and data[opt] is not None:
            if not isinstance(data[opt], (int, float)) or isinstance(data[opt], bool) or data[opt] < 0:
                errors.append(f"Optional field '{opt}' must be null or a non-negative number")
    return errors


def main() -> int:
    p = argparse.ArgumentParser(description="Validate performance measurements JSON")
    p.add_argument("input")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        data = json.loads(Path(args.input).read_text(encoding="utf-8"))
        errors = validate_measurements(data)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    ok = not errors
    if args.json:
        print(json.dumps({"ok": ok, "errors": errors}, indent=2))
    else:
        print("PASS" if ok else "FAIL")
        for e in errors:
            print(f"  - {e}")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
