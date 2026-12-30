import { expect, test } from '@playwright/test';
import { en } from '../src/data/en';
import { es } from '../src/data/es';

test('the home page is in English by default', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByText(en.about.tagline)).toBeVisible();
});

test('the switch changes the language and back', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'ES, español' }).click();
  await expect(page).toHaveURL('/es/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByText(es.about.tagline)).toBeVisible();

  await page.getByRole('link', { name: 'EN, English' }).click();
  await expect(page).toHaveURL('/');
  await expect(page.getByText(en.about.tagline)).toBeVisible();
});

test('the site remembers the chosen language on the next visit', async ({ page, context }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'ES, español' }).click();
  await expect(page).toHaveURL('/es/');

  const nextVisit = await context.newPage();
  await nextVisit.goto('/');
  await expect(nextVisit).toHaveURL('/es/');
});

test('each language tells search engines about the other', async ({ page }) => {
  for (const path of ['/', '/es/']) {
    await page.goto(path);
    await expect(page.locator('link[hreflang="en"]')).toHaveAttribute('href', 'https://nlarrea.dev/');
    await expect(page.locator('link[hreflang="es"]')).toHaveAttribute('href', 'https://nlarrea.dev/es/');
  }
});
