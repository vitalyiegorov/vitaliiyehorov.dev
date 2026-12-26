import { expect, test } from '@playwright/test';

import type { Page } from '@playwright/test';

const workLinks = [
    'https://apps.apple.com/app/id6757147597',
    'https://play.google.com/store/apps/details?id=com.vitaliiyehorov.budgie',
    'https://www.budgie.at',
    'https://github.com/budgie-at/budgie',
    'https://apps.apple.com/app/id6449440933',
    'https://play.google.com/store/apps/details?id=com.vitaliiyehorov.suuudokuuu',
    'https://www.suuudokuuu.com',
    'https://github.com/vitalyiegorov/suuudokuuu',
    'https://apps.apple.com/app/id6814132709',
    'https://ponygarden.games',
    'https://jointlens.ai',
    'https://dutrst.me',
    'https://unyoke.dev',
    'https://github.com/vitalyiegorov/tart-runner-fleet',
    'https://github.com/rnw-community/rnw-community',
    'https://www.npmjs.com/org/rnw-community',
    'https://github.com/pingdotgg/t3code/pulls?q=is%3Apr+author%3Avitalyiegorov',
    'https://github.com/callstackincubator/simlock',
    'https://github.com/callstack/agent-device',
    'https://github.com/MobAI-App/simslim'
];

const worlds = [
    'hand',
    'budgie',
    'sudoku',
    'pony',
    'joint',
    'trust',
    'unyoke',
    'packages',
    'tooling',
    'plan',
    'fan',
    'council',
    'year',
    'career',
    'hello'
];

const goLive = async (page: Page): Promise<void> => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'live', { timeout: 20_000 });
};

const scrollThrough = async (page: Page): Promise<void> => {
    await page.evaluate(async () => {
        const step = Math.round(window.innerHeight * 0.8);
        for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
            window.scrollTo({ top, behavior: 'instant' });
            await new Promise(resolve => {
                setTimeout(resolve, 60);
            });
        }
    });
};

const expectStills = async (page: Page): Promise<void> => {
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'off', { timeout: 15_000 });
    await expect(page.locator('.fleet-canvas')).toHaveCSS('opacity', '0');
    await scrollThrough(page);
    const stills = page.locator('.slot-still');
    await expect(stills).toHaveCount(worlds.length);
    for (const still of await stills.all()) {
        await still.scrollIntoViewIfNeeded();
        await expect(still).toBeVisible();
        await expect.poll(() => still.evaluate(image => image instanceof HTMLImageElement && image.naturalWidth > 0)).toBe(true);
    }
};

const disableWebgl = async (page: Page): Promise<void> => {
    await page.addInitScript(() => {
        const original: unknown = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, 'getContext')?.value;
        Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
            value(this: HTMLCanvasElement, type: string, ...rest: unknown[]): unknown {
                return type.startsWith('webgl') || typeof original !== 'function' ? null : Reflect.apply(original, this, [type, ...rest]);
            }
        });
    });
};

test.beforeEach(async ({ page }) => {
    await page.route('**/_vercel/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
});

test('tells the story in order, one world per chapter', async ({ page }) => {
    await page.goto('/');
    const order = await page
        .locator('[data-fleet]')
        .evaluateAll(items => items.map(item => (item instanceof HTMLElement ? item.dataset.fleet : '')));
    expect(order).toEqual(worlds);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Vitalii\s*Yehorov/u);
    await expect(page.locator('#work ol > li')).toHaveCount(8);
    await expect(page.locator('#method ol > li')).toHaveCount(3);
    await expect(page.locator('#career ol > li')).toHaveCount(5);
    await expect(page.locator('#numbers dl > div')).toHaveCount(2);
});

test('links every project to its stores, site and source', async ({ page }) => {
    await page.goto('/');
    const hrefs = await page.locator('#work a').evaluateAll(links => links.map(link => link.getAttribute('href')));
    expect(hrefs).toEqual(workLinks);
});

test('contact links point to email, LinkedIn, X and GitHub', async ({ page }) => {
    await page.goto('/');
    const contact = page.locator('#contact');
    for (const [name, href] of [
        ['vitalyiegorov@gmail.com', 'mailto:vitalyiegorov@gmail.com'],
        ['LinkedIn', 'https://www.linkedin.com/in/vitalii-iegorov'],
        ['X', 'https://x.com/vitalyiegorov'],
        ['GitHub', 'https://github.com/vitalyiegorov']
    ] as const) {
        await expect(contact.getByRole('link', { name, exact: true })).toHaveAttribute('href', href);
    }
});

test('has no horizontal overflow and keeps text inside the viewport', async ({ page }) => {
    await page.goto('/');
    await scrollThrough(page);
    const escaped = await page.evaluate(() => {
        const wide = document.documentElement.scrollWidth - document.documentElement.clientWidth;
        const out = [...document.querySelectorAll('main :is(h1 span, h2:not(.sr-only), h3, p, a, dt, dd)')].filter(element => {
            const range = document.createRange();
            range.selectNodeContents(element);
            const rect = range.getBoundingClientRect();

            return rect.width > 0 && (rect.left < -1 || rect.right > window.innerWidth + 1);
        });

        return { wide, out: out.map(element => element.textContent) };
    });
    expect(escaped).toEqual({ wide: 0, out: [] });
});

const titleClashes = async (page: Page): Promise<(string | null | undefined)[]> =>
    page.evaluate(() =>
        [...document.querySelectorAll('.world')]
            .filter(item => {
                const title = item.querySelector('.poster')?.getBoundingClientRect();
                const copy = item.querySelector('.world-copy')?.getBoundingClientRect();

                return !title || !copy || copy.top < title.bottom - 2;
            })
            .map(item => item.querySelector('.poster')?.textContent)
    );

