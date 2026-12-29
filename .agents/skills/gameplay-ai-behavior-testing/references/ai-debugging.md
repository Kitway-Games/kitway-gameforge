# AI Debugging & Observability

Debugging misbehaving NPCs from screenshots alone wastes hours. Add lightweight, zero-allocation diagnostics gated behind a dev toggle so you can inspect decisions live and replay failures offline.

## Essential Debug Overlay Elements

- **State Label:** Compact world-space text above the agent (`CHASE | 2.1s`), optionally showing current Utility top score.
- **Target & Path Line:** Thin line from agent to current move target + active waypoint segments; color-code unreachable paths clearly.
- **Sensor Cones / Radii:** Draw `detect_radius_m` (enter) and `lose_radius_m` (exit) to visually catch missing hysteresis gaps.
- **Recovery / Stuck Meter:** Show elapsed stall timer (`stall: 1.4/3.0s`) and highlight stuck agents immediately.
- **Behavior Tree Trace:** Highlight only the active running path from root → leaf node (skip painting inactive branches across 50 agents).

## Bounded Ring-Buffer Decision Log

Never push unbounded strings into a JS array per frame. Use a fixed-capacity ring buffer that overwrites oldest entries when full:

```ts
export interface TransitionEvent {
  readonly tick: number;
  readonly agentId: string;
  readonly from: string;
  readonly to: string;
  readonly reason: string;
}

export class TransitionRingBuffer {
  private readonly items: Array<TransitionEvent | undefined>;
  private head = 0;
  private count = 0;

  constructor(private readonly capacity = 64) {
    this.items = new Array(capacity);
  }

  push(ev: TransitionEvent): void {
    this.items[this.head] = ev;
    this.head = (this.head + 1) % this.capacity;
    if (this.count < this.capacity) this.count++;
  }

  snapshot(): TransitionEvent[] {
    const out: TransitionEvent[] = [];
    const start = (this.head - this.count + this.capacity) % this.capacity;
    for (let i = 0; i < this.count; i++) {
      const item = this.items[(start + i) % this.capacity];
      if (item) out.push(item);
    }
    return out;
  }
}
```

When an automated test or playtester reports a stuck NPC, dump `snapshot()` alongside the scenario seed and last known coordinates.
