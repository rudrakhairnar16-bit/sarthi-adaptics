import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  const viewports = [
    { name: '375x812', width: 375, height: 812 },
    { name: '1440x900', width: 1440, height: 900 },
  ];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('http://localhost:3001/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(3000); // allow motion animations to complete
    const path = `design-screenshot-${vp.name}.png`;
    await page.screenshot({ path, fullPage: true });
    console.log(`Captured: ${path}`);
  }

  await browser.close();
})();
