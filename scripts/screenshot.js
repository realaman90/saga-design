// Screenshot a single slide HTML at 1920x1080
const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const file = process.argv[2];
  const out = process.argv[3];
  if (!file || !out) {
    console.error('Usage: node screenshot.js <htmlFile> <outPng>');
    process.exit(1);
  }
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  const url = 'file://' + path.resolve(file);
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500); // let webfonts load
  await page.screenshot({ path: out, fullPage: false });
  console.log('✓', out);
  await browser.close();
})();
