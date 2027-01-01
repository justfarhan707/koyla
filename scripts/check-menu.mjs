import { chromium } from '@playwright/test';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('http://127.0.0.1:4174/dist/');
  await page.getByRole('status').waitFor({ state: 'detached' });
  for (const [name,width,height] of [['desktop',1440,900],['mobile',390,844]]) {
    await page.setViewportSize({width,height});
    await page.locator('#menu').scrollIntoViewIfNeeded();
    for (const [label,count,first,last] of [['Shawarma',16,'70120','130180'],['Chicken Salads',9,'150','200'],['Platters',10,'250','280']]) {
      await page.getByRole('tab',{name:new RegExp(label)}).click();
      const rows = page.locator('.menu-table tbody tr');
      if (await rows.count() !== count) throw new Error('Item count: '+label);
      const firstPrice = (await rows.first().locator('td').allTextContents()).join('').replaceAll('₹','');
      const lastPrice = (await rows.last().locator('td').allTextContents()).join('').replaceAll('₹','');
      if (firstPrice !== first || lastPrice !== last) throw new Error('Price mismatch: '+label);
      if (await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw new Error('Overflow: '+name);
    }
    await page.getByRole('tab',{name:/Shawarma/}).click();
    await page.keyboard.press('ArrowRight');
    if (await page.getByRole('tab',{name:/Chicken Salads/}).getAttribute('aria-selected') !== 'true') throw new Error('Keyboard tabs failed');
    await page.keyboard.press('End');
    if (await page.getByRole('tab',{name:/Platters/}).getAttribute('aria-selected') !== 'true') throw new Error('End key failed');
    await page.keyboard.press('Home');
    await page.screenshot({path:`menu-${name}.png`});
  }
  if(errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: 35 items, category counts, price endpoints, keyboard tabs, desktop/mobile, no overflow or runtime errors.');
} finally { await browser.close(); }
