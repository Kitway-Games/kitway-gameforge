import test from 'node:test';
import assert from 'node:assert/strict';
import { generateDungeon, validateDungeon } from './generator.ts';

test('same seed produces identical layout deterministically', () => {
  const opts = { width: 40, height: 32, roomAttempts: 24, minRoomSize: 4, maxRoomSize: 8, seed: 2026 };
  const a = generateDungeon(opts);
  const b = generateDungeon(opts);
  assert.deepEqual(a.tiles, b.tiles);
  assert.deepEqual(a.spawn, b.spawn);
  assert.deepEqual(a.exit, b.exit);
});

test('50 consecutive seeds are fully connected and valid', () => {
  for (let seed = 1; seed <= 50; seed++) {
    const d = generateDungeon({ width: 36, height: 28, roomAttempts: 20, minRoomSize: 4, maxRoomSize: 7, seed });
    const res = validateDungeon(d);
    assert.equal(res.ok, true, `Seed ${seed} failed: ${res.issues.join(', ')}`);
  }
});

test('rejects unsafe dimensions', () => {
  assert.throws(
    () => generateDungeon({ width: 9999, height: 32, roomAttempts: 10, minRoomSize: 4, maxRoomSize: 6, seed: 1 }),
    RangeError,
  );
});
