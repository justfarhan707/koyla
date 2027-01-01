import { chromium } from '@playwright/test';
const browser = await chromium.launch({channel:'msedge',headless:true});
try {
  const page = await browser.newPage({reducedMotion:'reduce'});
  const errors=[]; page.on('pageerror',e=>errors.push(e.message));
  await page.goto('http://127.0.0.1:4174/dist/');
  await page.getByRole('status').waitFor({state:'detached'});
  for (const [name,width,height] of [['desktop',1440,1000],['mobile',390,844],['small',320,740]]) {
    await page.setViewportSize({width,height});
    await page.locator('.site-footer').scrollIntoViewIfNeeded();
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth)) throw new Error('Overflow: '+name);
    const links=await page.locator('.site-footer a[href^="#"]').evaluateAll(els=>els.every(el=>!!document.getElementById(el.hash.slice(1))));
    if(!links) throw new Error('Broken section anchor');
    if(await page.locator('.footer-coals .coal').count()!==27) throw new Error('Charcoal bed missing');
    const animation = await page.locator('.footer-coals .coal-aura').first().evaluate(el=>getComputedStyle(el).animationName);
    if(animation!=='none') throw new Error('Reduced motion not respected');
    await page.screenshot({path:`footer-${name}.png`});
  }
  await page.emulateMedia({reducedMotion:'no-preference'});
  await page.waitForTimeout(1100);
  const animation=await page.locator('.footer-coals .coal-aura').first().evaluate(el=>getComputedStyle(el).animationName);
  if(animation!=='coal-breathe') throw new Error('Coal glow missing');
  if(errors.length) throw new Error(errors.join('\n'));
  console.log('PASS: desktop/mobile/320px, valid anchors, charcoal glow, reduced motion, no overflow or runtime errors.');
} finally {await browser.close();}
