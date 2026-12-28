import { expect, test } from '@playwright/test';

import type { Page } from '@playwright/test';

const UNDRAWN = `
    for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
        WebGL2RenderingContext.prototype[name] = () => {};
    }
`;

const worlds = ['both', 'flight', 'globe', 'orchestra', 'railway', 'ship'];
const projectScenes: Record<string, string> = {
    both: '#budgie-title',
    flight: '#work',
    globe: '#budgie',
    orchestra: '#solos',
    railway: '#work',
    ship: '#s6'
};
const links = [
    'https://www.linkedin.com/in/vitalii-iegorov',
    'https://x.com/vitalyiegorov',
    'https://github.com/vitalyiegorov',
    'https://toolsense.io',
    'https://www.budgie.at',
    'https://www.suuudokuuu.com',
    'https://ponygarden.games',
    'https://jointlens.ai',
    'https://dutrst.me',
    'https://unyoke.dev',
    'https://github.com/react-native-linux/react-native-linux'
];

async function scrollToEnd(page: Page): Promise<void> {
    await page.evaluate(() => {
        scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    });
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => scrollY)).toBeGreaterThan(1000);
}

const isOutside = (url: URL) => url.hostname !== 'localhost' && url.hostname !== '127.0.0.1';

async function openProjectScene(page: Page, world: string): Promise<{ x: number; y: number }> {
    await page.goto(`/${world}${projectScenes[world]}`);
    await page.waitForLoadState('networkidle');
    if (world === 'globe') {
        await page.keyboard.press('PageDown');
    }
    const findLinks = async () =>
        page.locator('a[href^="https://"]').evaluateAll(all =>
            all
                .map(link => {
                    const { x, y, width, height } = link.getBoundingClientRect();
                    return { link, x: x + width / 2, y: y + height / 2 };
                })
                .filter(({ link, x, y }) => link.contains(document.elementFromPoint(x, y)))
                .map(({ x, y }) => ({ x, y }))
        );
    await expect.poll(async () => (await findLinks()).length, { timeout: 15_000 }).toBeGreaterThan(0);
    await page.waitForTimeout(1000);
    return (await findLinks())[0] ?? { x: 0, y: 0 };
}

async function openHome(page: Page): Promise<{ world: string }> {
    const shown = { world: 'flight' };
    await page.addInitScript({ content: UNDRAWN });
    await page.route(
        url => url.pathname === '/',
        async route => route.fulfill({ response: await route.fetch({ url: new URL(`/${shown.world}`, route.request().url()).href }) })
    );
    await page.goto('/#contact');
    await page.waitForLoadState('networkidle');
    await scrollToEnd(page);
    return shown;
}

async function expectStart(page: Page, world: string): Promise<void> {
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(1000);
    await expect(page.locator('base')).toHaveAttribute('href', `/${world}/`);
    expect(await page.evaluate(() => [scrollY, location.hash])).toEqual([0, '']);
}

