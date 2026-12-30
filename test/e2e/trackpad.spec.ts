import { expect, test } from '@playwright/test';

import { UNDRAWN } from './undrawn.constant';

test.beforeEach(async ({ page }) => page.addInitScript({ content: UNDRAWN }));

for (const [world, stops] of [
    ['flight', '.leg'],
    ['globe', '.stop'],
    ['orchestra', '.at'],
    ['railway', '.leg'],
    ['ship', '.leg']
] as const) {
    test(`${world} counts a second swipe of a Mac trackpad that begins inside the fading tail of the first`, async ({ isMobile, page }) => {
        test.skip(isMobile, 'needs a trackpad');
        await page.goto(`/${world}`);
        await page.waitForLoadState('networkidle');
        await page.waitForTimeout(1500);
        await page.evaluate(() => {
            const swipe = [2, 6, 14, 28, 46, 60, 70, 70, 64];
            for (let speed = 63; speed >= 1; speed *= 0.955) {
                swipe.push(Math.round(speed));
            }
            const start = performance.now();
            const target = document.elementFromPoint(innerWidth / 2, innerHeight / 2) ?? document.body;
            [...swipe.slice(0, 36), ...swipe].forEach((deltaY, index) => {
                const event = new WheelEvent('wheel', { bubbles: true, cancelable: true, deltaY });
                Object.defineProperty(event, 'timeStamp', { value: start + (index * 1000) / 60 });
                target.dispatchEvent(event);
            });
        });
        const place = async () =>
            page
                .locator(stops)
                .nth(2)
                .evaluate(stop => Math.abs(Math.round(stop.getBoundingClientRect().top)));
        await expect.poll(place, { timeout: 20_000 }).toBeLessThanOrEqual(2);
        await page.waitForTimeout(1000);
        expect(await place()).toBeLessThanOrEqual(2);
    });
}

test('browsers keep the versioned files of a world', async ({ page, request }) => {
    await page.goto('/ship');
    const file = await page.locator('link[rel=preload][as=image]').first().getAttribute('href');
    const url = await page.evaluate(href => new URL(href, document.baseURI).href, file ?? '');
    expect(url).toContain('?v=');
    const versioned = await request.get(url);
    expect(versioned.headers()['cache-control']).toContain('immutable');
    const plain = await request.get(url.split('?')[0] ?? '');
    expect(plain.headers()['cache-control']).not.toContain('immutable');
});
