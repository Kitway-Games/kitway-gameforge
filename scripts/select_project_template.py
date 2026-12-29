#!/usr/bin/env python3
"""Select the most appropriate Kitway GameForge game template for given constraints."""
from pathlib import Path
import argparse
import json
import sys

ROOT = Path(__file__).resolve().parents[1]
TEMPLATES_DIR = ROOT / "templates" / "games"

RULES = [
    ("driving", "3d", "babylon-driving-simulator"),
    ("parking", "3d", "babylon-parking-simulator"),
    ("open-world", "3d", "babylon-world-streaming"),
    ("streaming", "3d", "babylon-world-streaming"),
    ("platformer", "2d", "phaser-platformer"),
    ("tilemap", "2d", "phaser-tilemap"),
    ("puzzle", "2d", "canvas-puzzle"),
    ("arcade", "2d", "canvas-arcade"),
    ("sprite", "2d", "pixijs-sprite-game"),
    ("swarm", "2d", "pixijs-sprite-game"),
]

ENGINE_DEFAULTS = {
    "canvas": "canvas-arcade",
    "phaser": "phaser-platformer",
    "pixijs": "pixijs-sprite-game",
    "babylon": "babylon-minimal-3d",
    "threejs": "threejs-3d",
    "playcanvas": "playcanvas-3d",
}


def select_template(genre: str, dimension: str, engine: str | None, mobile_first: bool) -> dict:
    available = sorted(d.name for d in TEMPLATES_DIR.iterdir() if d.is_dir())
    g = genre.lower().strip()
    d = dimension.lower().strip()
    e = engine.lower().strip() if engine else None

    chosen = None
    reason = ""

    if mobile_first and d == "3d" and g in ("runner", "endless", "arcade", "general", ""):
        chosen = "mobile-first-3d"
        reason = "Mobile-first 3D profile prioritizes clamped DPR and large touch controls."
    else:
        for keyword, dim, tpl in RULES:
            if keyword in g and (dim == d or not d):
                chosen = tpl
                reason = f"Matched genre '{keyword}' with dimension '{dim}'."
                break
        if not chosen and e and e in ENGINE_DEFAULTS:
            chosen = ENGINE_DEFAULTS[e]
            reason = f"Matched requested engine '{e}'."
        if not chosen:
            chosen = "mobile-first-3d" if (d == "3d" and mobile_first) else ("babylon-minimal-3d" if d == "3d" else "canvas-arcade")
            reason = f"Defaulted by dimension '{d or '2d'}' and mobile_first={mobile_first}."

    if chosen not in available:
        raise ValueError(f"Selected template '{chosen}' is missing from {TEMPLATES_DIR}")

    meta_path = TEMPLATES_DIR / chosen / "game.config.json"
    meta = json.loads(meta_path.read_text(encoding="utf-8")) if meta_path.is_file() else {}
    return {
        "template": chosen,
        "path": str((TEMPLATES_DIR / chosen).relative_to(ROOT)),
        "reason": reason,
        "config": meta,
        "available_templates": available,
    }


def main() -> int:
    p = argparse.ArgumentParser(description="Select a Kitway GameForge game template")
    p.add_argument("--genre", default="arcade", help="Genre keyword (driving, parking, streaming, platformer, tilemap, puzzle, arcade, sprite, runner)")
    p.add_argument("--dimension", choices=["2d", "2.5d", "3d"], default="2d")
    p.add_argument("--engine", default=None, help="Optional engine preference (canvas, phaser, pixijs, babylon, threejs, playcanvas)")
    p.add_argument("--mobile-first", action="store_true")
    p.add_argument("--json", action="store_true")
    args = p.parse_args()

    res = select_template(args.genre, args.dimension, args.engine, args.mobile_first)
    if args.json:
        print(json.dumps(res, indent=2))
    else:
        print(f"Template: {res['template']} ({res['path']})")
        print(f"Reason: {res['reason']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
