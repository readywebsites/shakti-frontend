import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('http://localhost:5174', { waitUntil: 'networkidle' });
  
  const scrollText = await page.evaluate(() => {
    const el = Array.from(document.querySelectorAll('span')).find(s => s.innerText === 'SCROLL');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const computed = window.getComputedStyle(el);
    return {
      x: rect.x, y: rect.y, width: rect.width, height: rect.height,
      opacity: computed.opacity, visibility: computed.visibility,
      display: computed.display, zIndex: computed.zIndex,
      color: computed.color
    };
  });
  console.log("SCROLL TEXT:", scrollText);
  
  const heroVideo = await page.evaluate(() => {
    const el = document.querySelector('video');
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const computed = window.getComputedStyle(el);
    return {
      x: rect.x, y: rect.y, width: rect.width, height: rect.height,
      opacity: computed.opacity, visibility: computed.visibility,
      src: el.src
    };
  });
  console.log("VIDEO:", heroVideo);
  
  const main = await page.evaluate(() => {
    const el = document.querySelector('main');
    if (!el) return null;
    const computed = window.getComputedStyle(el);
    return {
      opacity: computed.opacity, visibility: computed.visibility, display: computed.display,
      html: el.innerHTML.slice(0, 200)
    };
  });
  console.log("MAIN:", main);

  await browser.close();
})();

