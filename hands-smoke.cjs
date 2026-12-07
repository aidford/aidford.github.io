// Browser checks for the root landing (index.html + assets/hands*.{js,css}).
// Run: node hands-smoke.cjs   (development machine with Edge and Playwright)
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.PLAYWRIGHT_MODULE || 'C:/work/local-ai/agent/node_modules/playwright');

const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml'};
const ORIGIN = 'https://aidford.test/';

async function open(browser, options, url) {
  const context = await browser.newContext(Object.assign({viewport: {width: 1440, height: 900}, reducedMotion: 'reduce'}, options));
  await context.route(ORIGIN + '**', (r) => {
    const f = path.join(__dirname, new URL(r.request().url()).pathname.slice(1) || 'index.html');
    if (!fs.existsSync(f) || !fs.statSync(f).isFile()) return r.fulfill({status: 404});
    return r.fulfill({body: fs.readFileSync(f), contentType: TYPES[path.extname(f)] || 'application/octet-stream'});
  });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(ORIGIN + (url || ''));
  await page.locator('#app h1').waitFor();
  return {context, page, errors};
}

const fits = (page) => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
const dict = (page) => page.evaluate(() => window.AIDFORD_I18N);
const lang = (page) => page.locator('html').getAttribute('lang');

(async () => {
  const browser = await chromium.launch({channel: 'msedge', headless: true});
  try {
    // Every language keeps the same dictionary shape.
    {
      const {context, page} = await open(browser, {locale: 'en-US'});
      const shapes = await page.evaluate(() => {
        const shape = (v) => Array.isArray(v) ? '[' + v.map(shape).join(',') + ']'
          : (v && typeof v === 'object' ? '{' + Object.keys(v).sort().map((k) => k + ':' + shape(v[k])).join(',') + '}' : typeof v);
        const out = {};
        for (const code of Object.keys(window.AIDFORD_I18N)) out[code] = shape(window.AIDFORD_I18N[code]);
        return out;
      });
      assert.deepEqual(Object.keys(shapes).sort(), ['en', 'fr', 'ru', 'uk']);
      for (const code of Object.keys(shapes)) assert.equal(shapes[code], shapes.en, 'dictionary shape differs: ' + code);
      await context.close();
      console.log('PASS dictionary: en, uk, fr and ru have the same shape');
    }

    // The language follows the browser; the page fits and every scenario opens.
    for (const width of [1440, 390, 320]) {
      for (const [locale, want] of [['en-US', 'en'], ['uk-UA', 'uk'], ['fr-FR', 'fr']]) {
        const {context, page, errors} = await open(browser, {locale, viewport: {width, height: 900}});
        const T = (await dict(page))[want];
        assert.equal(await lang(page), want);
        assert.equal(await page.title(), T.title);
        assert.equal((await page.locator('#app h1').innerText()).replace(/\s+/g, ' '), T.h1a + ' ' + T.h1b);
        assert(await fits(page), 'overflow ' + width + ' ' + want);
        const tabs = page.getByRole('tab');
        assert.equal(await tabs.count(), 5);
        for (let i = 0; i < 5; i++) {
          await tabs.nth(i).click();
          await page.waitForFunction((n) => document.querySelectorAll('[role="tab"]')[n].getAttribute('aria-selected') === 'true', i);
          await page.getByRole('heading', {name: T.chains[i].head}).waitFor();
          assert(await fits(page), 'overflow ' + width + ' ' + want + ' scenario ' + i);
        }
        const text = await page.locator('#app').innerText();
        assert(!/\{\{|undefined|\[object|NaN/.test(text), 'template leak ' + width + ' ' + want);
        if (want !== 'uk') assert(!/[\u0400-\u04FF]/.test(text), 'Cyrillic text in ' + want);
        assert.equal(await page.locator('[data-lang="ru"]').count(), 0, 'Russian must not be offered');
        assert.deepEqual(errors, []);
        await context.close();
      }
      console.log('PASS ' + width + 'px: EN/UK/FR by browser language, five scenarios, no overflow or JS errors');
    }

    // Russian is kept but hidden: never picked automatically, opens only by ?lang=ru.
    {
      const {context, page, errors} = await open(browser, {locale: 'ru-RU'});
      assert.equal(await lang(page), 'en');
      await page.goto(ORIGIN + '?lang=ru');
      await page.locator('#app h1').waitFor();
      const T = (await dict(page)).ru;
      assert.equal(await lang(page), 'ru');
      assert.equal((await page.locator('#app h1').innerText()).replace(/\s+/g, ' '), T.h1a + ' ' + T.h1b);
      assert.equal(await page.locator('[data-lang="ru"]').count(), 0);
      assert(await fits(page), 'overflow ru');
      await page.goto(ORIGIN);
      await page.locator('#app h1').waitFor();
      assert.equal(await lang(page), 'en', '?lang= must not be remembered');
      assert.deepEqual(errors, []);
      await context.close();
      console.log('PASS Russian: hidden, not auto-selected, opens with ?lang=ru');
    }

    // The visitor's own choice wins over the browser language and survives a reload.
    for (const [width, where] of [[1440, 'header'], [390, 'footer']]) {
      const {context, page, errors} = await open(browser, {locale: 'en-US', viewport: {width, height: 900}});
      await page.locator(where + ' [data-lang="fr"]').click();
      await page.waitForFunction(() => document.documentElement.lang === 'fr');
      assert.equal(await page.locator(where + ' [data-lang="fr"]').getAttribute('aria-pressed'), 'true');
      await page.reload();
      await page.locator('#app h1').waitFor();
      assert.equal(await lang(page), 'fr');
      await page.locator(where + ' [data-lang="uk"]').click();
      await page.waitForFunction(() => document.documentElement.lang === 'uk');
      assert(await fits(page), 'overflow after switch ' + width);
      assert.deepEqual(errors, []);
      await context.close();
    }
    console.log('PASS switcher: header and footer, choice remembered');

    // With motion on, both demos play by themselves and the controls answer.
    {
      const {context, page, errors} = await open(browser, {locale: 'en-US', reducedMotion: 'no-preference', viewport: {width: 390, height: 900}});
      await page.waitForFunction(() => document.querySelector('#live').parentNode.querySelector('[aria-current="step"]'), null, {timeout: 8000});
      // The second demo is below the fold: it must wait until it is on screen.
      await page.waitForTimeout(2500);
      assert.equal(await page.locator('#together [aria-current="step"]').count(), 0, 'off-screen demo must not advance');
      await page.locator('#together').scrollIntoViewIfNeeded();
      await page.waitForFunction(() => document.querySelector('#together [aria-current="step"]'), null, {timeout: 8000});
      await page.locator('#live').scrollIntoViewIfNeeded();
      const pause = page.locator('#live button.btn-s[aria-pressed]');
      await pause.click();
      assert.equal(await pause.getAttribute('aria-pressed'), 'true');
      // Home scenario: step 3 asks, the answer moves it to step 4.
      const D = (await dict(page)).en.d;
      await page.getByRole('tab').nth(3).click();
      await page.locator('.hero button[aria-current]').nth(2).click();
      await page.locator('#live').getByRole('button', {name: D.yes}).click();
      await page.locator('#live').getByText(D.sc.charged.say).waitFor();
      assert(await fits(page), 'overflow while playing');
      assert.deepEqual(errors, []);
      await context.close();
      console.log('PASS motion: demos advance, pause works');
    }
  } finally { await browser.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
