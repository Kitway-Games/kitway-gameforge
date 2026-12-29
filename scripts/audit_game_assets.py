#!/usr/bin/env python3
"""Read-only game build/asset inventory with GLB 2.0 header/JSON inspection and path checks."""
from collections import Counter
from pathlib import Path
from urllib.parse import unquote, urlsplit
import argparse
import json
import re
import struct
import sys

IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp", ".avif", ".svg", ".ktx2"}
AUDIO_EXT = {".mp3", ".wav", ".ogg", ".m4a", ".opus", ".aac"}

def inspect_glb(path: Path) -> dict:
    size = path.stat().st_size
    with path.open("rb") as f:
        header = f.read(12)
        if len(header) != 12:
            raise ValueError("Truncated GLB header")
        magic, version, total = struct.unpack("<4sII", header)
        if magic != b"glTF" or version != 2 or total != size:
            raise ValueError("Invalid GLB 2.0 magic, version, or declared byte length")
        chunk_hdr = f.read(8)
        if len(chunk_hdr) != 8:
            raise ValueError("Missing GLB JSON chunk header")
        chunk_len, chunk_type = struct.unpack("<II", chunk_hdr)
        if chunk_type != 0x4E4F534A or chunk_len > size - 20 or chunk_len > 32_000_000:
            raise ValueError("Invalid or oversized GLB JSON chunk")
        return json.loads(f.read(chunk_len).decode("utf-8"))

def summarize_model(data: dict) -> dict:
    if not isinstance(data, dict):
        raise ValueError("Model JSON must be an object")
    out = {}
    for key in ("nodes", "meshes", "materials", "textures", "animations", "images", "buffers"):
        val = data.get(key, [])
        if not isinstance(val, list):
            raise ValueError(f"Invalid {key} list")
        out[key] = len(val)
    out["extensionsUsed"] = data.get("extensionsUsed", [])
    return out

def audit(folder: str | Path, limit: int = 5 * 1024 * 1024) -> dict:
    root = Path(folder).resolve()
    if not root.is_dir():
        raise ValueError(f"Directory not found: {root}")
    if limit <= 0:
        raise ValueError("Size limit must be positive")
    files, missing, external, errors, models = [], [], [], [], {}
    totals, groups = Counter(), Counter()

    def check_ref(src_path: Path, url: str) -> None:
        if not isinstance(url, str) or not url or url.startswith(("#", "data:")):
            return
        parsed = urlsplit(url)
        label = f"{src_path.relative_to(root).as_posix()} -> {url[:200]}"
        if parsed.scheme or parsed.netloc:
            external.append(label)
            return
        raw = unquote(parsed.path)
        if not raw:
            return
        if raw.startswith(("/", "\\")):
            missing.append(f"{label} [non-portable absolute path]")
            return
        dest = (src_path.parent / raw).resolve()
        if not dest.is_relative_to(root) or not dest.is_file():
            missing.append(label)

    for path in sorted(root.rglob("*")):
        if path.is_symlink():
            errors.append(f"Symlink skipped: {path.relative_to(root).as_posix()}")
            continue
        if not path.is_file():
            continue
        rel = path.relative_to(root).as_posix()
        ext = path.suffix.lower()
        sz = path.stat().st_size
        totals[ext or "(none)"] += sz
        grp = ("images" if ext in IMAGE_EXT else
               "audio" if ext in AUDIO_EXT else
               {".json": "json", ".js": "javascript", ".mjs": "javascript", ".css": "css", ".glb": "models", ".gltf": "models"}.get(ext, "other"))
        groups[grp] += sz
        files.append({"path": rel, "bytes": sz})
        try:
            if ext in (".glb", ".gltf"):
                data = inspect_glb(path) if ext == ".glb" else json.loads(path.read_text(encoding="utf-8"))
                models[rel] = summarize_model(data)
                for key in ("buffers", "images"):
                    for item in data.get(key, []):
                        check_ref(path, item.get("uri", ""))
            if ext in (".html", ".css") and sz <= 4_000_000:
                text = path.read_text(encoding="utf-8")
                for url in re.findall(r"""(?:src|href)\s*=\s*["']([^"']+)["']""", text, re.I):
                    check_ref(path, url)
                for url in re.findall(r"""url\(\s*["']?([^"')\s]+)""", text, re.I):
                    check_ref(path, url)
        except Exception as exc:
            errors.append(f"{rel}: {exc}")

    files.sort(key=lambda x: x["bytes"], reverse=True)
    return {
        "total_bytes": sum(totals.values()),
        "file_count": len(files),
        "files": files,
        "largest": files[:20],
        "by_extension": dict(totals),
        "by_category": dict(groups),
        "oversized": [x for x in files if x["bytes"] > limit],
        "missing": missing,
        "external": external,
        "models": models,
        "errors": errors,
        "limitations": [
            "GLB header and JSON metadata inventory only; vertex geometry is not validated.",
            "Static HTML, CSS, and glTF URI scan only; dynamic JS imports require browser testing."
        ]
    }

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("folder")
    p.add_argument("--limit", type=int, default=5 * 1024 * 1024)
    p.add_argument("--strict", action="store_true", help="Exit non-zero on external URLs too")
    a = p.parse_args()
    try:
        res = audit(a.folder, a.limit)
        print(json.dumps(res, indent=2))
        bad = bool(res["errors"] or res["missing"] or (a.strict and res["external"]))
        sys.exit(1 if bad else 0)
    except Exception as exc:
        p.error(str(exc))
