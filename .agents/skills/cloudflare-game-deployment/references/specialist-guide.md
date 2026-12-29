# Cloudflare R2 Game Delivery — Technical Reference

## Versioned R2 Delivery Rules
- **Immutable version prefixes:** upload builds to `games/<slug>/<version>/`; never overwrite live files in place so instant rollback only switches the active pointer.
- **Cache-Control headers:** hashed assets `public, max-age=31536000, immutable`; `index.html` `public, max-age=60, must-revalidate`.
- **Required MIME types:** `.wasm -> application/wasm`, `.glb -> model/gltf-binary`, `.ktx2 -> image/ktx2`, `.js -> text/javascript`.
- **Owner approval gate:** `approved_by_owner` stays `false` until automated validation + human signoff succeed; never modify live R2 buckets automatically.
