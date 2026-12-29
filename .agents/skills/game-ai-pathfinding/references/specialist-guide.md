# Game AI & Pathfinding — Technical Reference

## Pathfinding Scalability Rules
- **Grid A* vs Flow Field vs NavMesh:**
  - `< 50` agents on tile grid -> A* with binary heap + path smoothing.
  - `> 100` agents sharing 1 goal (tower defense/swarm) -> single **BFS/Dijkstra Flow Field** computed once per goal move!
  - 3D varied terrain -> NavMesh polygons rather than dense 3D voxel grids.
- **Stagger path requests:** cap A* solves per frame (e.g., max 2–4 agents/tick) and reuse cached waypoints until target moves `> 2` cells.
- **Avoid clumping:** combine path follow with lightweight local separation radius.
