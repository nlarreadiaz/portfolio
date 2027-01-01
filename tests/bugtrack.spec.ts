import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { copy, home } from '../src/data/copy';
import { bugtrackApi, type Lang } from '../src/data/site';

// These tests answer in place of the API, so they never send reports to the real one.
const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'content-type' };
const answer = (page: Page, path: string, status: number, json: unknown) =>
  page.route(bugtrackApi.url + path, (route) => route.fulfill({ status, headers, json }));

const bug = (id: number, status: string, origin = 'WEB', title = `Bug number ${id}`) => ({ id, title, status, origin });

const openForm = async (page: Page, lang: Lang = 'en') => {
  await page.goto(home[lang]);
  await page.getByRole('button', { name: copy[lang].bugtrack.report }).click();
  return page.getByRole('dialog', { name: copy[lang].bugtrack.form.title });
};
const fill = async (page: Page, lang: Lang = 'en') => {
  const form = copy[lang].bugtrack.form;
  const dialog = await openForm(page, lang);
  await dialog.getByLabel(form.name).fill('The menu does not open');
  await dialog.getByLabel(form.details).fill('I pressed Files and nothing happened');
  await dialog.getByLabel(form.priority).selectOption('HIGH');
  return dialog;
};

test.beforeEach(({ page }) => answer(page, '/public/board', 200, []));

for (const lang of ['en', 'es'] satisfies Lang[]) {
  test(`a visitor sends a report and gets its number (${lang})`, async ({ page }) => {
    const form = copy[lang].bugtrack.form;
    await answer(page, '/public/reports', 201, { id: 27 });
    const dialog = await fill(page, lang);
    const request = page.waitForRequest((sent) => sent.method() === 'POST');
    await dialog.getByRole('button', { name: form.send }).click();
    expect((await request).postDataJSON()).toEqual({
      title: 'The menu does not open',
      description: 'I pressed Files and nothing happened',
      priority: 'HIGH',
    });
    await expect(dialog.getByText(`${form.sent} BUG-27`)).toBeVisible();
    await dialog.getByRole('button', { name: form.close }).click();
    await expect(dialog).toBeHidden();
  });
}

test('a report with only spaces is not sent', async ({ page }) => {
  const { form } = copy.en.bugtrack;
  let sent = 0;
  await page.route(`${bugtrackApi.url}/public/reports`, (route) => (sent++, route.abort()));
  const dialog = await openForm(page);
  await dialog.getByLabel(form.name).fill('   ');
  await dialog.getByRole('button', { name: form.send }).click();
  await expect(dialog.getByText(form.invalid)).toBeVisible();
  expect(sent).toBe(0);
});

for (const [status, message] of [
  [429, copy.en.bugtrack.form.tooMany],
  [500, copy.en.bugtrack.form.failed],
] as const) {
  test(`an answer with ${status} explains the problem and keeps the text`, async ({ page }) => {
    const { form } = copy.en.bugtrack;
    await answer(page, '/public/reports', status, {});
    const dialog = await fill(page);
    await dialog.getByRole('button', { name: form.send }).click();
    await expect(dialog.getByText(message)).toBeVisible();
    await expect(dialog.getByLabel(form.name)).toHaveValue('The menu does not open');
  });
}

test('the board puts each bug in its column and marks the ones from StoryTest AI', async ({ page }) => {
  const { board } = copy.en.bugtrack;
  await answer(page, '/public/board', 200, [bug(3, 'OPEN', 'STORYTEST_AI'), bug(2, 'OPEN'), bug(1, 'RESOLVED')]);
  await page.goto('/#board');
  const column = (status: string) => page.locator(`[data-status="${status}"]`);
  await expect(column('OPEN').getByRole('listitem')).toHaveCount(2);
  await expect(column('OPEN').getByRole('listitem').filter({ hasText: 'BUG-3' })).toContainText(board.byStorytest);
  await expect(page.getByText(board.byStorytest).filter({ visible: true })).toHaveCount(1);
  await expect(column('IN_PROGRESS').getByText(board.none)).toBeVisible();
  await expect(column('RESOLVED').getByRole('listitem')).toContainText('BUG-1');
});

test('HTML in the title of a bug is shown as text', async ({ page }) => {
  const title = '<img src=x onerror="document.title=1">';
  await answer(page, '/public/board', 200, [bug(1, 'OPEN', 'WEB', title)]);
  await page.goto('/#board');
  await expect(page.getByText(title)).toBeVisible();
  await expect(page.locator('#board img')).toHaveCount(0);
});

test('without the API, the board says so and the page still works', async ({ page }) => {
  await page.route(`${bugtrackApi.url}/**`, (route) => route.abort());
  await page.goto('/#board');
  await expect(page.getByText(copy.en.bugtrack.board.failed)).toBeVisible();
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`the form and the board have no accessibility problems that axe can find (${colorScheme})`, async ({ page }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await answer(page, '/public/board', 200, [bug(2, 'OPEN', 'STORYTEST_AI'), bug(1, 'RESOLVED')]);
    await page.goto('/#board');
    await expect(page.getByText('BUG-2')).toBeVisible();
    expect((await new AxeBuilder({ page }).include('#board').analyze()).violations).toEqual([]);
    await page.getByRole('button', { name: copy.en.bugtrack.report }).click();
    expect((await new AxeBuilder({ page }).include('dialog').analyze()).violations).toEqual([]);
  });
}
