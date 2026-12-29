# Manual Model Evaluation Guide

1. Freeze repository revision and select identical model/temperature settings.
2. Run each selected scenario in a clean workspace **without** GameForge, then **with** GameForge.
3. Record selected skills, created files, executed commands, errors, and time.
4. Pass the routing JSON to `python3 scripts/evaluate_routing.py <actual.json>`.
5. Score resulting code and gameplay manually using `evals/rubrics/human-review.md`.
6. Never publish unverified results as automated passes.
