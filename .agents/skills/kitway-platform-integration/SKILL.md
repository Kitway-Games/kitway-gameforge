---
name: kitway-platform-integration
description: "Prepare standalone portable HTML5 builds, relative paths, fullscreen/Escape handling, and isolated iframe integration for Kitway Games. Use when working on Kitway integration, Kitway Games, kitwaygames.com, game ZIP integration."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "E"
---

# Kitway Games Platform Integration

## Purpose
Prepare standalone portable HTML5 builds, relative paths, fullscreen/Escape handling, and isolated iframe integration for Kitway Games.

## Activation Conditions
Activate this specialist when the task involves:
- Kitway integration
- Kitway Games
- kitwaygames.com
- game ZIP integration
- games.kitwaygames.com

## When Not to Activate
Do not load this skill for:
- internal Godot C++
- Blender sculpting
- NPC patrol path

## Required Inputs
Approved build folder, proposed origin defaults, platform contract confirmation, game metadata.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/packaging-standard.md` rules before making version-dependent changes. Review `docs/research/cloudflare-game-delivery.md` for baseline context.

## Decision Rules
Treat kitwaygames.com and games.kitwaygames.com as proposed defaults until owner confirms live configuration. Keep ads outside the game iframe unless explicitly authorized.

## Step-by-Step Workflow
1. Verify standalone build has index.html at root and strictly relative local asset paths.
2. Run scripts/check_relative_paths.py and check_external_resources.py.
3. Test serving under a nested subdirectory path (e.g., /games/slug/v1/) to catch broken root paths.
4. Verify responsive iframe resizing, focus transfer, Escape/fullscreen exit, and postMessage contract.
5. Package verified ZIP via scripts/package_game.py without modifying live infrastructure.

## Tool Selection
Use repository tooling where available: platforms/kitway/, scripts/package_game.py.

## Practical Example
```bash
# Check relative paths, external resources, and portable ZIP structure
python3 scripts/check_relative_paths.py templates/games/canvas-arcade
python3 scripts/check_external_resources.py templates/games/canvas-arcade
python3 scripts/package_game.py templates/games/canvas-arcade reports/test-game.zip
```


## Required Outputs
Portable ZIP, integration manifest, local iframe host test result, CORS/header notes.

## Verification
Open game inside platforms/kitway/examples/local-iframe-host/ and test resize, pause, fullscreen, audio.

## Failure Handling
Never touch production website, Workers, D1, or bucket permissions without explicit owner approval.

## Security and Safety
Validate external inputs/configs scoped to `kitway-platform-integration` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `browser-game-security`
- `cloudflare-game-deployment`
- `game-package-validation`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/packaging-standard.md)
- [Research reference](../../../docs/research/cloudflare-game-delivery.md)
- [Release gates](../../../standards/game-release-checklist.md)
