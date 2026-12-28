import { expect, test } from '@playwright/test';

for (const root of ['/', '/zh/']) {
  test('titles, dates, descriptions and touch targets have their own space on ' + root, async ({ page }) => {
    // Include the longest English month and the transitions to and from the margin headings.
    await page.clock.setFixedTime(new Date('2026-09-28T04:30:00Z'));
    await page.goto(root);
    await page.evaluate(() => document.fonts.ready);
    const widths = [320, 355, 360, 375, 390, 410, 411, 430, 480, 481, 534, 535, 650, 651, 720, 790, 791, 832, 875, 1024, 1440];
    for (const width of widths) {
      await page.setViewportSize({ width, height: 844 });
      const problems = await page.evaluate(() => {
        const issues = [];
        const rect = (selector, parent = document) => parent.querySelector(selector)?.getBoundingClientRect();
        const overlap = (a, b) => a && b && Math.min(a.right, b.right) > Math.max(a.left, b.left) + 1 &&
          Math.min(a.bottom, b.bottom) > Math.max(a.top, b.top) + 1;
        if (rect('.seal').right + 6 > rect('.date').left) issues.push('masthead');
        if (rect('.copy').top >= rect('.email .contact').bottom) issues.push('copy button wrapped');
        for (const row of document.querySelectorAll('.background .line, .product-row, #writing .line')) {
          const name = rect('.name', row);
          const summary = rect('.summary', row);
          const meta = rect('.meta', row);
          const button = rect('.try', row);
          if (overlap(name, meta) || overlap(summary, meta) || overlap(summary, button) ||
              overlap(name, button) || overlap(meta, button) || row.scrollWidth > row.clientWidth + 1) {
            issues.push(row.innerText);
          }
          if (button && innerWidth <= 535 && (summary.top < name.bottom - 1 ||
              summary.right < row.getBoundingClientRect().right - 1)) {
            issues.push('narrow description ' + row.innerText);
          }
        }
        return issues;
      });
      expect(problems, root + ' at ' + width).toEqual([]);
    }
  });

  test('the question in the introduction leads directly to the thesis on ' + root, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(root);
    const introLink = page.locator('.introduction a');
    const notes = page.locator('#research');
    await expect(notes).toBeHidden();
    await introLink.press('Enter');
    await expect(page).toHaveURL(root + '#research');
    await expect(notes).toBeFocused();
    await expect(notes.locator('cite')).toBeInViewport();
    await page.locator('#education summary').click();
    await expect(notes).toBeHidden();
    await introLink.click();
    await expect(notes.locator('cite')).toBeInViewport();
    await page.reload();
    await expect(notes).toBeVisible();
  });
}

test('a fragment link can reveal the research without scripts', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto('/zh/');
  await page.getByRole('link', { name: '眼動研究' }).click();
  await expect(page.locator('#research cite')).toBeInViewport();
  await page.goto('/#research');
  await expect(page.locator('#research cite')).toBeInViewport();
  await page.close();
});

test('larger text and extra word spacing keep controls on screen', async ({ page }) => {
  for (const route of ['/', '/zh/', '/zh/atelier/', '/storytelling/', '/website-design-skill/', '/zh/essay-choices/', '/zh/essay-rendering/', '/essay-ten-cups/', '/zh/essay-ten-cups/']) {
    await page.goto(route);
    await page.evaluate(() => document.fonts.ready);
    const preferences = [
      ':root { font-size: 150% }',
      '* { letter-spacing: .12em !important; word-spacing: .16em !important; line-height: 1.5 !important }',
    ];
    for (const content of preferences) {
      const style = await page.addStyleTag({ content });
      for (const width of [320, 390, 651]) {
        await page.setViewportSize({ width, height: 844 });
        const fits = await page.evaluate(() => {
          const control = document.querySelector('.night-switch').getBoundingClientRect();
          return document.documentElement.scrollWidth === innerWidth && control.right <= innerWidth;
        });
        expect(fits, route + ' at ' + width + ' with ' + content).toBe(true);
      }
      await style.evaluate(element => element.remove());
    }
  }
});
