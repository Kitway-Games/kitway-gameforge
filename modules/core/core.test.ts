import test from 'node:test';
import assert from 'node:assert/strict';
import { FixedTimestep } from './FixedTimestep';
import { SeededRandom } from './SeededRandom';
import { ObjectPool } from './ObjectPool';
import { DisposableScope } from './DisposableScope';
import { StateMachine } from './StateMachine';

test('FixedTimestep clamps large tab-pause delta and stays deterministic', () => {
  const stepper = new FixedTimestep({ stepSeconds: 1 / 60, maxFrameDeltaSeconds: 0.05, maxStepsPerFrame: 4 });
  let ticks = 0;
  const res = stepper.advance(10, () => { ticks++; });
  assert.equal(ticks, 3);
  assert.ok(res.alpha >= 0 && res.alpha < 1);
});

test('SeededRandom reproduces identical sequences for same seed', () => {
  const a = new SeededRandom(42);
  const b = new SeededRandom(42);
  assert.deepEqual([a.next(), a.next(), a.int(1, 10)], [b.next(), b.next(), b.int(1, 10)]);
});

test('ObjectPool reuses released objects without unbounded growth', () => {
  let created = 0;
  const pool = new ObjectPool(() => ({ id: ++created, active: false }), (o) => { o.active = false; }, 2, 4);
  const first = pool.acquire();
  const second = pool.acquire();
  assert.equal(pool.activeCount, 2);
  assert.equal(created, 2);
  pool.release(first);
  const reused = pool.acquire();
  assert.equal(reused, first);
  assert.equal(created, 2);
  pool.release(second);
  pool.releaseAll();
  assert.equal(pool.activeCount, 0);
});

test('DisposableScope invokes cleanups in reverse order once', () => {
  const order: number[] = [];
  const scope = new DisposableScope();
  scope.add(() => order.push(1));
  scope.add(() => order.push(2));
  scope.dispose();
  scope.dispose();
  assert.deepEqual(order, [2, 1]);
  assert.equal(scope.isDisposed, true);
});

test('StateMachine allows valid transitions and rejects illegal ones', () => {
  const sm = new StateMachine('menu', {
    menu: ['playing'],
    playing: ['paused', 'gameover'],
    paused: ['playing', 'menu'],
    gameover: ['playing', 'menu'],
  });
  assert.equal(sm.transition('gameover'), false);
  assert.equal(sm.transition('playing'), true);
  assert.equal(sm.state, 'playing');
  assert.equal(sm.transition('paused'), true);
});
