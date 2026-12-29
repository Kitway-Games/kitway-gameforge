/** Uniform 2D/XZ broad-phase spatial hash reducing O(n^2) proximity queries. */
export interface SpatialEntry<T> {
  x: number;
  z: number;
  radius: number;
  item: T;
}

export class SpatialHash<T> {
  private readonly buckets = new Map<string, SpatialEntry<T>[]>();

  constructor(private readonly cellSize: number) {
    if (cellSize <= 0) throw new RangeError('cellSize must be positive');
  }

  clear(): void {
    this.buckets.clear();
  }

  private key(cx: number, cz: number): string {
    return `${cx},${cz}`;
  }

  insert(entry: SpatialEntry<T>): void {
    const minX = Math.floor((entry.x - entry.radius) / this.cellSize);
    const maxX = Math.floor((entry.x + entry.radius) / this.cellSize);
    const minZ = Math.floor((entry.z - entry.radius) / this.cellSize);
    const maxZ = Math.floor((entry.z + entry.radius) / this.cellSize);
    for (let cx = minX; cx <= maxX; cx++) {
      for (let cz = minZ; cz <= maxZ; cz++) {
        const k = this.key(cx, cz);
        let list = this.buckets.get(k);
        if (!list) {
          list = [];
          this.buckets.set(k, list);
        }
        list.push(entry);
      }
    }
  }

  query(x: number, z: number, radius: number): T[] {
    const minX = Math.floor((x - radius) / this.cellSize);
    const maxX = Math.floor((x + radius) / this.cellSize);
    const minZ = Math.floor((z - radius) / this.cellSize);
    const maxZ = Math.floor((z + radius) / this.cellSize);
    const found = new Set<T>();
    for (let cx = minX; cx <= maxX; cx++) {
      for (let cz = minZ; cz <= maxZ; cz++) {
        const list = this.buckets.get(this.key(cx, cz));
        if (!list) continue;
        for (const entry of list) {
          const dx = entry.x - x;
          const dz = entry.z - z;
          const r = entry.radius + radius;
          if (dx * dx + dz * dz <= r * r) {
            found.add(entry.item);
          }
        }
      }
    }
    return Array.from(found);
  }
}
