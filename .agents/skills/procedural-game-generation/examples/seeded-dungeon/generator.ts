/**
 * Deterministic seeded grid dungeon generator + BFS reachability validator.
 * Zero runtime dependencies; works directly in Node/TSX or any browser engine adapter.
 */
export interface DungeonOptions {
  width: number;
  height: number;
  roomAttempts: number;
  minRoomSize: number;
  maxRoomSize: number;
  seed: number;
}

export interface Room {
  id: number;
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
  cy: number;
}

export interface DungeonResult {
  seed: number;
  width: number;
  height: number;
  tiles: Uint8Array; // 0 = wall, 1 = floor
  rooms: Room[];
  spawn: { x: number; y: number };
  exit: { x: number; y: number };
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function carveRect(tiles: Uint8Array, width: number, x: number, y: number, w: number, h: number): void {
  for (let ry = y; ry < y + h; ry++) {
    for (let rx = x; rx < x + w; rx++) {
      tiles[ry * width + rx] = 1;
    }
  }
}

function carveCorridor(tiles: Uint8Array, width: number, x1: number, y1: number, x2: number, y2: number): void {
  let cx = x1;
  let cy = y1;
  while (cx !== x2) {
    tiles[cy * width + cx] = 1;
    cx += cx < x2 ? 1 : -1;
  }
  while (cy !== y2) {
    tiles[cy * width + cx] = 1;
    cy += cy < y2 ? 1 : -1;
  }
  tiles[cy * width + cx] = 1;
}

export function generateDungeon(opts: DungeonOptions): DungeonResult {
  if (!Number.isInteger(opts.width) || !Number.isInteger(opts.height) || opts.width < 16 || opts.height < 16 || opts.width > 256 || opts.height > 256) {
    throw new RangeError('Grid dimensions must be integers between 16 and 256.');
  }
  if (!Number.isInteger(opts.roomAttempts) || opts.roomAttempts < 2 || opts.roomAttempts > 200) {
    throw new RangeError('roomAttempts must be an integer between 2 and 200.');
  }
  if (!Number.isFinite(opts.seed)) {
    throw new RangeError('seed must be a finite number.');
  }
  const rng = mulberry32(Math.trunc(opts.seed));
  const tiles = new Uint8Array(opts.width * opts.height);
  const rooms: Room[] = [];

  for (let i = 0; i < opts.roomAttempts; i++) {
    const w = opts.minRoomSize + Math.floor(rng() * (opts.maxRoomSize - opts.minRoomSize + 1));
    const h = opts.minRoomSize + Math.floor(rng() * (opts.maxRoomSize - opts.minRoomSize + 1));
    const x = 1 + Math.floor(rng() * Math.max(1, opts.width - w - 2));
    const y = 1 + Math.floor(rng() * Math.max(1, opts.height - h - 2));
    const overlaps = rooms.some((r) => x <= r.x + r.w && x + w >= r.x && y <= r.y + r.h && y + h >= r.y);
    if (overlaps) continue;
    carveRect(tiles, opts.width, x, y, w, h);
    rooms.push({ id: rooms.length, x, y, w, h, cx: Math.floor(x + w / 2), cy: Math.floor(y + h / 2) });
  }

  if (rooms.length < 2) {
    // Deterministic fallback rooms guarantee valid playable layout
    carveRect(tiles, opts.width, 2, 2, 4, 4);
    carveRect(tiles, opts.width, opts.width - 7, opts.height - 7, 4, 4);
    rooms.push(
      { id: 0, x: 2, y: 2, w: 4, h: 4, cx: 4, cy: 4 },
      { id: 1, x: opts.width - 7, y: opts.height - 7, w: 4, h: 4, cx: opts.width - 5, cy: opts.height - 5 },
    );
  }

  for (let i = 1; i < rooms.length; i++) {
    carveCorridor(tiles, opts.width, rooms[i - 1].cx, rooms[i - 1].cy, rooms[i].cx, rooms[i].cy);
  }
  return {
    seed: Math.trunc(opts.seed),
    width: opts.width,
    height: opts.height,
    tiles,
    rooms,
    spawn: { x: rooms[0].cx, y: rooms[0].cy },
    exit: { x: rooms[rooms.length - 1].cx, y: rooms[rooms.length - 1].cy },
  };
}

export function validateDungeon(d: DungeonResult): { ok: boolean; reachableFloors: number; totalFloors: number; issues: string[] } {
  const issues: string[] = [];
  const totalFloors = d.tiles.reduce((acc, v) => acc + (v === 1 ? 1 : 0), 0);
  const visited = new Uint8Array(d.width * d.height);
  const startIdx = d.spawn.y * d.width + d.spawn.x;
  const exitIdx = d.exit.y * d.width + d.exit.x;
  if (d.tiles[startIdx] !== 1) issues.push('Spawn is not on a floor tile');
  if (d.tiles[exitIdx] !== 1) issues.push('Exit is not on a floor tile');

  const queue: number[] = d.tiles[startIdx] === 1 ? [startIdx] : [];
  if (queue.length) visited[startIdx] = 1;
  let head = 0;
  while (head < queue.length) {
    const idx = queue[head++];
    const x = idx % d.width;
    const y = Math.floor(idx / d.width);
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (const [dx, dy] of dirs) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= d.width || ny >= d.height) continue;
      const nIdx = ny * d.width + nx;
      if (!visited[nIdx] && d.tiles[nIdx] === 1) {
        visited[nIdx] = 1;
        queue.push(nIdx);
      }
    }
  }
  if (!visited[exitIdx]) issues.push('Exit is unreachable from spawn');
  if (queue.length !== totalFloors) issues.push(`Disconnected floor tiles: ${totalFloors - queue.length}`);
  return { ok: issues.length === 0, reachableFloors: queue.length, totalFloors, issues };
}
