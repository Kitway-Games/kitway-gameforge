# Contributing to Kitway GameForge

Contributions are welcome once reviewed against the repository's quality,
licensing, and evidence standards.

## Workflow

1. Open a focused issue or draft proposal describing the change.
2. Work on a feature branch from `main`.
3. Keep canonical skill identifiers stable unless a migration guide is included.
4. Keep `SKILL.md` concise and place deep technical detail inside `references/`.
5. Avoid repeating generic boilerplate across skills; link to shared `standards/`.
6. Add or update matching evaluation scenarios (positive, negative, edge-case) when modifying skills.
7. Add unit tests for any change to `modules/` or `scripts/`.
8. Record honest verification results — mark unexecuted checks `NOT VERIFIED`.

## Required Checks Before Opening a PR

- `python3 -m compileall -q scripts tests tools benchmarks`
- `python3 scripts/validate_skills.py`
- `python3 scripts/check_skill_coverage.py`
- `python3 scripts/validate_repository.py`
- `python3 -m unittest discover -s tests -v`
- `npx --yes tsx --test` on modified TypeScript modules

## Prohibitions

- No secrets, API keys, credentials, or private user data.
- No unlicensed third-party assets, copied vendor docs, or trademarked game content.
- No fabricated FPS, memory, or benchmark measurements.
- No automated publishing or production infrastructure changes.
