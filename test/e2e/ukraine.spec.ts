import { expect, test } from '@playwright/test';

const donate = 'https://savelife.in.ua/en/donate-en/';
const code = 'https://github.com/vitalyiegorov/vitaliiyehorov.dev/tree/main';
const worlds = {
    both: `${code}/public/both`,
    flight: `${code}/worlds/flight`,
    globe: `${code}/worlds/globe`,
    orchestra: `${code}/worlds/orchestra`,
    railway: `${code}/worlds/railway`,
    ship: `${code}/worlds/ship`
};

test.use({ javaScriptEnabled: false });

for (const [world, source] of Object.entries(worlds)) {
    test(`${world} supports Ukraine and links its code`, async ({ page }) => {
        await page.goto(`/${world}`);
        await expect(page.locator('a.ua-badge')).toHaveAttribute('href', donate);
        const section = page.locator('section#ukraine');
        await expect(section.locator('h2')).toHaveText('russia must lose. Ukraine must win.');
        await expect(section.locator('a.ua-donate')).toHaveAttribute('href', donate);
        await expect(section.locator('a.ua-code')).toHaveAttribute('href', source);
        expect(await page.content()).not.toContain('<!-- ukraine');
    });
}
