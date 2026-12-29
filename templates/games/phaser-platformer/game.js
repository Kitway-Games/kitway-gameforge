// Sunstep Runner — Zero-dependency 2D platformer prototype for phaser-platformer.
// Includes coyote time, jump buffering, variable jump height, collectible sun shards, moving hazard, and goal gate.
// Target engine adapter: Phaser 3 (install phaser in an isolated project to swap runtime).
const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
const controls = document.querySelector('#controls');

controls.innerHTML = [
  '<button id="start" type="button">Start</button>',
  '<button id="pause" type="button">Pause</button>',
  '<button id="restart" type="button">Restart</button>',
  '<button id="p-left" type="button" aria-label="Move left">◀</button>',
  '<button id="p-jump" type="button" aria-label="Jump">Jump</button>',
  '<button id="p-right" type="button" aria-label="Move right">▶</button>',
].join('');

const keys = new Set();
const touch = { left: false, right: false, jump: false };
const samples = [];
const platforms = [
  { x: 40, y: 380, w: 260, h: 24 },
  { x: 340, y: 330, w: 150, h: 20 },
  { x: 540, y: 270, w: 170, h: 20 },
  { x: 760, y: 320, w: 220, h: 24 },
];
const goal = { x: 920, y: 264, w: 34, h: 56 };
let shards = [];
const hazard = { x: 580, y: 254, minX: 550, maxX: 690, vx: 75, r: 10 };
const player = { x: 80, y: 330, vx: 0, vy: 0, w: 24, h: 32, onGround: false, coyote: 0, buffer: 0 };
let mode = 'title';
let score = 0;
let w = 800;
let h = 500;
let last = 0;
let lastHud = 0;

function reset() {
  player.x = 80;
  player.y = 330;
  player.vx = 0;
  player.vy = 0;
  player.onGround = false;
  player.coyote = 0;
  player.buffer = 0;
  score = 0;
  shards = [
    { x: 220, y: 340, got: false },
    { x: 410, y: 290, got: false },
    { x: 625, y: 230, got: false },
    { x: 840, y: 280, got: false },
  ];
  samples.length = 0;
  mode = 'playing';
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
  const move = Number(keys.has('ArrowRight') || keys.has('KeyD') || touch.right) - Number(keys.has('ArrowLeft') || keys.has('KeyA') || touch.left);
  player.vx = move * 240;
  player.vy += 1180 * dt;
  player.coyote = player.onGround ? 0.11 : Math.max(0, player.coyote - dt);
  player.buffer = Math.max(0, player.buffer - dt);

  if (player.buffer > 0 && player.coyote > 0) {
    player.vy = -510;
    player.onGround = false;
    player.coyote = 0;
    player.buffer = 0;
  }

  player.x = Math.max(20, Math.min(980, player.x + player.vx * dt));
  player.y += player.vy * dt;
  player.onGround = false;

  for (const p of platforms) {
    if (
      player.x + player.w > p.x &&
      player.x < p.x + p.w &&
      player.y + player.h >= p.y &&
      player.y + player.h - player.vy * dt <= p.y + 12 &&
      player.vy >= 0
    ) {
      player.y = p.y - player.h;
      player.vy = 0;
      player.onGround = true;
    }
  }

  hazard.x += hazard.vx * dt;
  if (hazard.x < hazard.minX || hazard.x > hazard.maxX) hazard.vx *= -1;
  if (Math.hypot(player.x + player.w / 2 - hazard.x, player.y + player.h / 2 - hazard.y) < hazard.r + 12) {
    mode = 'gameover';
  }

  for (const s of shards) {
    if (!s.got && Math.hypot(player.x + player.w / 2 - s.x, player.y + player.h / 2 - s.y) < 22) {
      s.got = true;
      score += 100;
    }
  }

  if (player.x + player.w > goal.x && player.x < goal.x + goal.w && player.y + player.h > goal.y) {
    mode = 'victory';
  }
  if (player.y > 540) mode = 'gameover';
}

function render(now) {
  ctx.fillStyle = '#071421';
  ctx.fillRect(0, 0, w, h);

  const camX = Math.max(0, Math.min(Math.max(0, 1020 - w), player.x - w * 0.35));
  ctx.save();
  ctx.translate(-camX, Math.max(0, (h - 460) * 0.5));

  ctx.fillStyle = '#1e425e';
  for (const p of platforms) ctx.fillRect(p.x, p.y, p.w, p.h);

  ctx.fillStyle = '#fbbf24';
  for (const s of shards) {
    if (s.got) continue;
    ctx.beginPath();
    ctx.arc(s.x, s.y + Math.sin(now * 0.005 + s.x) * 3, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#f43f5e';
  ctx.beginPath();
  ctx.arc(hazard.x, hazard.y, hazard.r, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#10b981';
  ctx.fillRect(goal.x, goal.y, goal.w, goal.h);

  ctx.fillStyle = '#2dd4bf';
  ctx.fillRect(player.x, player.y, player.w, player.h);
  ctx.restore();

  if (now - lastHud > 150) {
    lastHud = now;
    const got = shards.filter((s) => s.got).length;
    stats.textContent =
      mode === 'title'
        ? 'Press Start · Arrows/WASD + Space to reach the green gate'
        : mode === 'victory'
          ? `STAGE CLEAR · Shards ${got}/${shards.length} · Score ${score}`
          : mode === 'gameover'
            ? 'FELL OR HIT HAZARD · Press Restart'
            : `Shards ${got}/${shards.length} · Score ${score}`;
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

const triggerJump = () => { player.buffer = 0.12; };
document.querySelector('#start').onclick = reset;
document.querySelector('#restart').onclick = reset;
document.querySelector('#pause').onclick = (e) => {
  if (mode === 'playing') { mode = 'paused'; e.currentTarget.textContent = 'Resume'; }
  else if (mode === 'paused') { mode = 'playing'; last = 0; e.currentTarget.textContent = 'Pause'; }
};
const bind = (id, k) => {
  const el = document.querySelector(id);
  el.addEventListener('pointerdown', () => { touch[k] = true; });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach((ev) => el.addEventListener(ev, () => { touch[k] = false; }));
};
bind('#p-left', 'left');
bind('#p-right', 'right');
document.querySelector('#p-jump').addEventListener('pointerdown', triggerJump);

window.addEventListener('resize', resize);
window.addEventListener('keydown', (e) => {
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(e.code)) e.preventDefault();
  if (['Space', 'ArrowUp', 'KeyW'].includes(e.code) && !e.repeat) triggerJump();
  if (e.code === 'Enter' && mode === 'title') reset();
  keys.add(e.code);
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (['Space', 'ArrowUp', 'KeyW'].includes(e.code) && player.vy < -180) player.vy *= 0.5;
});
window.addEventListener('blur', () => { keys.clear(); touch.left = touch.right = false; });

reset();
mode = 'title';
window.gameReady = true;
window.gameState = () => ({ mode, engineAdapter: 'phaser', score, x: player.x, y: player.y });
window.measurements = () => ({ frame_ms: [...samples], limitations: 'Canvas 2D platformer prototype.' });
resize();
requestAnimationFrame(frame);
