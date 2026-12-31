// The one way a world makes sound. Off until a tap; from then on it plays on a silent iPhone too, and comes back after a call, a prompt or another app.
// build(ctx, out) makes the world's own instruments once and returns them.
export function speaker(build) {
  const AC = window.AudioContext || window.webkitAudioContext;
  let ctx, out, kit = null, on = false, held = false, keeper, seen = -1, stuck = false, awake = false, watch;
  // A media element beside the synthesiser: iOS counts the page as a player, which its ring switch does not mute.
  function keep() {
    if (keeper) return;
    const n = 4000, v = new DataView(new ArrayBuffer(44 + n)), text = (at, s) => { for (let i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i)); };
    text(0, 'RIFF'); v.setUint32(4, 36 + n, true); text(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); text(36, 'data'); v.setUint32(40, n, true);
    for (let i = 0; i < n; i++) v.setUint8(44 + i, 128);
    keeper = new Audio(URL.createObjectURL(new Blob([v.buffer], { type: 'audio/wav' })));
    keeper.loop = true; keeper.setAttribute('playsinline', ''); keeper.setAttribute('x-webkit-airplay', 'deny');
  }
  function make() {
    ctx?.close().catch(() => {});
    ctx = new AC(); out = ctx.createGain(); out.gain.value = 0;
    const limit = ctx.createDynamicsCompressor(); limit.threshold.value = -10; limit.ratio.value = 8;
    out.connect(limit).connect(ctx.destination);
    kit = build(ctx, out); stuck = awake = false; seen = -1;
  }
  // must run inside a tap the first time
  function wake() {
    if (!on || !ctx || held || document.hidden) return;
    if (!stuck && awake && ctx.state === 'running' && !keeper.paused) return;
    if (stuck) make();
    awake = true;
    session('playback');
    keeper.play().catch(() => {});
    ctx.resume().catch(() => {});
    out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(1, ctx.currentTime, .12);
  }
  const session = type => { if (navigator.audioSession) try { navigator.audioSession.type = type; } catch {} };
  function stop() { ctx.suspend().catch(() => {}); keeper.pause(); seen = -1; stuck = false; }
  // now: the page is leaving, and iOS stops timers there
  function sleep(now) {
    if (!ctx) return;
    awake = false;
    if (now) { stop(); return; }
    out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(0, ctx.currentTime, .06);
    setTimeout(() => { if (!on || held || document.hidden) stop(); }, 320);
  }
  function set(value) {
    if (!AC) return;
    on = value;
    if (!on) { session('auto'); sleep(); return; }
    // after a call iOS can report a running clock that stands still: the next tap builds a new one
    watch ||= setInterval(() => { if (!on || held || document.hidden || ctx.state !== 'running') return; stuck = ctx.currentTime === seen; seen = ctx.currentTime; }, 1500);
    keep(); if (!ctx) make(); wake();
  }
  if (AC) {
    for (const name of ['click', 'touchend']) document.addEventListener(name, wake, { passive: true, capture: true });
    document.addEventListener('visibilitychange', () => document.hidden ? sleep(true) : wake());
    addEventListener('pagehide', () => sleep(true)); addEventListener('pageshow', wake);
  }
  return {
    able: !!AC, set,
    // play(kit) as soon as the sound that this tap switched on is running
    soon(play) { if (on && ctx) ctx.resume().then(() => { if (this.kit) play(this.kit); }, () => {}); },
    get on() { return on; },
    // the instruments, only while they can be heard
    get kit() { return on && !held && ctx?.state === 'running' ? kit : null; },
    // the world pauses: silent without forgetting that the visitor wants sound
    hold(value) { if (held === value) return; held = value; if (value) sleep(); else wake(); }
  };
}
// two seconds of soft noise, the start of wind, steam and surf
export function noise(ctx) {
  const n = ctx.sampleRate * 2, b = ctx.createBuffer(1, n, ctx.sampleRate), x = b.getChannelData(0);
  for (let i = 0; i < n; i++) x[i] = Math.random() * 2 - 1;
  return b;
}
// a noise that never ends, through one filter: { gain, tone } are its two handles
export function breath(ctx, out, type, tone, q = .7) {
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = noise(ctx); s.loop = true; f.type = type; f.frequency.value = tone; f.Q.value = q; g.gain.value = 0;
  s.connect(f).connect(g).connect(out); s.start();
  return { gain: g.gain, tone: f.frequency };
}
// one short note
export function note(ctx, out, { at = ctx.currentTime, wave = 'sine', hz, to = hz, rise = .005, last, loud }) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = wave; o.frequency.setValueAtTime(hz, at); if (to !== hz) o.frequency.exponentialRampToValueAtTime(to, at + last);
  g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(loud, at + rise); g.gain.exponentialRampToValueAtTime(.0001, at + last);
  o.connect(g).connect(out); o.start(at); o.stop(at + last + .03);
}
