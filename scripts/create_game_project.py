#!/usr/bin/env python3
"""Scaffold a new standalone game project from a canonical GameForge template."""
from pathlib import Path
import argparse
import json
import re
import shutil
import sys

ROOT = Path(__file__).resolve().parents[1]
TEMPLATES_DIR = ROOT / "templates" / "games"
SLUG_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def create_project(template: str, slug: str, title: str, out_dir: Path, force: bool = False) -> dict:
    if not SLUG_RE.match(slug):
        raise ValueError(f"Invalid slug '{slug}': must match {SLUG_RE.pattern}")
    src = TEMPLATES_DIR / template
    if not src.is_dir():
        raise FileNotFoundError(f"Unknown template '{template}'")
    dest = out_dir.resolve()
    if dest.exists():
        if not force:
            raise FileExistsError(f"Destination already exists: {dest} (use --force to overwrite)")
        shutil.rmtree(dest)
    shutil.copytree(src, dest)

    cfg_path = dest / "game.config.json"
    cfg = json.loads(cfg_path.read_text(encoding="utf-8")) if cfg_path.is_file() else {}
    cfg["id"] = slug
    cfg["title"] = title
    cfg.setdefault("version", "0.1.0")
    cfg.setdefault("entry", "index.html")
    cfg.setdefault("dimension", "3d" if "3d" in template or "babylon" in template else "2d")
    cfg.setdefault("engine", template.split("-")[0])
    cfg.setdefault("profile", "mobile-first" if "mobile" in template else "balanced")
    cfg_path.write_text(json.dumps(cfg, indent=2) + "\n", encoding="utf-8")

    files = sorted(str(p.relative_to(dest)) for p in dest.rglob("*") if p.is_file())
    return {"created": True, "slug": slug, "title": title, "template": template, "output": str(dest), "files": files}


def main() -> int:
    p = argparse.ArgumentParser(description="Create a new game project from a template")
    p.add_argument("template", help="Template folder name under templates/games/")
    p.add_argument("output", help="Destination directory")
    p.add_argument("--slug", required=True, help="Kebab-case game identifier")
    p.add_argument("--title", required=True, help="Human-readable game title")
    p.add_argument("--force", action="store_true")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    try:
        res = create_project(args.template, args.slug, args.title, Path(args.output), args.force)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"Created {res['slug']} from {res['template']} at {res['output']} ({len(res['files'])} files)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
