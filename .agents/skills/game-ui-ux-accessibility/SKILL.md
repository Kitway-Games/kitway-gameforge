---
name: game-ui-ux-accessibility
description: "Design readable, unobtrusive menus, HUDs, pause/settings dialogs, keyboard focus flows, and accessible controls. Use when working on game menu, HUD design, pause screen, settings UI."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "D"
---

# Game UI/UX & Accessibility

## Purpose
Design readable, unobtrusive menus, HUDs, pause/settings dialogs, keyboard focus flows, and accessible controls.

## Activation Conditions
Activate this specialist when the task involves:
- game menu
- HUD design
- pause screen
- settings UI
- accessibility
- contrast
- reduced motion

## When Not to Activate
Do not load this skill for:
- GLB vertex weld
- rigid body friction
- R2 bucket policy

## Required Inputs
Player flows, state machine, art direction, input modalities, localization needs.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/accessibility-standard.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Keep active play viewports unobstructed. Pair color cues with shape/icon/text cues and support keyboard-only navigation.

## Step-by-Step Workflow
1. Map complete flows: Loading -> Title -> HUD -> Pause -> Settings -> Victory/Game Over.
2. Use native semantic controls (<button>, <input>, <select>) with clear labels and visible focus rings.
3. Enforce >= 4.5:1 contrast for body/HUD text and generous click/tap targets.
4. Add volume sliders, graphics quality selector, pause shortcut (P/Esc), and reduced-motion option.
5. Prevent UI text clipping across dynamic resizing and longer translated strings.

## Tool Selection
Use repository tooling where available: standards/accessibility-standard.md, modules/ui/.

## Practical Example
```html
<!-- Accessible game overlay controls: crisp contrast, focus-visible, aria labels -->
<button type="button" aria-label="Pause game" class="focus-visible:ring-2">
  Pause
</button>
```


## Required Outputs
UI components, focus-flow map, accessibility & contrast checklist.

## Verification
Navigate menus using Tab/Enter/Space/Esc only and verify screen-reader accessible names.

## Failure Handling
Ensure Escape/Back always returns to a reachable menu or resumes cleanly without trapping focus.

## Security and Safety
Validate external inputs/configs scoped to `game-ui-ux-accessibility` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `game-tutorial-onboarding`
- `game-localization`
- `mobile-cross-device-optimization`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/accessibility-standard.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
