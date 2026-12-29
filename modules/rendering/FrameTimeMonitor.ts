/** Bounded rolling frame-interval recorder calculating honest FPS and percentiles. */
export interface FrameSummary {
  sampleCount: number;
  effectiveFps: number | null;
  medianMs: number | null;
  p90Ms: number | null;
  p95Ms: number | null;
  p99Ms: number | null;
  over33Ms: number;
}

export class FrameTimeMonitor {
  private readonly samples: number[] = [];

  constructor(private readonly maxSamples = 600) {
    if (maxSamples < 10) throw new RangeError('maxSamples must be >= 10');
  }

  record(frameMs: number): void {
    if (!Number.isFinite(frameMs) || frameMs <= 0) return;
    this.samples.push(frameMs);
    if (this.samples.length > this.maxSamples) {
      this.samples.shift();
    }
  }

  summary(): FrameSummary {
    const n = this.samples.length;
    if (n === 0) {
      return { sampleCount: 0, effectiveFps: null, medianMs: null, p90Ms: null, p95Ms: null, p99Ms: null, over33Ms: 0 };
    }
    const sorted = [...this.samples].sort((a, b) => a - b);
    const pct = (p: number) => sorted[Math.min(n - 1, Math.ceil(p * n) - 1)];
    const total = sorted.reduce((acc, v) => acc + v, 0);
    return {
      sampleCount: n,
      effectiveFps: Number(((1000 * n) / total).toFixed(2)),
      medianMs: Number(pct(0.5).toFixed(2)),
      p90Ms: Number(pct(0.9).toFixed(2)),
      p95Ms: Number(pct(0.95).toFixed(2)),
      p99Ms: Number(pct(0.99).toFixed(2)),
      over33Ms: sorted.filter((ms) => ms > 1000 / 30).length,
    };
  }

  clear(): void {
    this.samples.length = 0;
  }
}
