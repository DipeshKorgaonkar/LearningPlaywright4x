import { test, expect } from '@playwright/test';

test.skip('Verify TTA', async ({ page }) => {
    await page.goto("https://sdet.live");
});

