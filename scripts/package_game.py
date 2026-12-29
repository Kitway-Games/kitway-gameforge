#!/usr/bin/env python3
"""Create a safe portable ZIP archive from a standalone HTML5 game build."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import argparse
import hashlib
import json
import sys

sys.path.insert(0, str(Path(__file__).resolve().parent))
from audit_game_assets import audit

FORBIDDEN_EXT = {".pem", ".key", ".p12", ".pfx", ".env", ".map", ".zip", ".blend", ".psd"}

def package(build_dir: str | Path, out_zip: str | Path) -> dict:
    root = Path(build_dir).resolve()
    dest = Path(out_zip).resolve()
    if dest.suffix.lower() != ".zip" or dest.is_relative_to(root):
        raise ValueError("Output must be a .zip file outside the build directory")
    if not (root / "index.html").is_file():
        raise ValueError("index.html must exist at build root")
    report = audit(root)
    if report["errors"] or report["missing"] or report["external"]:
        raise ValueError(f"Audit failed (errors={len(report['errors'])}, missing={len(report['missing'])}, external={len(report['external'])})")
    entries = []
    for item in report["files"]:
        rel = Path(item["path"])
        if any(part.startswith(".") for part in rel.parts) or rel.suffix.lower() in FORBIDDEN_EXT:
            raise ValueError(f"Forbidden file in build: {rel.as_posix()}")
        if ".." in rel.parts or rel.is_absolute():
            raise ValueError(f"Unsafe archive path: {rel}")
        entries.append(item["path"])
    dest.parent.mkdir(parents=True, exist_ok=True)
    sha_map = {}
    with ZipFile(dest, "x", ZIP_DEFLATED) as zf:
        for name in entries:
            full = root / name
            zf.write(full, name)
            sha_map[name] = hashlib.sha256(full.read_bytes()).hexdigest()
    return {"zip": str(dest), "files": len(entries), "sha256": sha_map}

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("build")
    p.add_argument("output")
    a = p.parse_args()
    try:
        res = package(a.build, a.output)
        print(json.dumps({"zip": res["zip"], "file_count": res["files"], "note": "Extract and test over nested HTTP path."}, indent=2))
    except Exception as exc:
        p.error(str(exc))
