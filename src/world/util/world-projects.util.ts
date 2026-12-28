import type { World } from '@/world/type/world.type';

import { projects } from '@/site/constant/projects.constant';

const rows = projects
    .map(({ name, about, links }) => {
        const anchors = Object.entries(links)
            .map(([label, href]) => `<a href="${href}" aria-label="${name}: ${label}">${label}</a>`)
            .join('');
        return `<li><h3 translate="no">${name}</h3><p>${about}</p><div>${anchors}</div></li>`;
    })
    .join('');

const palettes: Readonly<Record<World, { readonly paper: string; readonly ink: string }>> = {
    both: { paper: '#14141a', ink: '#f4f0e6' },
    flight: { paper: '#fff2d6', ink: '#0b2f45' },
    globe: { paper: '#fff3df', ink: '#1b2260' },
    orchestra: { paper: '#fbe3d0', ink: '#14246b' },
    railway: { paper: '#f7edd6', ink: '#1d2a22' },
    ship: { paper: '#dceceb', ink: '#0d3440' }
};

export function worldProjects(world: World): string {
    const { paper, ink } = palettes[world];
    return `
<div id="all-projects"><template shadowrootmode="open"><style>
:host { --paper: ${paper}; --ink: ${ink}; }
* { box-sizing: border-box; margin: 0; padding: 0; }
dialog { position: fixed; inset: 0 0 auto auto; width: 100%; max-width: none; height: 100lvh; max-height: none; border: 0; overflow: hidden; background: var(--paper); color: var(--ink); font-size: 1rem; line-height: 1.35; }
dialog[open] { display: flex; flex-direction: column; }
dialog::backdrop { background: var(--paper); }
header { flex: none; display: flex; align-items: center; justify-content: space-between; padding: calc(env(safe-area-inset-top) + 0.5rem) max(1.25rem, env(safe-area-inset-right)) 0.5rem max(1.5rem, env(safe-area-inset-left)); }
h2 { font-size: 1.75rem; line-height: 1.1; }
ul:focus { outline: none; }
button { width: 3rem; height: 3rem; border: 0; border-radius: 50%; background: var(--ink); color: var(--paper); cursor: pointer; }
svg { display: block; width: 1.25rem; margin: auto; fill: none; stroke: currentColor; stroke-width: 2.5; stroke-linecap: round; }
ul { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 0 max(1.5rem, env(safe-area-inset-right)) calc(100lvh - 100svh + env(safe-area-inset-bottom) + 1.5rem) max(1.5rem, env(safe-area-inset-left)); list-style: none; }
li { padding: 0.875rem 0 0.25rem; border-top: 1px solid color-mix(in srgb, var(--ink) 25%, transparent); }
h3 { font-size: 1.25rem; line-height: 1.2; }
div { display: flex; flex-wrap: wrap; gap: 0 0.25rem; margin-inline: -0.375rem; }
a { display: flex; align-items: center; min-width: 2.75rem; min-height: 2.75rem; padding: 0 0.375rem; color: inherit; font-weight: 700; text-underline-offset: 0.25em; }
:focus-visible { outline: 3px solid var(--ink); outline-offset: 2px; }
@media (min-width: 720px) and (min-height: 500px) { dialog { width: 30rem; height: 100dvh; } dialog::backdrop { background: rgb(0 0 0 / 0.45); } }
@media (prefers-reduced-motion: no-preference) {
    dialog[open] { animation: arrive 0.32s cubic-bezier(0.22, 1, 0.36, 1); }
    @keyframes arrive { from { opacity: 0; translate: 0 1.5rem; } }
}
</style><dialog aria-labelledby="title"><header><h2 id="title">All projects</h2><button type="button" aria-label="Close all projects"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5 5 19"/></svg></button></header><ul tabindex="-1" autofocus aria-labelledby="title">${rows}</ul></dialog></template></div>
<script>
{
    const allProjects = document.querySelector('#all-projects');
    const sheet = allProjects.shadowRoot?.querySelector('dialog');
    if (sheet) {
        allProjects.addEventListener('click', event => event.stopPropagation());
        for (const name of ['keydown', 'pointerdown', 'pointermove', 'pointerup', 'touchstart', 'touchmove', 'touchend', 'wheel']) {
            window.addEventListener(name, event => sheet.open && event.stopImmediatePropagation(), { capture: true, passive: true });
        }
        const page = document.documentElement;
        sheet.addEventListener('close', () => { Object.assign(page.style, { overflow: '', scrollbarGutter: '' }); });
        sheet.addEventListener('click', event => {
            if (event.target === sheet || event.target.closest('button')) sheet.close();
        });
        window.addEventListener('click', event => {
            const opener = event.target instanceof Element && event.target.closest('[data-all-projects]');
            if (!opener || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            event.stopImmediatePropagation();
            sheet.showModal();
            Object.assign(page.style, { overflow: 'hidden', scrollbarGutter: 'stable' });
        }, { capture: true });
    }
}
</script>`;
}
