# Gameplay Mechanics & Controls — Technical Reference

## Responsive Controls Checklist
- **Zero input drop:** sample inputs into latched/buffered action flags (`modules/input/InputActions.ts`) rather than checking `keyJustPressed` only inside variable render callbacks.
- **Key repeat & `preventDefault`:** suppress `Arrow*`/`Space` scrolling inside the game container while keeping browser shortcuts intact.
- **Symmetric pause:** clear held keys on `blur`/`pause` so actors don't keep walking forever after tab-switching!
