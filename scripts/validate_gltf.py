#!/usr/bin/env python3
"""Validate glTF 2.0 JSON (.gltf) structural requirements and local URI references."""
from pathlib import Path
import argparse
import json
import sys


def validate_gltf(path: Path) -> list[str]:
    errors = []
    if not path.is_file():
        return [f"File not found: {path}"]
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError as exc:
        return [f"Invalid JSON: {exc}"]

    if not isinstance(data, dict):
        return ["Root glTF value must be an object"]
    asset = data.get("asset")
    if not isinstance(asset, dict) or not str(asset.get("version", "")).startswith("2."):
        errors.append("Missing or unsupported asset.version (expected 2.x)")

    for collection in ("buffers", "images"):
        for idx, item in enumerate(data.get(collection, [])):
            uri = item.get("uri")
            if isinstance(uri, str) and not uri.startswith("data:") and "://" not in uri:
                if not (path.parent / uri).is_file():
                    errors.append(f"Missing local URI in {collection}[{idx}]: {uri}")
            elif isinstance(uri, str) and uri.startswith(("http://", "https://")):
                errors.append(f"External network URI in {collection}[{idx}] disallowed for portable builds: {uri}")

    for idx, buf in enumerate(data.get("buffers", [])):
        if "byteLength" not in buf or not isinstance(buf["byteLength"], int) or buf["byteLength"] < 0:
            errors.append(f"buffers[{idx}] missing valid non-negative integer byteLength")

    return errors


def main() -> int:
    p = argparse.ArgumentParser(description="Validate a glTF 2.0 JSON file")
    p.add_argument("file")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    errors = validate_gltf(Path(args.file))
    ok = not errors
    if args.json:
        print(json.dumps({"file": args.file, "ok": ok, "errors": errors}, indent=2))
    elif ok:
        print(f"PASS: {args.file}")
    else:
        for e in errors:
            print(f"ERROR: {e}", file=sys.stderr)
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
