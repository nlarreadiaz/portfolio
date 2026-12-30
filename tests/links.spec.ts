import { expect, test } from '@playwright/test';
import { copy, home } from '../src/data/copy';
import { files, links, type Lang } from '../src/data/site';

const pages = ['/', '/es/', '/cv/', '/404'];

for (const path of pages) {
  test(`every internal link on ${path} works`, async ({ page, request }) => {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href^="/"]')
      .evaluateAll((all) => [...new Set(all.map((link) => link.getAttribute('href')!))]);
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      const response = await request.get(href);
      expect(response.status(), href).toBe(200);
    }
  });
}

for (const lang of ['en', 'es'] satisfies Lang[]) {
  test(`every file in the menu opens its section (${lang})`, async ({ page, isMobile }) => {
    // Without the smooth scroll, one jump cannot get in the way of the next.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(home[lang]);
    const name = copy[lang].ui.files;
    for (const file of files) {
      if (isMobile && !(await page.locator('details').evaluate((menu: HTMLDetailsElement) => menu.open))) {
        await page.locator('summary').click();
      }
      await page.getByRole('navigation', { name }).getByRole('link', { name: file.name }).click();
      await expect(page).toHaveURL(new RegExp(`#${file.section}$`));
      await expect(page.locator(`#${file.section}`)).toBeInViewport();
    }
  });

  test(`email and code links are the right ones (${lang})`, async ({ page }) => {
    const t = copy[lang];
    await page.goto(home[lang]);
    await expect(page.getByRole('link', { name: t.about.email })).toHaveAttribute('href', `mailto:${t.contact.email}`);
    await expect(page.locator('#storytest').getByRole('link')).toHaveAttribute('href', links.storytest);
    await expect(page.locator('#dungeons').getByRole('link')).toHaveAttribute('href', links.dungeons);
    // The BugTrack repository is private for now, so it must not have a link.
    await expect(page.locator('#bugtrack').getByRole('link')).toHaveCount(0);
  });
}
