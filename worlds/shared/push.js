// Reads pushes out of a stream of wheel events. A Mac adds a fading tail of a second or more to every swipe, without a pause before the next one:
// waiting for silence makes the page look frozen, so a new push is also a stream that has faded and grows again.
// Speed is compared, not size: a browser that was busy sends the events of that time as one big one.
// along(event): { flat, delta }. flat: this event goes more sideways. delta: how far along the way of the whole gesture, which changes only when the other way is clearly stronger: a slanted swipe is one swipe.
// read(delta, time): { fresh: this event begins a push, step: -1, 0 or 1, given once for each push }
const PAUSE = 400, BEAT = 1000 / 60, ENOUGH = 24, APART = 180, TURNING = 700, FAR = 400, TREMBLE = 8;
export function pushes() {
  let last = -Infinity, way = 0, before = 0, sum = 0, speed = 0, sent = false, at = 0, high = 0, low = Infinity, turn = 0, was = 0, since = 0, grown = 0, hush = false, alone = false, flat = false, across = 0, down = 0, total = 0, heard = -Infinity;
  return {
    along(e) {
      // after a pause, or back both ways: a new gesture, which chooses its way again
      if (e.timeStamp - heard > PAUSE || e.deltaX * way < 0 && e.deltaY * way < 0) across = down = total = 0;
      across = across * .5 + Math.abs(e.deltaX); down = down * .5 + Math.abs(e.deltaY);
      // the first pixels say little: until there are enough of them the stronger way wins, later only a clearly stronger one, by more than the last whole pixels of a tail, and that is a new push
      const sure = total > ENOUGH ? 1.5 : 1, few = sure > 1 ? 2 : 0;
      total += Math.abs(e.deltaX) + Math.abs(e.deltaY);
      if (flat ? down > sure * across + few : across > sure * down + few) { flat = !flat; if (sure > 1) last = -Infinity; }
      heard = e.timeStamp;
      const own = flat ? e.deltaX : e.deltaY, over = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      // an event that goes more the other way does not turn this push, and is never nothing: an event nobody answers starts Safari's own scrolling
      return { flat: over, delta: sent && way && flat !== over ? way * Math.abs(own || e.deltaX + e.deltaY) : own || e.deltaX + e.deltaY };
    },
    read(delta, time) {
      const v = Math.abs(delta), d = Math.sign(delta), gap = time - last, now = v * BEAT / Math.max(BEAT / 2, Math.min(gap, PAUSE));
      // the clicks of a mouse wheel stand apart
      const click = gap > 140 && (alone || v >= ENOUGH && Math.abs(v - before) < v * .05);
      alone = gap > 140;
      // two weak events after strong ones, or silence and then a weak one: new fingers have landed
      const weak = Math.max(now, was);
      const still = gap > 140 && now < speed * .25;
      hush ||= still;
      speed = gap > PAUSE || still ? now : weak < speed * .4 ? weak : (speed + now) / 2;
      last = time; before = v; was = now;
      // a finger trembles: one small event the other way is not a turn
      turn = d === way ? 0 : turn + v;
      if (turn && turn < TREMBLE && sent) return { fresh: false, step: 0 };
      let fresh = gap > PAUSE || turn > 0 || click;
      if (!fresh && sent) {
        high = Math.max(high, speed);
        if (speed < high * .6 || low < Infinity) { if (speed <= low) { low = speed; grown = 0; } else grown += v; }
        // grows out of its own tail, or a wheel that keeps turning at full strength
        // noise is short, new fingers go on: after a silence the first strong event is enough
        if (speed <= low * 1.8 + (hush ? 1 : 4)) since = time;
        fresh = low < Infinity ? time - since >= (hush ? 1 : 45) && time - at > APART : speed > high * .9 && time - at > TURNING && sum > FAR;
      }
      if (fresh) { if (sent || turn || gap > 1500) sum = gap > PAUSE || click ? 0 : Math.max((turn || grown) - v, 0); sent = false; turn = 0; way = d; high = 0; low = Infinity; hush = false; grown = 0; }
      sum += v;
      if (sent || sum < ENOUGH) return { fresh, step: 0 };
      sent = true; at = time; high = speed;
      return { fresh, step: d };
    },
    // the rest of this push has nothing more to say
    spend(time) { sent = true; at = time; high = Math.max(high, speed); }
  };
}
