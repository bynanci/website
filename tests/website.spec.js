import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';
import { unzipSync, strFromU8 } from 'fflate';

const projects = ['open-film', 'storytelling', 'atelier', 'website-design-skill'];
const entries = [...projects, 'essay-ten-cups', 'essay-choices', 'essay-rendering'];
const paths = ['/', ...entries.map(id => '/' + id + '/')];

test('home lists the supplied work, software, essays and contact details', async ({ page }) => {
  await page.clock.setFixedTime(new Date('2026-06-30T16:01:00Z'));
  await page.goto('/');
  await expect(page.locator('h1')).toHaveText('Nan Chun');
  await expect(page.locator('time[data-date]')).toHaveText('1 July');
  await expect(page.locator('time[data-date]')).toHaveAttribute('datetime', '2026-07-01');
  await expect(page.locator('section h2')).toHaveText(['Work', 'Education', 'Software', 'Writing', 'Elsewhere']);
  await expect(page.locator('.product .name')).toHaveText(['OpenFilm','Storytelling','Atelier','Website Design Skill']);
  await expect(page.locator('.email a')).toHaveAttribute('href','mailto:mark36949@gmail.com');
  await page.locator('.language').click();
  await expect(page.locator('time[data-date]')).toHaveText('7月1日');
  await expect(page.locator('section h2')).toHaveText(['工作經歷', '學歷', '作品', '寫作', '其他']);
});

test('both languages present the supplied positions, dates, degrees and thesis', async ({ page }) => {
  for (const zh of [false, true]) {
    await page.goto(zh ? '/zh/' : '/');
    const work = page.locator('#work');
    const school = page.locator('#education');
    await expect(work.locator('summary .name')).toHaveText(zh
      ? ['中華電信', '國立中央大學'] : ['Chunghwa Telecom', 'National Central University']);
    await expect(work.locator('summary .summary')).toContainText(zh
      ? ['前端網頁工程師', '研究助理'] : ['Frontend Web Developer', 'Research Study Assistant']);
    await expect(work.locator('summary .meta').first()).toContainText(zh ? '至今' : 'Present');
    await expect(school.locator('h3')).toContainText(zh ? '國立中央大學' : 'National Central University');
    await expect(school.locator('.entry .name')).toHaveText(zh ? ['碩士', '學士'] : ['Master’s', 'Bachelor’s']);
    await expect(school.locator('.entry .summary')).toContainText(zh
      ? ['網路學習科技研究所', '資訊工程學系'] : ['Network Learning Technology', 'Computer Science']);
    expect(await page.locator('.background time').evaluateAll(nodes => nodes.map(node => node.dateTime)))
      .toEqual(['2021-02', '2018-07', '2020-08', '2018', '2020', '2014', '2018']);

    for (const note of await page.locator('.background details').all()) {
      if (!await note.evaluate(el => el.open)) await note.locator('summary').press('Enter');
    }
    await expect(page.locator('.background .notes:visible')).toHaveCount(3);
    const job = work.locator('.notes').first();
    const responsibilities = zh
      ? ['重新設計既有介面', 'AI 功能的設計與規劃', '重構', '前端技術升級']
      : ['redesign', 'plan and design AI features', 'refactor', 'upgrade'];
    for (const term of ['CRM', 'UI/UX', 'Vue', ...responsibilities]) {
      await expect(job).toContainText(term);
    }
    await expect(job.locator('a')).toHaveCount(0);
    await expect(page.locator('#software')).not.toContainText(/CRM|Chunghwa|中華電信/);
    await expect(work.getByRole('link', {name:'CoSci'})).toHaveAttribute('href','https://cosci.tw/');
    await expect(school).toContainText(zh ? '眼動' : 'eye-tracking');
    await expect(school).toContainText('Interactive Technology and Learning Lab');
    await expect(school).toContainText(zh ? '劉晨鐘' : 'Chen-Chung Liu');
    await expect(school.locator('cite')).toHaveText(
      'The analysis of the effect of mutual attention awareness through the mouse cursor on online collaborative learning');
    await expect(page.getByRole('link',{name:/LinkedIn.*Mark Wang/})).toHaveAttribute('href','https://www.linkedin.com/in/mark36949/');
    await school.locator('summary').press('Space');
    await expect(school.locator('cite')).toBeHidden();
  }
});

