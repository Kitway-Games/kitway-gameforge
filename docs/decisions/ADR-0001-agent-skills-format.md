# ADR-0001: Adopt Open Agent Skills Format in .agents/skills/

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Standardized SKILL.md YAML frontmatter + references/ enables portability across Codex, Gemini CLI, GitHub Copilot, and adapters for Claude Code and ChatGPT.

## Alternatives Considered
Use monolithic single prompt file or proprietary JSON-only format.

## Consequences & Verification
Keeps skills human-readable, diffable, and progressively disclosed.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
