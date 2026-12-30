import { expect, test, type Page } from '@playwright/test';

/** Counts the pips on the top face of both dice. Each pip is one "M" in the drawing. */
const pips = (page: Page) =>
  page
    .locator('.face.top path')
    .evaluateAll((all) => all.reduce((sum, path) => sum + path.getAttribute('d')!.split('M').length - 1, 0));

test('the total appears when the dice stop, and it is right', async ({ page }) => {
  await page.goto('/');
  const total = page.getByText(/^You rolled/);
  await expect(total).toBeVisible();
  await expect(total).toHaveText(new RegExp(`\\s${await pips(page)}$`));

  await page.getByRole('button', { name: 'Roll again' }).click();
  await expect(total).toBeHidden();
  await expect(total).toBeVisible();
  await expect(total).toHaveText(new RegExp(`\\s${await pips(page)}$`));
});

test('with reduced motion nothing moves', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByText(/^You rolled/)).toBeVisible();
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
});
