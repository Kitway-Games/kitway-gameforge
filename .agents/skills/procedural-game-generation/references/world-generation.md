# World, Terrain, City & Environment Generation

## 1. Terrain Heightmaps & Biomes
- **Layered fBM:** combine 3–5 octaves (`lacunarity = 2.0`, `gain = 0.5`). Apply radial island falloff (`h -= smoothstep(r0, r1, distFromCenter)`) so edges drop smoothly into water instead of ending at vertical world cliffs.
- **Biome lookup table:** combine two independent noise fields (`elevation` × `moisture`) into discrete biomes (`water`, `sand`, `grass`, `forest`, `rock`, `snow`) — far cleaner than hardcoding height bands alone.
- **Flat-pad stamping:** flatten terrain heights around spawn points, checkpoints, parking bays, and building footprints before placing meshes.

## 2. Procedural Cities, Roads & Districts
1. Generate a **primary arterial road graph** first (grid + gentle curve jitter or ring + radial spokes).
2. Subdivide enclosed blocks via **BSP** or **Voronoi + inset** to reserve sidewalk width.
3. Classify **districts** by distance from city center (downtown tall towers, mid-ring apartments/shops, outer residential/industrial/parks).
4. Place **intersections** with explicit node metadata (`lanes`, `stopAngles`, `crosswalkOffsets`) so traffic AI (`gameplay-ai-behavior-testing`) reads real road topology instead of guessing from triangles.
5. Generate buildings from modular floor stacks + seeded palette variations sharing 1 trim-sheet/atlas material.

## 3. Vegetation & Prop Scatter
- Use **Poisson-disc sampling** (never pure uniform random, which clumps trees together awkwardly).
- Reject samples on steep slopes (`normal.y < 0.78`), inside road clearance corridors (`distToRoad < roadHalfWidth + 2 m`), inside water, or overlapping spawn/mission zones.
- Emit **transform matrices** only (position, yaw, scale, tint index) so rendering adapters feed them straight into instanced meshes / thin instances.

## 4. Boundaries & Physics Sync
- Build colliders and navigation grids directly from the **same source data structure** as visual meshes (single source of truth).
- Surround playable islands/cities with soft warning + invisible clamp wall + water/void respawn trigger.
