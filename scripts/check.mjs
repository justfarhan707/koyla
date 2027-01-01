import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('http://127.0.0.1:5173');
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'loader-desktop.png' });
  await page.waitForTimeout(2300);
  if (!await page.getByRole('status').count()) throw new Error('Intro exited before the slower reveal finished.');
  await page.getByRole('status').waitFor({ state: 'detached' });
  if (await page.locator('.fire-atmosphere canvas').count() !== 1) throw new Error('Persistent embers missing after intro.');
  await page.getByRole('button', { name: 'REPLAY INTRO' }).click();
  await page.getByRole('status').waitFor();
  await page.getByRole('status').waitFor({ state: 'detached' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'REPLAY INTRO' }).click();
  await page.waitForTimeout(1400);
  await page.screenshot({ path: 'loader-mobile.png' });
  await page.getByRole('status').waitFor({ state: 'detached' });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.getByRole('button', { name: 'REPLAY INTRO' }).click();
  await page.getByRole('status').waitFor({ state: 'detached', timeout: 2000 });
  if (errors.length || overflow) throw new Error(JSON.stringify({ errors, overflow }));
  console.log('PASS: desktop, mobile, replay, reduced motion; no runtime errors or mobile overflow.');
} finally { await browser.close(); }