test('expanded career notes stay readable without JavaScript on small touch screens', async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, hasTouch: true, isMobile: true });
  for (const language of ['', '/zh']) {
    await page.goto(language + '/');
    for (const summary of await page.locator('.background summary').all()) await summary.tap();
    await expect(page.locator('.background .notes:visible')).toHaveCount(3);
    await page.evaluate(() => document.fonts.ready);
    for (const width of [320, 360, 374, 375, 390, 391, 410, 411, 535, 536, 670, 790, 791]) {
      await page.setViewportSize({width, height:800});
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      const clipped = await page.locator('.background .line, .notes p').evaluateAll(
        nodes => nodes.filter(node => node.scrollWidth > node.clientWidth + 1).map(node => node.innerText));
      expect(clipped, language + ' at ' + width).toEqual([]);
    }
  }
  await page.close();
});

test('all index entries have bookmarkable pages, translations and return links', async ({ page }) => {
  await page.goto('/');
  for (const id of entries) {
    const link = page.locator('a.line[href="' + id + '/"]');
    const title = await link.locator('.name').innerText();
    await link.click();
    await expect(page).toHaveURL('/' + id + '/');
    await expect(page.locator('article h1')).toHaveText(title);
    if (projects.includes(id)) {
      await expect(page.locator('.repository')).toHaveAttribute('href', 'https://github.com/bynanci/' + id);
    }
    await page.locator('.language').click();
    await page.reload();
    await expect(page).toHaveURL('/zh/' + id + '/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'zh-Hant');
    await expect(page.locator('article p').first()).toContainText(/[一-鿿]/);
    await page.locator('.home').click();
    await expect(page).toHaveURL('/zh/');
    await page.locator('.language').click();
    await expect(page).toHaveURL('/');
  }
});

test('the first AI field note keeps its method and source in both languages', async ({ page }) => {
  for (const root of ['/', '/zh/']) {
    await page.goto(root + 'essay-ten-cups/');
    const article = page.locator('article');
    await expect(article.locator('h2')).toHaveCount(2);
    await expect(article).toContainText('Copilot');
    await expect(article.locator('a.repository')).toHaveAttribute('href',
      'https://github.com/bynanci/website-design-skill/blob/2a1acc8e948a97ed1736ec7380b7dc00405f8967/examples/responsive-dashboard/input/current-page.md');
  }
});

test('the café example counts every paid ticket, including orders still open at nine', async ({ page }) => {
  const minutes = time => {
    const [hour, minute] = time.split(':').map(Number);
    return hour * 60 + minute;
  };
  const nine = minutes('09:00');
  for (const root of ['/', '/zh/']) {
    await page.goto(root + 'essay-ten-cups/');
    const article = page.locator('article');
    const rows = await article.locator('tbody tr').evaluateAll(trs =>
      trs.map(tr => [...tr.cells].map(cell => cell.textContent)));
    expect(rows).toHaveLength(3);
    const tickets = rows.map(([paid, pickup, duration]) => {
      const paidAt = minutes(paid);
      const pickedUpAt = minutes(pickup);
      expect(pickedUpAt - paidAt).toBe(parseInt(duration, 10));
      return { paidAt, pickedUpAt };
    });
    const batch = tickets.filter(o => o.paidAt >= minutes('08:00') && o.paidAt < nine);
    expect(batch).toHaveLength(3);
    const orders = batch.map(o => ({ ...o, pickedUpAt: o.pickedUpAt <= nine ? o.pickedUpAt : null }));
    await expect(article.locator('code')).toHaveText('orders.filter(o => o.pickedUpAt != null)');
    const collected = orders.filter(o => o.pickedUpAt != null);
    const pending = orders.filter(o => o.pickedUpAt == null);
    const meanSeconds = group =>
      group.reduce((sum, o) => sum + (o.pickedUpAt - o.paidAt) * 60, 0) / group.length;
    expect(collected).toHaveLength(1);
    expect(meanSeconds(collected)).toBe(180);
    expect(pending.map(o => nine - o.paidAt)).toEqual([4, 1]);
    expect(Math.max(...batch.map(o => o.pickedUpAt))).toBe(minutes('09:11'));
    expect(meanSeconds(batch)).toBe(440);
    await expect(article).toContainText(root === '/' ? 'seven minutes and twenty seconds' : '7 分 20 秒');
    await expect(article.locator('.essay-sources a').first()).toHaveAttribute('href',
      'https://github.com/bynanci/website/blob/e167d8b31b36952de90585ad6b9e0162d00789b1/src/_data/pages.js#L80-L91');
  }
});

test('copy uses the clipboard and the blocked path selects the address', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  await page.goto('/');
  await page.locator('.copy').click();
  await expect(page.locator('.copy-status')).toHaveText('Copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('mark36949@gmail.com');
  await page.evaluate(() => Object.defineProperty(navigator,'clipboard',{ value: undefined }));
  await page.locator('.copy').click();
  await expect(page.locator('.copy-status')).toHaveText('Selected for manual copy');
  expect(await page.evaluate(() => getSelection().toString())).toBe('mark36949@gmail.com');
});

test('film opens from the keyboard, scrubs, pauses and closes back to the cat', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const cat = page.locator('.cat');
  await cat.focus();
  await cat.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(page.locator('output')).toHaveText('01A / 36');
  const start = await page.locator('.train').getAttribute('transform');
  await page.getByRole('slider').press('End');
  await expect(page.locator('output')).toHaveText('36A / 36');
  await expect(page.locator('.train')).not.toHaveAttribute('transform', start);
  await page.getByRole('button',{name: 'Play',exact:true}).click();
  await expect(page.getByRole('button',{name: 'Pause'})).toBeVisible();
  await page.getByRole('button',{name: 'Pause'}).click();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(cat).toBeFocused();
  await expect(page.locator('.frame-number')).toHaveText(/^[0-3][0-9]A$/);
});

