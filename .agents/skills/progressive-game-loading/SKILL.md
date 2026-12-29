---
name: progressive-game-loading
description: "Minimize time-to-first-playable by splitting critical boot bundles, streaming secondary content, and handling network retries. Use when working on slow load, progressive loading, lazy load levels, loading screen."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "C"
---

# Progressive Loading & Network Optimization

## Purpose
Minimize time-to-first-playable by splitting critical boot bundles, streaming secondary content, and handling network retries.

## Activation Conditions
Activate this specialist when the task involves:
- slow load
- progressive loading
- lazy load levels
- loading screen
- code splitting
- retry download

## When Not to Activate
Do not load this skill for:
- vehicle steering curve
- character jump animation
- trademark search

## Required Inputs
Asset dependency graph, network waterfall, initial scene manifest, target network profile.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-loading-standard.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Load only what is required for the playable first frame and input response. Stream remaining levels/cosmetics in the background with bounded concurrency.

## Step-by-Step Workflow
1. Audit initial JS, WASM, audio, texture, and GLB waterfall under synthetic throttled profiles.
2. Split engine/editor plugins and level 2+ assets via dynamic import or queued fetch.
3. Implement bounded concurrent asset queue with AbortController cancellation.
4. Add exponential-backoff retry on transient failures and explicit manual retry UI on fatal errors.
5. Display truthful progress (loaded/total bytes or phases) without fake stalling bars.

## Tool Selection
Use repository tooling where available: modules/loading/ChunkLoader.ts, modules/loading/RetryPolicy.ts, standards/game-loading-standard.md.

## Practical Example
```text
Boot Stage Breakdown:
  Stage 1 (Critical, Blocking) : Minimal HTML/JS shell + Title + Input + Audio stub
  Stage 2 (First Playable)     : Level 1 geometry/atlas + UI HUD -> unlock Play!
  Stage 3 (Background Idle)    : Level 2+, ambient music, extra cosmetics
```


## Required Outputs
Loading dependency graph, progressive loader implementation, cold/warm load evidence.

## Verification
Confirm level 1 is interactive before secondary assets finish, and test offline/500 failure recovery.

## Failure Handling
Fail gracefully with actionable retry button; never leave a permanently frozen spinner.

## Security and Safety
Validate external inputs/configs scoped to `progressive-game-loading` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-world-streaming`
- `game-build-bundle-optimization`
- `cloudflare-game-deployment`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-loading-standard.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
