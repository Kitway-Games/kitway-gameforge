/** Hysteresis grid chunk selector avoiding load/unload thrashing on borders. */
export interface ChunkCoord {
  cx: number;
  cz: number;
}

export function chunkKey(c: ChunkCoord): string {
  return `${c.cx},${c.cz}`;
}

export function computeChunkDiff(
  activeKeys: ReadonlySet<string>,
  playerX: number,
  playerZ: number,
  chunkSize: number,
  loadRadius: number,
  unloadRadius: number,
): { toLoad: ChunkCoord[]; toUnload: string[] } {
  if (unloadRadius < loadRadius) {
    throw new RangeError('unloadRadius must be >= loadRadius to prevent border thrashing');
  }
  const pcx = Math.floor(playerX / chunkSize);
  const pcz = Math.floor(playerZ / chunkSize);
  const toLoad: ChunkCoord[] = [];
  for (let dx = -loadRadius; dx <= loadRadius; dx++) {
    for (let dz = -loadRadius; dz <= loadRadius; dz++) {
      const c = { cx: pcx + dx, cz: pcz + dz };
      if (!activeKeys.has(chunkKey(c))) toLoad.push(c);
    }
  }
  const toUnload: string[] = [];
  for (const key of activeKeys) {
    const [sx, sz] = key.split(',');
    const cx = Number(sx);
    const cz = Number(sz);
    if (Math.abs(cx - pcx) > unloadRadius || Math.abs(cz - pcz) > unloadRadius) {
      toUnload.push(key);
    }
  }
  return { toLoad, toUnload };
}
