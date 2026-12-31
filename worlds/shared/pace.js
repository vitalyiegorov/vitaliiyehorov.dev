// How many pixels a world draws. Full sharpness is the rule; fewer only while that is shown to help.
// A phone in Low Power Mode draws 30 pictures a second whatever they cost, so a slow beat alone proves nothing:
// the beat of the page before its world draws anything tells a capped phone from a slow one, and one try with fewer pixels
// decides the rest: when the beat stays the same the sharp picture comes back at once.
// Every world calls step() before it draws a frame and resizes in that same frame. A canvas resized after drawing is shown empty.
const LESS = .72, BEAT = 1000 / 60;
// clock: false when somebody else counts the time (pace.check.mjs)
export function pace(clock = globalThis.requestAnimationFrame) {
  let bare = [], early = 0, count = 0;
  const listen = t => { if (!bare || ++count > 200) return; if (early && t - early < 60) bare.push(t - early); early = t; clock(listen); };
  if (clock) clock(listen);
  let scale = 1, last = 0, beat = BEAT, times = [], before = 0, trial = '', wait = 0, hold = 0, back = 20000;
  const middle = a => a.sort((x, y) => x - y)[a.length >> 1];
  return {
    get scale() { return scale; },
    // rest: nothing travels, so a change of sharpness cannot be seen. true: the size changed, apply it before drawing
    step(now, rest) {
      if (bare) { if (bare.length > 19) { bare.sort((x, y) => x - y); beat = Math.max(BEAT, bare[bare.length * .05 | 0]); } bare = null; }
      hold ||= now + 2500;
      const d = now - last; last = now;
      if (d > 250 || d <= 0) { times = []; return false; }
      if (now < hold) return false;
      // only pictures at rest are compared: one slow swipe says nothing about the sharpness
      if (!rest) { times = []; return false; }
      if (times.push(d) < 45) return false;
      const m = middle(times); times = [];
      if (trial === 'less') {
        trial = '';
        if (m < before * .85) { wait = now + back; return false; }
        // the pixels were not the reason: sharp again, and this beat is the phone's own
        beat = m; scale = 1; hold = now + 300; return true;
      }
      if (trial === 'more') {
        trial = '';
        if (m > before * 1.2) { scale = LESS; back = Math.min(back * 3, 600000); wait = now + back; hold = now + 300; return true; }
        beat = Math.max(BEAT, m); back = 20000; return false;
      }
      if (m < beat * .8) beat = Math.max(BEAT, m);
      if (scale === 1 && m > beat * 1.22) { before = m; trial = 'less'; scale = LESS; hold = now + 300; return true; }
      if (scale < 1 && now > wait) { before = Math.max(BEAT, m); trial = 'more'; scale = 1; hold = now + 300; return true; }
      return false;
    }
  };
}
