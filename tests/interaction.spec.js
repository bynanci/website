import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFile } from 'node:fs/promises';

const preview = (page, id) => page.locator('[data-project="' + id + '"]');

async function checkPNG(page, button, filename, width, height) {
  const pending = page.waitForEvent('download');
  await button.click();
  const file = await pending;
  expect(file.suggestedFilename()).toBe(filename);
  const bytes = await readFile(await file.path());
  expect(bytes.subarray(1, 4).toString()).toBe('PNG');
  expect([bytes.readUInt32BE(16), bytes.readUInt32BE(20)]).toEqual([width, height]);
  return bytes;
}

test('Xuan paper, night lighting and notes persist through language changes', async ({ page }) => {
  await page.goto('/');
  const theme = page.locator('.night-switch');
  await expect(theme).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('html')).toHaveCSS('background-image', /paper\.webp/);
  await expect(page.locator('.moonlight')).toBeHidden();
  await theme.click();
  await expect(page.locator('.moonlight')).toBeVisible();
  await page.locator('#work summary').first().press('Enter');
  await page.locator('#education summary').press('Space');
  await page.locator('.language').click();
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#work .notes:visible')).toContainText('CRM');
  await expect(page.locator('#education cite')).toBeVisible();
  await page.locator('#writing .line').last().click();
  await page.reload();
  await expect(theme).toHaveAccessibleName('夜間模式');
  await expect(theme).toHaveAttribute('aria-pressed', 'true');
  await theme.click();
  await page.locator('.home').click();
  await expect(page.locator('.moonlight')).toBeHidden();
  await expect(page.locator('#education cite')).toBeVisible();
});

test('the main controls work with browser storage blocked', async ({ page }) => {
  await page.addInitScript(() => {
    for (const name of ['localStorage', 'sessionStorage']) {
      Object.defineProperty(window, name, { get() { throw new DOMException('Blocked', 'SecurityError'); } });
    }
  });
  await page.goto('/zh/');
  await page.locator('.night-switch').click();
  await expect(page.locator('.moonlight')).toBeVisible();
  await page.getByRole('button', {name: '試玩 Storytelling'}).click();
  await page.locator('#level').press('End');
  await expect(page.locator('.pruning output')).toHaveText('1 / 12');
  await page.locator('.try-ink').click();
  await expect(page.locator('#ink')).toBeVisible();
});

test('four index previews are independent, keyboard accessible and linked to detail pages', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-write','clipboard-read']);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  for (const button of await page.locator('.try').all()) {
    await expect(button).toHaveAccessibleName(/^Try /);
    await button.press('Enter');
    await expect(button).toHaveAccessibleName(/^Hide /);
  }
  await expect(page.locator('.preview:visible')).toHaveCount(4);
  const film = preview(page, 'open-film');
  const story = preview(page, 'storytelling');
  const atelier = preview(page, 'atelier');
  const design = preview(page, 'website-design-skill');
  await film.locator('.switches button').first().press('End');
  await expect(film.locator('output')).toContainText('41.00');
  await page.keyboard.press('ArrowRight');
  await expect(film.locator('output')).toContainText('04.12');
  await page.keyboard.press('ArrowLeft');
  await expect(film.locator('.switches button').last()).toBeFocused();
  await story.locator('input').fill('2');
  await expect(story.locator('li:visible')).toHaveCount(3);
  await atelier.getByRole('button', {name:'Night river'}).click();
  await atelier.locator('.copy-css:visible').click();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('--atelier-accent: #C7A86B;');
  await design.getByRole('button', {name:'Error'}).click();
  await design.locator('.retry').click();
  await expect(design.locator('.readout li:visible')).toHaveCount(4);
  const ids = await page.locator('[id]').evaluateAll(nodes => nodes.map(n => n.id));
  expect(ids.length).toBe(new Set(ids).size);
  const before = await film.locator('.train').getAttribute('transform');
  await page.locator('.cat').click();
  await page.locator('#film input').fill('17');
  await expect(film.locator('.train')).toHaveAttribute('transform', before);
  await page.keyboard.press('Escape');
  await page.locator('.language').click();
  await expect(page.locator('.preview:visible')).toHaveCount(4);
  await expect(atelier.locator('.nocturne')).toBeVisible();
  await expect(story.locator('output')).toHaveText('3 / 12');
  await expect(film.locator('output')).toContainText('41.00');
  await atelier.locator('.more').click();
  await expect(page).toHaveURL('/zh/atelier/');
  await expect(page.locator('.nocturne')).toBeVisible();
  await page.locator('.home').click();
  await atelier.locator('.copy-css:visible').press('Escape');
  await expect(atelier.locator('.preview')).toBeHidden();
  await expect(atelier.locator('.try')).toBeFocused();
  await expect(page.locator('.preview:visible')).toHaveCount(3);
});

