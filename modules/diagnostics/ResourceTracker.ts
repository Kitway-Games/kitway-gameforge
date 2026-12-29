/** Lightweight resource allocation counter to detect restart-cycle leaks. */
export class ResourceTracker {
  private readonly counts = new Map<string, number>();

  acquire(category: string, delta = 1): void {
    this.counts.set(category, (this.counts.get(category) ?? 0) + delta);
  }

  release(category: string, delta = 1): void {
    this.counts.set(category, Math.max(0, (this.counts.get(category) ?? 0) - delta));
  }

  snapshot(): Record<string, number> {
    return Object.fromEntries(this.counts.entries());
  }
}
