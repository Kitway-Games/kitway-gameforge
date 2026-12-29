# Editor Engine Web Export — Technical Reference

## Web Export Tradeoffs (Godot / Unity / Defold / Cocos)
- **Cold boot payload:** full editor runtimes ship 5–25 MB of WASM even for simple scenes; always verify Brotli/Gzip transfer size AND decompressed memory.
- **SharedArrayBuffer / COOP+COEP:** threaded WASM exports require `Cross-Origin-Opener-Policy: same-origin` and `Cross-Origin-Embedder-Policy: require-corp` — confirm hosting iframe supports them before enabling threads!
- **Strip unused modules:** disable 3D physics, video decoders, or XR plugins inside export presets when not used.
