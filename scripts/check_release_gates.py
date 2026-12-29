#!/usr/bin/env python3
"""Evaluate release readiness gates for a game project directory."""
from pathlib import Path
import argparse
import json
import sys
from check_asset_licenses import check_licenses
from verify_portability import verify


def evaluate_gates(project_dir: Path) -> dict:
    gates = []
    # Gate 1: required files
    req = ["index.html", "game.js", "game.config.json", "asset-manifest.json"]
    missing = [f for f in req if not (project_dir / f).is_file()]
    gates.append({"gate": "required_files", "status": "pass" if not missing else "fail", "detail": missing or "all present"})

    # Gate 2: portability
    port = verify(project_dir)
    gates.append({
        "gate": "portability",
        "status": "pass" if port["ok"] else "fail",
        "detail": {"errors": port["errors"], "relative_path_issues": len(port["relative_path_issues"]), "external_resource_issues": len(port["external_resource_issues"])},
    })

    # Gate 3: license manifest
    manifest = project_dir / "asset-manifest.json"
    if manifest.is_file():
        lic = check_licenses(manifest)
        gates.append({"gate": "asset_licenses", "status": "pass" if lic["ok"] else "fail", "detail": lic["issues"] or "clean"})
    else:
        gates.append({"gate": "asset_licenses", "status": "fail", "detail": "missing asset-manifest.json"})

    # Gate 4: manual device matrix intentionally NOT fabricated
    gates.append({"gate": "physical_device_qa", "status": "not_verified", "detail": "Requires real iOS/Android/desktop hardware run"})

    overall = "blocked" if any(g["status"] == "fail" for g in gates) else "pending_manual_qa"
    return {"project": str(project_dir), "overall_status": overall, "gates": gates}


def main() -> int:
    p = argparse.ArgumentParser(description="Check automated release gates for a game project")
    p.add_argument("folder")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = evaluate_gates(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"Release status: {res['overall_status']}")
        for g in res["gates"]:
            print(f"  [{g['status'].upper()}] {g['gate']}: {g['detail']}")
    return 1 if res["overall_status"] == "blocked" else 0


if __name__ == "__main__":
    sys.exit(main())
