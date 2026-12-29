---
name: game-localization
description: "Prepare games for multilingual delivery including English, Arabic, RTL mirroring, dynamic font loading, and text expansion. Use when working on localization, i18n, Arabic support, RTL layout."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "I"
---

# Game Localization & RTL

## Purpose
Prepare games for multilingual delivery including English, Arabic, RTL mirroring, dynamic font loading, and text expansion.

## Activation Conditions
Activate this specialist when the task involves:
- localization
- i18n
- Arabic support
- RTL layout
- translations
- multilingual

## When Not to Activate
Do not load this skill for:
- collision broad-phase
- shadow bias
- GLB chunk

## Required Inputs
Target locales (e.g., en, ar), font choices, dictionary schema, UI layout constraints.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/localization-standard.md` rules before making version-dependent changes. Review `docs/research/browser-compatibility.md` for baseline context.

## Decision Rules
Externalize every player-facing string from day one; never hardcode English sentences inside canvas drawing or physics code.

## Step-by-Step Workflow
1. Store UI text in typed locale JSON dictionaries keyed by semantic ID (`hud.score`, `menu.play`).
2. Support `dir='rtl'` / `dir='ltr'` document/container flipping and logical CSS properties (`margin-inline-start`).
3. Design flexible buttons/HUD boxes accommodating 30-45% string expansion.
4. Format numbers, dates, and times via `Intl.NumberFormat(locale)`.
5. Load subsetted Arabic/Latin webfonts cleanly with fallback metrics and Canvas RTL awareness.

## Tool Selection
Use repository tooling where available: modules/localization/LocaleManager.ts, standards/localization-standard.md.

## Practical Example
```ts
// Switch document direction cleanly for Arabic / Hebrew RTL layouts
document.documentElement.lang = locale;
document.documentElement.dir = ['ar', 'he', 'fa', 'ur'].includes(locale) ? 'rtl' : 'ltr';
```


## Required Outputs
Locale dictionary structure, RTL-safe layout rules, pseudo-localization test report.

## Verification
Test long strings, missing-key fallback, and full Arabic RTL layout without clipped icons or arrows.

## Failure Handling
Keep directional gameplay icons (left/right steer buttons, mini-map) physically accurate even in RTL.

## Security and Safety
Validate external inputs/configs scoped to `game-localization` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-ui-ux-accessibility`
- `mobile-cross-device-optimization`
- `game-page-seo-metadata`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/localization-standard.md)
- [Research reference](../../../docs/research/browser-compatibility.md)
- [Release gates](../../../standards/game-release-checklist.md)