test('film plays through exactly 36 frames, stops and can replay', async ({ page }) => {
  await page.clock.install();
  await page.goto('/zh/');
  await page.locator('.cat').click();
  await page.clock.runFor(6000);
  await expect(page.locator('output')).toHaveText('36A / 36');
  await page.getByRole('button', {name:'播放',exact:true}).click();
  await page.clock.runFor(650);
  await expect(page.locator('.play')).toHaveAccessibleName('暫停');
  await expect(page.locator('output')).not.toHaveText('36A / 36');
  await page.locator('.close').click();
  await expect(page.locator('#film')).toBeHidden();
});

test('OpenFilm beats change time, shot and edit description', async ({ page }) => {
  await page.goto('/open-film/');
  const train = page.locator('.train');
  const positions = new Set();
  for (const [index,time] of ['04.12','13.06','26.18','41.00'].entries()) {
    await page.locator('.switches button').nth(index).click();
    await expect(page.locator('output')).toContainText(time);
    await expect(page.locator('.readout p:visible')).toHaveAttribute('data-time', time);
    positions.add(await train.getAttribute('transform'));
  }
  expect(positions.size).toBe(4);
});

test('Storytelling narrows 12 angles to three, then one', async ({ page }) => {
  await page.goto('/storytelling/');
  for (const count of [12, 3, 1]) {
    await expect(page.locator('output')).toHaveText(count + ' / 12');
    await expect(page.locator('.readout li:visible')).toHaveCount(count);
    await page.getByRole('slider').press('ArrowRight');
  }
});

test('Atelier connects the two studies to the museum records and exports CSS', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-write', 'clipboard-read']);
  await page.goto('/atelier/');
  const river = page.locator('.river');
  const night = page.locator('.nocturne');
  await expect(river.locator('.landscape')).toBeVisible();
  await expect(river.locator('.credit')).toHaveAttribute('href', /digitalarchive\.npm\.gov\.tw/);
  await river.locator('.copy-css').click();
  await expect(river.getByRole('status')).toHaveText('Copied');
  const paper = await page.evaluate(() => navigator.clipboard.readText());
  expect(paper).toContain('--atelier-surface: #E7DFCE;');
  expect(paper).toContain('--atelier-ink: #3C3A35;');
  await page.getByRole('button', { name: 'Night river' }).click();
  await expect(night.locator('.scene')).toBeVisible();
  await expect(night.locator('.credit')).toHaveAttribute('href', /tate\.org\.uk/);
  await expect(river).toBeHidden();
  await night.locator('.copy-css').click();
  await expect(night.getByRole('status')).toHaveText('Copied');
  const css = await page.evaluate(() => navigator.clipboard.readText());
  expect(css).toContain('--atelier-surface: #1B2632;');
  expect(css).toContain('--atelier-accent: #C7A86B;');
  expect(css).toContain('creativecommons.org/licenses/by/4.0/');
  await page.getByRole('button', { name: 'Paper & ink' }).click();
  await expect(river).toBeVisible();
});

