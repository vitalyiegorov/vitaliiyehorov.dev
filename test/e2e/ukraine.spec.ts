import { expect, test } from '@playwright/test';

import { UNDRAWN } from './undrawn.constant';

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

for (const [world, source] of Object.entries(worlds)) {
    test(`${world} supports Ukraine and links its code`, async ({ page }) => {
        await page.addInitScript({ content: UNDRAWN });
        await page.goto(`/${world}`);
        await page.waitForLoadState('networkidle');
        await expect(page.locator('a.ua-badge')).toHaveAttribute('href', donate);
        await page.locator('a.ua-badge').click({ trial: true });
        const section = page.locator('section#ukraine');
        await expect(section.locator('h2')).toHaveText('russia must lose. Ukraine must win.');
        await expect(section.locator('a.ua-donate')).toHaveAttribute('href', donate);
        await expect(section.locator('a.ua-code')).toHaveAttribute('href', source);
        expect(await page.content()).not.toContain('<!-- ukraine');
        await section.locator('a.ua-donate').click({ trial: true });
        await section.locator('a.ua-code').click({ trial: true });
    });
}
