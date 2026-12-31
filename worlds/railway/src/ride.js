import {stationInput} from '../../shared/stations.js'
export function createRide({ still, onStop }) {
  const line = document.getElementById('line');
  const legs = [...document.querySelectorAll('.leg')];
  const caps = [...document.querySelectorAll('.cap')];
  const route = document.getElementById('route');
  const dots = document.getElementById('route-dots');
  const mark = document.getElementById('route-train');
  const count = document.getElementById('route-count');
  const project = document.getElementById('project-count');
  const back = document.getElementById('route-back');
  const next = document.getElementById('route-next');
  let previousY = window.scrollY, tops = [], active = -1, shown = 0, reach = 0, at = -1;

  caps.forEach((cap) => {
    let i = 0;
    const walk = document.createTreeWalker(cap, NodeFilter.SHOW_TEXT);
    const nodes = [];
    // the headline comes word by word; every other line is one piece, so a stop moves a handful of layers and not forty
    while (walk.nextNode()) if (walk.currentNode.data.trim() && walk.currentNode.parentElement.closest('h1,h2,.big') && !walk.currentNode.parentElement.closest('a,button')) nodes.push(walk.currentNode);
    for (const node of nodes) {
      node.replaceWith(...node.data.split(/(\s+)/).map((part) => {
        if (!part.trim()) return part;
        const s = document.createElement('span');
        s.className = 'w'; s.textContent = part; s.style.setProperty('--i', i++);
        return s;
      }));
    }
    cap.querySelectorAll('p:not(.big):not(.tickets):not(:has(a,button)),a,button').forEach((e) => { e.classList.add('w'); e.style.setProperty('--i', i); i += 2; });
  });
  legs.forEach((_, i) => {
    const d = document.createElement('i');
    d.style.left = `${(i / (legs.length - 1)) * 100}%`;
    dots.append(d);
  });

  const rail = route.querySelector('.rail');
  const measure = () => {
    const old = tops[active];
    tops = legs.map((l) => l.offsetTop);
    reach = rail.clientWidth;
    at = -1;
    // A turn can clamp scrollY before resize fires. Check where the
    // last frame stood so a shorter viewport keeps the same station.
    if (old !== undefined && old !== tops[active] && shown === active &&
        Math.abs(previousY - old) <= 8 && input.target === active) input.go(active, true);
  };
  function activate(i) {
    if (i === active) return;
    const last = active;
    active = i;
    caps.forEach((c, k) => { c.classList.toggle('on', k === i); c.inert = k !== i; });
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k <= i));
    back.disabled = i === 0; next.disabled = i === legs.length - 1;
    project.textContent = i>=6&&i<=11 ? `${i-5} of 6` : '';
    count.textContent = `Stop ${i + 1} of ${legs.length}`;
    route.classList.toggle('hinted', i > 0);
    onStop(i, last);
  }
  const input = stationInput(line, () => tops, still);
  const go = input.go, near = () => input.target;
  back.addEventListener('click', () => go(near() - 1));
  next.addEventListener('click', () => go(near() + 1));
  window.addEventListener('keydown', (e) => {
    const step = e.key === ' ' && e.shiftKey ? -1 : { ArrowRight: 1, ArrowDown: 1, PageDown: 1, ' ': 1, ArrowLeft: -1, ArrowUp: -1, PageUp: -1 }[e.key];
    if (!step || e.metaKey || e.altKey || e.ctrlKey || window.scrollY > tops.at(-1) + 5) return;
    if (e.target.closest?.('input, textarea, select') || (e.key === ' ' && e.target.closest?.('a, button, summary'))) return;
    const to = near() + step;
    if (to < 0 || to >= tops.length) return;
    e.preventDefault(); if (!e.repeat) go(to);
  });
  document.querySelectorAll('[data-go]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); go(Number(a.dataset.go), !!a.closest('.directory')); }));

  function update() {
    const p = shown = input.update();
    previousY = window.scrollY;
    if (p !== at) mark.style.transform = `translateX(${(at = p) / (legs.length - 1) * reach}px)`;
    activate(Math.round(p));
    return p;
  }
  measure();
  return { measure, position: () => shown, update, go, get active() { return active; }, get busy() { return input.busy; } };
}
