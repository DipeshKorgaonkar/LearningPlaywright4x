import {test, expect} from '@playwright/test';

test('Verify TTA', async ({page}) => {
    await page.goto("https://sdet.live");
})