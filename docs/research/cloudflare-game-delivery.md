# Cloudflare Game Delivery & R2 Architecture

Research date: 2026-12-29

- Keep private upload buckets strictly separated from approved public delivery buckets.
- Use immutable versioned object paths (e.g., `/games/<slug>/<version>/...`).
- Apply long `Cache-Control: public, max-age=31536000, immutable` ONLY to content-addressed/versioned assets.
- Revalidate mutable entry HTML and manifest JSON (`no-cache` or short max-age).
- Explicitly set MIME types (`application/wasm`, `model/gltf-binary`, `image/ktx2`, `application/javascript`, `text/css`).
- Restrict CORS to required origins/methods; remember CORS is NOT authentication.
- Promote releases by switching the approved version pointer and keeping the previous version for instant rollback.
