import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { expect, test, type Locator, type Page } from '@playwright/test';
import { copy, home } from '../src/data/copy';
import { cvFiles, type Lang } from '../src/data/site';

async function expectDownload(page: Page, link: Locator, file: string) {
  const waiting = page.waitForEvent('download');
  await link.click();
  const download = await waiting;
  expect(download.suggestedFilename()).toBe(basename(file));
  const content = await readFile(await download.path());
  expect(content.subarray(0, 5).toString()).toBe('%PDF-');
}

for (const lang of ['en', 'es'] satisfies Lang[]) {
  test(`the home page downloads the CV in its language (${lang})`, async ({ page }) => {
    await page.goto(home[lang]);
    await expectDownload(page, page.getByRole('link', { name: copy[lang].about.cv }), cvFiles[lang]);
  });
}

test('the CV page is a normal page that offers both files', async ({ page }) => {
  const response = await page.goto('/cv/');
  expect(response?.headers()['content-type']).toContain('text/html');
  await expectDownload(page, page.getByRole('link', { name: 'Download resume' }), cvFiles.en);
  await expectDownload(page, page.getByRole('link', { name: 'Descargar CV' }), cvFiles.es);
});
