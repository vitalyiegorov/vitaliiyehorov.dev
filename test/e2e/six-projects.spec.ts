import { expect, test } from '@playwright/test';

import { UNDRAWN } from './undrawn.constant';

const projects = ['Unyoke', 'Budgie', 'Suuudokuuu', 'Pony Garden', 'JointLens', 'Trust Me'];

test.beforeEach(async ({ page }) => page.addInitScript({ content: UNDRAWN }));

const models = ['unyoke', 'budgie', 'sudoku', 'pony', 'jointlens', 'trustme'];

const worlds = [
    {
        world: 'flight',
        scenes: '[data-chapter="projects"]',
        sign: '.action',
        layer: '::before',
        live: '#world.ready',
        files: models.map(name => `${name}.glb.gz`)
    },
    {
        world: 'globe',
        scenes: '#work .panel',
        sign: 'a.btn[href="#work"]',
        layer: '::before',
        live: 'html.live',
        files: models.map(name => `${name}.glb`)
    },
    {
        world: 'orchestra',
        scenes: '.panel',
        sign: '#way div b',
        layer: '::after',
        live: '#world.on',
        files: ['orchestra.bin', ...models.flatMap(name => [`${name}-far.glb.gz`, `${name}.glb.gz`])]
    },
    {
        world: 'railway',
        scenes: '.cap',
        sign: '#hint',
        layer: '::after',
        live: '#world picture.is-hidden',
        files: models.map(name => `${name}.glb`)
    },
    {
        world: 'ship',
        scenes: '.scene',
        sign: '#hint',
        layer: '::after',
        live: '.story[data-ready]',
        files: ['set', 'branch', 'budgie', 'pony', 'jointlens', 'trustme'].map(name => `${name}.glb`)
    }
] as const;

for (const { world, scenes } of worlds) {
    test(`${world} gives each of the six main projects a scene, in the same order`, async ({ page }) => {
        await page.goto(`/${world}`);
        const names = await page
            .locator(scenes)
            .evaluateAll(all =>
                all.map(scene => scene.getAttribute('aria-label') ?? scene.querySelector('h2, h3')?.textContent.trim() ?? '')
            );
        expect(names.filter(name => projects.includes(name))).toEqual(projects);
    });
}

test('ship keeps the same order in its list, and its last button opens all projects', async ({ page }) => {
    test.slow();
    await page.goto('/ship');
    const names = await page.locator('.ledger h3').allTextContents();
    expect(names.slice(0, projects.length)).toEqual(projects);
    await page.locator('.story[data-ready]').waitFor({ timeout: 60_000 });
    await page.locator('.bar a[href^="#s"]').last().click();
    await expect(page.locator('#next')).toHaveAttribute('aria-label', /all projects/iu, { timeout: 20_000 });
    await page.locator('#next').click();
    await expect(page.locator('dialog[open]')).toBeVisible();
});

for (const { world, sign, layer, live } of worlds) {
    test(`${world} shows a sign on its first screen only until the 3D is there`, async ({ page }) => {
        test.slow();
        const gate = Promise.withResolvers<null>();
        await page.route(
            url => /\.(?:glb|gz|bin)$/u.test(url.pathname),
            async route => {
                await gate.promise;
                await route.continue();
            }
        );
        await page.goto(`/${world}`, { waitUntil: 'commit' });
        const isShown = async () =>
            page
                .locator(sign)
                .first()
                .evaluate((element, pseudo) => {
                    const { animationName, content, opacity } = getComputedStyle(element, pseudo);
                    return content !== 'none' && animationName.includes('sign') && Number(opacity) > 0;
                }, layer);
        await expect.poll(isShown).toBe(true);
        await expect(page.locator(live)).toHaveCount(0);
        gate.resolve(null);
        await page.locator(live).first().waitFor({ state: 'attached', timeout: 60_000 });
        await expect.poll(isShown).toBe(false);
    });
}

test('orchestra follows a sideways swipe while the world is still loading', async ({ isMobile, page }) => {
    test.skip(!isMobile, 'needs touch');
    await page.route('**/orchestra.bin*', () => null);
    await page.goto('/orchestra');
    const mark = page.locator('#solos .at').nth(1);
    await mark.evaluate(element => element.scrollIntoView({ behavior: 'instant' }));
    await page.waitForTimeout(1500);
    const touch = await page.context().newCDPSession(page);
    await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 320, y: 300 }] });
    for (let step = 1; step <= 10; step += 1) {
        await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 320 - step * 22, y: 300 }] });
    }
    await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    const next = page.locator('#solos .at').nth(2);
    await expect
        .poll(async () => next.evaluate(element => Math.abs(Math.round(element.getBoundingClientRect().top))), { timeout: 15_000 })
        .toBeLessThanOrEqual(2);
    await expect
        .poll(async () =>
            page
                .locator('.panel')
                .nth(2)
                .evaluate(panel => Number(getComputedStyle(panel).opacity))
        )
        .toBe(1);
});

for (const { world, live, files } of worlds) {
    test(`${world} asks for each model once, under one address`, async ({ page }) => {
        test.slow();
        const asked: string[] = [];
        page.on('request', request => {
            const { pathname } = new URL(request.url());
            if (/\.(?:glb|gz|bin)$/u.test(pathname)) {
                asked.push(pathname.split('/').at(-1) ?? '');
            }
        });
        await page.goto(`/${world}`);
        await page.locator(live).first().waitFor({ state: 'attached', timeout: 60_000 });
        await expect.poll(() => files.filter(file => !asked.includes(file)), { timeout: 60_000 }).toEqual([]);
        expect(asked).toEqual([...new Set(asked)]);
    });
}

test('railway shows the picture of a station whose model never comes', async ({ page }) => {
    test.slow();
    await page.route('**/jointlens.glb*', async route => route.abort());
    await page.goto('/railway');
    await page.locator('#world picture.is-hidden').waitFor({ state: 'attached', timeout: 60_000 });
    await page.evaluate(() => {
        const legs = [...document.querySelectorAll('.leg')];
        legs[10]?.scrollIntoView({ behavior: 'instant' });
    });
    await expect(page.locator('#project-still')).toBeVisible({ timeout: 20_000 });
    await expect(page.locator('#project-still')).toHaveAttribute('src', /jointlens/u);
});
