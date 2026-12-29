# Game Package Validation — Technical Reference

## Portable HTML5 ZIP Acceptance Gates
1. `index.html` exists at the **archive root** (no extra wrapper folder).
2. Zero root-absolute paths (`/assets/...`, `/game.js`) — subpath hosting (`/games/slug/v1/`) must resolve every asset.
3. Zero external CDN/network fetches when targeting self-contained portal delivery.
4. Zero symlinks, path-traversal entries (`../`), or secrets (`.env`, `.git`, keys) inside the archive.
