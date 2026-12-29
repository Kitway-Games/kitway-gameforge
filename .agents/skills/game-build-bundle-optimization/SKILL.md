---
name: game-build-bundle-optimization
description: "Minimize JavaScript/WASM/CSS initial transfer via tree-shaking, code splitting, dependency audits, and reproducible production builds. Use when working on bundle size, tree shaking, minify build, code splitting."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "K"
---

# Game Build & Bundle Optimization

## Purpose
Minimize JavaScript/WASM/CSS initial transfer via tree-shaking, code splitting, dependency audits, and reproducible production builds.

## Activation Conditions
Activate this specialist when the task involves:
- bundle size
- tree shaking
- minify build
- code splitting
- reduce JS size
- vite build size

## When Not to Activate
Do not load this skill for:
- NPC AI
- color contrast
- car suspension

## Required Inputs
Bundler config, package.json, build output dir, initial JS budget profile.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/packaging-standard.md` rules before making version-dependent changes. Review `docs/research/browser-performance-engineering.md` for baseline context.

## Decision Rules
Measure exact built bytes before and after removing dependencies. Prefer zero/tiny libraries over pulling megabyte utility packages for one helper.

## Step-by-Step Workflow
1. Run scripts/analyze_build_size.py to capture initial baseline JSON.
2. Check for duplicate bundled libraries (e.g., two engine copies or whole lodash/debug inspectors).
3. Replace barrel `import *` with targeted ES imports where supported.
4. Split optional level chunks, debug overlays, and heavy decoders into lazy dynamic imports.
5. Verify source maps are excluded from public portable ZIPs unless explicitly requested.

## Tool Selection
Use repository tooling where available: scripts/analyze_build_size.py, standards/packaging-standard.md.

## Practical Example
```bash
# Measure raw vs gzipped build breakdown and flag oversized assets
python3 scripts/analyze_build_size.py dist --out reports/bundle-size
python3 scripts/generate_build_manifest.py dist --out reports/build-manifest.json
```


## Required Outputs
Before/after size JSON & Markdown delta report, cleaned bundler config.

## Verification
Re-run full build and smoke test after stripping imports to confirm zero missing runtime chunks.

## Failure Handling
Retain committed lockfile and reproducible build flags; document any un-tree-shakeable engine floor.

## Security and Safety
Validate external inputs/configs scoped to `game-build-bundle-optimization` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `progressive-game-loading`
- `game-package-validation`
- `game-dependency-license-management`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/packaging-standard.md)
- [Research reference](../../../docs/research/browser-performance-engineering.md)
- [Release gates](../../../standards/game-release-checklist.md)
