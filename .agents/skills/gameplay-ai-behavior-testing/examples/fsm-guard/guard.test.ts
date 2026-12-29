import assert from 'node:assert/strict';
import test from 'node:test';
import { GuardAgent, DEFAULT_GUARD_CONFIG } from './guard.ts';

test('normal patrol -> chase -> search -> return_home -> patrol cycle has zero anomalies', () => {
  const g = new GuardAgent('guard_01', { x: 0, y: 0 });
  const dt = 0.5;

  // Detect player within 10 m
  assert.equal(
    g.step(dt, { distanceToTarget: 8, hasLineOfSight: true, pathValid: true, position: { x: 1, y: 0 }, atHome: false }),
    'chase'
  );
  // Boundary jitter at 12 m stays in chase due to hysteresis (loseRadius = 14)
  assert.equal(
    g.step(dt, { distanceToTarget: 12, hasLineOfSight: true, pathValid: true, position: { x: 2, y: 0 }, atHome: false }),
    'chase'
  );
  // Target escapes past 14 m -> search
  assert.equal(
    g.step(dt, { distanceToTarget: 15, hasLineOfSight: false, pathValid: true, position: { x: 3, y: 0 }, atHome: false }),
    'search'
  );
  // Search expires after 3.0 s -> return_home
  for (let i = 0; i < 6; i++) {
    g.step(dt, { distanceToTarget: 20, hasLineOfSight: false, pathValid: true, position: { x: 3 + i * 0.2, y: 0 }, atHome: false });
  }
  assert.equal(g.state, 'return_home');
  // Reaches home -> patrol
  assert.equal(
    g.step(dt, { distanceToTarget: 25, hasLineOfSight: false, pathValid: true, position: { x: 0, y: 0 }, atHome: true }),
    'patrol'
  );
  assert.equal(g.anomalies.length, 0);
});

test('stuck detector flags blocked chase agent and triggers recovery to return_home', () => {
  const g = new GuardAgent('guard_stuck', { x: 0, y: 0 });
  g.step(0.5, { distanceToTarget: 5, hasLineOfSight: true, pathValid: true, position: { x: 0, y: 0 }, atHome: false });
  assert.equal(g.state, 'chase');

  // Remain pinned at (0.1, 0) for > stuckTimeoutSec (3.0 s)
  for (let i = 0; i < 7; i++) {
    g.step(0.5, { distanceToTarget: 5, hasLineOfSight: true, pathValid: true, position: { x: 0.1, y: 0 }, atHome: false });
  }
  assert.ok(g.anomalies.some((a) => a.kind === 'stuck'));
  assert.equal(g.state, 'return_home');
});

test('oscillation detector flags rapid repeated state transitions', () => {
  const g = new GuardAgent('guard_osc', { x: 0, y: 0 });
  for (let i = 0; i < 6; i++) {
    const dist = i % 2 === 0 ? 5 : 20;
    const los = i % 2 === 0;
    g.step(0.2, { distanceToTarget: dist, hasLineOfSight: los, pathValid: true, position: { x: i, y: 0 }, atHome: false });
  }
  assert.ok(g.anomalies.some((a) => a.kind === 'oscillation'));
});

test('unreachable target fallback leaves chase after maxUnreachableSec', () => {
  const g = new GuardAgent('guard_unreach', { x: 0, y: 0 }, DEFAULT_GUARD_CONFIG);
  g.step(0.5, { distanceToTarget: 5, hasLineOfSight: true, pathValid: true, position: { x: 0, y: 0 }, atHome: false });
  assert.equal(g.state, 'chase');

  for (let i = 0; i < 5; i++) {
    g.step(0.5, { distanceToTarget: 5, hasLineOfSight: true, pathValid: false, position: { x: i, y: 0 }, atHome: false });
  }
  assert.ok(g.anomalies.some((a) => a.kind === 'unreachable_timeout'));
  assert.equal(g.state, 'return_home');
});

test('invalid direct transition is rejected and recorded as anomaly', () => {
  const g = new GuardAgent('guard_bad_edge', { x: 0, y: 0 });
  g.transition('search', 'illegal_skip');
  assert.equal(g.state, 'patrol');
  assert.ok(g.anomalies.some((a) => a.kind === 'invalid_transition'));
});

test('history ring buffer stays bounded over long seeded run', () => {
  const g = new GuardAgent('guard_cap', { x: 0, y: 0 }, DEFAULT_GUARD_CONFIG, 8);
  for (let i = 0; i < 40; i++) {
    g.step(0.5, {
      distanceToTarget: i % 2 === 0 ? 6 : 18,
      hasLineOfSight: i % 2 === 0,
      pathValid: true,
      position: { x: i, y: 0 },
      atHome: i % 4 === 0,
    });
  }
  assert.ok(g.history.length <= 8);
});
