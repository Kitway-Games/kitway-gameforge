#!/usr/bin/env python3
"""Pure-stdlib Draft 2020-12 structural JSON Schema validator for schemas/ and config/."""
from pathlib import Path
import argparse
import json
import re
import sys
from typing import Any

ROOT = Path(__file__).resolve().parents[1]


def _check_type(value: Any, expected: Any) -> bool:
    if isinstance(expected, list):
        return any(_check_type(value, t) for t in expected)
    if expected == "object":
        return isinstance(value, dict)
    if expected == "array":
        return isinstance(value, list)
    if expected == "string":
        return isinstance(value, str)
    if expected == "integer":
        return isinstance(value, int) and not isinstance(value, bool)
    if expected == "number":
        return isinstance(value, (int, float)) and not isinstance(value, bool)
    if expected == "boolean":
        return isinstance(value, bool)
    if expected == "null":
        return value is None
    return True


def validate_instance(instance: Any, schema: dict[str, Any], path: str = "$") -> list[str]:
    errors: list[str] = []
    if "type" in schema and not _check_type(instance, schema["type"]):
        errors.append(f"{path}: expected type {schema['type']}, got {type(instance).__name__}")
        return errors
    if "enum" in schema and instance not in schema["enum"]:
        errors.append(f"{path}: value {instance!r} not in enum {schema['enum']}")
    if "const" in schema and instance != schema["const"]:
        errors.append(f"{path}: value {instance!r} != const {schema['const']!r}")

    if isinstance(instance, dict):
        for req in schema.get("required", []):
            if req not in instance:
                errors.append(f"{path}: missing required key '{req}'")
        props = schema.get("properties", {})
        for k, sub in props.items():
            if k in instance and isinstance(sub, dict):
                errors.extend(validate_instance(instance[k], sub, f"{path}.{k}"))
        if schema.get("additionalProperties") is False:
            for k in instance:
                if k not in props:
                    errors.append(f"{path}: unexpected additional property '{k}'")

    if isinstance(instance, list):
        if "minItems" in schema and len(instance) < schema["minItems"]:
            errors.append(f"{path}: len {len(instance)} < minItems {schema['minItems']}")
        if "maxItems" in schema and len(instance) > schema["maxItems"]:
            errors.append(f"{path}: len {len(instance)} > maxItems {schema['maxItems']}")
        item_schema = schema.get("items")
        if isinstance(item_schema, dict):
            for idx, item in enumerate(instance):
                errors.extend(validate_instance(item, item_schema, f"{path}[{idx}]"))

    if isinstance(instance, str):
        if "minLength" in schema and len(instance) < schema["minLength"]:
            errors.append(f"{path}: length {len(instance)} < minLength {schema['minLength']}")
        if "maxLength" in schema and len(instance) > schema["maxLength"]:
            errors.append(f"{path}: length {len(instance)} > maxLength {schema['maxLength']}")
        if "pattern" in schema and not re.search(schema["pattern"], instance):
            errors.append(f"{path}: '{instance}' does not match pattern {schema['pattern']!r}")

    if isinstance(instance, (int, float)) and not isinstance(instance, bool):
        if "minimum" in schema and instance < schema["minimum"]:
            errors.append(f"{path}: {instance} < minimum {schema['minimum']}")
        if "exclusiveMinimum" in schema and instance <= schema["exclusiveMinimum"]:
            errors.append(f"{path}: {instance} <= exclusiveMinimum {schema['exclusiveMinimum']}")
        if "maximum" in schema and instance > schema["maximum"]:
            errors.append(f"{path}: {instance} > maximum {schema['maximum']}")
        if "exclusiveMaximum" in schema and instance >= schema["exclusiveMaximum"]:
            errors.append(f"{path}: {instance} >= exclusiveMaximum {schema['exclusiveMaximum']}")
    return errors


def validate_all_schemas(root: Path) -> list[str]:
    errors: list[str] = []
    schemas_dir = root / "schemas"
    if not schemas_dir.is_dir():
        return ["Missing schemas/ directory"]
    loaded: dict[str, dict[str, Any]] = {}
    for p in sorted(schemas_dir.glob("*.schema.json")):
        try:
            doc = json.loads(p.read_text(encoding="utf-8"))
        except Exception as exc:
            errors.append(f"{p.name}: invalid JSON ({exc})")
            continue
        for req in ("$schema", "$id", "title", "type"):
            if req not in doc:
                errors.append(f"{p.name}: missing schema metadata '{req}'")
        loaded[p.name] = doc

    reg_path = root / "config" / "skills-registry.json"
    if "skill-registry.schema.json" in loaded and reg_path.is_file():
        reg = json.loads(reg_path.read_text(encoding="utf-8"))
        for err in validate_instance(reg, loaded["skill-registry.schema.json"], "skills-registry.json"):
            errors.append(err)

    sources_path = root / "docs" / "research" / "sources.json"
    if "research-source.schema.json" in loaded and sources_path.is_file():
        src_doc = json.loads(sources_path.read_text(encoding="utf-8"))
        items = src_doc.get("sources", []) if isinstance(src_doc, dict) else src_doc
        if isinstance(items, list):
            for idx, item in enumerate(items):
                for err in validate_instance(item, loaded["research-source.schema.json"], f"sources[{idx}]"):
                    errors.append(err)

    return errors


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate JSON Schemas and repository config instances.")
    ap.add_argument("--schema", help="Optional schema JSON file path for single-file validation")
    ap.add_argument("--data", help="Optional data JSON file path to validate against --schema")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()

    if args.schema or args.data:
        if not (args.schema and args.data):
            ap.error("Both --schema and --data are required together.")
        schema = json.loads(Path(args.schema).read_text(encoding="utf-8"))
        data = json.loads(Path(args.data).read_text(encoding="utf-8"))
        errors = validate_instance(data, schema)
    else:
        errors = validate_all_schemas(ROOT)

    if args.json:
        print(json.dumps({"ok": not errors, "errors": errors}, indent=2))
    elif errors:
        for e in errors:
            print("FAIL:", e)
    else:
        print("PASS: JSON schemas and validated config instances passed.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
