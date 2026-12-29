---
name: browser-game-security
description: "Enforce least-privilege iframe sandboxing, CSP, strict postMessage validation, XSS prevention, and secret isolation. Use when working on iframe security, sandbox attributes, CSP, postMessage validation."
license: Apache-2.0
metadata:
  version: "0.2.0"
  collection: "kitway-gameforge"
  group: "E"
---

# Browser Game Security & Iframe Sandboxing

## Purpose
Enforce least-privilege iframe sandboxing, CSP, strict postMessage validation, XSS prevention, and secret isolation.

## Activation Conditions
Activate this specialist when the task involves:
- iframe security
- sandbox attributes
- CSP
- postMessage validation
- XSS
- secret leak

## When Not to Activate
Do not load this skill for:
- car suspension
- particle emitter
- font choice

## Required Inputs
Host/runtime origins, required browser capabilities, third-party endpoints, message contract.

## Required Research
Verify current official documentation, installed package versions, and applicable `standards/game-security-standard.md` rules before making version-dependent changes. Review `docs/research/cloudflare-game-delivery.md` for baseline context.

## Decision Rules
Treat all game code and assets as untrusted. Never place API keys, admin tokens, or auth credentials in browser game bundles.

## Step-by-Step Workflow
1. Host games on a dedicated runtime origin separate from the main website/account cookies.
2. Apply minimal sandbox permissions (start with allow-scripts; justify every extra flag).
3. Draft restrictive Content-Security-Policy limiting script-src, img-src, media-src, connect-src.
4. Validate postMessage event.source, exact allowed origin, message schema, and permitted action.
5. Reject unsafe HTML injection, arbitrary redirects, and unreviewed external script dependencies.

## Tool Selection
Use repository tooling where available: standards/game-security-standard.md, platforms/kitway/sandbox-permissions.md.

## Practical Example
```html
<!-- Recommended least-privilege iframe sandbox for embedded games -->
<iframe src="./games/demo/index.html" sandbox="allow-scripts allow-same-origin"
  allow="fullscreen; gamepad" referrerpolicy="no-referrer"></iframe>
```


## Required Outputs
Origin & permission matrix, CSP draft, postMessage schema, dependency audit findings.

## Verification
Test spoofed origins, malformed messages, XSS strings, and unauthorized external resource blocking.

## Failure Handling
Withhold release approval whenever trust boundaries or secret separation are unclear.

## Security and Safety
Validate external inputs/configs scoped to `browser-game-security` and avoid hardcoded secrets or automatic live publishing.

## Related Specialists
- `kitway-platform-integration`
- `game-save-systems`
- `game-release-auditor`

## Supporting References
- [Specialist technical guide](references/specialist-guide.md)
- [Engineering standard](../../../standards/game-security-standard.md)
- [Research reference](../../../docs/research/cloudflare-game-delivery.md)
- [Release gates](../../../standards/game-release-checklist.md)
