import { profileSchema } from '@/seo/constant/profile-schema.constant';
import { site } from '@/site/constant/site.constant';

const image = `${site.url}/opengraph-image.jpg`;
const imageAlt = 'Four worlds of Vitalii Yehorov side by side: a flight over Kyiv, a snow globe, a red steam train and a cargo ship.';

export const worldHead = `
<title>${site.title}</title>
<meta name="description" content="${site.description}">
<meta name="robots" content="index, follow">
<meta name="format-detection" content="telephone=no, date=no, email=no, address=no">
<link rel="canonical" href="${site.url}/">
<link rel="icon" href="/icon.svg" type="image/svg+xml" sizes="any">
<link rel="apple-touch-icon" href="/apple-icon.png" sizes="180x180">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="alternate" type="text/plain" href="${site.url}/llms.txt" title="llms.txt">
<link rel="alternate" type="text/plain" href="${site.url}/llms-full.txt" title="llms-full.txt">
<link rel="alternate" type="text/markdown" href="${site.url}/index.md" title="Markdown">
<meta property="og:type" content="profile">
<meta property="og:url" content="${site.url}">
<meta property="og:site_name" content="${site.name}">
<meta property="og:title" content="${site.title}">
<meta property="og:description" content="${site.description}">
<meta property="og:locale" content="en_US">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${imageAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:creator" content="@vitalyiegorov">
<style>@media (pointer: fine) { #tilt, #shake, #btn-tilt { display: none !important; } }</style>
<script type="application/ld+json">${JSON.stringify(profileSchema).replaceAll('<', String.raw`\u003c`)}</script>
<script>
if (new URLSearchParams(location.search).has('speed')) document.write('<script src="/speed.js"><\\/script>');
if (location.pathname === '/') {
    history.scrollRestoration = 'manual';
    if (location.hash && performance.getEntriesByType('navigation')[0]?.type !== 'navigate') history.replaceState(history.state, '', location.pathname + location.search);
    window.addEventListener('pageshow', () => setTimeout(() => { history.scrollRestoration = 'auto'; }));
    window.addEventListener('pagehide', () => { history.scrollRestoration = 'manual'; });
}
</script>
<script>
window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
window.addEventListener('click', event => {
    const link = event.target instanceof Element && event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    location.assign(location.pathname + location.search + link.getAttribute('href'));
});
{
    let tap;
    const startTap = event => {
        const link = event.target instanceof Element && event.target.closest('a[href]');
        tap = link && event.touches.length === 1 ? { x: event.touches[0].clientX, y: event.touches[0].clientY } : undefined;
    };
    const holdTap = event => {
        if (!tap) return;
        const { clientX, clientY } = event.touches?.[0] ?? event;
        if (event.touches?.length > 1 || Math.hypot(clientX - tap.x, clientY - tap.y) > 14) tap = undefined;
        else event.stopImmediatePropagation();
    };
    window.addEventListener('touchstart', startTap, { capture: true, passive: true });
    window.addEventListener('touchmove', holdTap, { capture: true, passive: true });
    window.addEventListener('pointermove', holdTap, { capture: true, passive: true });
    for (const name of ['touchend', 'touchcancel']) window.addEventListener(name, () => { tap = undefined; }, { capture: true, passive: true });
}
const askMotion = event => {
    const motion = document.querySelector(':is(#tilt, #shake, #btn-tilt):not([hidden])');
    if (!motion?.checkVisibility?.({ visibilityProperty: true }) || !event.isTrusted || (event.target instanceof Element && event.target.closest('a:not([href^="#"]), #pause, #still-motion, #sound, #sound-end, #btn-sound, #btn-bell'))) return;
    document.removeEventListener('click', askMotion);
    if (!motion.contains(event.target)) motion.click();
};
document.addEventListener('click', askMotion);
</script>
<script defer src="/_vercel/insights/script.js"></script>`;
