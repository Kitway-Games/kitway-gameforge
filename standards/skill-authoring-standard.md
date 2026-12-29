# Standard: Skill Authoring Standard

**Status:** Active (`0.1.0`) | **Date:** 2026-12-29

## Purpose & Applicability
Keep canonical Agent Skills focused, non-repetitive, and verifiable. Applies across all Kitway GameForge projects unless marked `NOT APPLICABLE` with written justification.

## Normative Requirements
- **MUST:** Follow Agent Skills YAML frontmatter spec (`name` matches folder, <=64 chars, clear `description` <=1024 chars).
- **SHOULD:** Pair concise `SKILL.md` with distinct `references/specialist-guide.md` and 3 eval scenarios (positive, negative, edge).
- **MAY:** Deprecate obsolete skills via migration notes rather than silent deletion.
- **NOT VERIFIED:** Required when supporting runtime/device/legal evidence has not yet been collected.
- **NOT APPLICABLE:** Allowed only when documented (e.g., vehicle physics rules for a 2D word puzzle).

## Verification Method
Cross-check via `scripts/validate_repository.py`, applicable unit/browser tests, and `config/release-gates.json` during final audit.

## Acceptance Criteria
Zero unwaived `MUST` violations; all unexecuted checks honestly disclosed as `NOT VERIFIED`.
