// Ridge Sectors — Zero-dependency world-streaming prototype for babylon-world-streaming.
// Demonstrates dynamic loading and disposal of deterministic 3x3 chunk regions around a moving explorer across a 7x7 sector world.
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');

controls.innerHTML = '<button id="start" type="button">Start</button><button id="pause" type="button">Pause</button><button id="restart" type="button">Restart</button>';

const CHUNK = 220;
const WORLD_HALF = 3;
const loadedChunks = new Map();
const keys = new Set();
const samples = [];
const player = { x: 0, y: 0 };
let mode = 'title';
let loads = 0;
let disposals = 0;
let beacons = 0;
let w = 800;
let h = 500;
let last = 0;
let lastHud = 0;

function hash(cx, cy, i) {
  const s = Math.sin(cx * 127.1 + cy * 311.7 + i * 74.7) * 43758.5453;
  return s - Math.floor(s);
}

function loadChunk(cx, cy) {
  const key = `${cx},${cy}`;
  if (loadedChunks.has(key)) return;
  const props = [];
  for (let i = 0; i < 6; i++) {
    props.push({
      x: cx * CHUNK + (hash(cx, cy, i) - 0.5) * (CHUNK - 36),
      y: cy * CHUNK + (hash(cx, cy, i + 9) - 0.5) * (CHUNK - 36),
      r: 8 + hash(cx, cy, i + 21) * 14,
      beacon: i === 0,
      collected: false,
    });
  }
  loadedChunks.set(key, { cx, cy, props });
  loads += 1;
}

function syncChunks() {
  const pcx = Math.round(player.x / CHUNK);
  const pcy = Math.round(player.y / CHUNK);
  const needed = new Set();
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      const cx = Math.max(-WORLD_HALF, Math.min(WORLD_HALF, pcx + dx));
      const cy = Math.max(-WORLD_HALF, Math.min(WORLD_HALF, pcy + dy));
      const key = `${cx},${cy}`;
      needed.add(key);
      loadChunk(cx, cy);
    }
  }
  for (const key of Array.from(loadedChunks.keys())) {
    if (!needed.has(key)) {
      loadedChunks.delete(key);
      disposals += 1;
    }
  }
}

function reset() {
  player.x = 0;
  player.y = 0;
  loadedChunks.clear();
  loads = 0;
  disposals = 0;
  beacons = 0;
  samples.length = 0;
  mode = 'playing';
  syncChunks();
  last = 0;
  document.querySelector('#pause').textContent = 'Pause';
}

function resize() {
  w = Math.max(320, canvas.clientWidth || window.innerWidth);
  h = Math.max(240, canvas.clientHeight || window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function update(dt) {
  const mx = Number(keys.has('ArrowRight') || keys.has('KeyD')) - Number(keys.has('ArrowLeft') || keys.has('KeyA'));
  const my = Number(keys.has('ArrowDown') || keys.has('KeyS')) - Number(keys.has('ArrowUp') || keys.has('KeyW'));
  const len = Math.max(1, Math.hypot(mx, my));
  const limit = WORLD_HALF * CHUNK + CHUNK * 0.4;
  player.x = Math.max(-limit, Math.min(limit, player.x + (mx / len) * 260 * dt));
  player.y = Math.max(-limit, Math.min(limit, player.y + (my / len) * 260 * dt));
  syncChunks();

  for (const chunk of loadedChunks.values()) {
    for (const p of chunk.props) {
      if (p.beacon && !p.collected && Math.hypot(p.x - player.x, p.y - player.y) < 22) {
        p.collected = true;
        beacons += 1;
      }
    }
  }
}

function render(now) {
  ctx.fillStyle = '#071421';
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  ctx.translate(w / 2 - player.x, h / 2 - player.y);

  for (const chunk of loadedChunks.values()) {
    const x0 = chunk.cx * CHUNK - CHUNK / 2;
    const y0 = chunk.cy * CHUNK - CHUNK / 2;
    ctx.fillStyle = (chunk.cx + chunk.cy) % 2 === 0 ? '#0d2236' : '#102941';
    ctx.fillRect(x0 + 2, y0 + 2, CHUNK - 4, CHUNK - 4);
    ctx.strokeStyle = '#1f4e6d';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(x0 + 2, y0 + 2, CHUNK - 4, CHUNK - 4);

    ctx.fillStyle = '#64748b';
    ctx.font = '11px monospace';
    ctx.fillText(`sector ${chunk.cx},${chunk.cy}`, x0 + 10, y0 + 18);

    for (const p of chunk.props) {
      if (p.beacon && !p.collected) {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(p.x, p.y, 9 + Math.sin(now * 0.005) * 2, 0, Math.PI * 2);
        ctx.fill();
      } else if (!p.beacon) {
        ctx.fillStyle = '#255473';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.fillStyle = '#14b8a6';
  ctx.beginPath();
  ctx.arc(player.x, player.y, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (now - lastHud > 150) {
    lastHud = now;
    stats.textContent =
      mode === 'title'
        ? 'Press Start · Roam across sectors to load & dispose chunks'
        : `Active chunks: ${loadedChunks.size} · Loads: ${loads} · Disposed: ${disposals} · Beacons: ${beacons}`;
  }
}

function frame(now) {
  if (mode === 'playing' && !document.hidden) {
    if (last > 0) {
      const dtMs = now - last;
      if (dtMs > 0 && dtMs < 250) { samples.push(dtMs); if (samples.length > 200) samples.shift(); }
      update(Math.min(0.05, dtMs / 1000));
    }
  }
  render(now);
  last = now;
  requestAnimationFrame(frame);
}

document.querySelector('#start').onclick = reset;
document.querySelector('#restart').onclick = reset;
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; last = 0; e.currentTarget.textContent = 'Pause'; }
};
window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => keys.delete(e.code));
window.addEventListener('blur', () => keys.clear());

syncChunks();
window.gameReady = true;
window.gameState = () => ({ mode, activeChunks: loadedChunks.size, loads, disposals, beacons, x: player.x, y: player.y });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Canvas 2D chunk-streaming prototype.' });
resize();
requestAnimationFrame(frame);
