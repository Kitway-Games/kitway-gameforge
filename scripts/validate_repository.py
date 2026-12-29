#!/usr/bin/env python3
"""Run comprehensive local static repository validation and Python unit tests."""
from pathlib import Path
import json
import re
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
from validate_skills import check_links
from check_skill_coverage import coverage
from check_source_freshness import check as check_sources

EXCLUDED = {".git", ".venv", "venv", "node_modules", "dist", "reports", "__pycache__", ".claude", "test-results", ".playwright-cli", ".tmp_build", "public"}

def validate_static() -> list[str]:
    errors = coverage()
    # Check sources registry
    errors.extend(check_sources())

    # Required top-level dirs and files
    for req in [
        "README.md", "AGENTS.md", "LICENSE", "VERSION", "CHANGELOG.md",
        "CONTRIBUTING.md", "CODE_OF_CONDUCT.md", "SECURITY.md", "THIRD_PARTY_NOTICES.md",
        "pyproject.toml", ".gitignore", ".editorconfig", ".gitattributes",
        ".agents/skills", ".github/workflows", "config", "schemas",
        "standards", "knowledge/engines", "blueprints", "modules",
        "templates/games", "benchmarks", "platforms/kitway", "platforms/cloudflare",
        "integrations", "scripts", "tests", "evals", "prompts", "docs"
    ]:
        if not (ROOT / req).exists():
            errors.append(f"Missing required path: {req}")

    # Check counts
    standards_count = len(list((ROOT / "standards").glob("*.md")))
    if standards_count < 30:
        errors.append(f"Expected >=30 standards, found {standards_count}")
    blueprints_count = len(list((ROOT / "blueprints").rglob("*.md")))
    if blueprints_count < 30:
        errors.append(f"Expected >=30 blueprints, found {blueprints_count}")
    engines_count = len([d for d in (ROOT / "knowledge" / "engines").iterdir() if d.is_dir()])
    if engines_count != 10:
        errors.append(f"Expected 10 engine packs, found {engines_count}")
    templates_count = len([d for d in (ROOT / "templates" / "games").iterdir() if d.is_dir()])
    if templates_count != 12:
        errors.append(f"Expected 12 game templates, found {templates_count}")
    benchmarks_count = len([d for d in (ROOT / "benchmarks").iterdir() if d.is_dir()])
    if benchmarks_count != 12:
        errors.append(f"Expected 12 benchmarks, found {benchmarks_count}")

    # JSON, secret, symlink, and Markdown link hygiene
    for path in sorted(ROOT.rglob("*")):
        rel = path.relative_to(ROOT)
        if any(part in EXCLUDED for part in rel.parts):
            continue
        if path.is_symlink():
            errors.append(f"Unexpected symlink: {rel}")
            continue
        if not path.is_file():
            continue
        if (path.name == ".env" or (path.name.startswith(".env.") and path.name != ".env.example")) or path.suffix.lower() in {".pem", ".key", ".p12", ".pfx"}:
            errors.append(f"Potential secret file committed: {rel}")
        if path.suffix == ".json":
            try:
                json.loads(path.read_text(encoding="utf-8"))
            except Exception as exc:
                errors.append(f"Invalid JSON {rel}: {exc}")
        if path.suffix == ".md":
            errors.extend(check_links(path, ROOT))
        if path.suffix in {".py", ".js", ".mjs", ".ts", ".tsx", ".json", ".md", ".yml", ".yaml"}:
            txt = path.read_text(encoding="utf-8")
            if re.search(r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----", txt):
                errors.append(f"Private key marker detected in {rel}")
    return errors

def main() -> int:
    errors = validate_static()
    if errors:
        for e in errors[:40]:
            print("FAIL:", e)
        if len(errors) > 40:
            print(f"... and {len(errors) - 40} more errors")
    else:
        skills_count = len([d for d in (ROOT / ".agents" / "skills").iterdir() if d.is_dir()])
        evals_count = sum(len(list((ROOT / "evals" / f).glob("*.json"))) for f in ("scenarios", "negative-triggers", "multi-skill"))
        print(f"PASS: static repository checks ({skills_count} skills, 30 standards, 10 engines, 30 blueprints, 12 templates, 12 benchmarks, {evals_count} evals, JSON, links, secrets)")

    comp = subprocess.run([sys.executable, "-m", "compileall", "-q", "scripts", "tests", "tools", "benchmarks"], cwd=ROOT)
    print("PASS: Python compileall" if comp.returncode == 0 else "FAIL: Python compileall")

    unit = subprocess.run([sys.executable, "-m", "unittest", "discover", "-s", "tests", "-v"], cwd=ROOT)
    print("PASS: Python unit tests" if unit.returncode == 0 else "FAIL: Python unit tests")
    print("INFO: Physical mobile devices, remote GitHub Actions, and live LLM behavioral evals remain NOT VERIFIED.")
    return 1 if (errors or comp.returncode or unit.returncode) else 0

if __name__ == "__main__":
    sys.exit(main())
