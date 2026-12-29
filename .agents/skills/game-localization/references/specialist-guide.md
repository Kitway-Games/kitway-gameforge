# Game Localization & RTL — Technical Reference

## Multilingual & RTL Pitfalls
- **Never concatenate fragments:** `"You won " + n + " coins"` breaks grammar and Arabic plurals; use keyed full-sentence templates via `modules/localization/LocaleManager.ts`.
- **Button width expansion:** German/Russian/French strings run 25–40% longer than English — use flexible layouts, never fixed-width text buttons.
- **Directional CSS:** prefer logical properties (`margin-inline-start`, `text-align: start`) so RTL mirrors automatically without duplicate stylesheets.
- **Don't mirror game physics controls** unless user explicitly opts in.
