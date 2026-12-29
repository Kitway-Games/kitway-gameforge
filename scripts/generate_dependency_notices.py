#!/usr/bin/env python3
"""Generate a third-party dependency notice summary from package.json and repository assets."""
from pathlib import Path
import argparse
import json
import sys


def generate_notices(root: Path) -> str:
    lines = ["# Third-Party Dependency Notices", ""]
    pkg = root / "package.json"
    if pkg.is_file():
        data = json.loads(pkg.read_text(encoding="utf-8"))
        lines.append("## npm Dependencies (package.json)")
        for section in ("dependencies", "devDependencies"):
            deps = data.get(section, {})
            if deps:
                lines.append(f"\n### {section}")
                for name, version in sorted(deps.items()):
                    lines.append(f"- `{name}`: `{version}`")
    else:
        lines.append("No package.json present in target directory.")

    manifest = root / "asset-manifest.json"
    if manifest.is_file():
        mdata = json.loads(manifest.read_text(encoding="utf-8"))
        lines.append("\n## Declared Assets (asset-manifest.json)")
        for item in mdata.get("assets", []):
            lines.append(f"- `{item.get('path')}` — {item.get('creator')} ({item.get('license')})")
    lines.append("")
    return "\n".join(lines)


def main() -> int:
    p = argparse.ArgumentParser(description="Generate Markdown third-party notices")
    p.add_argument("folder", nargs="?", default=".")
    p.add_argument("--out", default=None)
    args = p.parse_args()

    try:
        md = generate_notices(Path(args.folder))
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1

    if args.out:
        out = Path(args.out)
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(md, encoding="utf-8")
        print(f"Wrote {out}")
    else:
        print(md, end="")
    return 0


if __name__ == "__main__":
    sys.exit(main())
