---
name: game-analytics-privacy
description: "Design minimal, consent-aware performance and gameplay telemetry that never slows gameplay or leaks personal data. Use when working on analytics, telemetry, privacy policy, consent."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "F"
---

# Game Analytics & Privacy

## Purpose
Design minimal, consent-aware performance and gameplay telemetry that never slows gameplay or leaks personal data.

## Activation Conditions
Activate this specialist when the task involves:
- analytics
- telemetry
- privacy policy
- consent
- error reporting
- event tracking

## When Not to Activate
Do not load this skill for:
- vehicle steering
- sprite atlas packing
- normal map baking

## Required Inputs
Concrete product/reliability questions, applicable consent rules, retention limits.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-security-standard.md` rules before making version-dependent changes. Review `docs/research/testing-and-benchmarking.md` for baseline context.

## Decision Rules
Default to zero optional telemetry when consent or authorization is absent. Never block or degrade game rendering for analytics.

## Step-by-Step Workflow
1. Map each proposed event to a specific decision (e.g., level drop-off, load failure, crash).
2. Strip unnecessary PII (names, emails, raw IPs, precise geolocation, device fingerprinting).
3. Gate optional collection behind explicit consent and working opt-out control.
4. Queue and batch bounded events off the hot render loop via non-blocking sendBeacon/fetch.
5. Drop excess events cleanly if offline or endpoint fails.

## Tool Selection
Use repository tooling where available: standards/game-security-standard.md, docs/research/testing-and-benchmarking.md.

## Practical Example
```ts
// Minimal privacy-safe event shape: NO PII, NO raw IP, NO keystroke dumps
type SafeEvent = { event: 'level_complete'; levelId: string; durationBucket: '0-30s'|'30-60s'|'60s+'; qualityTier: 'low'|'medium'|'high' };
```


## Required Outputs
Event dictionary, consent/opt-out flow, retention table, zero-blocking verification.

## Verification
Confirm disabled analytics produces zero optional network requests and zero exceptions offline.

## Failure Handling
Silently drop failed non-critical telemetry without alerting or interrupting the player.

## Security and Safety
Validate external inputs/configs scoped to `game-analytics-privacy` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-game-security`
- `game-performance-profiling`
- `game-release-auditor`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-security-standard.md)
- [Research reference](../../../docs/research/testing-and-benchmarking.md)
- [Release gates](../../../standards/game-release-checklist.md)
