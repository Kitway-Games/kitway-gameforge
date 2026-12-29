#!/usr/bin/env python3
"""Unified Kitway GameForge CLI reusing canonical repository utilities."""
from pathlib import Path
import argparse
import json
import platform
import shutil
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[2]
SCRIPTS = ROOT / "scripts"


def run_script(name: str, extra: list[str] | None = None) -> int:
    cmd = [sys.executable, str(SCRIPTS / name), *(extra or [])]
    return subprocess.run(cmd, cwd=ROOT).returncode


def main() -> int:
    p = argparse.ArgumentParser(prog="gameforge", description="Kitway GameForge unified CLI")
    sub = p.add_subparsers(dest="cmd", required=True)

    sub.add_parser("doctor", help="Inspect local Python, Node, npm, git, and repository counts")
    sub.add_parser("validate", help="Run full local static validation and unit tests")

    skills_p = sub.add_parser("skills", help="Inspect canonical skills")
    ss = skills_p.add_subparsers(dest="action", required=True)
    ss.add_parser("list", help="List all 70 canonical skills")
    ss.add_parser("validate", help="Validate all SKILL.md files")
    insp = ss.add_parser("inspect", help="Print a skill's SKILL.md")
    insp.add_argument("name")

    tpl_p = sub.add_parser("templates", help="List or select game templates")
    ts = tpl_p.add_subparsers(dest="action", required=True)
    ts.add_parser("list", help="List all game templates")
    ts.add_parser("validate", help="Validate all game templates")
    sel = ts.add_parser("select", help="Select a template for genre/dimension")
    sel.add_argument("--genre", default="arcade")
    sel.add_argument("--dimension", default="2d")
    sel.add_argument("--engine", default=None)
    sel.add_argument("--mobile-first", action="store_true")

    create_p = sub.add_parser("create", help="Scaffold a new game project from a template")
    create_p.add_argument("template")
    create_p.add_argument("output")
    create_p.add_argument("--slug", required=True)
    create_p.add_argument("--title", required=True)
    create_p.add_argument("--force", action="store_true")

    sub.add_parser("schemas", help="Validate repository JSON files against Draft 2020-12 schemas")

    assets_p = sub.add_parser("assets", help="Audit, compare, or manifest game assets")
    asub = assets_p.add_subparsers(dest="action", required=True)
    a_aud = asub.add_parser("audit")
    a_aud.add_argument("folder")
    a_cmp = asub.add_parser("compare")
    a_cmp.add_argument("baseline")
    a_cmp.add_argument("candidate")
    a_man = asub.add_parser("manifest")
    a_man.add_argument("folder")
    a_man.add_argument("--out", default=None)

    perf_p = sub.add_parser("performance", help="Report, analyze, or compare performance measurements")
    psub = perf_p.add_subparsers(dest="action", required=True)
    p_rep = psub.add_parser("report")
    p_rep.add_argument("input")
    p_ana = psub.add_parser("analyze")
    p_ana.add_argument("input")
    p_cmp = psub.add_parser("compare")
    p_cmp.add_argument("baseline")
    p_cmp.add_argument("candidate")

    pkg_p = sub.add_parser("package", help="Package or verify standalone HTML5 game build")
    pkg_p.add_argument("build")
    pkg_p.add_argument("output")

    rel_p = sub.add_parser("release", help="Check release gates for a game project")
    rel_p.add_argument("folder")

    bench_p = sub.add_parser("benchmark", help="List available benchmark labs")
    bench_p.add_argument("action", choices=["list"], default="list", nargs="?")

    args = p.parse_args()
    if args.cmd == "doctor":
        info = {
            "os": platform.platform(),
            "python": sys.version.split()[0],
            "node": shutil.which("node"),
            "npm": shutil.which("npm"),
            "git": shutil.which("git"),
            "canonical_skills": len([d for d in (ROOT / ".agents" / "skills").iterdir() if d.is_dir()]),
            "standards": len(list((ROOT / "standards").glob("*.md"))),
            "blueprints": len(list((ROOT / "blueprints").rglob("*.md"))),
            "game_templates": len([d for d in (ROOT / "templates" / "games").iterdir() if d.is_dir()]),
            "benchmarks": len([d for d in (ROOT / "benchmarks").iterdir() if d.is_dir()]),
            "scripts": len(list(SCRIPTS.glob("*.py"))),
            "workflows": len(list((ROOT / ".github" / "workflows").glob("*.yml"))),
        }
        print(json.dumps(info, indent=2))
        return 0
    if args.cmd == "validate":
        return run_script("validate_repository.py")
    if args.cmd == "skills":
        if args.action == "list":
            for i, name in enumerate(json.loads((SCRIPTS / "inventory.json").read_text(encoding="utf-8")), 1):
                print(f"{i:02d}. {name}")
            return 0
        if args.action == "validate":
            return run_script("validate_skills.py")
        target = ROOT / ".agents" / "skills" / args.name / "SKILL.md"
        if not target.is_file():
            p.error(f"Unknown skill: {args.name}")
        print(target.read_text(encoding="utf-8"))
        return 0
    if args.cmd == "templates":
        if args.action == "list":
            for d in sorted((ROOT / "templates" / "games").iterdir()):
                if d.is_dir():
                    print(d.name)
            return 0
        if args.action == "validate":
            return run_script("validate_templates.py")
        extra = ["--genre", args.genre, "--dimension", args.dimension]
        if args.engine:
            extra += ["--engine", args.engine]
        if args.mobile_first:
            extra += ["--mobile-first"]
        return run_script("select_project_template.py", extra)
    if args.cmd == "create":
        extra = [args.template, args.output, "--slug", args.slug, "--title", args.title]
        if args.force:
            extra.append("--force")
        return run_script("create_game_project.py", extra)
    if args.cmd == "schemas":
        return run_script("validate_schemas.py")
    if args.cmd == "assets":
        if args.action == "audit":
            return run_script("audit_game_assets.py", [args.folder])
        if args.action == "compare":
            return run_script("compare_asset_sizes.py", [args.baseline, args.candidate])
        extra = [args.folder] + (["--out", args.out] if args.out else [])
        return run_script("generate_game_manifest.py", extra)
    if args.cmd == "performance":
        if args.action == "report":
            return run_script("generate_performance_report.py", [args.input])
        if args.action == "analyze":
            return run_script("analyze_frame_times.py", [args.input])
        return run_script("compare_performance.py", [args.baseline, args.candidate])
    if args.cmd == "package":
        return run_script("package_game.py", [args.build, args.output])
    if args.cmd == "release":
        return run_script("check_release_gates.py", [args.folder])
    if args.cmd == "benchmark":
        for d in sorted((ROOT / "benchmarks").iterdir()):
            if d.is_dir():
                cfg = d / "benchmark.config.json"
                status = json.loads(cfg.read_text(encoding="utf-8")).get("status", "unknown") if cfg.is_file() else "unknown"
                print(f"{d.name:30s} {status}")
        return 0
    return 1


if __name__ == "__main__":
    sys.exit(main())
