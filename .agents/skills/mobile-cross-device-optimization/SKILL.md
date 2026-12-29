---
name: mobile-cross-device-optimization
description: "Adapt layouts, touch controls, DPR scaling, safe areas, thermal behavior, and quality tiers across phones, tablets, and desktops. Use when working on mobile optimization, touch layout, Android lag, iPhone Safari."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "D"
---

# Mobile & Cross-Device Optimization

## Purpose
Adapt layouts, touch controls, DPR scaling, safe areas, thermal behavior, and quality tiers across phones, tablets, and desktops.

## Activation Conditions
Activate this specialist when the task involves:
- mobile optimization
- touch layout
- Android lag
- iPhone Safari
- safe area
- responsive canvas

## When Not to Activate
Do not load this skill for:
- multiplayer anti-cheat
- Blender baking
- GitHub Actions YAML

## Required Inputs
Target device matrix, orientation policy, touch action map, performance profile.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/mobile-device-matrix.md` rules before making version-dependent changes. Review `docs/research/browser-compatibility.md` for baseline context.

## Decision Rules
Use capability detection and measured frame pacing instead of brittle user-agent sniffing. Never claim physical mobile support from desktop emulation alone.

## Step-by-Step Workflow
1. Configure viewport-fit=cover, 100dvh canvas sizing, touch-action: none, and CSS safe-area insets.
2. Ensure touch controls >= 44-48px targets with clear thumb-zone placement and multi-touch support.
3. Cap DPR sensibly (e.g., 1.5-2.0) and expose High/Medium/Low quality selector with manual override.
4. Handle portrait/landscape resize, orientation lock fallback, soft keyboard, and background throttling.
5. Track real-device Android/iOS thermal sustain runs separately from emulation.

## Tool Selection
Use repository tooling where available: standards/mobile-device-matrix.md, modules/ui/PauseController.ts, modules/input/InputManager.ts.

## Practical Example
```css
/* Safe-area padding prevents buttons hiding under iOS notches or home bars */
.hud-bottom { padding-bottom: max(12px, env(safe-area-inset-bottom)); }
.game-stage { height: 100dvh; touch-action: none; user-select: none; }
```


## Required Outputs
Responsive layout rules, touch overlay, device test matrix (PASS/FAIL/NOT VERIFIED).

## Verification
Verify zero clipped HUD elements across 360x640, 390x844, 768x1024, and 1440x900 viewports.

## Failure Handling
Degrade visual effects gracefully and keep essential controls reachable in every aspect ratio.

## Security and Safety
Validate external inputs/configs scoped to `mobile-cross-device-optimization` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-ui-ux-accessibility`
- `game-adaptive-quality`
- `browser-compatibility-testing`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/mobile-device-matrix.md)
- [Research reference](../../../docs/research/browser-compatibility.md)
- [Release gates](../../../standards/game-release-checklist.md)
