// Without the class `live` the page is a plain stack of pictures and words. Every failure takes this one way back to it.
const root = document.documentElement, motion = matchMedia('(prefers-reduced-motion: no-preference)');
const stop = () => {
    if (!root.classList.contains('live')) return;
    // The page gets shorter, so put the reader back: to the same scene, or to the same place below the story.
    const story = document.querySelector('.story'), end = story?.getBoundingClientRect().bottom;
    root.classList.remove('live');
    root.style.removeProperty('--edge');
    if (scrollY === 0) return;
    if (end > 0) document.querySelector(`.scene[data-scene='${story.dataset.now}']`).scrollIntoView();
    else scrollBy(0, story.getBoundingClientRect().bottom - end);
};
if (motion.matches) root.classList.add('live');
motion.addEventListener('change', stop);
// A story file that doesn't load ends the live story. So does a fault in its own code, through `guard` below, and a failed
// 3D import: `import('./stage.js').catch(stop)`. Never listen to every error on the page: an ad blocker must not end the 3D.
addEventListener('error', ({ target }) => { if (target.closest?.('.story, [data-story]')) stop(); }, true);
// The stills are always right, a half-broken stage isn't.
const guard = run => value => { try { run(value); } catch (error) { stop(); throw error; } };
