---
name: gameforge-research-maintenance
description: "Keep GameForge's research registry, engine compatibility notes, API guidance, and review dates accurate and up to date. Use when working on update research, stale documentation, source freshness, check deprecated APIs."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "L"
---

# GameForge Research Maintenance

## Purpose
Keep GameForge's research registry, engine compatibility notes, API guidance, and review dates accurate and up to date.

## Activation Conditions
Activate this specialist when the task involves:
- update research
- stale documentation
- source freshness
- check deprecated APIs
- review sources

## When Not to Activate
Do not load this skill for:
- arcade jump height
- sprite atlas padding
- ZIP root check

## Required Inputs
docs/research/sources.json, review policy intervals, official upstream release notes.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/skill-authoring-standard.md` rules before making version-dependent changes. Review `docs/research/research-methodology.md` for baseline context.

## Decision Rules
Preserve research history in research-changelog.md and cite dated primary sources; never rewrite old facts silently or fabricate live checks.

## Step-by-Step Workflow
1. Run scripts/check_source_freshness.py to flag overdue source entries.
2. Review official vendor docs/decisions for changed specs, deprecations, or breaking engine updates.
3. Record verified updates with new reviewed_on and next_review dates in sources.json.
4. Flag deprecated APIs in docs/research/deprecated-apis.md and create ADR if architecture shifts.
5. Re-run repository link and skill validation.

## Tool Selection
Use repository tooling where available: docs/research/sources.json, config/research-policy.json, scripts/check_source_freshness.py.

## Practical Example
```bash
# Check docs/research/sources.json for expired review dates and schema compliance
python3 scripts/check_source_freshness.py
python3 scripts/validate_schemas.py
```


## Required Outputs
Freshness report, updated sources.json, research-changelog entry, deprecation notices.

## Verification
Confirm all source records conform to schemas/research-source.schema.json and link properly.

## Failure Handling
If external web access is unavailable during a check, keep old date and mark refresh NOT VERIFIED.

## Security and Safety
Validate external inputs/configs scoped to `gameforge-research-maintenance` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `gameforge-skill-authoring`
- `browser-game-engine-selector`
- `browser-compatibility-testing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/skill-authoring-standard.md)
- [Research reference](../../../docs/research/research-methodology.md)
- [Release gates](../../../standards/game-release-checklist.md)
