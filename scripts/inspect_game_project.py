#!/usr/bin/env python3
"""Inspect a game project directory for required structure, config, assets, and size."""
from pathlib import Path
import argparse
import json
import sys

REQUIRED_FILES = ["index.html", "game.js", "game.config.json", "asset-manifest.json"]


def inspect_project(project_dir: Path) -> dict:
    if not project_dir.is_dir():
        raise FileNotFoundError(f"Project directory not found: {project_dir}")

    missing = [f for f in REQUIRED_FILES if not (project_dir / f).is_file()]
    files = [p for p in project_dir.rglob("*") if p.is_file()]
    total_bytes = sum(p.stat().st_size for p in files)

    config = None
    cfg_path = project_dir / "game.config.json"
    errors = []
    if cfg_path.is_file():
        try:
            config = json.loads(cfg_path.read_text(encoding="utf-8"))
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid game.config.json: {exc}")

    manifest_count = 0
    m_path = project_dir / "asset-manifest.json"
    if m_path.is_file():
        try:
            data = json.loads(m_path.read_text(encoding="utf-8"))
            manifest_count = len(data.get("assets", []))
        except json.JSONDecodeError as exc:
            errors.append(f"Invalid asset-manifest.json: {exc}")

    return {
        "path": str(project_dir),
        "ok": not missing and not errors,
        "missing_required_files": missing,
        "errors": errors,
        "file_count": len(files),
        "total_bytes": total_bytes,
        "manifest_assets": manifest_count,
        "config": config,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Inspect a game project folder")
    p.add_argument("folder")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = inspect_project(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        status = "PASS" if res["ok"] else "FAIL"
        print(f"[{status}] {res['path']} ({res['file_count']} files, {res['total_bytes']} bytes)")
        if res["missing_required_files"]:
            print("Missing:", ", ".join(res["missing_required_files"]))
        for err in res["errors"]:
            print("Error:", err)
    return 0 if res["ok"] else 1


if __name__ == "__main__":
    sys.exit(main())
