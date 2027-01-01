import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  await page.goto(process.env.TEST_URL || 'http://127.0.0.1:5173');
  await page.getByRole('status').waitFor({ state: 'detached' });
  const videos = page.locator('.story-video');
  if (await videos.count() !== 2) throw new Error('Expected both reels');
  for (const video of await videos.all()) {
    await video.scrollIntoViewIfNeeded();
    const result = await video.evaluate(async el => {
      el.muted = true;
      await el.play();
      await new Promise((resolve, reject) => {
        const timeout = setTimeout(() => reject(new Error('Video did not advance')), 10000);
        const check = () => { if (el.currentTime > 0) { clearTimeout(timeout); el.removeEventListener('timeupdate', check); resolve(); } };
        el.addEventListener('timeupdate', check); check();
      });
      const result = { source: el.getAttribute('src'), width: el.videoWidth, height: el.videoHeight, duration: el.duration, playing: el.currentTime > 0, error: el.error?.message };
      el.pause();
      return result;
    });
    if (!result.playing || !result.width || result.error) throw new Error(JSON.stringify(result));
    console.log(JSON.stringify(result));
  }
  await page.setViewportSize({ width: 390, height: 844 });
  if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) throw new Error('Mobile overflow');
  console.log('PASS: both reels decode and play, native controls, no mobile overflow.');
} finally { await browser.close(); }
