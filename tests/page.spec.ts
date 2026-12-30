import { expect, test } from '@playwright/test';
import { en } from '../src/data/en';

test('the theme changes and stays after a reload', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const body = page.locator('body');
  await expect(body).toHaveCSS('background-color', 'rgb(250, 250, 250)');
  await page.getByRole('button', { name: 'Change theme' }).click();
  await expect(body).toHaveCSS('background-color', 'rgb(17, 17, 17)');
  await page.reload();
  await expect(body).toHaveCSS('background-color', 'rgb(17, 17, 17)');
});

test('the page never scrolls sideways, at any width', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the desktop browsers already go through the phone widths');
  await page.goto('/es/');
  for (const width of [320, 390, 768, 899, 900, 1024, 1199, 1200, 1280, 1600, 1920, 2560]) {
    await page.setViewportSize({ width, height: 800 });
    // The page hides what does not fit, so we look for text that goes past the edge.
    const outside = await page
      .locator('main :is(h1, h2, h3, p, li, a, button, dd), .phone-bar a, .phone-bar button')
      .evaluateAll((all) =>
        all
          .filter((element) => element.checkVisibility() && element.getBoundingClientRect().right > innerWidth + 1)
          .map((element) => element.textContent?.trim()),
      );
    expect(outside, `at ${width} px`).toEqual([]);
  }
});

test('the arrow of the phone menu stays next to its label', async ({ page, isMobile }) => {
  test.skip(isMobile, 'the desktop browsers already go through the phone widths');
  await page.goto('/es/');
  const middle = async (selector: string) => {
    const box = await page.locator(selector).boundingBox();
    return box ? box.y + box.height / 2 : NaN;
  };
  for (const width of [320, 360, 375, 390, 412, 430]) {
    await page.setViewportSize({ width, height: 800 });
    const distance = (await middle('summary .chevron')) - (await middle('summary > span:first-child'));
    expect(Math.abs(distance), `at ${width} px`).toBeLessThan(3);
  }
});

test('an unknown address shows the 404 page', async ({ page }) => {
  const response = await page.goto('/this-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.getByRole('heading', { name: 'This page does not exist' })).toBeVisible();
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('the content, the menu and the language switch still work', async ({ page, isMobile }) => {
    await page.goto('/');
    await expect(page.getByText(en.about.tagline)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Change theme' })).toBeHidden();
    if (isMobile) await page.locator('summary').click();
    await page.getByRole('link', { name: 'contact.json' }).click();
    await expect(page.getByRole('heading', { name: en.contact.title })).toBeInViewport();
    await page.getByRole('link', { name: 'ES, español' }).click();
    await expect(page).toHaveURL('/es/');
  });
});
