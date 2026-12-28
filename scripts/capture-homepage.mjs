import { chromium } from 'playwright';

const url = process.argv[2] ?? 'http://localhost:3001';
const out = process.argv[3] ?? 'docs/homepage.png';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
await page.goto(url, { waitUntil: 'networkidle', timeout: 30_000 });
await page.waitForFunction(
  () => {
    const t = document.body.innerText;
    return !t.includes('Hang on') && !t.includes('checking your setup');
  },
  { timeout: 20_000 },
);
await page.waitForTimeout(500);
await page.screenshot({ path: out, fullPage: true });
await browser.close();
console.log(`Wrote ${out}`);