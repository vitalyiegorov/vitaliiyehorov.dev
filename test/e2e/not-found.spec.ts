import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.route('**/_vercel/**', route => route.fulfill({ status: 200, contentType: 'application/javascript', body: '' }));
});

test('renders the not-built page with a way home', async ({ page }) => {
    const response = await page.goto('/no-such-page');
    expect(response?.status()).toBe(404);
    await expect(page).toHaveTitle(/Page not found/u);
    const robots = await page.locator('meta[name="robots"]').evaluateAll(tags => tags.map(tag => tag.getAttribute('content')));
    expect(robots.length).toBeGreaterThan(0);
    expect(robots.every(content => content?.startsWith('noindex'))).toBe(true);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Not built');
    await expect(page.locator('main')).toHaveCount(1);
    await expect(page.locator('body > header')).toHaveCount(1);
    await expect(page.locator('body > footer')).toHaveCount(1);
    await expect(page.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/');
    await expect(page.getByRole('link', { name: 'See the work' })).toHaveAttribute('href', '/#work');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBe(0);
});

test('takes the visitor back to the home page', async ({ page }) => {
    await page.goto('/no-such-page');
    await page.getByRole('link', { name: 'Go to the home page' }).click();
    await expect(page).toHaveURL(/\/$/u);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Vitalii\s*Yehorov/u);
    await expect(page.locator('#contact')).toHaveAttribute('data-built', '', { timeout: 25_000 });
    await page.evaluate(() => {
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' });
    });
    await expect
        .poll(() => page.locator('#contact').evaluate(section => Number.parseFloat(section.style.getPropertyValue('--fly'))))
        .toBeLessThan(0.05);
});

test.describe('with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('keeps the scene still and the copy visible', async ({ page }) => {
        await page.goto('/no-such-page');
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-scene', 'off');
        await expect(page.locator('.slot-still')).toBeVisible();
    });
});
