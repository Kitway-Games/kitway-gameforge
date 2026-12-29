# Reusable TypeScript Game Modules

Engine-neutral, strict TypeScript building blocks shared across Kitway GameForge projects.
Import only the modules a game needs — never bundle the entire folder blindly.

## Run Unit Tests
```bash
npx --yes tsx --test modules/core/core.test.ts modules/physics/spatial.test.ts modules/persistence/save.test.ts modules/rendering/quality.test.ts modules/localization/locale.test.ts
```
