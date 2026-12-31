// node shared/pace.check.mjs: phones made of numbers
import { pace } from './pace.js';
const run = (name, cost, seconds, want, bare = 0, rest = () => true) => { let t = 0; let ring; const p = pace(bare && (f => { ring = f; })), log = []; let lowTime = 0; for (let i = 0; bare && i < 90; i++) ring(t += i % 4 ? bare : bare * 2); while (t < seconds * 1000) { const d = cost(t, p.scale); t += d; if (p.step(t, rest(t))) log.push((t / 1000).toFixed(1) + 's:' + p.scale); if (p.scale < 1) lowTime += d; }
  const r = { end: p.scale, changes: log.length, soft: +(lowTime / 1000).toFixed(1) }, ok = want(r); console.log(ok ? 'ok  ' : 'FAIL', name, JSON.stringify(r), log.join(' ')); if (!ok) process.exitCode = 1; };
const v = (ms, cap = 60) => Math.ceil(ms / (1000 / cap) - .02) * 1000 / cap;
run('fast phone', () => v(8), 120, r => r.changes === 0);
run('Low Power Mode', () => v(8, 30), 120, r => r.end === 1 && r.changes === 2 && r.soft < 3);
run('Low Power Mode comes and goes', t => v(8, t > 30000 && t < 60000 ? 30 : 60), 120, r => r.end === 1 && r.changes === 2);
run('too many pixels', (t, s) => v(28 * s * s), 60, r => r.end < 1);
run('too many pixels, stays calm', (t, s) => v(28 * s * s), 600, r => r.changes < 9);
run('hot for a while', (t, s) => v((t < 40000 ? 26 : 9) * s * s), 120, r => r.end === 1);
run('slow for another reason', () => v(30), 120, r => r.end === 1 && r.soft < 3);
run('Low Power Mode, known from the start', () => v(8, 30), 120, r => r.changes === 0, 1000 / 30);
run('too many pixels, known beat', (t, s) => v(28 * s * s), 60, r => r.end < 1, 1000 / 60);
run('slow, then Low Power Mode', (t, s) => v(28 * s * s, t > 10000 ? 30 : 60), 120, r => r.end === 1);
run('slow from the start, loading in between', (t, s) => v(28 * s * s), 60, r => r.end < 1, 1000 / 60);
run('slow start on a 120 Hz screen', (t, s) => v((t < 6000 ? 26 : 9) * s * s, 120), 120, r => r.end === 1);
run('fast phone, slow swipes', t => v(t % 6000 < 2000 ? 40 : 8), 120, r => r.changes === 0, 0, t => t % 6000 >= 2000);
