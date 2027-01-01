import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4174/dist/');
  await page.getByRole('status').waitFor({ state: 'detached' });
  if (await page.locator('.review-card').count() !== 6) throw new Error('Expected six demo reviews');
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.locator('#reviews').scrollIntoViewIfNeeded();
    await page.locator('.reviews-track').evaluate(el => el.scrollTo({left:0,behavior:'instant'}));
    await page.waitForTimeout(150);
    await page.getByRole('button', { name: 'Next reviews' }).click();
    await page.waitForTimeout(250);
    if (await page.locator('.reviews-track').evaluate(el => el.scrollLeft) < 20) throw new Error('Next failed: ' + name);
    await page.getByRole('button', { name: 'Previous reviews' }).click();
    await page.waitForTimeout(250);
    if (await page.locator('.reviews-track').evaluate(el => el.scrollLeft) > 3) throw new Error('Previous failed: ' + name);
    await page.locator('.reviews-track').focus();
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(250);
    if (await page.locator('.reviews-track').evaluate(el => el.scrollLeft) < 20) throw new Error('Keyboard failed');
    for (let i=0;i<7;i++) if (await page.getByRole('button', {name:'Next reviews'}).isEnabled()) { await page.getByRole('button', {name:'Next reviews'}).click(); await page.waitForTimeout(100); }
    if (!await page.getByRole('button', {name:'Next reviews'}).isDisabled()) throw new Error('End state failed');
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Overflow: ' + name);
    await page.screenshot({ path: `reviews-${name}.png` });
  }
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: six labelled samples, navigation and keyboard, end states, mobile/desktop, no overflow or runtime errors.');
} finally { await browser.close(); }
