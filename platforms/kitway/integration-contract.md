# Integration Contract

- Standalone HTML5 build with `index.html` at archive root.
- Strictly relative local asset paths (`./...`).
- Dedicated runtime origin separate from the main website.
- Sandboxed iframe (`allow-scripts` baseline; justify any additional token).
- Responsive viewport filling (`width: 100%; height: 100%` / `100dvh`).
- Fullscreen toggle with graceful Escape/iOS fallback.
- Platform ads stay OUTSIDE the game iframe unless explicitly authorized.