test('copy never overlaps the chapter title', async ({ page }) => {
    await page.goto('/');
    expect(await titleClashes(page)).toEqual([]);
    for (const [width, height] of [
        [1280, 560],
        [1366, 640],
        [667, 375],
        [844, 390],
        [700, 600],
        [320, 568],
        [320, 240],
        [390, 300]
    ] as const) {
        await page.setViewportSize({ width, height });
        expect(await titleClashes(page), `${width}x${height}`).toEqual([]);
        const cut = await page.evaluate(
            () =>
                [...document.querySelectorAll('.poster, .site-header a, .site-header button')].filter(element => {
                    const range = document.createRange();
                    range.selectNodeContents(element);

                    return (
                        Math.max(
                            range.getBoundingClientRect().right,
                            element.matches('.poster') ? 0 : element.getBoundingClientRect().right
                        ) > window.innerWidth
                    );
                }).length
        );
        expect(cut, `${width}x${height}`).toBe(0);
    }
});

test('shows a visible focus ring on the footer link', async ({ page }) => {
    await page.goto('/');
    const link = page.getByRole('contentinfo').getByRole('link').last();
    await link.focus();
    await expect(link).toHaveCSS('outline-color', 'rgb(255, 255, 255)');
});

test('draws a loaded chapter while the one before it is still loading', async ({ page }) => {
    await page.route('**/fleet/year.bin', async () => {
        await new Promise(resolve => {
            setTimeout(resolve, 60_000);
        });
    });
    await page.goto('/#career');
    await expect(page.locator('#career')).toHaveAttribute('data-built', '', { timeout: 20_000 });
    await page.evaluate(() => {
        window.scrollBy({ top: -0.4 * window.innerHeight, behavior: 'instant' });
    });
    await page.waitForTimeout(1500);
    const clip = await page.locator('#career .slot').evaluate(slot => {
        const { left, top, width } = slot.getBoundingClientRect();

        return { x: Math.max(left, 0), y: top, width: Math.min(width, window.innerWidth) - 40, height: 200 };
    });
    const drawn = await page.screenshot({ clip });
    await page.addStyleTag({ content: '.fleet-canvas { visibility: hidden }' });
    const empty = await page.screenshot({ clip });
    expect(drawn.length).toBeGreaterThan(empty.length * 1.5);
});

test('builds the live scene without console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', message => {
        if (message.type() === 'error') {
            errors.push(message.text());
        }
    });
    page.on('pageerror', error => errors.push(error.message));
    await goLive(page);
    await expect(page.locator('#top')).toHaveAttribute('data-built', '');
    await expect(page.locator('#top .slot-still')).toBeHidden();
    await expect(page.locator('.fleet-canvas')).toHaveAttribute('aria-hidden', 'true');
    await scrollThrough(page);
    await expect(page.locator('[data-fleet][data-built]')).toHaveCount(worlds.length, { timeout: 20_000 });
    expect(errors).toEqual([]);
});

test('pauses and resumes the idle motion', async ({ page }) => {
    await goLive(page);
    const toggle = page.getByRole('button', { name: 'Pause motion' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'paused');
    await toggle.click();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'running');
});

test('swaps to stills when reduced motion is switched on, and back', async ({ page }) => {
    await goLive(page);
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'off');
    await expect(page.locator('#top .slot-still')).toBeVisible();
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'live', { timeout: 20_000 });
});

test('shows stills without WebGL and keeps deep links in place', async ({ page }) => {
    await disableWebgl(page);
    await page.goto('/#career');
    await expect.poll(() => page.locator('#career').evaluate(section => Math.abs(section.getBoundingClientRect().top))).toBeLessThan(4);
    await expectStills(page);
});

test('keeps the picture on screen when the graphics context is lost', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'live', { timeout: 20_000 });
    await page.locator('#trust').scrollIntoViewIfNeeded();
    await page.locator('.fleet-canvas').evaluate(canvas => canvas.dispatchEvent(new Event('webglcontextlost')));
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'off');
    const loaded = await page.locator('#trust .slot-still').evaluate(still => still instanceof HTMLImageElement && still.naturalWidth > 0);
    expect(loaded).toBe(true);
    await expect(page.locator('#trust .slot-still')).toBeVisible();
});

test('keeps the scene live when one formation fails to load', async ({ page }) => {
    await page.route('**/fleet/pony.bin', route => route.fulfill({ status: 503, body: '' }));
    await goLive(page);
    await expect(page.locator('[data-fleet][data-built]')).toHaveCount(worlds.length - 1, { timeout: 20_000 });
    await expect(page.locator('html')).toHaveAttribute('data-scene', 'live');
    await expect(page.locator('[data-fleet="pony"] .slot-still')).toBeVisible();
});

test('shows stills when every formation fails to load', async ({ page }) => {
    await page.route('**/fleet/*.bin', route => route.fulfill({ status: 500, body: '' }));
    await page.goto('/');
    await expectStills(page);
});

test('moves keyboard focus to the contact section from the header', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Contact' }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#contact$/u);
    await page.keyboard.press('Tab');
    await expect(page.locator('#contact a').first()).toBeFocused();
});

test.describe('with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('shows every chapter as a still', async ({ page }) => {
        await page.goto('/');
        await expectStills(page);
        await expect(page.getByRole('button', { name: 'Pause motion' })).toBeHidden();
    });
});

test.describe('without JavaScript', () => {
    test.use({ javaScriptEnabled: false });

    test('shows the copy and the stills', async ({ page }) => {
        await page.goto('/');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.locator('#top .slot-still')).toBeVisible();
        await expect(page.locator('#work .lead').first()).toBeVisible();
    });
});
