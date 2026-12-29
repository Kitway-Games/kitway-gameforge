# Kitway GameForge Agent Instructions

Start with `gameforge-orchestrator` for new browser games or multi-stage tasks.
`.agents/skills/` is the canonical collection of 70 specialist Agent Skills.

## Core Operating Rules

1. **Progressive Disclosure**: Load only the specialist skills relevant to the current task stage. Never load all 70 skills at once.
2. **Evidence First**: Measure baseline performance before optimizing. Never claim FPS, load time, memory, or mobile compatibility without observed evidence.
3. **Engine Independence**: Select the simplest engine that meets project requirements (Canvas, Phaser, PixiJS, Babylon.js, PlayCanvas, Three.js, or justified web export).
4. **Standards Compliance**: Consult the relevant `standards/*.md` rules before implementing architecture, physics, rendering, security, or packaging changes.
5. **Originality & Licensing**: Never copy proprietary game assets, code, trademarks, or music. Record asset provenance in manifests.
6. **Least Privilege & Safe Operations**: Never expose secrets, never auto-deploy, and never modify live Kitway infrastructure or R2 buckets without explicit authorization.
7. **Honest Reporting**: Classify checks as `PASS`, `FAIL`, `NOT VERIFIED`, or `NOT APPLICABLE — WITH JUSTIFICATION`.

## Local Validation Commands

```bash
python3 -m compileall -q scripts tests tools benchmarks
python3 scripts/validate_skills.py
python3 scripts/check_skill_coverage.py
python3 scripts/validate_repository.py
python3 -m unittest discover -s tests -v
npx --yes tsx --test modules/**/*.test.ts
```

## Key Paths

- Canonical skills: `.agents/skills/`
- Machine-readable routing & config: `config/`
- JSON Schemas: `schemas/`
- Engineering standards: `standards/`
- Engine knowledge packs: `knowledge/engines/`
- Genre blueprints: `blueprints/`
- Reusable TypeScript modules: `modules/`
- Starter templates: `templates/games/`
- Benchmark laboratories: `benchmarks/`
- Evaluation suite: `evals/`
- Kitway & Cloudflare platform docs: `platforms/`
- Prompt playbooks & push order: `prompts/`
