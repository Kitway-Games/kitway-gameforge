# Iframe Sandbox Permissions Guide

Start with `sandbox="allow-scripts"`. Remember:
- Combining `allow-scripts allow-same-origin` on the **same origin** as the host page allows the iframe to escape sandboxing. Always isolate games on a separate runtime domain.
- Opaque origins throw `SecurityError` on `localStorage` — games must use `MemoryStorage` fallback.
- Validate `event.source`, exact `event.origin`, schema, and allowed actions for every `postMessage`.
