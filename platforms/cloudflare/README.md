# Cloudflare R2 Game Delivery

- Keep private upload buckets strictly separated from approved public delivery buckets.
- Use immutable versioned prefixes: `games/<slug>/<version>/`.
- Set `Cache-Control: public, max-age=31536000, immutable` on versioned static assets.
- Revalidate mutable entry HTML and manifest JSON (`no-cache`).
- Verify exact MIME types: `application/wasm`, `model/gltf-binary`, `image/ktx2`, `application/javascript`, `text/css`.
- Restrict CORS to required origins/methods (CORS is NOT authentication).
- Promote releases only after explicit owner authorization; keep previous version live for instant rollback.
