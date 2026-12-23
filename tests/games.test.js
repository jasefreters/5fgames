// Opens the menu and every game it lists and checks that nothing breaks. Run: node --test tests/*.test.js
// (Node 22 and Playwright with Chromium). Set OFFLINE=1 to block other websites, as a school network might.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const ROOT = path.join(__dirname, '..');
const menu = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const games = [...new Set([...menu.matchAll(/file:\s*"([^"]+)"|href="([^"$]+\.html)"/g)].map((m) => m[1] || m[2]))];

test('every game on the menu is there and opens', async () => {
  assert.ok(games.length >= 20, 'only ' + games.length + ' games found on the menu');
  assert.deepStrictEqual(games.filter((g) => !fs.existsSync(path.join(ROOT, g))), []);
  const browser = await chromium.launch(), bad = [];
  await Promise.all([0, 1, 2, 3].map(async (k) => {
    for (const g of games.filter((_, i) => i % 4 === k)) {
      const page = await browser.newPage();
      const lost = [];
      page.on('pageerror', (e) => bad.push(`${g}: ${e.message}${lost.length ? ' (could not load ' + lost.join(', ') + ')' : ''}`));
      page.on('requestfailed', (r) => { if (/\.js/.test(r.url())) lost.push(r.url()); });
      if (process.env.OFFLINE) await page.route(/^https?:/, (r) => r.abort());
      await page.goto('file://' + path.join(ROOT, g), { waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(700);
      if (!(await page.evaluate(() => document.body.innerText.trim().length || document.querySelector('canvas')))) bad.push(g + ': empty page');
      await page.close();
    }
  }));
  await browser.close();
  assert.deepStrictEqual(bad, []);
});
