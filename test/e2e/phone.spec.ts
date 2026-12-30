import { expect, test } from '@playwright/test';

import { UNDRAWN } from './undrawn.constant';

const LISTEN = `
{
    const { connect } = AudioNode.prototype;
    AudioNode.prototype.connect = function (target, ...ends) {
        if (target instanceof AudioDestinationNode) {
            window.meter = new AnalyserNode(target.context, { fftSize: 8192 });
            connect.call(this, window.meter);
        }
        return connect.call(this, target, ...ends);
    };
    window.isHeard = () => {
        const wave = new Float32Array(8192);
        window.meter?.getFloatTimeDomainData(wave);
        return wave.some(value => Math.abs(value) > 0.004);
    };
}
`;

const LOW_POWER = `
{
    let isDrawn = false;
    let isSized = false;
    window.emptyFrames = 0;
    window.drawnFrames = 0;
    for (const name of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
        WebGL2RenderingContext.prototype[name] = () => {
            isDrawn = true;
            isSized = false;
        };
    }
    for (const side of ['width', 'height']) {
        const own = Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype, side);
        Object.defineProperty(HTMLCanvasElement.prototype, side, {
            ...own,
            set(value) {
                own.set.call(this, value);
                if (this.isConnected && this.id !== 'board') isSized = true;
            }
        });
    }
    const request = window.requestAnimationFrame.bind(window);
    let queue = new Map();
    let due = new Map();
    let id = 0;
    let last = 0;
    let clock = 0;
    window.requestAnimationFrame = callback => {
        queue.set(++id, callback);
        return id;
    };
    window.cancelAnimationFrame = handle => {
        queue.delete(handle);
        due.delete(handle);
    };
    const beat = now => {
        request(beat);
        if (now - last < 27) return;
        last = now;
        clock = clock ? clock + 1000 / 30 : now;
        due = queue;
        queue = new Map();
        isDrawn = false;
        for (const callback of due.values()) callback(clock);
        if (!isDrawn) return;
        window.drawnFrames += 1;
        if (isSized) window.emptyFrames += 1;
    };
    request(beat);
}
`;

test.beforeEach(async ({ page }) => {
    await page.route('**/_vercel/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
    await page.addInitScript({ content: UNDRAWN });
});

for (const [world, button] of [
    ['flight', '#sound'],
    ['globe', '#sound'],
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
        await page.addInitScript({ content: LISTEN });
        await page.goto(`/${world}`);
        const speaker = page.locator('#sound, #btn-sound');
        await expect(page.locator(button)).toBeVisible({ timeout: 20_000 });
        await expect(speaker).toHaveAttribute('aria-pressed', 'false');
        const state = async () =>
            page.evaluate<string>('[navigator.audioSession.type, ...window.contexts.map(context => context.state)].join()');
        await page.locator(button).click();
        await expect(speaker).toHaveAttribute('aria-pressed', 'true');
        await expect.poll(state).toBe('playback,running');
        await expect.poll(async () => page.evaluate('window.isHeard()'), { intervals: [100], timeout: 20_000 }).toBe(true);
        if (world === 'railway') {
            await expect(page.locator('#icon-sound-on')).toBeVisible();
            await expect(page.locator('#icon-sound-off')).toBeHidden();
        }
        await speaker.click();
        await expect(speaker).toHaveAttribute('aria-pressed', 'false');
        await expect.poll(state).toBe('auto,suspended');
    });
}

test('globe plays its music with Reduce Motion too', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.addInitScript({ content: LISTEN });
    await page.goto('/globe');
    await page.locator('#sound').click();
    await expect.poll(async () => page.evaluate('window.isHeard()'), { intervals: [100], timeout: 20_000 }).toBe(true);
});

