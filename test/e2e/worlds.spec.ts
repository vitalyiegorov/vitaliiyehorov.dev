import { expect, test } from '@playwright/test';

const worlds = ['both', 'flight', 'globe', 'orchestra', 'railway', 'ship'];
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
    'https://unyoke.dev'
];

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

for (const world of worlds) {
    test(`${world} imports its files at an address Safari understands`, async ({ request }) => {
        const html = await (await request.get(`/${world}`)).text();
        expect(html).not.toMatch(/^\s*import\(['"`]\.\//mu);
    });

    test(`${world} loads whole, with every link and no error`, async ({ page }) => {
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
        const hrefs = await page
            .locator('a[href^="https:"]')
            .evaluateAll(all => all.map(link => link.getAttribute('href')?.replace(/\/$/u, '')));
        expect(links.filter(link => !hrefs.includes(link))).toEqual([]);
        await expect(page.locator('a[href="mailto:vitalyiegorov@gmail.com"]').first()).toBeAttached();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(0);
        expect(problems).toEqual([]);
    });

    test(`${world} follows its own menu without leaving the page`, async ({ page }) => {
        let loads = 0;
        page.on('request', request => {
            loads += Number(request.isNavigationRequest());
        });
        await page.goto(`/${world}`);
        await page.waitForLoadState('networkidle');
        const link = page.locator('a[href^="#"]:not([href="#"])').filter({ visible: true }).last();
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

    test.describe('without JavaScript', () => {
        test.use({ javaScriptEnabled: false });

        test(`${world} still shows the name and the links`, async ({ page }) => {
            await page.goto(`/${world}`);
            await expect(page.locator('h1')).toBeVisible();
            await expect(page.locator('a[href="https://x.com/vitalyiegorov"]').first()).toBeAttached();
        });
    });
}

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
