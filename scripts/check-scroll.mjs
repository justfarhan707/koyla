import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('http://127.0.0.1:5173');
  await page.getByRole('status').waitFor({ state: 'detached' });
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.waitForTimeout(200);
    await page.evaluate(() => {
      const section = document.querySelector('.experience');
      window.scrollTo({ top: section.offsetTop + (section.offsetHeight - innerHeight) * .73, behavior: 'instant' });
    });
    await page.waitForTimeout(1700);
    const state = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      letters: [...document.querySelectorAll('.unusual-letter')].every(el => Number(getComputedStyle(el).opacity) > .95),
      sticky: Math.abs(document.querySelector('.experience-stage').getBoundingClientRect().top) < 2,
      embers: !!document.querySelector('.fire-atmosphere canvas'),
    }));
    if (state.overflow || !state.letters || !state.sticky || !state.embers) throw new Error(JSON.stringify({name,...state}));
    await page.screenshot({ path: `experience-${name}.png` });
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(1500);
    const hidden = await page.locator('.unusual-letter').first().evaluate(el => Number(getComputedStyle(el).opacity) < .1);
    if (!hidden) throw new Error('Scroll animation did not reverse');
  }
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.locator('#experience').scrollIntoViewIfNeeded();
  const visible = await page.locator('.unusual-letter').first().evaluate(el => Number(getComputedStyle(el).opacity) === 1);
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.locator('#our-story').scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
    if (overflow || await page.locator('.story-film').count() !== 2) throw new Error('Story layout failed: ' + name);
    await page.screenshot({ path: `story-${name}.png` });
  }
  if (!visible || errors.length) throw new Error(JSON.stringify({visible,errors}));
  console.log('PASS: scroll reveal and reversal, desktop/mobile, persistent embers, reduced motion, no overflow or runtime errors.');
} finally { await browser.close(); }
