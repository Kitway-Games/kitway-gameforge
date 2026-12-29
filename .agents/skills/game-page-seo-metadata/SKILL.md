---
name: game-page-seo-metadata
description: "Write accurate, original host-page descriptions, controls, instructions, thumbnail briefs, and valid structured-data inputs. Use when working on SEO, game description, thumbnail brief, instructions copy."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "F"
---

# Game Page SEO & Metadata Integration

## Purpose
Write accurate, original host-page descriptions, controls, instructions, thumbnail briefs, and valid structured-data inputs.

## Activation Conditions
Activate this specialist when the task involves:
- SEO
- game description
- thumbnail brief
- instructions copy
- structured data
- JSON-LD

## When Not to Activate
Do not load this skill for:
- vehicle physics
- WebGL shader
- memory leak

## Required Inputs
Approved playable game build, title, genre, real controls, verified features, screenshot brief.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-release-checklist.md` rules before making version-dependent changes. Review `docs/research/poki-public-practices.md` for baseline context.

## Decision Rules
Keep SEO content on the host webpage outside the game iframe. Never invent fake ratings, player counts, reviews, or unbuilt features.

## Step-by-Step Workflow
1. Play or inspect the approved game to verify every described mechanic and control.
2. Draft original concise title, meta description, OpenGraph copy, and clear How to Play instructions.
3. Define thumbnail and screenshot composition specs (readable silhouettes, zero misleading renders).
4. List verified accessibility features (touch support, mute, reduced motion, keyboard).
5. Output clean JSON metadata inputs matching platforms/kitway/schemas/game-project.schema.json.

## Tool Selection
Use repository tooling where available: platforms/kitway/game-metadata.md, platforms/kitway/thumbnail-requirements.md.

## Practical Example
```html
<title>Harbor Drive — Browser 3D Driving Simulator</title>
<meta name="description" content="Steer, drift, and complete 3 harbor laps with keyboard or touch controls directly in your browser." />
<meta property="og:title" content="Harbor Drive — Browser 3D Driving Simulator" />
```


## Required Outputs
Host-page copy, controls table, thumbnail brief, factual metadata JSON.

## Verification
Cross-check every single feature claim against the live approved build.

## Failure Handling
Omit speculative features, unverified FPS claims, and fabricated review stars.

## Security and Safety
Validate external inputs/configs scoped to `game-page-seo-metadata` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `kitway-platform-integration`
- `game-release-auditor`
- `game-concept-originality`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-release-checklist.md)
- [Research reference](../../../docs/research/poki-public-practices.md)
- [Release gates](../../../standards/game-release-checklist.md)
