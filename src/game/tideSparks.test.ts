import test from 'node:test';
import assert from 'node:assert/strict';
import {
  createInitialState,
  startGame,
  stepGame,
  computeFrameStats,
  type InputState,
} from './tideSparks';

const NO_INPUT: InputState = {
  left: false,
  right: false,
  up: false,
  down: false,
  pointerX: null,
  pointerY: null,
};

test('startGame transitions from title to playing with safe starting sparks', () => {
  const initial = createInitialState(800, 480, 50);
  assert.equal(initial.mode, 'title');
  const started = startGame(initial);
  assert.equal(started.mode, 'playing');
  assert.equal(started.lives, 3);
  assert.equal(started.bestScore, 50);
  assert.ok(started.entities.length >= 2);
});

test('player moves right and stays clamped within arena bounds', () => {
  const state = startGame(createInitialState(400, 300));
  for (let i = 0; i < 60; i++) {
    stepGame(state, 0.03, { ...NO_INPUT, right: true }, () => 0.5);
  }
  assert.ok(state.playerX <= state.width - state.playerR - 8);
  assert.ok(state.playerX > 200);
});

test('collecting a spark increments score and streak', () => {
  const state = startGame(createInitialState(600, 400));
  state.entities = [
    { id: 99, x: state.playerX, y: state.playerY, r: 10, vx: 0, vy: 0, kind: 'spark', phase: 0 },
  ];
  state.spawnTimer = 10;
  state.hazardTimer = 10;
  stepGame(state, 0.016, NO_INPUT, () => 0.5);
  assert.equal(state.score, 10);
  assert.equal(state.streak, 1);
  assert.equal(state.entities.length, 0);
});

test('three coral hits reach gameover state cleanly', () => {
  const state = startGame(createInitialState(600, 400));
  state.spawnTimer = 10;
  state.hazardTimer = 10;
  for (let hit = 0; hit < 3; hit++) {
    state.invulnTimer = 0;
    state.hitstop = 0;
    state.entities = [
      { id: 200 + hit, x: state.playerX, y: state.playerY, r: 16, vx: 0, vy: 0, kind: 'coral', phase: 0 },
    ];
    stepGame(state, 0.016, NO_INPUT, () => 0.5);
  }
  assert.equal(state.lives, 0);
  assert.equal(state.mode, 'gameover');
});

test('computeFrameStats returns honest zero on empty samples and accurate p95', () => {
  assert.deepEqual(computeFrameStats([]), { fps: 0, p95Ms: 0, avgMs: 0 });
  const stats = computeFrameStats([16, 16, 16, 16, 32]);
  assert.equal(stats.p95Ms, 32);
  assert.ok(stats.fps > 50 && stats.fps < 60);
});