for (const world of ['flight', 'globe', 'orchestra', 'railway', 'ship']) {
    test(`${world} opens with the speed readout`, async ({ page }) => {
        const errors: string[] = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.goto(`/${world}?speed`);
        await expect(page.locator('#speed')).toContainText('pictures/s');
        expect(errors).toEqual([]);
    });

    test(`${world} stays sharp and never blinks in Low Power Mode`, async ({ isMobile, page }) => {
        test.skip(!isMobile, 'needs a phone');
        test.slow();
        await page.addInitScript({ content: LOW_POWER });
        await page.goto(`/${world}`);
        await expect.poll(async () => page.evaluate('window.drawnFrames'), { timeout: 40_000 }).toBeGreaterThan(100);
        for (let step = 0; step < 4; step += 1) {
            await page.keyboard.press('ArrowDown');
            await page.waitForTimeout(1500);
        }
        const sharpness = async () =>
            page.evaluate<number>(
                "Math.max(...[...document.querySelectorAll('canvas:not(#board)')].map(canvas => canvas.width)) / innerWidth"
            );
        await expect.poll(sharpness, { timeout: 20_000 }).toBeGreaterThanOrEqual(1.9);
        expect(await page.evaluate('window.emptyFrames')).toBe(0);
    });
}

test('orchestra goes to the next project after a sideways swipe, and turns with the phone', async ({ isMobile, page }) => {
    test.skip(!isMobile, 'needs a phone');
    const errors: string[] = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript({ content: UNDRAWN });
    await page.goto('/orchestra');
    await expect(page.locator('#world')).toHaveClass(/\bon\b/u, { timeout: 40_000 });
    const mark = page.locator('.at').nth(5);
    await mark.evaluate(element => element.scrollIntoView({ behavior: 'instant' }));
    const panel = page.locator('.panel').nth(2);
    await expect(page.locator('.panel').nth(1)).toBeInViewport({ ratio: 0.9 });
    await page.locator('#strip').evaluate(strip => {
        const { height, width } = strip.getBoundingClientRect();
        for (const [type, x] of [
            ['pointerdown', 0.8],
            ['pointermove', 0.7],
            ['pointermove', 0.3],
            ['pointerup', 0.3]
        ] as const) {
            strip.dispatchEvent(
                new PointerEvent(type, {
                    bubbles: true,
                    clientX: width * x,
                    clientY: height / 2,
                    isPrimary: true,
                    pointerId: 7,
                    pointerType: 'touch'
                })
            );
        }
    });
    const next = page.locator('.at').nth(6);
    const place = async () => next.evaluate(element => Math.abs(Math.round(element.getBoundingClientRect().top)));
    await expect.poll(place, { timeout: 20_000 }).toBeLessThanOrEqual(2);
    await expect(panel).toBeInViewport({ ratio: 0.9 });
    const { height, width } = page.viewportSize() ?? { height: 844, width: 390 };
    await page.setViewportSize({ height: width, width: height });
    const left = async () => panel.evaluate(element => Math.abs(Math.round(element.getBoundingClientRect().left)));
    await expect.poll(left, { timeout: 20_000 }).toBeLessThanOrEqual(24);
    expect(errors).toEqual([]);
});

test('orchestra keeps the place of a phone that turns while the world is still loading', async ({ isMobile, page }) => {
    test.skip(!isMobile, 'needs a phone');
    await page.route('**/orchestra.bin*', () => null);
    await page.goto('/orchestra');
    const mark = page.locator('.at').nth(7);
    await mark.evaluate(element => element.scrollIntoView({ behavior: 'instant' }));
    const place = async () => mark.evaluate(element => Math.abs(Math.round(element.getBoundingClientRect().top)));
    await expect.poll(place).toBeLessThanOrEqual(2);
    await page.waitForTimeout(500);
    const { height, width } = page.viewportSize() ?? { height: 844, width: 390 };
    await page.setViewportSize({ height: width, width: height });
    await page.waitForTimeout(500);
    expect(await place()).toBeLessThanOrEqual(2);
});
