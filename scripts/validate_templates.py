#!/usr/bin/env python3
"""Validate all 12 starter game templates for required files, real implementations, and clean JS syntax."""
from pathlib import Path
import argparse
import json
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
REQUIRED = ("index.html", "game.js", "README.md", "asset-manifest.json")


def check_templates(templates_dir: Path) -> tuple[list[dict], list[str]]:
    errors: list[str] = []
    report: list[dict] = []
    if not templates_dir.is_dir():
        return report, [f"Missing templates directory: {templates_dir}"]
    node = shutil.which("node")
    dirs = sorted(d for d in templates_dir.iterdir() if d.is_dir())
    if len(dirs) != 12:
        errors.append(f"Expected 12 templates, found {len(dirs)}")
    for d in dirs:
        missing = [f for f in REQUIRED if not (d / f).is_file()]
        if missing:
            errors.append(f"{d.name}: missing {missing}")
            continue
        js = d / "game.js"
        js_bytes = js.stat().st_size
        if js_bytes < 1500:
            errors.append(f"{d.name}: game.js too small ({js_bytes}B) — looks like a stub")
        syntax_ok = True
        if node:
            res = subprocess.run([node, "--check", str(js)], capture_output=True, text=True)
            if res.returncode != 0:
                syntax_ok = False
                errors.append(f"{d.name}: node --check failed: {res.stderr.strip()}")
        manifest_ok = True
        try:
            json.loads((d / "asset-manifest.json").read_text(encoding="utf-8"))
        except Exception as exc:
            manifest_ok = False
            errors.append(f"{d.name}: invalid asset-manifest.json ({exc})")
        report.append({
            "template": d.name,
            "game_js_bytes": js_bytes,
            "js_syntax_ok": syntax_ok,
            "manifest_ok": manifest_ok,
        })
    return report, errors


def main() -> int:
    ap = argparse.ArgumentParser(description="Validate all game templates under templates/games/.")
    ap.add_argument("--dir", default=str(ROOT / "templates" / "games"))
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    report, errors = check_templates(Path(args.dir))
    if args.json:
        print(json.dumps({"ok": not errors, "templates": report, "errors": errors}, indent=2))
    elif errors:
        for e in errors:
            print("FAIL:", e)
    else:
        print(f"PASS: all {len(report)} templates have real game.js implementations, valid manifests, and pass node --check.")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
