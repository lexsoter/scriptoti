// The manual as a site of its own: every entry, every width, both languages;
// opened from ScripToti in another tab; and the syntax check on its own.
import { open } from './lib.mjs';
for (const lang of ['it', 'en']) {
  const it = lang === 'it';
  const t = await open({ locale: it ? 'it-IT' : 'en-US' }), { page, context } = t;
  const url = t.url.replace('index.html', it ? 'manuale/' : 'manuale/en/');
  const app = await page.evaluate(() => { const l = window.ScripTotiI18n.lang, M = window.ScripTotiManual; return { lang: l, entries: M.entries.map(e => [e.id, e.title]), sections: M.sections.map(s => s.id) }; });
  t.check(`${lang}: the program is in the right language`, app.lang === lang, app.lang);

  const man = await context.newPage(), errors = []; man.on('pageerror', e => errors.push(String(e)));
  await man.goto(url);
  const facts = await man.evaluate(() => ({
    lang: document.documentElement.lang, version: document.querySelector('meta[name="scriptoti-manual-version"]').content,
    entries: [...document.querySelectorAll('article')].map(a => [a.id, a.querySelector('h2').textContent]), chapters: [...document.querySelectorAll('.chapter')].map(c => c.id.slice(4)),
    broken: [...document.querySelectorAll('a[href^="#"]')].map(a => a.getAttribute('href').slice(1)).filter(id => id && !document.getElementById(id)),
    double: [...document.querySelectorAll('[id]')].map(n => n.id).filter((id, i, all) => all.indexOf(id) !== i),
    raw: [...document.querySelectorAll('article')].filter(a => /\*\*|\[\[(?:Mod|Tab|Invio|Shift|F1)/.test([...a.querySelectorAll('p,li,td,h3')].map(n => { const c = n.cloneNode(true); c.querySelectorAll('code').forEach(x => x.remove()); return c.textContent; }).join(' '))).map(a => a.id),
    rows: document.querySelectorAll('.legend tr').length
  }));
  t.check(`${lang}: every entry of the program is in the manual`, facts.lang === lang && JSON.stringify([...facts.entries].sort()) === JSON.stringify([...app.entries].sort()), facts.entries.length + ' / ' + app.entries.length);
  t.check(`${lang}: every chapter too`, [...facts.chapters].sort().join() === [...app.sections].sort().join());
  t.check(`${lang}: no broken link, no double address, no raw marks`, !facts.broken.length && !facts.double.length && !facts.raw.length, JSON.stringify([facts.broken, facts.double, facts.raw]));
  t.check(`${lang}: the legend is a table`, facts.rows >= 14, facts.rows);
  t.check(`${lang}: same version as the program`, facts.version === await page.evaluate(() => document.querySelector('meta[name="scriptoti-version"]').content), facts.version);

  // No sideways scrolling, on any screen, in any chapter.
  const wide = [];
  for (const [width, height] of [[320, 640], [390, 844], [768, 1024], [844, 390], [1024, 768], [1440, 900]]) {
    await man.setViewportSize({ width, height });
    for (const id of ['', ...facts.chapters.map(c => 'cap-' + c)]) {
      await man.evaluate(h => { location.hash = h; }, id);
      const over = await man.evaluate(async h => { await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const seen = [...document.querySelectorAll('.chapter')].filter(c => !c.hidden).map(c => c.id).join(); if (seen !== h) return 'capitolo ' + seen; const header = [...document.querySelector('.top').children].filter(n => n.offsetParent).map(n => n.getBoundingClientRect()); if (header.some((r, i) => i && r.left < header[i - 1].right - 1)) return 'barra'; const o = document.documentElement.scrollWidth - innerWidth; return o > 0 ? 'largo ' + o : ''; }, id);
      if (over) wide.push(`${width} ${id}: ${over}`);
    }
  }
  t.check(`${lang}: chapters open and fit every width`, !wide.length, wide.slice(0, 6).join(' | '));

  // Moving around: address of an entry, index, next chapter, browser back.
  await man.setViewportSize({ width: 1280, height: 860 });
  await man.goto(url + '#g-telefonata');
  const top = await man.locator('#g-telefonata').evaluate(n => n.getBoundingClientRect().top);
  t.check(`${lang}: an address leads to its entry`, top > 40 && top < 160 && await man.locator('.side a[href="#g-telefonata"]').getAttribute('aria-current') === 'true', top);
  await man.locator('#cap-prassi .turn a').last().click();
  await man.locator('#cap-documenti').waitFor();
  t.check(`${lang}: the next chapter opens from its top`, await man.locator('#cap-documenti').isVisible() && await man.locator('#cap-prassi').isHidden() && await man.evaluate(() => scrollY) === 0);
  await man.goBack(); await man.locator('#g-telefonata').waitFor();
  t.check(`${lang}: the browser's back button works`, await man.locator('#g-telefonata').isVisible());
  await man.locator('.home').click(); await man.locator('#m-inizio-manuale').waitFor();
  t.check(`${lang}: the name leads home`, await man.locator('#m-inizio-manuale').isVisible());

  // Search, with a word not finished and with a whole question.
  await man.keyboard.press('/'); await man.keyboard.type(it ? 'telefon' : 'phone');
  t.check(`${lang}: search finds unfinished words`, /INTERCUT/.test(await man.locator('#m-risultati').innerText()), await man.locator('#m-risultati').innerText());
  await man.fill('.find', it ? 'quante pagine deve avere un copione' : 'how many pages should a script have');
  await man.press('.find', 'Enter'); await man.locator('#g-lunghezza').waitFor();
  t.check(`${lang}: Enter opens the first result`, man.url().endsWith('#g-lunghezza'), man.url());
  await man.fill('.find', 'qwertyzxcv');
  t.check(`${lang}: search says when it finds nothing`, await man.locator('#m-risultati .none').isVisible());
  await man.press('.find', 'Escape');
  t.check(`${lang}: Esc brings the index back`, await man.locator('#m-albero').isVisible() && await man.locator('#m-risultati').isHidden());

  // On a phone the index is a drawer over the whole height.
  await man.setViewportSize({ width: 390, height: 844 });
  await man.locator('.side').waitFor({ state: 'hidden' });
  await man.locator('#m-indice').click();
  await man.waitForFunction(() => document.querySelector('.side').getBoundingClientRect().left === 0);
  t.check(`${lang}: the drawer is as tall as the screen`, (await man.locator('.side').boundingBox()).height === 844);
  await man.locator('.side a[href="#cap-file"]').click();
  await man.waitForFunction(() => getComputedStyle(document.querySelector('.side')).visibility === 'hidden');
  t.check(`${lang}: choosing a chapter closes it`, await man.locator('#cap-file').isVisible());

  // The other language keeps the place; the theme is remembered.
  await man.goto(url + '#scena'); await man.locator('#m-lingua').click();
  await man.waitForLoadState();
  t.check(`${lang}: the other language opens at the same entry`, man.url().endsWith(it ? '/manuale/en/#scena' : '/manuale/#scena') && await man.locator('#scena').isVisible(), man.url());
  await man.goto(url); const before = await man.evaluate(() => document.documentElement.dataset.theme);
  await man.locator('#m-tema').click(); await man.reload();
  t.check(`${lang}: the theme is remembered`, await man.evaluate(() => document.documentElement.dataset.theme) !== before);
  t.check(`${lang}: no errors in the manual`, !errors.length, errors.join(' | '));
  await man.close();

  // From ScripToti: another tab, always the same one, and the way back.
  const [tab] = await Promise.all([page.waitForEvent('popup'), page.evaluate(() => document.querySelector('#helpManualBtn').click())]);
  await tab.waitForLoadState();
  t.check(`${lang}: Manual opens in a tab of its own`, tab.url() === url && page.url().endsWith('/index.html'), tab.url());
  await page.evaluate(() => document.querySelector('#helpLegendBtn').click());
  await tab.locator('#legenda').waitFor();
  await page.evaluate(() => document.querySelector('#helpShortcutsBtn').click());
  await tab.locator('#scorciatoie').waitFor();
  t.check(`${lang}: Legend and Shortcuts use the same tab`, context.pages().length === 2, context.pages().length);
  t.check(`${lang}: the button says Back`, (await tab.locator('#m-app').getAttribute('aria-label')) === (it ? 'Torna a ScripToti' : 'Back to ScripToti'));
  await Promise.all([tab.waitForEvent('close'), tab.locator('#m-app').click()]);
  t.check(`${lang}: Back closes the manual, the script stays`, context.pages().length === 1);

  // The column is gone; the syntax check is a window of its own.
  t.check(`${lang}: no help column`, await page.evaluate(() => !document.querySelector('.help-panel, .help-tabs')));
  const pageBox = () => page.evaluate(() => Math.round(document.querySelector('.workspace').getBoundingClientRect().width));
  const width = await pageBox();
  await page.evaluate(() => { window.DraftEditor.load('INT. CASA - NOTTE\n\nMARCO (sottovoce)\nCiao.\n'); const c = document.querySelector('#lintToggle'); c.checked = true; c.dispatchEvent(new Event('change')); });
  const box = page.locator('.lint-box'), card = box.locator('.lint-card').first();
  await card.waitFor();
  t.check(`${lang}: the syntax check opens alone and takes no room`, await page.locator('.help-chat').isHidden() && await pageBox() === width);
  const place = await box.boundingBox(), bar = await box.locator('.lint-box-head').boundingBox();
  await page.mouse.move(bar.x + 20, bar.y + 10); await page.mouse.down(); await page.mouse.move(bar.x - 180, bar.y + 60); await page.mouse.up();
  const moved = await box.boundingBox();
  t.check(`${lang}: it moves by its title bar`, Math.abs(moved.x - place.x + 200) < 2 && Math.abs(moved.y - place.y - 50) < 2, JSON.stringify([place, moved]));
  const pages = context.pages().length;
  await card.getByRole('button', { name: it ? 'Spiegazione' : 'Explanation' }).click();
  t.check(`${lang}: Explanation opens in place`, await card.locator('.lint-why p').isVisible() && context.pages().length === pages);
  await page.evaluate(() => document.querySelector('#helpAskBtn').click());
  t.check(`${lang}: the question box and the check live together`, await page.locator('.help-chat').isVisible() && await box.isVisible());
  await page.evaluate(() => { const c = document.querySelector('#lintToggle'); c.checked = false; c.dispatchEvent(new Event('change')); });
  t.check(`${lang}: switching the check off closes its window`, await box.isHidden() && await page.locator('.help-chat').isVisible());
  t.check(`${lang}: no page errors`, !t.errors.length, JSON.stringify(t.errors));
  t.report(); await t.close();
}

// Without a connection: the worker of ScripToti keeps the manual too.
{
  const t = await open(), { page, context } = t;
  await page.evaluate(async () => { const r = await navigator.serviceWorker.ready; if (!navigator.serviceWorker.controller) await new Promise(done => { navigator.serviceWorker.addEventListener('controllerchange', done, { once: true }); setTimeout(done, 3000); }); return r.scope; });
  await context.setOffline(true);
  const man = await context.newPage();
  await man.goto(t.url.replace('index.html', 'manuale/#scena'));
  t.check('offline: the manual opens', await man.locator('#scena').isVisible());
  await man.goto(t.url.replace('index.html', 'manuale/en/#scena'));
  t.check('offline: in English too', await man.evaluate(() => document.documentElement.lang) === 'en');
  await man.goto(t.url);
  t.check('offline: the program is still the program', await man.evaluate(() => Boolean(window.DraftHelp)));
  t.report(); await t.close();
}
// Without scripts the manual is still all there.
{
  const t = await open(), context = await t.context.browser().newContext({ javaScriptEnabled: false }), man = await context.newPage();
  await man.goto(t.url.replace('index.html', 'manuale/'));
  t.check('no scripts: every chapter can be read', await man.locator('#g-radio').isVisible() && await man.locator('.side').isVisible());
  t.report(); await context.close(); await t.close();
}
// On a phone: the syntax check and the manual are in the ☰ menu; «Vai» frees the page.
{
  const t = await open({ width: 390, height: 844, hasTouch: true, isMobile: true }), { page } = t;
  await page.evaluate(() => window.DraftEditor.load('INT. CASA - NOTTE\n\nMARCO (sottovoce)\nCiao.\n'));
  await page.locator('#phoneMenuBtn').tap(); await page.locator('[data-phone-command=lintPanelBtn]').tap();
  const box = page.locator('.lint-box'); await box.waitFor();
  await box.locator('input[type=checkbox]').tap();
  await box.locator('.lint-card').first().waitFor();
  const place = await box.boundingBox();
  t.check('phone: the syntax check opens inside the screen', place.x >= 0 && place.x + place.width <= 390 && place.y + place.height <= 844, JSON.stringify(place));
  if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/phone-lint.png` });
  await box.locator('.lint-card').first().getByRole('button', { name: 'Vai', exact: true }).tap();
  t.check('phone: Vai closes it and leaves the page free', await box.isHidden());
  await page.locator('#phoneMenuBtn').tap();
  const [tab] = await Promise.all([page.waitForEvent('popup'), page.locator('[data-phone-command=helpManualBtn]').tap()]);
  await tab.locator('#m-inizio-manuale').waitFor();
  t.check('phone: Manual opens in its own tab', tab.url().endsWith('/manuale/'), tab.url());
  t.report(); await t.close();
}
// Installing: the right steps for each browser, and the browser's own button when it offers one.
{
  const t = await open(), browser = t.context.browser(), base = t.url.replace('index.html', 'manuale/');
  const agents = {
    chrome: ['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', 1280],
    ios: ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1', 390],
    android: ['Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36', 390],
    other: ['Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:140.0) Gecko/20100101 Firefox/140.0', 1280]
  };
  await Promise.all(Object.entries(agents).map(async ([way, [userAgent, width]]) => {
    const context = await browser.newContext({ userAgent, viewport: { width, height: 844 } }), page = await context.newPage();
    for (const place of ['', 'en/']) {
      await page.goto(base + place);
      const seen = await page.evaluate(() => ({ mine: [...document.querySelectorAll('.install .mine>li')].map(li => li.dataset.way).join(), rest: document.querySelectorAll('.install details li').length, over: document.documentElement.scrollWidth - innerWidth, tip: document.querySelector('#m-freccia').hidden }));
      t.check(`install: ${way} ${place || 'it/'} gets its own steps, the others stay folded`, seen.mine === way && seen.rest === 4 && seen.over <= 0 && seen.tip, JSON.stringify(seen));
    }
    if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/install-${way}.png` });
    if (way === 'chrome') {
      await page.goto(base);
      await page.evaluate(() => { const e = new Event('beforeinstallprompt', { cancelable: true }); e.prompt = () => { window.asked = true; }; e.userChoice = Promise.resolve({ outcome: 'accepted' }); dispatchEvent(e); });
      t.check('install: when the browser is ready, a button and the arrow appear', await page.locator('#m-installa-ora').isVisible() && await page.locator('#m-freccia').isVisible());
      if (process.env.SHOT) await page.screenshot({ path: `${process.env.SHOT}/install-ready.png` });
      await page.evaluate(() => { location.hash = 'scena'; }); await page.locator('#scena').waitFor();
      t.check('install: the arrow stays on the home page only', await page.locator('#m-freccia').isHidden());
      await page.goBack(); await page.locator('#m-installa-ora').click();
      t.check('install: the button asks the browser', await page.evaluate(() => window.asked === true) && await page.locator('#m-freccia').isHidden());
      await page.evaluate(() => dispatchEvent(new Event('appinstalled')));
      t.check('install: then it says it is done', await page.locator('.install .done').isVisible());
      const manifest = await page.evaluate(async () => { const url = document.querySelector('link[rel=manifest]').href, m = await (await fetch(url)).json(); return { start: new URL(m.start_url, url).pathname, scope: new URL(m.scope, url).pathname }; });
      t.check('install: what gets installed is ScripToti, not the manual', manifest.start === '/' && manifest.scope === '/', JSON.stringify(manifest));
    }
    await context.close();
  }));
  t.report(); await t.close();
}
