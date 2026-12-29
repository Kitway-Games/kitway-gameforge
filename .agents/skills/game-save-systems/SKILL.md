---
name: game-save-systems
description: "Build resilient, versioned local/IndexedDB persistence with schema validation, migrations, and storage-denial fallback. Use when working on save game, localStorage, IndexedDB, save migration."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "E"
---

# Game Save Systems & Persistence

## Purpose
Build resilient, versioned local/IndexedDB persistence with schema validation, migrations, and storage-denial fallback.

## Activation Conditions
Activate this specialist when the task involves:
- save game
- localStorage
- IndexedDB
- save migration
- private browsing error
- settings persistence

## When Not to Activate
Do not load this skill for:
- shadow cascade
- sprite batching
- particle pool

## Required Inputs
Save schema fields, max size estimate, privacy requirements, optional authorized cloud backend.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-security-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Never assume browser storage succeeds (sandboxed iframes & private browsing can throw SecurityError or QuotaExceededError). Always keep an in-memory fallback.

## Step-by-Step Workflow
1. Split lightweight preferences (localStorage) from large structured progress/replays (IndexedDB).
2. Include explicit schemaVersion in every saved record and validate types strictly on load.
3. Write pure, unit-tested migration functions (v1 -> v2 -> ...) for backward compatibility.
4. Wrap reads/writes in try/catch with MemoryStorage fallback and non-blocking user notice.
5. Provide explicit Reset Progress action with safe confirmation.

## Tool Selection
Use repository tooling where available: modules/persistence/SaveManager.ts, modules/persistence/SaveManager.ts.

## Practical Example
```ts
// Always version saves and guard JSON.parse/localStorage for QuotaExceeded or private browsing
export function migrateSave(raw: unknown): SaveV2 {
  const obj = typeof raw === 'object' && raw ? (raw as Record<string, unknown>) : {};
  if (obj.version === 2) return validateSaveV2(obj);
  return { version: 2, bestScore: Number(obj.score) || 0, quality: 'auto' };
}
```


## Required Outputs
Versioned save adapter, migration functions, corruption/denial unit tests.

## Verification
Test missing, malformed JSON, outdated schema, quota-exceeded, and blocked storage environments.

## Failure Handling
Preserve corrupt raw data under a backup key when possible instead of silently crashing on load.

## Security and Safety
Validate external inputs/configs scoped to `game-save-systems` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-game-security`
- `game-audio-engineering`
- `game-qa-testing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-security-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
