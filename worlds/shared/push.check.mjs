// node shared/push.check.mjs : swipes as a Mac sends them, and the clicks of a mouse wheel
import { pushes } from './push.js';
import assert from 'node:assert/strict';
const swipe = (peak, fade = .955) => { const a = [2, 6, 14, 28, 46, 60, peak, peak, peak * .92].map(v => Math.min(v, peak)); for (let v = peak * .9; v >= 1; v *= fade) a.push(v); return a.map(Math.round); };
// every: ms between two pushes; the fingers of the next one end the tail of the one before. hush: ms without events when they land
const run = (list, every, { hush = 0, beat = 1000 / 60, busy = () => false } = {}) => {
  const p = pushes(); let t = 0, kept = 0; const steps = [];
  list.forEach((one, i) => { const end = i === list.length - 1 ? Infinity : (i + 1) * every - hush; t = Math.max(t, i * every); for (const v of one) { if (t >= end) break; kept += v; if (!busy(t)) { const { step } = p.read(kept, t); kept = 0; if (step) steps.push(step); } t += beat; } });
  return steps;
};
let n = 0; const is = (name, got, want) => { if (got.length !== want) { console.log(`${name}: ${got.length} instead of ${want}`); process.exitCode = 1; } else n++; };
for (const beat of [1000 / 60, 1000 / 120]) for (const peak of [30, 70, 160, 400]) {
  is(`one swipe of ${peak}`, run([swipe(peak)], 0, { beat }), 1);
  is(`a long tail of ${peak}`, run([swipe(peak, .985)], 0, { beat }), 1);
  for (const every of [350, 600, 900]) for (const hush of [0, 60, 120]) is(`four of ${peak}, ${every} ms, hush ${hush}`, run(Array(4).fill(swipe(peak)), every, { hush, beat }), 4);
}
// a page that draws slowly gets several events as one: 200 ms lost out of every 500, or every picture 50 ms late
for (const peak of [30, 70, 160]) for (const [name, busy] of [['stalls', t => t % 500 > 300], ['late stalls', t => t % 430 < 200], ['20 pictures a second', t => Math.round(t * 60 / 1000) % 3 > 0]]) {
  is(`one of ${peak}, ${name}`, run([swipe(peak)], 0, { busy }), 1);
  is(`a long tail of ${peak}, ${name}`, run([swipe(peak, .985)], 0, { busy }), 1);
}
const back = run([swipe(70), swipe(70).map(v => -v)], 300); assert.deepEqual(back, [1, -1]); n++;
is('three slow clicks', run([[100], [100], [100]], 400), 3);
is('a quick burst of clicks', run([[100, 100, 100, 100]], 0, { beat: 45 }), 1);
is('a wheel that keeps turning for 2 s', run([Array(40).fill(100)], 0, { beat: 50 }), 3);
is('clicks 200 ms apart', run([[100, 100, 100]], 0, { beat: 200 }), 3);
is('a brush of the finger', run([[1, 2, 3, 3, 2, 1]], 0), 0);
for (const beat of [1000 / 60, 1000 / 120]) for (const [hard, light, every] of [[160, 30, 450], [400, 30, 600], [160, 50, 350]]) is(`${hard}, then ${light}`, run([swipe(hard), swipe(light)], every, { beat }), 2);
for (const v of [2, 6]) is(`a slow drag of ${v} px an event`, run([Array(66).fill(v)], 0), 1);
is('two slow pushes with a pause', run([Array(8).fill(8), Array(8).fill(8)], 400), 2);
for (const every of [290, 400]) for (const v of [4, 6]) is(`two slow pushes of ${v} px, ${every} ms`, run([Array(8).fill(v), Array(8).fill(v)], every), 2);
is('two slow pushes, 30 events a second', run([Array(8).fill(4), Array(8).fill(4)], 400, { beat: 1000 / 30 }), 2);
for (const every of [250, 300]) { is(`ten clicks of 15 px, ${every} ms`, run(Array(10).fill([15]), every), 5); is(`twelve clicks of 4 px, ${every} ms`, run(Array(12).fill([4]), every), 2); }
is('a finger that trembles', run([[30, 20, -1, 14, 10]], 0), 1);
is('an uneven tail', run([swipe(70).map((v, i) => i > 14 && i % 7 === 0 ? v * .2 : v)], 0), 1);
is('slow clicks of a Mac mouse, 4 px each', run(Array(12).fill([4]), 500), 2);
is('a fine wheel, ten notches of 4 x 15 px', run(Array(10).fill([15, 15, 15, 15]), 300), 10);
is('clicks of 32 px', run(Array(4).fill([32]), 250), 4);
is('clicks that speed up', run([[30], [60], [90], [120]], 250), 4);
is('a hard swipe, 200 ms of silence, a light one', run([swipe(160), swipe(30)], 650, { hush: 200 }), 2);
// noise and uneven beats: one swipe is one step, two are two
{ let seed = 7, wrong = 0; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 2000; i++) { const rough = v => swipe(v, .95 + r() * .03).map(v => Math.max(1, Math.round(v * (.7 + r() * .6)))), beat = r() < .5 ? 1000 / 60 : 1000 / 120; if (run([rough(25 + r() * 375)], 0, { beat }).length !== 1) wrong++; if (run([rough(25 + r() * 375), rough(25 + r() * 375)], 350 + r() * 600, { beat }).length !== 2) wrong++; }
  if (wrong > 4) { console.log(`4000 rough runs: ${wrong} wrong`); process.exitCode = 1; } else n++; }
{ const p = pushes(); let s = 0, t = 0; const [first, ...others] = swipe(120); p.read(first, 0); p.spend(0); for (const v of others) s += Math.abs(p.read(v, t += 16).step); assert.equal(s, 0); n++; }
// a slanted swipe goes one way, an uneven first event does not turn it
for (const [x, y] of [[-38, 40], [40, -38], [38, 40], [-20, 20]]) { const p = pushes(); let t = 0, steps = 0, zero = 0; for (const v of swipe(60)) { const k = v / 60, { delta } = p.along({ deltaX: x * k * (.9 + t % 3 * .1), deltaY: y * k, timeStamp: t += 16 }); if (!delta) zero++; steps += Math.abs(p.read(delta, t).step); } assert.equal(steps, 1); assert.equal(zero, 0); n++; }
const way = list => { const p = pushes(); let t = 0; return list.map(([deltaX, deltaY]) => p.read(p.along({ deltaX, deltaY, timeStamp: t += 16 }).delta, t).step).filter(Boolean); };
const slope = (x, y, first = [], l = swipe(60)) => [...first, ...l.map(v => [Math.round(v * x), Math.round(v * y)])];
for (const [name, list, want] of [['down after (1,0)', [[1, 0], [-3, 5], [-6, 10], [-12, 20], [-24, 40]], [1]], ['right after (1,-1)', [[1, -1], [5, -3], [10, -6], [20, -12], [40, -24]], [1]],
  ['two down, the second begins with (1,0)', [...slope(-.5, 1).slice(0, 40), ...slope(-.5, 1, [[1, 0]])], [1, 1]], ['right, then down', [...slope(1, -.2).slice(0, 40), ...slope(-.3, 1)], [1, 1]],
  ['a curve from right to up', swipe(60).map((v, i) => [Math.round(v * Math.cos(.6 + i * .006)), -Math.round(v * Math.sin(.6 + i * .006))]), [1]]]) { try { assert.deepEqual(way(list), want, name); n++; } catch (e) { console.log(name, way(list)); process.exitCode = 1; } }
