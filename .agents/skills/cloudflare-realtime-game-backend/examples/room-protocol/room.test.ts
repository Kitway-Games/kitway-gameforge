import test from 'node:test';
import assert from 'node:assert/strict';
import { AuthoritativeRoom } from './room.ts';

const cfg = { maxPlayers: 2, maxMessageBytes: 512, maxMessagesPerSec: 3, reconnectGraceMs: 10000 };

test('accepts valid versioned input and clamps axes', () => {
  const room = new AuthoritativeRoom(cfg);
  assert.equal(room.join('p1', 0).ok, true);
  const res = room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 1, payload: { steer: 5, throttle: -2 } }), 0);
  assert.equal(res.ok, true);
  if (res.ok) assert.deepEqual(res.input, { steer: 1, throttle: -1 });
});

test('rejects spoofed score, replay sequence, malformed JSON, and oversized payloads', () => {
  const room = new AuthoritativeRoom(cfg);
  room.join('p1', 0);
  assert.equal(room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 1, score: 9999, payload: { steer: 0, throttle: 0 } }), 0).ok, false);
  assert.equal(room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 1, payload: { steer: 0, throttle: 1 } }), 0).ok, true);
  const replay = room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 1, payload: { steer: 0, throttle: 1 } }), 1000);
  assert.equal(replay.ok === false && replay.code === 'REPLAY', true);
  const badJson = room.handleMessage('p1', '{oops', 2000);
  assert.equal(badJson.ok === false && badJson.code === 'BAD_JSON', true);
  const big = room.handleMessage('p1', 'x'.repeat(600), 3000);
  assert.equal(big.ok === false && big.code === 'TOO_LARGE', true);
});

test('enforces rate limits and reconnect grace eviction', () => {
  const room = new AuthoritativeRoom(cfg);
  room.join('p1', 0);
  assert.equal(room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 1, payload: { steer: 0, throttle: 0 } }), 0).ok, true);
  assert.equal(room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 2, payload: { steer: 0, throttle: 0 } }), 0).ok, true);
  assert.equal(room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 3, payload: { steer: 0, throttle: 0 } }), 0).ok, true);
  const rl = room.handleMessage('p1', JSON.stringify({ v: 1, type: 'input', seq: 4, payload: { steer: 0, throttle: 0 } }), 0);
  assert.equal(rl.ok === false && rl.code === 'RATE_LIMITED', true);

  room.disconnect('p1', 1000);
  assert.deepEqual(room.evictExpired(5000), []);
  assert.deepEqual(room.evictExpired(12000), ['p1']);
});