test.beforeEach(async ({ page }) => {
    await page.route('**/_vercel/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
});

test('opens every world at the home address', async ({ request }) => {
    const seen = new Set<string>();
    for (let visit = 0; visit < 80 && seen.size < worlds.length; visit += 1) {
        const html = await (await request.get('/')).text();
        seen.add(/<base href="\/(?<world>\w+)\/">/u.exec(html)?.groups?.world ?? '');
    }
    expect([...seen].toSorted()).toEqual(worlds);
});

test.describe('scroll position', () => {
    test.beforeEach(() => test.slow());

    for (const world of worlds) {
        test(`${world} starts from the top when a reload of the home address shows it`, async ({ page }) => {
            const shown = await openHome(page);
            shown.world = world;
            await page.reload();
            await expectStart(page, world);
        });
    }

    test('a new world starts from the top after a step away and back', async ({ page }) => {
        const shown = await openHome(page);
        shown.world = 'both';
        await page.goto('/licenses.txt');
        await page.goBack();
        await expectStart(page, 'both');
    });

    test('the home address still goes back to the last place inside a world', async ({ page }) => {
        await openHome(page);
        await page.evaluate(() => {
            location.assign('/#top');
        });
        await expect.poll(async () => page.evaluate(() => scrollY)).toBeLessThan(5);
        await page.goBack();
        await expect.poll(async () => page.evaluate(() => scrollY)).toBeGreaterThan(1000);
    });

    test('a world at its own address keeps its place after a reload', async ({ page }) => {
        await page.addInitScript({ content: UNDRAWN });
        await page.goto('/flight');
        await page.waitForLoadState('networkidle');
        await scrollToEnd(page);
        await page.reload();
        await page.waitForLoadState('networkidle');
        await expect.poll(async () => page.evaluate(() => scrollY)).toBeGreaterThan(1000);
    });
});

for (const world of worlds) {
    test(`${world} imports its files at an address Safari understands`, async ({ request }) => {
        const html = await (await request.get(`/${world}`)).text();
        expect(html).not.toMatch(/^\s*import\(['"`]\.\//mu);
    });

    test(`${world} loads whole, with every link and no error`, async ({ page }) => {
        test.slow();
        const problems: string[] = [];
        page.on('pageerror', error => problems.push(error.message));
        page.on('response', response => {
            if (response.status() >= 400) {
                problems.push(`${response.status()} ${response.url()}`);
            }
        });
        await page.goto(`/${world}`);
        await page.waitForLoadState('networkidle');
        await expect(page.locator('html')).toHaveAttribute('lang', 'en');
        await expect(page.locator('h1')).toHaveCount(1);
        await expect(page.locator('h1')).toContainText(/Vitalii\s*Yehorov/iu);
        await expect(page.locator('main')).toHaveCount(1);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://vitaliiyehorov.dev/');
        const hrefs = await page.evaluate(() =>
            [...document.querySelectorAll('a[href^="https:"]')].map(link => link.getAttribute('href')?.replace(/\/$/u, ''))
        );
        expect(links.filter(link => !hrefs.includes(link))).toEqual([]);
        await expect(page.locator('a[href="mailto:vitalyiegorov@gmail.com"]').first()).toBeAttached();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        expect(problems).toEqual([]);
    });

    test(`${world} follows its own menu without leaving the page`, async ({ page }) => {
        await page.addInitScript({ content: UNDRAWN });
        let loads = 0;
        page.on('request', request => {
            loads += Number(request.isNavigationRequest());
        });
        await page.goto(`/${world}`);
        await page.waitForLoadState('networkidle');
        const link = page.locator('a[href^="#"]:not([href="#"], [data-all-projects])').filter({ visible: true }).last();
        await link.evaluate(node => {
            if (node instanceof HTMLElement) {
                node.click();
            }
        });
        await page.waitForTimeout(500);
        expect(loads).toBe(1);
        expect(new URL(page.url()).pathname).toBe(`/${world}`);
        expect(new URL(page.url()).hash).toBe(await link.getAttribute('href'));
    });

    test(`${world} opens every project from the menu and keeps its place`, async ({ page }) => {
        await page.addInitScript({ content: UNDRAWN });
        await openProjectScene(page, world);
        const place = await page.evaluate(() => scrollY);
        const sheet = page.getByRole('dialog', { name: 'All projects' });
        await expect(sheet).toHaveCount(0);
        const openers = page.locator('[data-all-projects]').filter({ visible: true });
        const inView = await openers.evaluateAll(all =>
            all.findIndex(link => link.getBoundingClientRect().top >= 0 && link.getBoundingClientRect().bottom <= innerHeight)
        );
        expect(inView).toBeGreaterThanOrEqual(0);
        await openers.nth(inView).click();
        await expect(sheet).toBeVisible();
        await expect(sheet.getByRole('listitem')).toHaveCount(9);
        await expect(sheet.getByRole('link', { name: 'JointLens: Site' })).toHaveAttribute('href', 'https://jointlens.ai');
        await page.keyboard.press('PageDown');
        await sheet.getByRole('heading', { name: 'All projects' }).hover();
        await page.mouse.wheel(0, 300);
        await page.mouse.move(100, 400);
        await page.mouse.wheel(0, 300);
        await page.waitForTimeout(500);
        expect(Math.abs((await page.evaluate(() => scrollY)) - place)).toBeLessThan(2);
        await sheet.getByRole('button', { name: 'Close all projects' }).click();
        await expect(sheet).toHaveCount(0);
        expect(Math.abs((await page.evaluate(() => scrollY)) - place)).toBeLessThan(2);
    });

    test.describe('without JavaScript', () => {
        test.use({ javaScriptEnabled: false });

        test(`${world} still shows the name and the links`, async ({ page }) => {
            await page.goto(`/${world}`);
            await expect(page.locator('h1')).toBeVisible();
            await expect(page.locator('a[href="https://x.com/vitalyiegorov"]').first()).toBeAttached();
        });
    });
}

test.describe('controls', () => {
    test.beforeEach(async ({ page }) => page.addInitScript({ content: UNDRAWN }));

    for (const world of ['flight', 'globe', 'orchestra', 'railway', 'ship']) {
        test(`${world} asks a phone for the motion sensors on the first tap, once, and a computer never`, async ({ isMobile, page }) => {
            await page.addInitScript({
                content: `
                window.asked = [];
                window.DeviceOrientationEvent.requestPermission = async () => {
                    window.asked.push(navigator.userActivation.isActive);
                    if (!navigator.userActivation.isActive) throw new DOMException('Needs a tap', 'NotAllowedError');
                    return 'granted';
                };
            `
            });
            await page.goto(`/${world}`);
            if (!isMobile) {
                await page.waitForLoadState('networkidle');
                await page.waitForTimeout(1000);
                await expect(page.locator('#tilt, #shake, #btn-tilt')).toBeHidden();
                await page.locator('h1').click({ force: true });
                await page.waitForTimeout(300);
                expect(await page.evaluate<boolean[]>('window.asked.filter(Boolean)')).toEqual([]);
                return;
            }
            await expect(page.locator('#tilt, #shake, #btn-tilt')).toBeVisible({ timeout: 20_000 });
            const asked = async () => page.evaluate<boolean[]>('window.asked');
            expect((await asked()).filter(Boolean)).toEqual([]);
            await page.locator('h1').click({ force: true });
            await expect.poll(asked).toContain(true);
            await page.locator('h1').click({ force: true });
            await page.waitForTimeout(300);
            expect((await asked()).filter(Boolean)).toEqual([true]);
        });

        test(`${world} asks for nothing when it can only show stills`, async ({ page }) => {
            await page.addInitScript({
                content: `
                window.asked = 0;
                window.DeviceOrientationEvent.requestPermission = async () => {
                    window.asked += Number(navigator.userActivation.isActive);
                    if (!navigator.userActivation.isActive) throw new DOMException('Needs a tap', 'NotAllowedError');
                    return 'granted';
                };
                const { getContext } = HTMLCanvasElement.prototype;
                HTMLCanvasElement.prototype.getContext = function (kind, options) {
                    return kind.startsWith('webgl') ? null : getContext.call(this, kind, options);
                };
            `
            });
            await page.goto(`/${world}`);
            await page.waitForLoadState('networkidle');
            await page.waitForTimeout(1000);
            await page.locator('h1').click({ force: true });
            await page.waitForTimeout(300);
            expect(await page.evaluate('window.asked')).toBe(0);
        });
    }

    for (const [world, button] of [
        ['orchestra', '#sound'],
        ['railway', '#btn-sound'],
        ['railway', '#btn-bell'],
        ['ship', '#sound']
    ] as const) {
        test(`${world} plays sound after a tap on ${button}, also on a silent phone`, async ({ page }) => {
            await page.addInitScript({
                content: `
                window.contexts = [];
                Object.defineProperty(navigator, 'audioSession', { value: { type: 'auto' } });
                window.AudioContext = class extends AudioContext {
                    constructor(...options) {
                        super(...options);
                        window.contexts.push(this);
                    }
                };
            `
            });
            await page.goto(`/${world}`);
            const speaker = page.locator('#sound, #btn-sound');
            await expect(page.locator(button)).toBeVisible({ timeout: 20_000 });
            await expect(speaker).toHaveAttribute('aria-pressed', 'false');
            const state = async () =>
                page.evaluate<string>('[navigator.audioSession.type, ...window.contexts.map(context => context.state)].join()');
            await page.locator(button).click();
            await expect(speaker).toHaveAttribute('aria-pressed', 'true');
            await expect.poll(state).toBe('playback,running');
            if (world === 'railway') {
                await expect(page.locator('#icon-sound-on')).toBeVisible();
                await expect(page.locator('#icon-sound-off')).toBeHidden();
            }
            await speaker.click();
            await expect(speaker).toHaveAttribute('aria-pressed', 'false');
            await expect.poll(state).toBe('auto,suspended');
        });
    }

    for (const [width, height] of [
        [667, 300],
        [812, 265],
        [874, 290]
    ] as const) {
        test(`railway keeps its words apart from the board and the train at ${width}x${height}`, async ({ isMobile, page }) => {
            test.skip(!isMobile, 'needs a phone');
            await page.setViewportSize({ width, height });
            await page.goto('/railway');
            await expect
                .poll(() => page.locator('#poster-img').evaluate((img: HTMLImageElement) => img.currentSrc))
                .toContain('poster-side');
            const gap = () =>
                page.locator('#board, .cap').evaluateAll(([board, ...captions]) => {
                    const tops = captions.map(caption => caption.getBoundingClientRect().top);
                    return Math.min(...tops) - (board?.getBoundingClientRect().bottom ?? Infinity);
                });
            await expect.poll(gap).toBeGreaterThan(8);
            const right = await page
                .locator('#board, #route, .cap')
                .evaluateAll(blocks => Math.max(...blocks.map(block => block.getBoundingClientRect().right)));
            expect(right / width).toBeLessThan(0.54);
        });
    }

    for (const world of ['ship', 'railway', 'orchestra']) {
        test(`${world} opens a project link under a thumb that slides a little`, async ({ isMobile, page }) => {
            test.skip(!isMobile, 'needs touch');
            await page.context().route(isOutside, route => route.fulfill({ contentType: 'text/html', body: 'Opened' }));
            const { x, y } = await openProjectScene(page, world);
            const opened = page.context().waitForEvent('request', request => isOutside(new URL(request.url())));
            const touch = await page.context().newCDPSession(page);
            await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
            for (const slide of [4, 8, 11]) {
                await touch.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + slide, y: y + 1 }] });
            }
            await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
            await opened;
        });
    }

    for (const [world, stops, first] of [
        ['flight', '.leg', 4],
        ['globe', '#work .stop', 0],
        ['orchestra', '#solos .at', 0],
        ['railway', '.leg', 6],
        ['ship', '.leg', 1]
    ] as const) {
        test(`${world} moves one stop on after a slanted sideways swipe, and stays there`, async ({ isMobile, page }) => {
            test.skip(!isMobile, 'needs touch');
            test.slow();
            await page.goto(`/${world}`);
            const touch = await page.context().newCDPSession(page);
            const top = (index: number) =>
                page
                    .locator(stops)
                    .nth(index)
                    .evaluate(stop => Math.round(stop.getBoundingClientRect().top));
            await page.waitForLoadState('networkidle');
            await page
                .locator(stops)
                .nth(first)
                .evaluate(stop => scrollTo({ top: Math.round(stop.getBoundingClientRect().top + scrollY), behavior: 'instant' }));
            await page.waitForTimeout(1500);
            await expect.poll(async () => Math.abs(await top(first))).toBeLessThanOrEqual(2);
            await touch.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 320, y: 300 }] });
            for (let step = 1; step <= 10; step += 1) {
                await touch.send('Input.dispatchTouchEvent', {
                    type: 'touchMove',
                    touchPoints: [{ x: 320 - step * 22, y: 300 + step * 6 }]
                });
            }
            await touch.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
            await expect.poll(async () => Math.abs(await top(first + 1)), { timeout: 15_000 }).toBeLessThanOrEqual(2);
            await page.waitForTimeout(1000);
            expect(Math.abs(await top(first + 1))).toBeLessThanOrEqual(2);
            expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollSnapType)).not.toContain('mandatory');
        });
    }

    test('globe keeps its scene when the window changes its size after a key step', async ({ isMobile, page }) => {
        test.skip(isMobile, 'needs a keyboard');
        await page.goto('/globe');
        const stop = page.locator('.stop').nth(1);
        const gap = async () => stop.evaluate(element => Math.abs(Math.round(element.getBoundingClientRect().top)));
        await stop.evaluate(element => {
            scrollTo({ top: element.getBoundingClientRect().top + scrollY, behavior: 'instant' });
        });
        await expect(async () => {
            await page.keyboard.press('ArrowUp');
            await page.waitForTimeout(900);
            await page.keyboard.press('ArrowDown');
            await page.waitForTimeout(900);
            await expect.poll(gap).toBeLessThanOrEqual(2);
            await expect(page.locator('html')).toHaveClass(/hop/u);
        }).toPass({ timeout: 25_000 });
        await page.setViewportSize({ width: 1440, height: 640 });
        await page.waitForTimeout(500);
        expect(await gap()).toBeLessThanOrEqual(2);
    });
});
