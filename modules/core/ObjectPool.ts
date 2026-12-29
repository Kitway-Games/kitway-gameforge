/** Reusable object pool to reduce per-frame allocation and GC spikes. */
export class ObjectPool<T> {
  private readonly free: T[] = [];
  private readonly active = new Set<T>();

  constructor(
    private readonly factory: () => T,
    private readonly resetFn: (item: T) => void,
    initialSize = 0,
    private readonly maxSize = 1024,
  ) {
    if (initialSize < 0 || maxSize < initialSize) {
      throw new RangeError('Invalid pool size bounds');
    }
    for (let i = 0; i < initialSize; i++) {
      this.free.push(this.factory());
    }
  }

  acquire(): T {
    const item = this.free.length > 0 ? this.free.pop()! : this.factory();
    this.active.add(item);
    return item;
  }

  release(item: T): void {
    if (!this.active.delete(item)) return;
    this.resetFn(item);
    if (this.free.length < this.maxSize) {
      this.free.push(item);
    }
  }

  releaseAll(): void {
    for (const item of Array.from(this.active)) {
      this.release(item);
    }
  }

  get activeCount(): number {
    return this.active.size;
  }

  get freeCount(): number {
    return this.free.length;
  }
}
