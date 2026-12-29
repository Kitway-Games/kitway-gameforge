---
name: cloudflare-game-deployment
description: "Plan secure versioned Cloudflare R2 asset delivery, caching headers, CORS rules, MIME types, promotion, and rollback. Use when working on Cloudflare R2, R2 deployment, Cache-Control, game CDN."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "E"
---

# Cloudflare R2 Game Delivery

## Purpose
Plan secure versioned Cloudflare R2 asset delivery, caching headers, CORS rules, MIME types, promotion, and rollback.

## Activation Conditions
Activate this specialist when the task involves:
- Cloudflare R2
- R2 deployment
- Cache-Control
- game CDN
- rollback game
- MIME type wasm

## When Not to Activate
Do not load this skill for:
- 2D collision math
- sprite animation
- core loop

## Required Inputs
Reviewed build manifest, approved release version, authorized bucket/domain architecture.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/deployment-rollback-standard.md` rules before making version-dependent changes. Review `docs/research/cloudflare-game-delivery.md` for baseline context.

## Decision Rules
Keep private upload buckets completely separate from approved public delivery buckets. Never publish or change bucket visibility automatically.

## Step-by-Step Workflow
1. Design immutable versioned key structure (e.g., games/<slug>/<version>/...).
2. Specify MIME types (.wasm, .glb, .ktx2, .js, .mjs, .css, .json, .html, audio formats).
3. Apply immutable long cache headers to versioned assets and revalidation to mutable index.html/manifests.
4. Configure minimal CORS origins/methods (remember CORS is not authentication).
5. Document staged upload -> HTTP verification -> version pointer switch -> rollback to previous version.

## Tool Selection
Use repository tooling where available: platforms/cloudflare/, standards/deployment-rollback-standard.md.

## Practical Example
```json
{
  "game_slug": "harbor-drift",
  "version": "0.1.0",
  "storage_target": "cloudflare-r2",
  "object_prefix": "games/harbor-drift/0.1.0/",
  "previous_version": null,
  "approved_by_owner": false
}
```


## Required Outputs
Deployment manifest, Cache-Control/MIME/CORS policy table, verification & rollback checklist.

## Verification
Check headers and nested asset loads against staging URL via authorized HTTP verification.

## Failure Handling
Abort promotion and keep previous release pointer live if any asset returns 404 or wrong Content-Type.

## Security and Safety
Validate external inputs/configs scoped to `cloudflare-game-deployment` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `kitway-platform-integration`
- `browser-game-security`
- `game-release-auditor`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/deployment-rollback-standard.md)
- [Research reference](../../../docs/research/cloudflare-game-delivery.md)
- [Release gates](../../../standards/game-release-checklist.md)
