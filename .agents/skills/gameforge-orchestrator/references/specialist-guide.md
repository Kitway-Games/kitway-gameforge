# GameForge Orchestrator — Technical Reference

## Minimal-Skill Routing Discipline
- Load **only** the 2–4 specialists matching the immediate task (never dump all 70 skills into context at once!).
- Resolve dependencies in order: `architecture/concept -> core simulation -> template/assets -> profiling -> optimization -> QA/release`.
- Enforce explicit verification gates (`validate_repository.py`, unit tests, honest `NOT VERIFIED` labels) before summarizing completion.
