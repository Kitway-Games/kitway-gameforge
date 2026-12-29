#!/usr/bin/env python3
"""Validate canonical Agent Skills metadata, frontmatter, required headings, and local links.
Works zero-dependency on Python 3.10+ and automatically uses PyYAML when installed.
"""
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
BASE = ROOT / ".agents" / "skills"
EXPECTED = json.loads((ROOT / "scripts" / "inventory.json").read_text(encoding="utf-8"))
NAME_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
ALLOWED_FIELDS = {"name", "description", "license", "compatibility", "metadata", "allowed-tools"}
REQUIRED_HEADINGS = [
    "Required Inputs", "Step-by-Step Workflow", "Decision Rules",
    "Required Outputs", "Verification", "Failure Handling",
    "Security and Safety", "Supporting References"
]

def _parse_frontmatter_stdlib(raw: str) -> dict:
    """Strict minimal YAML frontmatter subset parser with duplicate-key detection."""
    result = {}
    current_map_key = None
    for line in raw.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if line.startswith(("  ", "\t")):
            if current_map_key is None or not isinstance(result.get(current_map_key), dict):
                raise ValueError(f"Unexpected indentation: {line!r}")
            sub = line.strip()
            if ":" not in sub:
                raise ValueError(f"Invalid nested mapping entry: {line!r}")
            k, v = sub.split(":", 1)
            k = k.strip()
            v = v.strip()
            if k in result[current_map_key]:
                raise ValueError(f"Duplicate nested YAML key: {k}")
            result[current_map_key][k] = _unquote(v)
            continue
        if ":" not in line:
            raise ValueError(f"Invalid YAML line: {line!r}")
        k, v = line.split(":", 1)
        k = k.strip()
        v = v.strip()
        if k in result:
            raise ValueError(f"Duplicate YAML key: {k}")
        if v == "":
            result[k] = {}
            current_map_key = k
        else:
            result[k] = _unquote(v)
            current_map_key = None
    return result

def _unquote(v: str) -> str:
    if (v.startswith('"') and v.endswith('"')) or (v.startswith("'") and v.endswith("'")):
        if v.startswith('"'):
            return json.loads(v)
        return v[1:-1]
    return v

def parse_frontmatter(raw: str) -> dict:
    try:
        import yaml  # type: ignore
        class UniqueLoader(yaml.SafeLoader):
            pass
        def mapping(loader, node, deep=False):
            out = {}
            for key, value in node.value:
                k = loader.construct_object(key, deep=deep)
                if k in out:
                    raise ValueError(f"Duplicate YAML key: {k}")
                out[k] = loader.construct_object(value, deep=deep)
            return out
        UniqueLoader.add_constructor(yaml.resolver.BaseResolver.DEFAULT_MAPPING_TAG, mapping)
        data = yaml.load(raw, Loader=UniqueLoader)
        if not isinstance(data, dict):
            raise ValueError("Frontmatter must be a mapping")
        return data
    except ModuleNotFoundError:
        return _parse_frontmatter_stdlib(raw)

def check_links(path: Path, root: Path = ROOT) -> list[str]:
    errors = []
    text = path.read_text(encoding="utf-8")
    # Strip fenced code blocks to avoid checking placeholder code syntax as links
    stripped = re.sub(r"```.*?```", "", text, flags=re.S)
    for target in re.findall(r"\[[^\]]*\]\(([^)\s]+)\)", stripped):
        if target.startswith(("http:", "https:", "mailto:", "#")):
            continue
        clean = target.split("#", 1)[0]
        if not clean:
            continue
        dest = (path.parent / clean).resolve()
        if not dest.is_relative_to(root.resolve()) or not dest.exists():
            errors.append(f"{path.relative_to(root) if path.is_relative_to(root) else path}: broken or unsafe link -> {target}")
    return errors

def check_skill(path: Path, root: Path = ROOT) -> tuple[str | None, list[str]]:
    errors = []
    text = path.read_text(encoding="utf-8")
    match = re.match(r"\A---\n(.*?)\n---\n(.+)\Z", text, re.S)
    if not match:
        return None, [f"{path}: invalid or missing YAML frontmatter"]
    try:
        data = parse_frontmatter(match.group(1))
    except Exception as exc:
        return None, [f"{path}: frontmatter error: {exc}"]
    name = data.get("name")
    desc = data.get("description")
    if not isinstance(name, str) or not NAME_RE.fullmatch(name) or len(name) > 64:
        errors.append(f"{path}: invalid skill name {name!r}")
    if name != path.parent.name:
        errors.append(f"{path}: name {name!r} does not match folder {path.parent.name!r}")
    if not isinstance(desc, str) or not desc.strip() or len(desc) > 1024:
        errors.append(f"{path}: invalid description")
    unexpected = set(data.keys()) - ALLOWED_FIELDS
    if unexpected:
        errors.append(f"{path}: unexpected frontmatter fields {sorted(unexpected)}")
    comp = data.get("compatibility", "")
    if not isinstance(comp, str) or len(comp) > 500:
        errors.append(f"{path}: invalid compatibility field")
    for k in ("license", "allowed-tools"):
        if k in data and not isinstance(data[k], str):
            errors.append(f"{path}: {k} must be a string")
    meta = data.get("metadata", {})
    if not isinstance(meta, dict) or not all(isinstance(k, str) and isinstance(v, str) for k, v in meta.items()):
        errors.append(f"{path}: metadata must map strings to strings")
    body = match.group(2)
    for heading in REQUIRED_HEADINGS:
        if f"## {heading}" not in body:
            errors.append(f"{path}: missing heading '## {heading}'")
    if re.search(r"\b(?:TODO|FIXME|TBD|PLACEHOLDER)\b", body, re.I):
        errors.append(f"{path}: contains unfinished placeholder token")
    errors.extend(check_links(path, root))
    return name if isinstance(name, str) else None, errors

def validate() -> list[str]:
    errors = []
    seen = set()
    if not BASE.is_dir():
        return [f"Missing skills directory: {BASE}"]
    actual = {p.name for p in BASE.iterdir() if p.is_dir()}
    expected_set = set(EXPECTED)
    if actual != expected_set:
        missing = sorted(expected_set - actual)
        extra = sorted(actual - expected_set)
        errors.append(f"Skill inventory mismatch (missing={missing}, extra={extra})")
    for folder in sorted(BASE.iterdir()):
        if folder.is_symlink() or not folder.is_dir():
            errors.append(f"Unexpected entry in skills dir: {folder.name}")
            continue
        skill_md = folder / "SKILL.md"
        if not skill_md.is_file():
            errors.append(f"Missing SKILL.md: {folder.name}")
            continue
        name, issues = check_skill(skill_md)
        errors.extend(issues)
        if name in seen:
            errors.append(f"Duplicate canonical skill name: {name}")
        if name:
            seen.add(name)
        for item in folder.rglob("*"):
            if item.is_symlink():
                errors.append(f"Unexpected symlink: {item}")
            elif item.is_file() and item.stat().st_size == 0:
                errors.append(f"Empty file inside skill dir: {item}")
    return errors

if __name__ == "__main__":
    issues = validate()
    if issues:
        print("\n".join(f"FAIL: {e}" for e in issues))
        sys.exit(1)
    print(f"PASS: {len(EXPECTED)} canonical skills validated cleanly")
