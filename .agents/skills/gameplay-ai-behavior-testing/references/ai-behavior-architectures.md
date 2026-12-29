# AI Behavior Architectures

Pick the simplest deterministic architecture that expresses the agent's real decisions cleanly. Over-engineering an arcade enemy with GOAP wastes CPU and makes debugging painful.

## Selection Matrix

| Architecture | Best Fit | Avoid When | Key Strength | Primary Risk |
| --- | --- | --- | --- | --- |
| **FSM (Finite State Machine)** | Patrol/chase guards, traffic lights, doors, simple enemies, tutorial bots | > 8–10 states with duplicated exit edges | Trivial to inspect, test, and bound | Combinatorial transition explosion |
| **HSM (Hierarchical FSM)** | Vehicles (`Driving` → `Cruising`/`Yielding`/`Reversing`), bosses, companion stances | Simple 2–3 state props | Shares common interrupts/timeouts at parent state | Subtle transition precedence if poorly documented |
| **Behavior Tree (BT)** | Enemies with priority interrupts, cover/retreat/flank, simulator task sequences | Tiny binary toggles | Modular reusable subtrees + clear visual trace | Re-evaluating expensive nodes every tick without memory/decorators |
| **Utility AI** | Sims/city agents, squads balancing survival vs ammo vs distance, racing aggression tuning | Hard strict sequence rules (use BT/FSM) | Smooth continuous trade-offs without rigid cliffs | Harder to explain why score `0.62` beat `0.60` without score logs |
| **GOAP (Goal-Oriented Action Planning)** | Emergent sandboxes where tools/environment combine dynamically | Browser arcade/casual games, tight mobile budgets | Flexible dynamic multi-step plans | Planning cost spikes & opaque edge-case plans |
| **Steering Behaviors** | Flocking, lane following, smooth arrival, obstacle avoidance | High-level tactical decision making | Cheap local vector math | Gets trapped in local minima without pathfinding |
| **Event-Driven Rules** | Scripted mission beats, dispatcher queues, ambient world cues | Continuous frame-by-frame control | Zero idle CPU when nothing changes | Race conditions if events arrive out of order |

## Recommended Hybrid for Browser Games

Combine **3 thin layers**:

1. **Sensors / Events (low frequency):** Distance, line-of-sight, lane occupancy, path validity.
2. **Decision (FSM / HSM / BT):** Selects discrete high-level intent + target.
3. **Steering / Actuation (high frequency):** Smoothly turns intent into velocity/steer/throttle commands.
