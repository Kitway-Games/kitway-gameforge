# Game Save Systems & Persistence — Technical Reference

## Resilient Persistence Rules
- **Private browsing / blocked storage:** wrap `localStorage` calls in `try/catch` and fall back gracefully to in-memory storage (`modules/persistence/SaveManager.ts`).
- **Schema migrations:** bump `version` integer and migrate forward deterministically — never wipe user progress on small updates.
- **Checksum/bounds clamp:** clamp loaded scores, volumes (`0..1`), and quality enums so corrupted storage never crashes boot.
