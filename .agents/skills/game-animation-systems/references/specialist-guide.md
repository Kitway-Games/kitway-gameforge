# Game Animation Systems — Technical Reference

## Animation State Hygiene
- **Decouple logic from clip length:** hitboxes and jump arcs are driven by simulation state timers, never fragile animation-event callbacks that can be skipped on dropped frames.
- **Priority layers:** `Hit/Death > Jump/Air > Action/Attack > Run/Walk > Idle`; prevent lower-priority idle transitions from interrupting active attacks.
- **Animation LOD:** freeze or reduce bone update frequency for distant background NPCs outside camera frustum.
