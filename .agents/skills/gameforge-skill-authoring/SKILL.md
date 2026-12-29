---
name: gameforge-skill-authoring
description: "Author, review, validate, evaluate, and deprecate canonical Kitway GameForge Agent Skills compliant with the open spec. Use when working on create skill, edit skill, update SKILL.md, invalid skill metadata."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "L"
---

# GameForge Skill Authoring

## Purpose
Author, review, validate, evaluate, and deprecate canonical Kitway GameForge Agent Skills compliant with the open spec.

## Activation Conditions
Activate this specialist when the task involves:
- create skill
- edit skill
- update SKILL.md
- invalid skill metadata
- author Agent Skill
- deprecate skill

## When Not to Activate
Do not load this skill for:
- build 2D puzzle
- vehicle steering
- R2 caching

## Required Inputs
Skill purpose, distinct scope (check overlap with existing 70), spec rules, standards links.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/skill-authoring-standard.md` rules before making version-dependent changes. Review `docs/research/agent-skills-standard.md` for baseline context.

## Decision Rules
Keep SKILL.md concise and actionable; move deep reference material to references/. Never add fluff skills duplicating an existing specialist.

## Step-by-Step Workflow
1. Verify proposed skill does not overlap existing canonical IDs in config/skills-registry.json.
2. Author valid YAML frontmatter (name matches dir, <=64 chars, clear description <=1024 chars).
3. Include distinct inputs, decision rules, concrete workflow, tools, failure handling, and verification.
4. Create positive, negative, and edge-case eval scenarios under evals/.
5. Run validate_skills.py, check_skill_coverage.py, and validate_repository.py.

## Tool Selection
Use repository tooling where available: standards/skill-authoring-standard.md, scripts/validate_skills.py, docs/research/agent-skills-standard.md.

## Practical Example
```bash
# Run all skill quality gates after creating or modifying any SKILL.md
python3 scripts/validate_skills.py
python3 scripts/validate_frontmatter.py
python3 scripts/validate_registry.py
python3 scripts/validate_references.py
```


## Required Outputs
Canonical skill dir, specialist guide, registry entry, 3 eval scenarios, passing validation.

## Verification
Ensure frontmatter parses cleanly, all relative links resolve, and zero unfinished marker tokens remain.

## Failure Handling
Reject skills that repeat generic instructions or break existing cross-skill references.

## Security and Safety
Validate external inputs/configs scoped to `gameforge-skill-authoring` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `gameforge-orchestrator`
- `gameforge-research-maintenance`
- `game-qa-testing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/skill-authoring-standard.md)
- [Research reference](../../../docs/research/agent-skills-standard.md)
- [Release gates](../../../standards/game-release-checklist.md)
