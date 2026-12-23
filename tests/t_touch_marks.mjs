// 0.47: highlighter and eraser with a finger, bands on the phone page, the
// type bar tied to the title bar, on phones and tablets.
import { open } from './lib.mjs';
const S = 'INT. BAR - GIORNO\n\nLa porta si apre piano.\n\nLIA\nCiao a tutti.\n\n!Un cane abbaia.\n\n' + Array.from({ length: 40 }, (_, i) => `!Passaggio numero ${i} nella stanza vuota.\n\n`).join('');
const long = page => page.evaluate(() => { const s = DraftEditor.state(); return s.document.revisions.manual.map(r => s.source.slice(r.start, r.end)); });
for (const [name, width, height, isMobile] of [['phone', 390, 844, true], ['landscape phone', 844, 390, true], ['tablet', 820, 1180, true], ['landscape tablet', 1180, 820, true]]) {
  const t = await open({ width, height, hasTouch: true, isMobile }), page = t.page, phone = Math.min(width, height) < 500;
  const ok = (label, value, detail = '') => t.check(`${name}: ${label}`, value, String(detail));
  const cdp = await t.context.newCDPSession(page);
  const box = (text, end = false) => page.evaluate(({ text, end }) => { const at = DraftEditor.state().source.indexOf(text) + (end ? text.length : 0), r = DraftEditor.range({ anchor: at, focus: at }), n = r.getClientRects()[0] || r.getBoundingClientRect(); return { x: n.left, y: n.top + n.height / 2 }; }, { text, end });
  async function drag(a, b) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [a] });
    for (let i = 1; i <= 8; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: a.x + (b.x - a.x) * i / 8, y: a.y + (b.y - a.y) * i / 8 }] }); await page.waitForTimeout(16); }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await page.waitForTimeout(300);
  }
  await t.load(S); await page.waitForTimeout(300);
  if (phone) { await page.click('#phoneMenuBtn'); await page.locator('.phone-menu-body [data-phone-command=manualRevisionBtn]').click(); }
  else await page.evaluate(() => document.querySelector('#manualRevisionBtn').click());
  await page.waitForTimeout(400);
  ok('the tool shows its own bar', await page.locator('.revision-touch').isVisible());
  ok('the keyboard is not called', !phone || await page.evaluate(() => document.activeElement.id !== 'phoneWriter'));
  await drag(await box('porta'), await box('porta', true));
  ok('a sideways finger highlights the word', JSON.stringify(await long(page)) === '["porta"]', JSON.stringify(await long(page)));
  ok('the band is visible', await page.evaluate(phone => phone ? [...document.querySelectorAll('#phoneWriter .revision-mark')].some(n => n.textContent === 'porta' && !/rgba\(0, 0, 0, 0\)/.test(getComputedStyle(n).backgroundColor)) : document.querySelectorAll('.revision-band').length > 0, phone));
  ok('drawing leaves the text and the keyboard alone', await t.src() === S && (!phone || await page.evaluate(() => document.activeElement.id !== 'phoneWriter')));
  const before = await page.evaluate(() => document.querySelector('#stage').scrollTop);
  await drag({ x: width / 2, y: height * .8 }, { x: width / 2 + 3, y: height * .45 });
  ok('an upward finger scrolls and does not draw', await page.evaluate(() => document.querySelector('#stage').scrollTop) > before + 20 && (await long(page)).length === 1, JSON.stringify([before, await long(page)]));
  await page.evaluate(() => { document.querySelector('#stage').scrollTop = 0; }); await page.waitForTimeout(900); await page.evaluate(() => { document.querySelector('#stage').scrollTop = 0; }); await page.waitForTimeout(200);
  await drag(await box('Un cane'), await box('abbaia', true));
  ok('a second stroke adds a band', (await long(page)).length === 2, JSON.stringify(await long(page)));
  await page.locator('.revision-touch button[data-tool=erase]').click();
  await drag(await box('porta'), await box('porta', true));
  ok('the eraser removes it', JSON.stringify(await long(page)) === '["Un cane abbaia"]', JSON.stringify(await long(page)));
  await page.locator('.revision-touch button[data-tool=""]').click();
  ok('× closes the tool', !await page.locator('.revision-touch').isVisible() && await page.evaluate(() => !document.querySelector('#stage').className.includes('revision-tool')));
  if (phone) {
    await page.click('#phoneMenuBtn'); await page.locator('.phone-menu-body [data-phone-command=revisionVisibleBtn]').click(); await page.waitForTimeout(200);
    ok('«Revisioni visibili» hides the bands here too', await page.locator('#phoneWriter .revision-mark').count() === 0);
    await page.locator('.phone-menu-body [data-phone-command=revisionVisibleBtn]').click(); await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    ok('and shows them again', await page.locator('#phoneWriter .revision-mark').count() === 1);
    await t.caret(S.indexOf('cane') + 4); await t.type(' nero'); await page.waitForTimeout(200);
    ok('writing inside a band works', (await t.src()).includes('Un cane nero abbaia.') && (await long(page))[0]?.includes('nero'), JSON.stringify(await long(page)));
  } else {
    const small = await page.evaluate(() => [...document.querySelectorAll('input,textarea')].filter(n => !['checkbox', 'radio', 'range', 'file', 'color'].includes(n.type) && parseFloat(getComputedStyle(n).fontSize) < 16).length);
    ok('no field makes Safari zoom', small === 0, small);
    ok('the toolbar stays inside the screen', await page.evaluate(() => [...document.querySelectorAll('.editor-toolbar button')].filter(n => n.offsetParent).every(n => n.getBoundingClientRect().right <= innerWidth + 1)));
  }
  t.report(); await t.close();
}
// iPhone: the keyboard is announced late; the page slides behind it.
const t = await open({ width: 390, height: 844, hasTouch: true, isMobile: true }), page = t.page;
await page.addInitScript(() => { const real = CSS.supports.bind(CSS); CSS.supports = (a, b) => a === '-webkit-touch-callout' || real(...(b === undefined ? [a] : [a, b])); });
await page.reload(); await page.waitForFunction(() => window.DraftSafe); await page.waitForTimeout(400); await t.load(S); await page.waitForTimeout(200);
const gap = () => page.evaluate(() => { const a = document.querySelector('#phoneKeyboard'), b = document.querySelector('.topbar'); return a.hidden ? null : a.getBoundingClientRect().top - b.getBoundingClientRect().bottom; });
t.check('iPhone: no type bar before writing', await gap() === null);
await page.locator('#phoneWriter .phone-region').nth(1).tap(); await page.waitForTimeout(100);
t.check('iPhone: the type bar is there at the first tap, before any scroll', await gap() !== null && Math.abs(await gap()) <= 1, String(await gap()));
let worst = 0;
for (const top of [0, 40, 120, 260, 90, 0]) {
  // The area moves first and the event comes later, as in Safari.
  await page.evaluate(top => { Object.defineProperties(visualViewport, { height: { configurable: true, get: () => 460 }, offsetTop: { configurable: true, get: () => top } }); }, top);
  worst = Math.max(worst, Math.abs(await gap())); await page.evaluate(() => visualViewport.dispatchEvent(new Event('scroll'))); worst = Math.max(worst, Math.abs(await gap()));
}
await page.evaluate(() => { document.querySelector('#stage').scrollTop = 300; }); worst = Math.max(worst, Math.abs(await gap()));
t.check('iPhone: it never comes off the title bar while the page moves', worst <= 1, String(worst));
await page.evaluate(() => document.activeElement.blur()); await page.evaluate(() => { Object.defineProperty(visualViewport, 'height', { configurable: true, get: () => 844 }); visualViewport.dispatchEvent(new Event('resize')); }); await page.waitForTimeout(150);
t.check('iPhone: closing the keyboard hides it', await gap() === null);
t.report(); await t.close();