for (const l of [[4, 8, 12, 16, 12, 8, 4], [8, 12, 16, 12, 8]]) { assert.deepEqual(way([...slope(1, 0).slice(0, 30), ...slope(0, 1, [], l)]), [1, 1], 'right, then a short push down'); n++; }
// slanted pairs with a stray first pixel and uneven events
{ let seed = 3, wrong = 0; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 2000; i++) { const flat = r() < .5, two = r() < .5, list = [], want = [];
    for (let k = 0; k < 2; k++) { const d = r() < .5 ? 1 : -1, s = (r() * 2 - 1) * .6, l = swipe(25 + r() * 300, .95 + r() * .03); want.push(d); if (r() < .5) list.push([Math.round(r() * 2 - 1), Math.round(r() * 2 - 1) || 1]);
      for (const v of k ? l : l.slice(0, 22 + r() * 40)) { const a = Math.round(v * d * (.8 + r() * .4)), b = Math.round(v * s * (.8 + r() * .4)); if (a || b) list.push((k ? two : flat) ? [a, b] : [b, a]); } }
    if (way(list).join() !== want.join()) wrong++; }
  if (wrong > 12) { console.log(`2000 slanted pairs: ${wrong} wrong`); process.exitCode = 1; } else n++; }
{ const p = pushes(); let t = 0; for (const v of swipe(60).slice(0, 30)) p.read(p.along({ deltaX: v, deltaY: 0, timeStamp: t += 16 }).delta, t); const first = p.along({ deltaX: 0, deltaY: 2, timeStamp: t += 16 }); assert.ok(first.delta && !first.flat, 'straight down after a sideways swipe'); n++; }
for (const d of [35, 40, 42, 45]) for (const peak of [30, 90, 250]) { const a = d * Math.PI / 180; assert.equal(way(swipe(peak).map(v => [-Math.round(v * Math.sin(a)), Math.round(v * Math.cos(a))])).length, 1, `one straight swipe at ${d} degrees`); n++; }
console.log(n + ' ok');
