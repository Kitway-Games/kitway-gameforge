# Game UI/UX & Accessibility — Technical Reference

## Game UI & Accessibility Standards
- **Minimum contrast & hit targets:** `>= 4.5:1` text contrast; mobile touch buttons `>= 44x44px` with comfortable spacing outside thumb edges.
- **Don't encode meaning by color alone:** pair red/green danger/safe states with icons, shapes, or patterns for color-blind clarity.
- **Keyboard focus traps:** modals (`Pause`, `Settings`) must support `Escape` close, visible focus rings, and never swallow gameplay keys after closing.
- **Reduced motion:** honor `prefers-reduced-motion` to tone down camera shake & pulsing overlays.
