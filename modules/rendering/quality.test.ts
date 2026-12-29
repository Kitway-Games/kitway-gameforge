import test from 'node:test';
import assert from 'node:assert/strict';
import { FrameTimeMonitor } from './FrameTimeMonitor';
import { QualityManager } from './QualityManager';
import { computeChunkDiff } from '../loading/ChunkLoader';

test('FrameTimeMonitor computes exact percentiles', () => {
  const mon = new FrameTimeMonitor(100);
  [10, 20, 30, 40].forEach((ms) => mon.record(ms));
  const s = mon.summary();
  assert.equal(s.sampleCount, 4);
  assert.equal(s.medianMs, 20);
  assert.equal(s.p95Ms, 40);
  assert.equal(s.effectiveFps, 40);
  assert.equal(s.over33Ms, 1);
});

test('QualityManager respects cooldown hysteresis and manual lock', () => {
  const qm = new QualityManager('high', { downshiftP95Ms: 34, upshiftP95Ms: 17.5, cooldownMs: 5000 });
  assert.equal(qm.evaluate(45, 0), 'medium');
  assert.equal(qm.evaluate(45, 1000), 'medium'); // cooldown active
  assert.equal(qm.evaluate(45, 6000), 'low');
  qm.setManual('high');
  assert.equal(qm.evaluate(60, 20000), 'high');
});

test('computeChunkDiff applies hysteresis ring', () => {
  const active = new Set(['0,0', '3,0']);
  const diff = computeChunkDiff(active, 0, 0, 50, 1, 2);
  assert.deepEqual(diff.toUnload, ['3,0']);
  assert.ok(diff.toLoad.length > 0);
});
