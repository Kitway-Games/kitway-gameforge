/** Resilient versioned save manager with safe in-memory fallback for blocked storage. */
export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export class MemoryStorage implements StorageLike {
  private readonly map = new Map<string, string>();
  getItem(key: string): string | null { return this.map.get(key) ?? null; }
  setItem(key: string, value: string): void { this.map.set(key, value); }
  removeItem(key: string): void { this.map.delete(key); }
}

export interface SaveEnvelope<T> {
  schemaVersion: number;
  data: T;
}

export class SaveManager<T> {
  private readonly fallback = new MemoryStorage();
  private usingFallback = false;

  constructor(
    private readonly key: string,
    private readonly currentVersion: number,
    private readonly defaults: () => T,
    private readonly migrate: (fromVersion: number, raw: unknown) => T,
    private readonly storage: StorageLike | null = null,
  ) {}

  get isPersistent(): boolean {
    return this.storage !== null && !this.usingFallback;
  }

  load(): T {
    const store = this.usingFallback || !this.storage ? this.fallback : this.storage;
    try {
      const raw = store.getItem(this.key);
      if (!raw) return this.defaults();
      const parsed = JSON.parse(raw) as Partial<SaveEnvelope<unknown>>;
      if (typeof parsed.schemaVersion !== 'number' || !('data' in parsed)) {
        return this.defaults();
      }
      if (parsed.schemaVersion === this.currentVersion) {
        return parsed.data as T;
      }
      return this.migrate(parsed.schemaVersion, parsed.data);
    } catch {
      this.usingFallback = true;
      return this.defaults();
    }
  }

  save(data: T): boolean {
    const envelope: SaveEnvelope<T> = { schemaVersion: this.currentVersion, data };
    const serialized = JSON.stringify(envelope);
    if (this.storage && !this.usingFallback) {
      try {
        this.storage.setItem(this.key, serialized);
        return true;
      } catch {
        this.usingFallback = true;
      }
    }
    this.fallback.setItem(this.key, serialized);
    return false;
  }

  clear(): void {
    this.fallback.removeItem(this.key);
    if (this.storage) {
      try { this.storage.removeItem(this.key); } catch { /* ignore blocked storage */ }
    }
  }
}