test('Atelier shows selectable CSS in a restricted mobile browser', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/zh/atelier/');
  await page.evaluate(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.getByRole('button', { name: '夜河' }).click();
  await page.getByRole('button', { name: '複製 CSS' }).click();
  await expect(page.getByRole('status')).toHaveText('已選取，請手動複製');
  await expect(page.locator('#css-nocturne')).toBeVisible();
  expect(await page.evaluate(() => getSelection().toString())).toContain('--atelier-accent: #C7A86B;');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('the component demo covers loading, empty and error recovery', async ({ page }) => {
  await page.goto('/website-design-skill/');
  await page.getByRole('button',{name:'Loading'}).click();
  await expect(page.locator('.readout i:visible')).toHaveCount(4);
  await page.getByRole('button',{name:'Empty'}).click();
  await expect(page.locator('.readout p:visible')).toContainText('No projects');
  await page.getByRole('button',{name:'Error'}).click();
  await page.getByRole('button',{name:'Try again'}).click();
  await expect(page.locator('.readout li:visible')).toHaveCount(4);
  await expect(page.getByRole('button',{name:'Success'})).toBeFocused();
});

test('return-to-top and browser back work on a touch-sized viewport', async ({ page }) => {
  await page.setViewportSize({width: 360, height: 580});
  await page.goto('/zh/');
  await page.locator('.product').first().click();
  await page.evaluate(() => window.scrollTo(0,document.body.scrollHeight));
  await page.locator('.to-top').click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page).toHaveURL('/zh/');
});

test('download contains all pages, relative navigation, local fonts and no private files', async ({ page }) => {
  await page.goto('/zh/');
  const download = page.waitForEvent('download');
  await page.locator('a[download]').click();
  const zip = unzipSync(await readFile(await (await download).path()));
  const files = [
    ...paths.flatMap(path => [path.slice(1) + 'index.html', 'zh' + path + 'index.html']),
    'assets/inter-license.txt', 'assets/film.js', 'assets/ink.js',
    'assets/river.webp', 'assets/tools.webp', 'assets/desk.webp', 'assets/site.js', 'assets/site.css',
    'assets/seal.svg', 'assets/paper.webp', 'assets/serif-tc-license.txt',
    'assets/newsreader-license.txt',
  ];
  expect(Object.keys(zip).sort()).toEqual(files.sort());
  const stylesheet = strFromU8(zip['assets/site.css']);
  const fonts = [...stylesheet.matchAll(/data:font\/woff2;base64,([^']+)/g)];
  expect(fonts).toHaveLength(4);
  for (const [, encoded] of fonts) {
    const font = Buffer.from(encoded, 'base64');
    expect(font.subarray(0, 4).toString()).toBe('wOF2');
    expect(font.length).toBeGreaterThan(10000);
  }
  expect(stylesheet).not.toContain('.woff2');
  for (const [path, data] of Object.entries(zip)) {
    if (!path.endsWith('.html')) continue;
    const html = strFromU8(data);
    expect(html).not.toContain('bynanci-website.zip');
    if (path === 'index.html' || path === 'zh/index.html') {
      for (const [key, name] of [['paper','paper.webp'], ['stamp','seal.svg']]) {
        const embedded = html.match(new RegExp('data-' + key + '="data:image/[^;]+;base64,([^"]+)"'));
        expect(Buffer.from(embedded[1], 'base64').equals(zip['assets/' + name])).toBe(true);
      }
      expect(html).toContain('CRM');
      expect(html).toContain('mutual attention awareness');
      expect(html).toContain('https://www.linkedin.com/in/mark36949/');
      expect(html).not.toContain('utm_source');
    } else {
      expect(html).not.toContain('CRM');
    }
    for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(https:|mailto:|#)/.test(target)) continue;
      const link = new URL(target, 'https://example.org/' + path);
      expect(zip[link.pathname.slice(1)], path + ' → ' + target).toBeDefined();
    }
  }
});

for (const language of ['', '/zh']) {
  test('no missing assets or overflow from 320px to desktop ' + (language || 'en'), async ({ page }) => {
    const errors = [];
    page.on('pageerror', err => errors.push(err.message));
    page.on('response', res => { if (res.status() >= 400) errors.push(res.url()); });
    page.on('requestfailed', req => errors.push(req.url()));
    for (const path of paths) {
      await page.goto(language + path);
      await page.evaluate(() => document.fonts.ready);
      for (const width of [320,375,390,391,535,536,650,651,768,1440]) {
        await page.setViewportSize({ width, height: 800 });
        const layout = await page.evaluate(() => {
          const painting = document.querySelector('.cat')?.getBoundingClientRect();
          const header = document.querySelector('.masthead').getBoundingClientRect();
          const seal = document.querySelector('.seal')?.getBoundingClientRect();
          const date = document.querySelector('.date').getBoundingClientRect();
          return {
            width: document.documentElement.scrollWidth,
            collision: painting ? painting.top + 8 < header.bottom || seal.right > date.left ||
              document.querySelector('h1').getBoundingClientRect().right > seal.left : false,
            imagesLoaded: Array.from(document.images).every(img => img.naturalWidth > 0),
          };
        });
        expect(layout, language + path + ' at ' + width).toEqual({width,collision:false,imagesLoaded:true});
      }
    }
    expect(errors).toEqual([]);
  });

  test('WCAG checks across all pages ' + (language || 'en'), async ({ page }) => {
    for (const path of paths) {
      await page.goto(language + path);
      const check = async () => {
        const result = await new AxeBuilder({page})
          .withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']).analyze();
        expect.soft(result.violations.map(item => [item.id,item.nodes.map(node => node.target)]), language + path).toEqual([]);
      };
      await check();
      if (path === '/') {
        for (const summary of await page.locator('.background summary').all()) await summary.click();
        await check();
        await page.locator('.cat').click();
        await check();
      }
      if (path === '/atelier/') {
        await page.locator('.comparison .switches button').last().click();
        await check();
      }
    }
  });
}

test.describe('progressive enhancement', () => {
  test.use({ javaScriptEnabled: false });
  test('navigation and translated content still work without client scripts', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.copy')).toBeHidden();
    await expect(page.locator('.cat')).toBeDisabled();
    await expect(page.locator('.night-switch')).toBeHidden();
    await expect(page.locator('.try:visible')).toHaveCount(0);
    await expect(page.locator('.landscape')).toBeVisible();
    await page.locator('.product').first().click();
    await expect(page.locator('article')).toContainText('FFmpeg');
    await page.locator('.language').click();
    await expect(page.locator('article')).toContainText('原始素材留在手邊');
    await page.locator('.home').click();
    await expect(page).toHaveURL('/zh/');
  });
});

test.describe('touch interaction', () => {
  test.use({ viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true });
  test('the cat, film, language toggle and project controls respond to taps', async ({ page }) => {
    await page.goto('/');
    await page.locator('.cat').tap();
    await expect(page.locator('#film')).toBeVisible();
    await page.locator('.close').tap();
    await page.locator('.language').tap();
    await page.locator('.product').first().tap();
    await page.locator('.switches button').last().tap();
    await expect(page.locator('.readout p:visible')).toContainText('將故事輸出成 MP4');
  });
});

for (const root of ['/', '/zh/']) {
  test('reading links stay in the same collection and return to the right line on ' + root, async ({ browser }) => {
    const page = await browser.newPage({ viewport: { width: 320, height: 568 }, javaScriptEnabled: false });
    for (const group of [projects, entries.slice(projects.length)]) {
      await page.goto(root + group[0] + '/');
      for (const id of group.slice(1).concat(group[0])) {
        const link = page.locator('.reading-links .next');
        const label = await link.innerText();
        await link.press('Enter');
        await expect(page).toHaveURL(root + id + '/');
        await expect(page.locator('h1')).toHaveText(label);
      }
      await page.locator('.reading-links a').first().press('Enter');
      const anchor = '#entry-' + group[0];
      await expect(page).toHaveURL(root + anchor);
      await expect(page.locator(anchor)).toBeInViewport();
      await expect(page.locator(anchor)).toBeFocused();
    }
    await page.close();
  });
}
