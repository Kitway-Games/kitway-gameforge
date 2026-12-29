# Native Canvas 2D Engineering — Technical Reference

## Canvas 2D Throughput Rules
- Avoid `ctx.shadowBlur` inside hot particle/bullet loops — software shadow blur drops mobile frame rate drastically; pre-render soft glow circles onto an offscreen canvas once.
- Group paths with identical `strokeStyle`/`fillStyle` and minimize `ctx.save()`/`ctx.restore()` calls inside tight entity loops.
- Always clear via `clearRect(0, 0, w, h)` and disable alpha (`canvas.getContext('2d', { alpha: false })`) when the canvas fully covers its background.
