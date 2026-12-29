# WebGL & WebGPU Engineering — Technical Reference

## Graphics Backend Safety Rules
- **Don't assume WebGPU everywhere:** WebGL2 remains the safest broad baseline across older Android WebView and Safari builds.
- **Context loss recovery:** listen for `webglcontextlost`, call `event.preventDefault()`, pause loops, and surface a clear recovery notice rather than a frozen black canvas.
- **Pre-compile critical materials** during loading screen to avoid 150–400 ms shader compilation stalls during first gameplay turn.
