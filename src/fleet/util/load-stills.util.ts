const PATIENCE = 1000;

export const loadStills = async (): Promise<void> => {
    const near = [...document.querySelectorAll<HTMLImageElement>('.slot-still')].filter(({ parentElement }) => {
        const { top, bottom } = parentElement?.getBoundingClientRect() ?? { top: 0, bottom: 0 };

        return bottom > -window.innerHeight && top < 2 * window.innerHeight;
    });
    const ready = Promise.allSettled(
        near.map(async still => {
            still.loading = 'eager';
            await still.decode();
        })
    );
    await Promise.race([
        ready,
        new Promise(resolve => {
            setTimeout(resolve, PATIENCE);
        })
    ]);
};
