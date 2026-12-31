const COLS = 11;
const ROWS = 2;
const REEL = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789,-';
const FLIP = 0.085;

export function createBoard(canvas, { still, onTick }) {
  const ctx = canvas.getContext('2d');
  const cells = Array.from({ length: COLS * ROWS }, (_, i) => ({ row: Math.floor(i / COLS), col: i % COLS, cur: ' ', next: ' ', goal: ' ', left: 0, t: 0, wait: 0 }));
  const faces = new Map();
  let w = 0, h = 0, gap = 0, dpr = 1, dirty = true, isFirst = true;

  function face(char, row) {
    const key = char + row;
    let c = faces.get(key);
    if (c) return c;
    c = document.createElement('canvas');
    c.width = Math.ceil(w); c.height = Math.ceil(h);
    const g = c.getContext('2d');
    const paint = g.createLinearGradient(0, 0, 0, h);
    paint.addColorStop(0, '#35404a'); paint.addColorStop(0.49, '#232c35'); paint.addColorStop(0.51, '#2c363f'); paint.addColorStop(1, '#1b232b');
    g.fillStyle = paint;
    g.beginPath(); g.roundRect(0, 0, w, h, w * 0.13); g.fill();
    g.fillStyle = row ? '#f4c25b' : '#fff6e8';
    g.font = `700 ${h * 0.79}px "Bricolage Grotesque", sans-serif`;
    g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    const m = g.measureText(char === ' ' ? '' : char);
    const s = Math.min(1, (w * 0.86) / Math.max(1, m.width));
    g.save(); g.translate(w / 2, h * 0.775); g.scale(s, 1); g.fillText(char, 0, 0); g.restore();
    faces.set(key, c);
    return c;
  }

  function resize() {
    const box = canvas.clientWidth;
    if (!box) return;
    dpr = Math.min(3, window.devicePixelRatio || 1);
    gap = Math.max(2, Math.round(box * 0.008)) * dpr;
    w = (box * dpr - gap * (COLS - 1)) / COLS;
    h = w * 1.42;
    canvas.width = Math.round(box * dpr);
    canvas.height = Math.round(h * ROWS + gap * 2);
    canvas.style.height = `${canvas.height / dpr}px`;
    faces.clear();
    dirty = true;
  }

  function set(rows) {
    cells.forEach((c) => {
      const goal = (rows[c.row] || '').padEnd(COLS)[c.col];
      if (goal === c.goal) return;
      c.goal = goal;
      // the name is there at once, only later stops turn the flaps
      if (still() || isFirst) { c.cur = c.next = goal; c.left = 0; c.t = 0; return; }
      if (!c.left) c.wait = c.col * 0.028 + c.row * 0.12;
      c.left = 3 + ((c.col * 7 + c.row * 3) % 4);
      if (!c.t) c.next = REEL[Math.floor(Math.random() * REEL.length)];
    });
    dirty = true;
    isFirst = false;
  }

  const half = (img, top, x, y, squash, shade) => {
    const hh = h / 2;
    ctx.save();
    ctx.translate(x, y + hh);
    ctx.scale(1, squash);
    if (top) ctx.drawImage(img, 0, 0, w, hh, 0, -hh, w, hh);
    else ctx.drawImage(img, 0, hh, w, hh, 0, 0, w, hh);
    if (shade) { ctx.fillStyle = `rgba(4,8,12,${shade})`; ctx.fillRect(0, top ? -hh : 0, w, hh); }
    ctx.restore();
  };

  function update(dt) {
    let moving = false;
    let ticked = false;
    for (const c of cells) {
      if (!c.left) continue;
      moving = true;
      if (c.wait > 0) { c.wait -= dt; continue; }
      c.t += dt / FLIP;
      if (c.t >= 1) {
        c.t = 0; c.cur = c.next; c.left--; ticked = true;
        if (c.left <= 1) c.next = c.goal;
        else c.next = REEL[Math.floor(Math.random() * REEL.length)];
        if (c.left === 0) c.cur = c.goal;
      }
    }
    if (ticked) onTick();
    if (!w || !(moving || dirty)) return;
    dirty = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const c of cells) {
      const x = c.col * (w + gap), y = c.row * (h + gap * 2);
      const from = face(c.cur, c.row);
      if (c.t > 0) {
        const to = face(c.next, c.row);
        half(to, true, x, y, 1, 0);
        half(from, false, x, y, 1, 0);
        const a = c.t * Math.PI;
        if (c.t < 0.5) half(from, true, x, y, Math.max(0.02, Math.cos(a)), 0.55 * c.t * 2);
        else half(to, false, x, y, Math.max(0.02, -Math.cos(a)), 0.55 * (1 - c.t) * 2);
      } else ctx.drawImage(from, x, y);
      ctx.fillStyle = 'rgba(6,10,14,.8)';
      ctx.fillRect(x, y + h / 2 - dpr * 0.6, w, dpr * 1.2);
    }
  }
  return { resize, set, update };
}
