import { expect, test } from '@playwright/test';

import type { Page } from '@playwright/test';

const settle = async (page: Page): Promise<void> => {
    await page.evaluate(async () => {
        for (let frame = 0; frame < 3; frame += 1) {
            await new Promise(resolve => {
                requestAnimationFrame(resolve);
            });
        }
    });
};

const readProgress = async (page: Page, name: string): Promise<number> => {
    await settle(page);

    return page.locator(`[data-fleet="${name}"]:visible`).evaluate(section => {
        const { top, height } = section.getBoundingClientRect();

        return -top / height;
    });
};

const scrollInto = async (page: Page, name: string, progress: number): Promise<void> => {
    await page.locator(`[data-fleet="${name}"]:visible`).evaluate((section, share) => {
        const { top, height } = section.getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + top + height * share, behavior: 'instant' });
    }, progress);
    await settle(page);
};

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const [width, height] of [
    [390, 844],
    [375, 667],
    [820, 1180],
    [1180, 820]
] as const) {
    test(`rotating a ${width}x${height} screen keeps the reader's place`, async ({ page }) => {
        await page.setViewportSize({ width, height });
        await page.goto('/');
        await expect(page.locator('html')).toHaveAttribute('data-scene', 'off');
        for (const [name, progress] of [
            ['pony', 0.01],
            ['plan', 0.4],
            ['career', 0.2]
        ] as const) {
            await scrollInto(page, name, progress);
            await page.setViewportSize({ width: height, height: width });
            expect(await readProgress(page, name), `${name} rotated`).toBeCloseTo(progress, 1);
            await page.setViewportSize({ width, height });
            expect(await readProgress(page, name), `${name} rotated back`).toBeCloseTo(progress, 1);
        }
    });
}

test('rotating keeps the place after coming from the error page', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/no-such-page');
    await page.getByRole('link', { name: 'Go to the home page' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'off');
    await expect(page.locator('[data-fleet="pony"]')).toBeVisible();
    await scrollInto(page, 'pony', 0.4);
    await page.setViewportSize({ width: 844, height: 390 });
    expect(await readProgress(page, 'pony')).toBeCloseTo(0.4, 1);
});
