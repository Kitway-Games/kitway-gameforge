# Open Agent Skills Standard

Research date: 2026-12-29

## Verified Requirements
- Each skill lives in its own directory containing `SKILL.md`.
- `SKILL.md` starts with YAML frontmatter containing required `name` and `description`.
- `name`: lowercase alphanumeric + single hyphens, <= 64 chars, matches parent directory name.
- `description`: non-empty, <= 1024 chars, describes both purpose and activation triggers.
- Optional fields: `license`, `compatibility` (<= 500 chars), `metadata` (string-to-string map), `allowed-tools`.
- Supporting files live under `references/`, `scripts/`, `assets/`, `examples/`, or `evals/`.
- Progressive disclosure: discovery reads frontmatter first; full instructions and references load only when activated.

## Evaluation Separation
Structural validation (YAML/schema/links) is distinct from behavioral evaluation (prompt routing, generated code, gameplay tests, human review).

## GameForge Extension
`config/skills-registry.json` adds machine-readable routing metadata without replacing standard `SKILL.md` frontmatter.
