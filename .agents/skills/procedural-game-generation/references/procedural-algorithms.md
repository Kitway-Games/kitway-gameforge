# Procedural Algorithms: Best Use Cases & Tradeoffs

| Algorithm | Best For | Weak For | Complexity / Cost | Key Failure Mode |
|---|---|---|---|---|
| **Perlin / Simplex Noise (fBM)** | Terrain heightmaps, moisture/temp biomes, cloud/water ripples | Discrete rooms, strict road grids | O(octaves × samples) | Blurry flat terrain if octave gain/lacunarity mis-tuned |
| **Voronoi Diagrams** | Organic biome regions, island clusters, city districts, fractured rock | Exact rectangular corridors | O(n log n) or local grid O(n) | Tiny sliver cells without Lloyd relaxation |
| **Cellular Automata** | Caves, organic erosion, island coastline masks | Multi-floor buildings, linear tracks | O(passes × width × height) | Disconnected pockets (must flood-fill prune!) |
| **Wave Function Collapse (WFC)** | Small modular tile/room sets with strict edge sockets | Large open worlds on mobile | High (backtracking risk) | Contradiction dead-ends without reset cap |
| **BSP (Binary Space Partition)** | Dungeons, offices, city block subdivision | Natural winding caves | Low, O(rooms) | Monotonous grids unless rooms vary size/offset |
| **Graph-Based Generation** | Mission flow, road topology, metro networks, metroidvania locks | Detailed micro-geometry | Low | Unresolved lock-key cycles (validate DAG/BFS!) |
| **Grammar / L-Systems** | Branching trees, modular building facades, road sprawl | Arbitrary physics props | Low–Medium | Exponential string growth without depth cap |
| **Poisson-Disc Sampling** | Vegetation, rocks, street props with minimum spacing | Connected paths | O(n) via background grid | Empty voids if `minDist` exceeds patch size |
| **Constraint-Based / Seeded** | Puzzle boards, mission targets, difficulty budgets | Unbounded artistic sculpture | Medium | Unsatisfiable ruleset unless fallback preset exists |

## Seed Management Rules
- Use a deterministic 32-bit PRNG (e.g., Mulberry32 in `modules/core/SeededRandom.ts`).
- Derive **subsystem sub-seeds** (`hash(worldSeed, 'terrain')`, `hash(worldSeed, 'props')`, `hash(worldSeed, chunkX, chunkZ)`) so tweaking prop density never shifts roads or terrain.
- Ban `Math.random()` and `Date.now()` inside any generator function.
