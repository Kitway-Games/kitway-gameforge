# Kitway GameForge Evaluation Suite

- **70 positive-trigger scenarios** (`evals/scenarios/*-positive.json`)
- **70 negative-trigger scenarios** (`evals/negative-triggers/*-negative.json`)
- **70 edge-case scenarios** (`evals/scenarios/*-edge.json`)
- **14 multi-skill workflow scenarios** (`evals/multi-skill/GF-M*.json`)
- **Total:** 224 structured evaluation scenarios

## Important Distinction
Structural validation and deterministic routing checks (`scripts/evaluate_routing.py`) do **not** evaluate live LLM intelligence. Live A/B model evaluation (with vs. without GameForge skills) requires an authorized model run and is marked `NOT VERIFIED` until executed.
