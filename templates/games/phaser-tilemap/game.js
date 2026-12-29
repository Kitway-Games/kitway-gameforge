// Lantern Cavern — Zero-dependency tilemap explorer prototype for phaser-tilemap.
// Demonstrates grid collision, key collection, locked exit gate, and crisp responsive rendering.
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');
controls.innerHTML = '<button id="start" type="button">Start</button><button id="pause" type="button">Pause</button><button id="restart" type="button">Restart</button>';

const BASE_MAP = [
  '############',
  '#P..#...K..#',
  '#.#.#.####.#',
  '#.#...#..#.#',
  '#.###.#..#.#',
  '#..K..#..#E#',
  '#..####..###',
  '#.....K....#',
  '############',
];
let map = [];
let player = { x: 1, y: 1 };
let keysGot = 0;
let moves = 0;
let mode = 'title';
let w = 800;
let h = 500;

function reset() {
  map = BASE_MAP.map((row) => row.split(''));
  player = { x: 1, y: 1 };
  keysGot = 0;
  moves = 0;
  mode = 'playing';
  document.querySelector('#pause').textContent = 'Pause';
  draw();
}

function resize() {
  w = Math.max(320, canvas.clientWidth || window.innerWidth);
  h = Math.max(240, canvas.clientHeight || window.innerHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  draw();
}

function step(dx, dy) {
  if (mode !== 'playing') return;
  const nx = player.x + dx;
  const ny = player.y + dy;
  const row = map[ny];
  if (!row) return;
  const tile = row[nx];
  if (tile === '#' || tile === undefined) return;
  if (tile === 'E' && keysGot < 3) return;
  player.x = nx;
  player.y = ny;
  moves += 1;
  if (tile === 'K') {
    keysGot += 1;
    map[ny][nx] = '.';
  }
  if (tile === 'E' && keysGot >= 3) {
    mode = 'victory';
  }
  draw();
}

function draw() {
  ctx.fillStyle = '#071421';
  ctx.fillRect(0, 0, w, h);
  if (!map.length) return;
  const cols = map[0].length;
  const rows = map.length;
  const tile = Math.floor(Math.min((w - 40) / cols, (h - 140) / rows, 48));
  const ox = Math.floor((w - cols * tile) / 2);
  const oy = Math.floor((h - rows * tile) / 2) + 28;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const ch = map[y][x];
      ctx.fillStyle = ch === '#' ? '#1d3a54' : '#0b2033';
      ctx.fillRect(ox + x * tile, oy + y * tile, tile - 2, tile - 2);
      if (ch === 'K') {
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath();
        ctx.arc(ox + x * tile + tile / 2 - 1, oy + y * tile + tile / 2 - 1, tile * 0.24, 0, Math.PI * 2);
        ctx.fill();
      } else if (ch === 'E') {
        ctx.fillStyle = keysGot >= 3 ? '#10b981' : '#64748b';
        ctx.fillRect(ox + x * tile + 4, oy + y * tile + 4, tile - 10, tile - 10);
      }
    }
  }
  ctx.fillStyle = '#14b8a6';
  ctx.beginPath();
  ctx.arc(ox + player.x * tile + tile / 2 - 1, oy + player.y * tile + tile / 2 - 1, tile * 0.3, 0, Math.PI * 2);
  ctx.fill();

  stats.textContent =
    mode === 'title'
      ? 'Press Start · Collect all 3 gold keys to unlock the exit'
      : mode === 'victory'
        ? `ESCAPED in ${moves} moves · Press Restart`
        : `Keys ${keysGot}/3 · Moves ${moves}`;
}

document.querySelector('#start').onclick = reset;
document.querySelector('#restart').onclick = reset;
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; e.currentTarget.textContent = 'Pause'; }
};
window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => {
  if (e.code === 'ArrowLeft' || e.code === 'KeyA') step(-1, 0);
  if (e.code === 'ArrowRight' || e.code === 'KeyD') step(1, 0);
  if (e.code === 'ArrowUp' || e.code === 'KeyW') step(0, -1);
  if (e.code === 'ArrowDown' || e.code === 'KeyS') step(0, 1);
  if (e.code === 'Enter' && mode === 'title') reset();
});
reset();
mode = 'title';
window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'phaser', keysGot, moves, x: player.x, y: player.y });
resize();
draw();
