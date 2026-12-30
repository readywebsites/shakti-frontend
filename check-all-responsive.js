import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  const viewports = [
    { name: 'Mobile Portrait', width: 375, height: 812 },
    { name: 'Mobile Landscape', width: 812, height: 375 },
    { name: 'Tablet', width: 768, height: 1024 },
    { name: 'Desktop', width: 1440, height: 900 }
  ];
  
  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:5174', { waitUntil: 'networkidle' });
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    const hasHorizontalOverflow = scrollWidth > vp.width;
    console.log(`${vp.name}: viewport ${vp.width}x${vp.height} -> scrollWidth ${scrollWidth}. Overflow: ${hasHorizontalOverflow}`);
  }
  
  await browser.close();
})();

