import { expect, test as base } from '@playwright/test';
import { readFile } from 'node:fs/promises';
import pages from '../src/_data/pages.js';

const filename = 'Nan-Chun-Preview.html';

// Simulate a standalone copy, with no server for CSS, scripts or other files.
const test = base.extend({
  page: async ({ page, baseURL }, use) => {
    const body = await readFile('preview/' + filename);
    const preview = new URL(filename, baseURL);
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/*', route => {
      const url = new URL(route.request().url());
      if (url.origin === preview.origin && url.pathname === preview.pathname && route.request().isNavigationRequest()) {
        return route.fulfill({ contentType: 'text/html; charset=UTF-8', body });
      }
      errors.push(url.href.slice(0, 150));
      return route.abort();
    });
    await test.step('Open a standalone copy', async () => {
      await page.goto('/' + filename);
      await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hant');
    });
    await use(page);
    expect(errors).toEqual([]);
  },
});

test('the preview includes both languages, all entries and working return links', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 720 });
  const seen = new Set();
  async function checkPage() {
    const lang = await page.locator('html').getAttribute('lang');
    const id = await page.locator('article').evaluateAll(nodes => nodes[0]?.dataset.project || '');
    const entry = pages.find(item => item.lang === lang && item.id === id);
    await expect(page.locator('h1')).toHaveText(entry.title);
    await expect(page.locator('meta[name=description]')).toHaveAttribute('content', entry.intro);
    await expect(page).toHaveTitle(entry.title + ' — ' + (id ? 'Nan Chun' : 'bynanci'));
    expect(await page.evaluate(() => Array.from(document.images).every(image => image.naturalWidth > 0))).toBe(true);
    seen.add(entry.output);
  }
  await checkPage();
  const entries = page.locator('#software .product, #writing .line');
  for (let index = 0; index < await entries.count(); index++) {
    await entries.nth(index).click();
    await checkPage();
    await page.locator('.language').click();
    await checkPage();
    await page.locator('.home').click();
    await checkPage();
  }
  expect([...seen].sort()).toEqual(pages.map(item => item.output).sort());
});

test('the preview keeps artwork, printable ink and the exact site download', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('.night-switch').click();
  await expect(page.locator('.moonlight')).toBeVisible();
  await page.locator('.try-ink').click();
  await page.locator('.sheet canvas[tabindex]').press('Space');
  const sketch = page.waitForEvent('download');
  await page.locator('.save-ink').click();
  const png = await readFile(await (await sketch).path());
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 960]);
  await page.keyboard.press('Escape');
  await page.locator('.cat').click();
  await page.locator('#film input').fill('25');
  await expect(page.locator('#film output')).toHaveText('25A / 36');
  await page.keyboard.press('Escape');
  await page.locator('.language').click();
  await expect(page.locator('meta[name=theme-color]')).toHaveAttribute('content', '#192430');
  await page.locator('#entry-atelier').click();
  await page.locator('.reading-links a').first().click();
  await expect(page.locator('#entry-atelier')).toBeInViewport();
  await page.locator('[data-project=atelier] .try').click();
  await expect(page.locator('.preview .landscape')).toBeVisible();
  await expect.poll(() => page.locator('.preview .landscape').evaluate(image => image.naturalWidth)).toBe(2172);
  const download = page.waitForEvent('download');
  await page.locator('a[download]').click();
  const file = await download;
  expect(file.suggestedFilename()).toBe('bynanci-website.zip');
  expect((await readFile(await file.path())).equals(await readFile('dist/bynanci-website.zip'))).toBe(true);
});
