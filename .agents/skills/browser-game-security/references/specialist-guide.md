# Browser Game Security & Iframe Sandboxing — Technical Reference

## Hardening Checklist
- **No `innerHTML` with dynamic player/leaderboard strings:** render via `textContent` or framework bindings.
- **`postMessage` validation:** check BOTH `event.origin === EXPECTED_ORIGIN` AND strict schema shape of `event.data`.
- **CSP baseline:** `default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'` (add `'wasm-unsafe-eval'` only when shipping Draco/Havok WASM).
- **Storage hygiene:** validate parsed `localStorage` JSON strictly against expected types & numeric bounds — players can edit storage values freely.
