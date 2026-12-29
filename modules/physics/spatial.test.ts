import test from 'node:test';
import assert from 'node:assert/strict';
import { SpatialHash } from './SpatialHash';
import { ArcadeVehicleController } from '../vehicles/ArcadeVehicleController';
import { dampFactor } from '../cameras/CameraSmoothing';
import { AIUpdateScheduler, aiIntervalSeconds } from '../navigation/AIUpdateScheduler';

test('SpatialHash finds nearby entries accurately', () => {
  const hash = new SpatialHash<string>(10);
  hash.insert({ x: 2, z: 3, radius: 1, item: 'near' });
  hash.insert({ x: 50, z: 50, radius: 1, item: 'far' });
  assert.deepEqual(hash.query(0, 0, 5), ['near']);
});

test('ArcadeVehicleController moves identically across 30Hz vs 60Hz steps', () => {
  const cfg = { maxForwardSpeed: 20, maxReverseSpeed: 8, acceleration: 10, brakeDeceleration: 16, coastDrag: 4, turnRateRad: 1.5 };
  const a = new ArcadeVehicleController(cfg);
  const b = new ArcadeVehicleController(cfg);
  for (let i = 0; i < 60; i++) a.step({ throttle: 1, steer: 0, brake: false }, 1 / 60);
  for (let i = 0; i < 30; i++) b.step({ throttle: 1, steer: 0, brake: false }, 1 / 30);
  assert.ok(Math.abs(a.z - b.z) < 0.25);
});

test('dampFactor is frame-rate independent', () => {
  const oneBig = 1 - Math.pow(1 - dampFactor(6, 1 / 60), 2);
  const oneStep = dampFactor(6, 1 / 30);
  assert.ok(Math.abs(oneBig - oneStep) < 1e-6);
});

test('AIUpdateScheduler throttles distant agents', () => {
  assert.ok(aiIntervalSeconds(15) < aiIntervalSeconds(150));
  const sched = new AIUpdateScheduler();
  assert.equal(sched.shouldUpdate('npc-1', 150, 0.016), true);
  assert.equal(sched.shouldUpdate('npc-1', 150, 0.016), false);
});
