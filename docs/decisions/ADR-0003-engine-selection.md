# ADR-0003: Evidence-Based Multi-Engine Selection

- **Status:** Accepted
- **Date:** 2026-12-29

## Context & Decision
Canvas, Phaser, PixiJS, Babylon.js, PlayCanvas, Three.js, Defold, Cocos, Godot, and Unity each fit different constraints.

## Alternatives Considered
Mandate one engine (e.g., Babylon.js or Phaser) for every game.

## Consequences & Verification
Requires engine-specific knowledge packs and templates.
Verify compliance through `scripts/validate_repository.py`, `config/release-gates.json`, and periodic reviews per `config/research-policy.json`.
