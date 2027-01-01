import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto('http://127.0.0.1:4174/dist/');
  await page.getByRole('status').waitFor({ state: 'detached' });
  if (await page.locator('.outlet-card').count() !== 9) throw new Error('Expected nine outlet cards');
  const links = await page.locator('.outlet-info>a').evaluateAll(elements => elements.map(el => ({ href: el.href, target: el.target, rel: el.rel })));
  if (links.some(link => !link.href.startsWith('https://www.google.com/maps/dir/?api=1&destination=') || link.target !== '_blank' || !link.rel.includes('noopener'))) throw new Error('Invalid directions link');
  for (const [name, width, height] of [['desktop', 1440, 900], ['mobile', 390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.locator('.outlets-heading').scrollIntoViewIfNeeded();
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Overflow at ' + name);
    await page.screenshot({ path: `outlets-${name}.png` });
  }
  if (errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: nine demo outlet cards, valid map links, desktop/mobile, static production build, no runtime errors.');
} finally { await browser.close(); }
