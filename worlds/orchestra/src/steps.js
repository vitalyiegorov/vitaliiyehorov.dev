// One gesture, one scene. A finger is left to the browser, which scrolls and snaps by itself. The marks stay as they are
// during a swipe: Safari 26.2 remembers a mark by its number and jumps to the first scene when marks come and go. A long text may also rest between its ends.
// A scripted move switches snapping off until a finger moves the page up or down, not already at a tap or a sideways swipe: Safari 26 goes back to the stop the finger last reached otherwise.
// The wheel, the trackpad and the keys go through step(). Inside a long text (label, programme) everything scrolls as usual.
import { pushes } from '../../shared/push.js';
const KEY = { ArrowDown: 1, PageDown: 1, ' ': 1, ArrowUp: -1, PageUp: -1 };
// side(d, y): may a sideways push go on to the next mark? undefined where there is no sideways chapter
export function steps(stops, free, quiet, side) {
  const root = document.documentElement, now = () => performance.now(), on = (n, f, o = { passive: true }) => addEventListener(n, f, o);
  let goal = null, since = 0, landed = -1e4, spent = false, still = 0, lastY = -1, held = false;
  const alive = () => !root.classList.contains('flat') && !(window.visualViewport?.scale > 1.01);
  const byHand = () => { root.classList.add('steps'); land(-1); };
  const to = (y, how) => { y = Math.round(y); if (Math.abs(scrollY - y) < 2) return; goal = y; since = now(); byHand(); scrollTo({ top: y, behavior: how || (quiet() ? 'instant' : 'smooth') }); };
  // the long text around the page, if a move in this direction stays inside it
  const inside = (d, y = scrollY) => free().find(([a, b]) => b - a > 3 && (d > 0 ? y > a - 2 && y < b - 2 : y > a + 2 && y < b + 2));
  const push = pushes();
  // on from where the page stands or is already going to
  const step = d => { const y = goal ?? scrollY, S = stops(), n = d > 0 ? S.find(s => s > y + 2) : S.findLast(s => s < y - 2); if (n !== undefined) to(n); };
  const marks = [...document.querySelectorAll('.at')], GO = .10, FLICK = .05;
  let only = -1, from = -1, touch = null, fingers = 0;
  // text: inside a long text nothing holds the page but the end it is moving to
  let text = false;
  const land = (i, t = false) => { if (only === i && text === t) return; only = i; text = t; root.classList.toggle('text', t); };
  const long = d => { const t = inside(d); return t && t[1] - t[0] > innerHeight * .9 ? t : null; }, within = () => long(1) && long(-1);
  on('touchstart', e => {
    goal = null; fingers = e.touches.length; touch = null;
    if (!alive()) { land(-1); byHand(); return; }
    const mid = within(); if (mid && !text) land(-1, true);
    if (fingers !== 1) { if (!mid) land(-1); return; }
    const S = stops(), y = scrollY, coasting = only >= 0 && Math.abs(y - S[only]) > 3;
    from = coasting ? only : S.findIndex(s => Math.abs(s - y) < 30);
    if (from < 0 && !mid) land(-1);
    touch = { x: e.touches[0].clientX, y: e.touches[0].clientY, t: now(), far: 0, axis: 0 };
  });
  on('touchmove', e => {
    if (!touch || e.touches.length !== 1) return;
    const dx = touch.x - e.touches[0].clientX, dy = touch.y - e.touches[0].clientY, a = Math.abs(dy) / innerHeight, ms = now() - touch.t;
    if (!touch.axis) { if (Math.max(Math.abs(dx), Math.abs(dy)) < 8) return; touch.axis = Math.abs(dy) >= Math.abs(dx) ? 1 : 2; }
    if (touch.axis === 2) return;
    root.classList.remove('steps');
    const t = long(Math.sign(dy) || 1);
    if (t) { land(stops().indexOf(dy > 0 ? t[1] : t[0]), true); return; }
    if (from < 0) return;
    touch.far = dy * touch.far < 0 ? a : Math.max(a, Math.abs(touch.far)); touch.far *= Math.sign(dy) || 1;
    const back = Math.abs(touch.far) - a > .05, means = !back && (a > GO || a > FLICK && Math.abs(dy) / Math.max(ms, 1) > .9), to = from + Math.sign(dy);
    if (means && to >= 0 && to < marks.length) land(to);
    else if (back || ms > 90) land(from);
  });
  for (const n of ['touchend', 'touchcancel']) on(n, e => { fingers = e.touches.length; if (!fingers) still = now(); });
  on('pointerdown', () => { held = true; });
  for (const n of ['pointerup', 'pointercancel', 'blur']) on(n, () => { held = false; still = now(); });
  on('wheel', e => {
    if (e.ctrlKey || e.defaultPrevented || !alive()) return;
    const { flat, delta } = push.along(e), may = flat ? side(Math.sign(delta), goal ?? scrollY) : true;
    if (!delta || may === undefined) return;
    byHand();
    const dy = delta * (e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? innerHeight : 1), d = Math.sign(dy), { fresh, step: go } = push.read(dy, e.timeStamp || now());
    if (fresh) spent = false;
    if (goal !== null) { e.preventDefault(); if (go) { spent = true; if (may && !inside(d, goal)) step(d); } return; }
    if (spent) { e.preventDefault(); return; }
    const text = inside(d);
    if (text) { const end = d > 0 ? text[1] : text[0]; if ((scrollY + dy - end) * d >= 0) { e.preventDefault(); spent = true; to(end); } return; }
    e.preventDefault();
    if (go) { spent = true; if (may) step(d); }
  }, { passive: false });
  on('keydown', e => {
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || !alive() || e.target.closest?.('input,textarea,select')) return;
    const end = e.key === 'End' ? 1 : e.key === 'Home' ? -1 : 0, turn = { ArrowRight: 1, ArrowLeft: -1 }[e.key], d = turn ? side(turn, goal ?? scrollY) && turn : e.key === ' ' && e.shiftKey ? -1 : KEY[e.key];
    if (!end && !d || e.key === ' ' && e.target.closest?.('a,button')) return;
    e.preventDefault(); byHand();
    if (end) { to(end > 0 ? stops().at(-1) : 0); return; }
    if (e.repeat && (goal !== null || now() - landed < 320)) return;
    const text = inside(d);
    if (text && text[1] - text[0] < innerHeight * .9) { to(text[d > 0 ? 1 : 0]); return; }
    if (text) { to(Math.max(text[0], Math.min(text[1], (goal ?? scrollY) + d * (e.key.startsWith('Arrow') ? 80 : innerHeight * .82)))); return; }
    if (goal !== null && now() - since < 250) return;
    step(d);
  }, { passive: false });
  return { to, step, update() {
    if (scrollY !== lastY) { lastY = scrollY; still = now(); }
    if ((only >= 0 || text) && !fingers && now() - still > 140 && (!text || !within())) land(-1);
    if (goal !== null && (Math.abs(scrollY - goal) < 1.6 || now() - since > 1600)) { goal = null; landed = now(); }
    // whatever else moved the page (the scroll bar) is brought to the nearest mark
    if (goal === null && !held && root.classList.contains('steps') && alive() && now() - still > 260 && !free().some(([a, b]) => scrollY > a - 2 && scrollY < b + 2)) {
      const n = stops().reduce((p, s) => Math.abs(s - scrollY) < Math.abs(p - scrollY) ? s : p);
      if (Math.abs(n - scrollY) > 2) to(n);
    }
  } };
}
