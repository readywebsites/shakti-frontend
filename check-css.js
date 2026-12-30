import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:5174', { waitUntil: 'networkidle' });
  
  const colors = await page.evaluate(() => {
    const rootStyles = window.getComputedStyle(document.documentElement);
    return {
      bg: rootStyles.getPropertyValue('--color-background'),
      fg: rootStyles.getPropertyValue('--color-foreground'),
      bodyColor: window.getComputedStyle(document.body).color,
      bodyBg: window.getComputedStyle(document.body).backgroundColor,
    };
  });
  console.log(colors);
  await browser.close();
})();

