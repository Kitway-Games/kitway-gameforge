# Game Build & Bundle Optimization — Technical Reference

## Bundle Trim Priority
1. **Inspect biggest chunks first:** never micro-optimize 2 KB helpers while shipping an unused 400 KB physics WASM or full icon library.
2. **Subpath imports / tree-shaking:** import only used engine modules; verify production build drops editor inspectors, sourcemaps (if unwanted), and debug overlays.
3. **Lazy-load secondary levels:** keep boot bundle focused on Title + Level 1; prefetch Level 2 during idle time after first playable.
4. **Measure Brotli + Gzip:** track both compressed wire bytes and raw parseable JS bytes (JS parse/compile time hurts low-end Android CPUs!).
