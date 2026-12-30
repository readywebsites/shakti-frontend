import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  page.on('console', msg => console.log('PAGE LOG:', msg.type(), msg.text()));
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  
  await page.goto('http://localhost:5174', { waitUntil: 'networkidle' });
  
  // Dump the text content to see if anything is rendered
  const bodyText = await page.evaluate(() => document.body.innerText);
  console.log('BODY TEXT:', bodyText);
  
  // Dump any React errors
  const html = await page.content();
  if (html.includes('Error')) {
    console.log('Found error in HTML');
  }
  
  // Check the background color of body and root
  const bg = await page.evaluate(() => {
    return {
      bodyBg: window.getComputedStyle(document.body).backgroundColor,
      rootBg: document.getElementById('root') ? window.getComputedStyle(document.getElementById('root')).backgroundColor : 'no root',
      rootHtml: document.getElementById('root') ? document.getElementById('root').innerHTML : 'no root'
    }
  });
  console.log('STYLES AND HTML:', bg.bodyBg, bg.rootBg);
  console.log('ROOT HTML LENGTH:', bg.rootHtml.length);
  
  await browser.close();
})();
