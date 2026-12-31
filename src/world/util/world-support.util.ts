import type { World } from '@/world/type/world.type';

const donate = 'href="https://savelife.in.ua/en/donate-en/" target="_blank" rel="noopener noreferrer"';
const flag = '<i class="ua-flag" aria-hidden="true"></i>';
const newTab = '<span class="ua-hidden"> (opens the donation page of Come Back Alive in a new tab)</span>';

const style = `<style>
.ua-flag { flex: none; width: 1.25em; height: 0.85em; border-radius: 0.2em; background: linear-gradient(#0057b7 50%, #ffd700 50%); box-shadow: 0 0 0 1px rgb(255 255 255 / 0.4); }
.ua-hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
a.ua-badge { position: relative; display: flex; align-items: center; justify-content: flex-start; gap: 0.5em; width: max-content; min-width: 0; min-height: 0; margin: 0.6rem 0 0; padding: 0.45em 0.8em; border: 1px solid color-mix(in srgb, currentColor 32%, transparent); border-radius: 2em; background: color-mix(in srgb, currentColor 9%, transparent); color: inherit; font-size: 0.9375rem; font-weight: 600; line-height: 1.2; letter-spacing: normal; text-decoration: none; text-shadow: inherit; white-space: nowrap; }
:where(#home) a.ua-badge { background: rgb(255 240 209 / 0.72); }
:where(#hero) a.ua-badge { margin-top: 0.35rem; background: rgb(16 38 110 / 0.4); }
:where(#s0) a.ua-badge { margin-top: 0.25rem; padding-block: 0.25em; background: rgb(238 205 164 / 0.85); }
a.ua-badge::after { content: ""; position: absolute; inset: -0.5rem 0; }
.ua-support { pointer-events: inherit; container-type: inline-size; position: relative; padding: 2.5rem 0; border-top: 1px solid color-mix(in srgb, currentColor 25%, transparent); }
.ua-support .ua-flag { display: block; font-size: 1.75rem; }
#ukraine h2 { margin: 1rem 0 0.5rem; padding: 0; font-size: clamp(1.2rem, 7.2cqi, 2.75rem); font-weight: 700; font-synthesis: none; line-height: 1.1; text-transform: none; text-wrap: balance; }
.ua-support p { max-width: 34rem; margin: 0; }
.ua-support h2 + p { text-wrap: balance; }
.ua-support a { display: inline-flex; align-items: center; min-height: 2.75rem; }
.ua-support a.ua-donate { min-height: 3rem; margin: 1.25rem 0 1.5rem; padding: 0 1.25rem; border: 2px solid currentColor; border-radius: 1.5rem; color: inherit; font-weight: 700; text-decoration: none; }
.ua-support a.ua-code { color: inherit; font-weight: inherit; text-decoration: underline; text-underline-offset: 0.25em; }
@media (min-aspect-ratio: 108/100) and (min-height: 521px) {
    :where(#home, #hero, #s0) a.ua-badge { margin-top: 1rem; padding-block: 0.45em; }
}
@media (orientation: landscape) and (max-height: 430px) {
    :is(#home, #hero, .cap) a.ua-badge { display: none; }
}
@media (max-width: 430px) and (max-height: 600px) {
    a.ua-badge { display: none; }
}
@media (hover: hover) and (pointer: fine) {
    a.ua-badge:hover { background: color-mix(in srgb, currentColor 18%, transparent); }
    :where(#home) a.ua-badge:hover { background: rgb(255 240 209 / 0.92); }
    .ua-support a.ua-donate:hover { background: color-mix(in srgb, currentColor 14%, transparent); }
}
</style>`;

const badge = `<a class="ua-badge" ${donate}>${flag}Stand with Ukraine${newTab}<span aria-hidden="true">↗</span></a>`;

export function withWorldSupport(page: string, world: World): string {
    const code = `https://github.com/vitalyiegorov/vitaliiyehorov.dev/tree/main/${world === 'both' ? 'public' : 'worlds'}/${world}`;
    const section = `<section class="ua-support" id="ukraine" aria-labelledby="ukraine-title">${flag}
<h2 id="ukraine-title">russia must lose. Ukraine must win.</h2>
<p>Ukraine is defending its people and its freedom. Every dollar helps its defenders.</p>
<a class="ua-donate" ${donate}>Donate to Come Back Alive<span class="ua-hidden"> (opens in a new tab)</span></a>
<p>This site is open source. <a class="ua-code" href="${code}" target="_blank" rel="noopener noreferrer">See the code of this world<span class="ua-hidden"> on GitHub (opens in a new tab)</span></a></p>
</section>`;
    return page
        .replace('</head>', end => `${style}\n${end}`)
        .replace('<!-- ukraine badge -->', badge)
        .replace('<!-- ukraine section -->', section);
}
