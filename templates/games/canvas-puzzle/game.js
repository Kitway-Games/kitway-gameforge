const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');
const stats = document.querySelector('#stats');
document.querySelector('#controls').innerHTML = '<button id="restart">Shuffle</button>';
let board = [1, 2, 3, 4, 5, 6, 7, 0, 8], moves = 0, solved = false, w = 320, h = 320, size = 80, ox = 40, oy = 100;
function resize() {
  w = Math.max(1, canvas.clientWidth); h = Math.max(1, canvas.clientHeight);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  size = Math.floor(Math.min(w - 40, h - 180, 360) / 3);
  ox = Math.floor((w - size * 3) / 2); oy = Math.floor((h - size * 3) / 2) + 30;
  draw();
}
function shuffle() {
  board = [1, 2, 3, 4, 5, 6, 7, 8, 0]; moves = 0; solved = false;
  let blank = 8;
  for (let i = 0; i < 40; i++) {
    const nbrs = [blank - 1, blank + 1, blank - 3, blank + 3].filter((n) => n >= 0 && n < 9 && !(blank % 3 === 0 && n === blank - 1) && !(blank % 3 === 2 && n === blank + 1));
    const pick = nbrs[Math.floor((i * 7 + 3) % nbrs.length)];
    [board[blank], board[pick]] = [board[pick], board[blank]]; blank = pick;
  }
  draw();
}
function draw() {
  ctx.fillStyle = '#071421'; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 9; i++) {
    const val = board[i];
    const x = ox + (i % 3) * size, y = oy + Math.floor(i / 3) * size;
    ctx.fillStyle = val === 0 ? '#0c2236' : '#184b6b';
    ctx.fillRect(x + 4, y + 4, size - 8, size - 8);
    if (val !== 0) {
      ctx.fillStyle = '#f8fafc'; ctx.font = `600 ${Math.floor(size * 0.4)}px system-ui`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(String(val), x + size / 2, y + size / 2);
    }
  }
  stats.textContent = solved ? `SOLVED in ${moves} moves` : `Moves: ${moves}`;
}
canvas.addEventListener('pointerdown', (e) => {
  if (solved) return;
  const r = canvas.getBoundingClientRect();
  const c = Math.floor(((e.clientX - r.left) - ox) / size);
  const row = Math.floor(((e.clientY - r.top) - oy) / size);
  if (c < 0 || c > 2 || row < 0 || row > 2) return;
  const idx = row * 3 + c, blank = board.indexOf(0);
  const adj = Math.abs((idx % 3) - (blank % 3)) + Math.abs(Math.floor(idx / 3) - Math.floor(blank / 3)) === 1;
  if (!adj) return;
  [board[idx], board[blank]] = [board[blank], board[idx]]; moves++;
  solved = board.every((v, i) => (i === 8 ? v === 0 : v === i + 1));
  draw();
});
document.querySelector('#restart').onclick = shuffle;
window.addEventListener('resize', resize);
window.gameReady = true;
window.gameState = () => ({ moves, solved, board: [...board] });
resize(); shuffle();
