export const keepPlace = (sections: readonly HTMLElement[], signal: AbortSignal): void => {
    const root = document.documentElement;
    let width = root.clientWidth;
    let place = { section: sections[0], progress: 0 };

    const note = (): void => {
        const section = sections.findLast(item => item.getBoundingClientRect().top <= 1);
        if (section && root.clientWidth === width) {
            const { top, height } = section.getBoundingClientRect();
            place = { section, progress: -top / height };
        }
    };
    const restore = (): void => {
        if (!place.section || root.clientWidth === width) {
            return;
        }
        width = root.clientWidth;
        const { top, height } = place.section.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + top + height * place.progress, behavior: 'instant' });
    };

    note();
    window.addEventListener('scroll', note, { passive: true, signal });
    window.addEventListener('resize', restore, { signal });
};