test('the film responds to dragging, clicks and space and saves the selected frame', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/zh/');
  await page.locator('.cat').click();
  const scene = page.locator('#film .scene');
  const slider = page.locator('#film input');
  await expect(slider).toBeFocused();
  await slider.press('Space');
  await expect(page.locator('.play')).toHaveAccessibleName('暫停');
  await scene.click();
  await expect(page.locator('.play')).toHaveAccessibleName('播放');
  const box = await scene.boundingBox();
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + 20, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * .8, y, {steps: 4});
  await page.mouse.up();
  await expect(page.locator('#film output')).toHaveText('29A / 36');
  const button = page.locator('.save-card');
  const card = await checkPNG(page, button, 'Taipei-29A.png', 1600, 960);
  await expect(page.locator('#frame-help')).toContainText('29A');
  await slider.press('Home');
  const dawn = await checkPNG(page, button, 'Taipei-01A.png', 1600, 960);
  expect(dawn.equals(card)).toBe(false);
});

for (const path of ['/', '/zh/']) {
  test('Xuan drawing, all projects and film fit small screens and pass night accessibility checks ' + path, async ({ page }) => {
    await page.emulateMedia({reducedMotion:'reduce'});
    await page.clock.setFixedTime(new Date('2026-09-25T00:00:00Z'));
    await page.goto(path);
    await page.locator('.night-switch').click();
    for (const button of await page.locator('.try').all()) await button.click();
    await page.evaluate(() => document.fonts.ready);
    const check = async () => {
      const results = await new AxeBuilder({page})
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect.soft(results.violations.map(v => [v.id, v.nodes.map(n => n.target)])).toEqual([]);
    };
    for (const width of [320,360,375,376,390,391,535,536,650,651,730,731,820,1200]) {
      await page.setViewportSize({width,height:760});
      const overflow = await page.evaluate(() => [...document.querySelectorAll('html, .preview, .switches, .readout, .product, .masthead')]
        .filter(el => el.scrollWidth > el.clientWidth + (el.matches('.masthead') ? 13 : 1))
        .map(el => el.className + ' by ' + (el.scrollWidth - el.clientWidth)));
      expect.soft(overflow, String(width)).toEqual([]);
    }
    await check();
    await page.locator('.try-ink').click();
    await page.setViewportSize({width:320,height:660});
    await check();
    expect(await page.locator('#ink').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
    await page.keyboard.press('Escape');
    await page.locator('.cat').click();
    await check();
    expect(await page.locator('#film').evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  });
}

test('a drop spreads across the paper, stays in the sketch and can be cleared or undone', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-26T16:01:00Z') });
  await page.goto('/zh/');
  await page.clock.pauseAt(new Date('2026-12-26T16:02:00Z'));
  await page.locator('.try-ink').click();
  const paper = page.locator('#ink canvas[tabindex]');
  const inkedArea = () => paper.evaluate(canvas => {
    const {data} = canvas.getContext('2d').getImageData(445, 325, 310, 310);
    let count = 0;
    for (let i = 3; i < data.length; i += 4) if (data[i] > 20) count++;
    return count;
  });
  await expect(page.locator('.save-ink')).toBeDisabled();
  await paper.click();
  await page.clock.runFor(48);
  const initial = await inkedArea();
  expect(initial).toBeGreaterThan(100);
  await page.clock.runFor(1250);
  expect(await inkedArea()).toBeGreaterThan(initial * 1.8);
  await page.locator('[data-pigment=red]').click();
  const box = await paper.boundingBox();
  await page.mouse.move(box.x + .15 * box.width, box.y + .78 * box.height);
  await page.mouse.down();
  await page.mouse.move(box.x + .85 * box.width, box.y + .78 * box.height, { steps: 12 });
  await page.mouse.up();
  await page.clock.runFor(1000);
  const stroke = await paper.evaluate(c => [...c.getContext('2d').getImageData(600,749,1,1).data]);
  expect(stroke[0]).toBeGreaterThan(stroke[1] * 2);
  expect(stroke[3]).toBeGreaterThan(140);
  await page.locator('.undo').click();
  await expect(page.locator('.clear-ink')).toBeEnabled();
  await page.locator('.clear-ink').click();
  await expect(page.locator('#ink-guidance')).toBeVisible();
  await expect(page.locator('.save-ink')).toBeDisabled();
  await page.locator('.undo').click();
  await page.keyboard.press('Escape');
  await expect(page.locator('.try-ink')).toBeFocused();
  await page.locator('.try-ink').click();
  const settled = page.locator('.sheet .settled');
  const alpha = (x, y) => settled.evaluate((c, [x, y]) => c.getContext('2d').getImageData(x,y,1,1).data[3], [x,y]);
  expect(await alpha(600, 480)).toBeGreaterThan(200);
  expect(await alpha(600, 749)).toBe(0);
  await checkPNG(page, page.locator('.save-ink'), 'Xuan-2026-12-27.png', 1200, 960);
});

test('ambient ink ignores controls, fades away, and respects reduced motion', async ({ page }) => {
  await page.goto('/');
  const marks = page.locator('.paper-ink canvas');
  await page.locator('.night-switch').click();
  await expect(marks).toHaveCount(0);
  await page.mouse.click(58, 380);
  await expect(marks.first()).toBeVisible();
  await expect(marks).toHaveCount(0);
  await page.locator('.ink-wash').hover();
  await expect(marks.first()).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(marks).toHaveCount(0);
  await page.mouse.click(130,350);
  await expect(marks).toHaveCount(0);
  await page.locator('.try-ink').focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Tab');
  const canvas = page.locator('.sheet canvas[tabindex]');
  await expect(canvas).toBeFocused();
  await canvas.press('ArrowLeft');
  await canvas.press('Space');
  await expect(page.locator('.save-ink')).toBeEnabled();
  await expect(page.locator('.nib')).toBeVisible();
  await expect.poll(() => canvas.evaluate(c => c.getContext('2d').getImageData(555,480,1,1).data[3])).toBeGreaterThan(200);
});

test.describe('touch gestures', () => {
  async function swipe(page, area, diagonal = false) {
    const box = await area.boundingBox();
    const session = await page.context().newCDPSession(page);
    async function touch(type, points) {
      await session.send('Input.dispatchTouchEvent', { type, touchPoints: points });
    }
    const point = n => [{ x: box.x + box.width * n, y: box.y + box.height * (diagonal ? n : .5) }];
    await touch('touchStart', point(.2));
    for (const n of [.3,.4,.5,.6,.7,.8]) await touch('touchMove', point(n));
    await touch('touchEnd', []);
    await session.detach();
  }

  test.use({hasTouch:true,isMobile:true,viewport:{width:375,height:710},reducedMotion:'reduce'});
  test('tap, swipe, brush selection and undo keep the page in place', async ({ page }) => {
    await page.goto('/zh/');
    await page.locator('.try-ink').tap();
    const canvas = page.locator('.sheet canvas[tabindex]');
    await canvas.tap();
    await expect(page.locator('#ink-guidance')).toBeHidden();
    await page.locator('[data-pigment=wash]').tap();
    await swipe(page, canvas, true);
    await expect.poll(() => canvas.evaluate(c => c.getContext('2d').getImageData(600,480,1,1).data[3])).toBeGreaterThan(45);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await page.locator('.undo').tap();
    await expect(page.locator('.save-ink')).toBeEnabled();
    await page.locator('.undo').tap();
    await expect(page.locator('.save-ink')).toBeDisabled();
    await page.locator('#ink [data-dismiss]').tap();
    await expect(page.locator('#ink')).toBeHidden();
  });

  test('a horizontal swipe selects a frame and the next tap closes the film', async ({ page }) => {
    await page.goto('/zh/');
    await page.locator('.cat').tap();
    await swipe(page, page.locator('#film .scene'));
    await expect(page.locator('#film output')).toHaveText('29A / 36');
    await page.locator('#film .close').tap();
    await expect(page.locator('#film')).toBeHidden();
  });
});

test('undo across a snapshot, undo clear and a fresh sheet restore the right strokes', async ({ page }) => {
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/');
  await page.locator('.try-ink').click();
  const canvas = page.locator('canvas[tabindex]');
  const box = await canvas.boundingBox();
  const point = i => [100 + i % 6 * 200, 100 + Math.floor(i / 6) * 190];
  const drop = i => {
    const [x,y] = point(i);
    return page.mouse.click(box.x + x * box.width / 1200, box.y + y * box.height / 960);
  };
  const painted = i => page.locator('.sheet').evaluate((sheet, [x,y]) =>
    [...sheet.querySelectorAll('canvas')].some(c => c.getContext('2d').getImageData(x,y,1,1).data[3] > 180), point(i));
  for (let i = 0; i < 23; i++) await drop(i);
  const undo = page.locator('.undo');
  await page.locator('.clear-ink').click();
  expect(await painted(21)).toBe(false);
  await undo.click();
  expect(await painted(21)).toBe(true);
  for (let i = 0; i < 4; i++) await undo.click();
  expect(await painted(19)).toBe(false);
  expect(await painted(18)).toBe(true);
  expect(await painted(0)).toBe(true);
  await page.locator('.clear-ink').click();
  for (let i = 0; i < 12; i++) await drop(24);
  await undo.click();
  expect(await painted(24)).toBe(true);
  expect(await painted(0)).toBe(false);
});

test('the full ink toolbar is reachable without scrolling on landscape phones', async ({ page }) => {
  await page.goto('/zh/');
  await page.locator('.try-ink').click();
  for (const [width,height] of [[667,320],[740,360],[844,390],[932,430],[844,441]]) {
    await page.setViewportSize({width,height});
    const visible = await page.locator('#ink').evaluate(el =>
      el.scrollHeight <= el.clientHeight + 1 && el.scrollWidth <= el.clientWidth + 1);
    expect(visible, width + ' × ' + height).toBe(true);
  }
});
