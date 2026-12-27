/* Both Ship: scroll-linked typographic behaviour.
 * Native scroll only. Every scene reads a single progress value, eases toward it,
 * and applies transforms or opacity. Reversible, pausable, and off under reduced motion.
 */
(() => {
  'use strict';

  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  let motionOn = false;
  let scenes = [];
  let active = new Set();
  let io = null;
  let raf = 0;
  let lastTime = 0;
  let resizeTimer = 0;
  let refreshTimer = 0;

  const setT = (el, value) => {
    if (value) el.style.transform = value;
    else el.style.removeProperty('transform');
  };

  /* ---------- Scene builders ---------- */

  function slicePlan(scene) {
    scene.querySelectorAll('.slices').forEach((el) => {
      if (el.dataset.built) return;
      const text = (el.dataset.text || el.textContent || '').trim();
      if (!text) return;
      const N = 10;
      el.textContent = '';
      el.classList.add('is-sliced');
      el.style.setProperty('--n', N);
      for (let i = 0; i < N; i++) {
        const slice = document.createElement('span');
        slice.className = 'slice';
        slice.style.setProperty('--i', i);
        slice.style.setProperty('--n', N);
        const word = document.createElement('span');
        word.className = 'slice__word';
        word.textContent = text;
        slice.appendChild(word);
        el.appendChild(slice);
      }
      el.dataset.built = '1';
    });
  }

  function buildOdometer(scene) {
    scene.querySelectorAll('.odo[data-digit]').forEach((col) => {
      if (!col.dataset.built) {
        const d = Number(col.dataset.digit);
        const strip = document.createElement('span');
        strip.className = 'odo__strip';
        let html = '';
        for (let i = 0; i < 20; i++) html += '<span>' + (i % 10) + '</span>';
        strip.innerHTML = html;
        col.textContent = '';
        col.setAttribute('aria-hidden', 'true');
        col.appendChild(strip);
        col._strip = strip;
        col._d = d;
        col._start = (d + 4) % 10;
        col._end = 10 + d;
        col.dataset.built = '1';
      }
      col._slot = col.clientHeight || 1;
    });
  }

  function makeScene(el) {
    const type = el.dataset.scene || 'parallax';
    const s = {
      el,
      type,
      top: 0,
      height: 1,
      cur: 0,
      target: 0,
      snap: true,
      active: false,
      extras: [],
      lines: [],
      tiles: [],
      seed: null,
      slices: [],
      odos: [],
      dot: null,
      bar: null,
      q: null,
      extrasMoving: false,
    };

    // Generic parallax children (translate and/or rotate, driven by center position).
    el.querySelectorAll('[data-px], [data-py], [data-rot]:not(.fan__tile)').forEach((node) => {
      s.extras.push({
        node,
        px: Number(node.dataset.px || 0),
        py: Number(node.dataset.py || 0),
        rot: Number(node.dataset.rot || 0),
        base: Number(node.dataset.rotBase || 0),
        top: 0,
        h: 0,
        curX: 0,
        curY: 0,
        curR: 0,
        started: false,
      });
    });

    if (type === 'hero') {
      s.lines = Array.from(el.querySelectorAll('[data-hero-line]')).map((node) => ({
        node,
        dx: Number(node.dataset.heroLine || 0),
      }));
    }

    if (type === 'both') {
      s.lines = Array.from(el.querySelectorAll('[data-eq]')).map((node) => ({
        node,
        dx: Number(node.dataset.eq || 0),
      }));
    }

    if (type === 'plan') {
      slicePlan(el);
      s.slices = Array.from(el.querySelectorAll('.slice'));
      s.planBox = el.querySelector('.plan__planbox');
    }

    if (type === 'fan') {
      s.art = el.querySelector('.fan__art');
      s.seed = el.querySelector('.fan__seed');
      s.tiles = Array.from(el.querySelectorAll('.fan__tile')).map((node) => ({
        node,
        rot: Number(node.dataset.rot || 0),
        dx: 0,
        dy: 0,
        z: 1,
      }));
    }

    if (type === 'judge') {
      s.lines = Array.from(el.querySelectorAll('[data-judge-line]')).map((node) => ({
        node,
        dx: Number(node.dataset.judgeLine || 0),
      }));
      s.dot = el.querySelector('.judge__dot');
      s.bar = el.querySelector('[data-judge-bar]');
    }

    if (type === 'numbers') {
      buildOdometer(el);
      s.odos = Array.from(el.querySelectorAll('.odo[data-digit]'));
    }

    return s;
  }

  /* ---------- Measurement ---------- */

  function measureScene(s) {
    const r = s.el.getBoundingClientRect();
    s.top = r.top + window.scrollY;
    s.height = Math.max(1, r.height);

    s.extras.forEach((x) => {
      const er = x.node.getBoundingClientRect();
      x.top = er.top + window.scrollY;
      x.h = Math.max(1, er.height);
    });

    if (s.type === 'fan' && s.art) {
      const ar = s.art.getBoundingClientRect();
      const ax = ar.left + ar.width / 2;
      const ay = ar.top + ar.height / 2;
      s.tiles.forEach((t, i) => {
        const tr = t.node.getBoundingClientRect();
        t.dx = ax - (tr.left + tr.width / 2);
        t.dy = ay - (tr.top + tr.height / 2);
        t.z = i + 1;
      });
    }

    if (s.type === 'numbers') {
      s.odos.forEach((col) => {
        col._slot = col.clientHeight || 1;
      });
    }
  }

  function measureAll(snapApply) {
    const vh = window.innerHeight;
    const sy = window.scrollY;
    scenes.forEach((s) => {
      measureScene(s);
      const t = targetFor(s, sy, vh);
      s.target = t;
      s.cur = t;
      if (s.type === 'numbers') {
        applyNumbers(s, t, 1, true);
      } else {
        applyScene(s, t, 1, true);
      }
      s.snap = true;
    });
    if (snapApply) kick();
  }

  /* ---------- Progress targets ---------- */

  function targetFor(s, sy, vh) {
    if (s.type === 'hero') {
      return clamp(sy / (vh * 0.9), 0, 1);
    }
    // "Enter" scenes: 0 when the scene top is 88% down the viewport,
    // 1 when it reaches the top edge, then held while it scrolls past.
    // This keeps each transformation on screen while the reader watches it happen.
    return clamp((vh * 0.88 - (s.top - sy)) / (vh * 0.88), 0, 1);
  }

  function targetQ(x, sy, vh) {
    const center = x.top + x.h / 2 - sy;
    return clamp((center - vh / 2) / (vh / 2 + x.h / 2), -1, 1);
  }

  /* ---------- Apply ---------- */

  function applyExtras(s, sy, vh, k, snap) {
    let changing = false;
    s.extras.forEach((x) => {
      const tq = targetQ(x, sy, vh);
      const tx = tq * x.px;
      const ty = tq * x.py;
      const tr = x.base + tq * x.rot;
      if (!x.started || snap) {
        x.curX = tx; x.curY = ty; x.curR = tr;
        x.started = true;
      } else {
        x.curX += (tx - x.curX) * k;
        x.curY += (ty - x.curY) * k;
        x.curR += (tr - x.curR) * k;
        if (Math.abs(tx - x.curX) > 0.04 || Math.abs(ty - x.curY) > 0.04 || Math.abs(tr - x.curR) > 0.03) {
          changing = true;
        } else {
          x.curX = tx; x.curY = ty; x.curR = tr;
        }
      }
      const hasXY = Math.abs(x.curX) > 0.02 || Math.abs(x.curY) > 0.02;
      const hasRot = x.rot !== 0 && Math.abs(x.curR) > 0.01;
      if (!hasXY && !hasRot) {
        if (x.wrote) { x.node.style.removeProperty('transform'); x.wrote = false; }
        return;
      }
      let tf = '';
      if (hasXY) tf += 'translate3d(' + x.curX.toFixed(2) + 'px,' + x.curY.toFixed(2) + 'px,0)';
      if (hasRot) tf += (tf ? ' ' : '') + 'rotate(' + x.curR.toFixed(2) + 'deg)';
      x.node.style.transform = tf;
      x.wrote = true;
    });
    return changing;
  }

  function applyScene(s, p, k, snap) {
    const sy = window.scrollY;
    const vh = window.innerHeight;

    if (s.type === 'hero') {
      s.lines.forEach((l) => {
        const x = p * l.dx;
        setT(l.node, Math.abs(x) > 0.02 ? 'translate3d(' + x.toFixed(2) + 'px,0,0)' : '');
      });
    }

    if (s.type === 'both') {
      s.lines.forEach((l) => {
        const x = (1 - p) * l.dx;
        setT(l.node, Math.abs(x) > 0.02 ? 'translate3d(' + x.toFixed(2) + 'px,0,0)' : '');
      });
    }

    if (s.type === 'plan') {
      const n = s.slices.length;
      const mid = (n - 1) / 2;
      const W = s.planBox ? s.planBox.getBoundingClientRect().width : 360;
      const gap = Math.min(3.6, Math.max(1.5, W * 0.0085));
      const amp = Math.min(20, W * 0.055);
      s.slices.forEach((slice, i) => {
        const x = (i - mid) * gap * p;
        const y = Math.sin(i * 1.9 + 0.4) * amp * p;
        setT(slice, p > 0.002 ? 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0)' : '');
      });
    }

    if (s.type === 'fan') {
      s.tiles.forEach((t) => {
        const back = 1 - p;
        const x = t.dx * back;
        const y = t.dy * back;
        const sc = 0.56 + 0.44 * p;
        const rot = t.rot * back;
        t.node.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(4) + ')';
      });
      if (s.seed) {
        const o = clamp(1 - (p - 0.32) / 0.46, 0, 1);
        s.seed.style.opacity = o.toFixed(3);
        const sc = 0.93 + 0.2 * p;
        s.seed.style.transform = 'scale(' + sc.toFixed(4) + ')';
        s.seed.style.visibility = o < 0.005 ? 'hidden' : 'visible';
      }
    }

    if (s.type === 'judge') {
      s.lines.forEach((l) => {
        const x = (1 - p) * l.dx;
        setT(l.node, Math.abs(x) > 0.02 ? 'translate3d(' + x.toFixed(2) + 'px,0,0)' : '');
      });
      if (s.dot) {
        const sc = 0.72 + 0.28 * p;
        setT(s.dot, p < 0.998 ? 'scale(' + sc.toFixed(4) + ') rotate(' + ((1 - p) * -8).toFixed(2) + 'deg)' : '');
      }
      if (s.bar) {
        const x = (1 - p) * 86;
        const y = (1 - p) * 28;
        const r = -5.2 + 4.0 * p;
        setT(s.bar, p < 0.998 ? 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,0) rotate(' + r.toFixed(2) + 'deg)' : '');
      }
    }

    if (s.type === 'numbers') {
      applyNumbers(s, p, k, snap);
    }

    // Extras in every scene type (e.g. parallax inside contact, judge).
    s.extrasMoving = s.extras.length ? applyExtras(s, sy, vh, k, snap) : false;
  }

  function applyNumbers(s, p, k, snap) {
    const count = s.odos.length;
    s.odos.forEach((col, i) => {
      const local = clamp((p - i * 0.045) / 0.76, 0, 1);
      const eased = 1 - Math.pow(1 - local, 3);
      const pos = col._start + (col._end - col._start) * eased;
      const y = -pos * (col._slot || 1);
      if (snap || Math.abs((col._lastY ?? 99999) - y) > 0.08) {
        col._lastY = y;
        col._strip.style.transform = 'translate3d(0,' + y.toFixed(2) + 'px,0)';
      }
    });
  }

  /* ---------- Snapping and loop ---------- */

  function snapScene(s, sy, vh) {
    const t = targetFor(s, sy, vh);
    s.cur = t;
    s.target = t;
    if (s.type === 'numbers') {
      applyNumbers(s, t, 1, true);
    } else {
      applyScene(s, t, 1, true);
    }
  }

  function tick(now) {
    raf = 0;
    if (!motionOn) return;
    const dt = clamp((now - lastTime) / 1000, 0.001, 0.05);
    lastTime = now;
    const k = 1 - Math.exp(-dt * 10.5);
    const sy = window.scrollY;
    const vh = window.innerHeight;
    let changing = false;

    active.forEach((s) => {
      const t = targetFor(s, sy, vh);
      s.target = t;
      let snap = false;
      if (s.snap) {
        s.cur = t;
        s.snap = false;
        snap = true;
      } else {
        s.cur += (t - s.cur) * k;
        if (Math.abs(t - s.cur) < 0.0004) s.cur = t;
      }
      if (s.type === 'numbers') {
        applyNumbers(s, s.cur, k, snap);
        s.extrasMoving = s.extras.length ? applyExtras(s, sy, vh, k, snap) : false;
      } else {
        applyScene(s, s.cur, k, snap);
      }
      if (s.cur !== t || s.extrasMoving) changing = true;
    });

    // Keep animating only while values are still catching up. A passive scroll
    // listener restarts this loop; the loop itself never binds to scroll events.
    if (changing && active.size) raf = requestAnimationFrame(tick);
  }

  function kick() {
    if (!raf && motionOn && active.size) {
      lastTime = performance.now();
      raf = requestAnimationFrame(tick);
    }
  }

  /* ---------- Lifecycle ---------- */

  function onIntersect(entries) {
    const sy = window.scrollY;
    const vh = window.innerHeight;
    entries.forEach((entry) => {
      const s = entry.target._scene;
      if (!s) return;
      if (entry.isIntersecting) {
        if (!s.active) {
          s.active = true;
          s.snap = true;
          active.add(s);
          kick();
        }
      } else if (s.active) {
        s.active = false;
        active.delete(s);
        snapScene(s, sy, vh);
      }
    });
  }

  function shutdownMotion() {
    motionOn = false;
    cancelAnimationFrame(raf);
    raf = 0;
    active.clear();
    if (io) { io.disconnect(); io = null; }
    document.querySelectorAll('[data-scene]').forEach((el) => {
      el.querySelectorAll('[data-px], [data-py], [data-rot], [data-hero-line], [data-eq], [data-judge-line], .slice, .fan__tile, .fan__seed, .judge__dot, .judge__bar').forEach((node) => {
        if (node.classList.contains('fan__seed')) {
          node.style.removeProperty('opacity');
          node.style.removeProperty('visibility');
          node.style.removeProperty('transform');
        } else {
          node.style.removeProperty('transform');
        }
      });
      el.querySelectorAll('.odo[data-digit]').forEach((col) => {
        if (col._strip) {
          col._lastY = null;
          col._strip.style.transform = 'translate3d(0,' + (-col._end * (col._slot || 1)).toFixed(2) + 'px,0)';
        }
      });
    });
  }

  function initMotion() {
    if (motionOn || reduceQuery.matches) return;
    motionOn = true;
    active.clear();
    scenes = Array.from(document.querySelectorAll('[data-scene]')).map(makeScene);
    scenes.forEach((s) => { s.el._scene = s; });

    // Build strips/slices now that motion is on. Odometer transforms are applied in measureAll.
    measureAll(false);

    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(onIntersect, { rootMargin: '22% 0px 22% 0px', threshold: 0 });
      scenes.forEach((s) => io.observe(s.el));
      // Mark scenes already in the expanded viewport as active immediately.
      const vh = window.innerHeight;
      const sy = window.scrollY;
      scenes.forEach((s) => {
        const top = s.top - sy;
        if (top < vh * 1.22 && top + s.height > -vh * 0.22) {
          s.active = true;
          active.add(s);
        }
      });
      kick();
    }

    // Font metrics and image loads can change heights slightly.
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (motionOn) requestMeasure();
      });
    }
  }

  function requestMeasure() {
    clearTimeout(refreshTimer);
    refreshTimer = setTimeout(() => {
      if (!motionOn) return;
      measureAll(true);
    }, 80);
  }

  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (motionOn) measureAll(true);
    }, 140);
  }

  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('orientationchange', onResize, { passive: true });
  window.addEventListener('load', requestMeasure, { once: true });

  if (reduceQuery.addEventListener) {
    reduceQuery.addEventListener('change', () => {
      if (reduceQuery.matches) shutdownMotion();
      else initMotion();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotion, { once: true });
  } else {
    initMotion();
  }

})();
