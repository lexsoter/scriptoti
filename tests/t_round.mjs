// The lock (pages, scenes and marks), clearing the marks with the lock closed
// or open, unique help labels, share icon at the right end of the toolbar.
import { open } from './lib.mjs';
const UNDO = process.platform === 'darwin' ? 'Meta+z' : 'Control+z';
const t = await open({ width: 1600, height: 900 });
const page = t.page;
const docState = () => page.evaluate(() => { const d = window.DraftEditor.state().document; return { tracking: d.revisions.tracking, locked: !!d.locks, ranges: d.revisions.ranges.length, manual: d.revisions.manual.length }; });
const flip = () => page.locator('.editor-toolbar [data-command="revisionTrackingBtn"]').click().then(() => page.waitForTimeout(300));
const clear = () => page.locator('.editor-toolbar [data-command="closeRevisionsBtn"]').click().then(() => page.waitForTimeout(300));
const undo = () => page.keyboard.press(UNDO).then(() => page.waitForTimeout(300));
const dialogButtons = () => page.evaluate(() => [...document.querySelectorAll('dialog[open] button')].map(b => b.textContent));
const choose = label => page.evaluate(l => [...document.querySelectorAll('dialog[open] button')].find(b => b.textContent === l).click(), label).then(() => page.waitForTimeout(300));
await t.load('Title\n\nINT. CASA - GIORNO\n\nLuca entra.\n\nFABIO\nCiao.\n\nFine.');

await flip();
let d = await docState();
t.check('closing the lock: no question, marking and lock on', (await dialogButtons()).length === 0 && d.tracking && d.locked, JSON.stringify(d));
await t.caretAfter('Ciao.'); await t.type(' Come stai?');
t.check('a change is marked', (await docState()).ranges > 0);
await clear();
d = await docState();
t.check('clear with the lock closed: no bands, still locked and marking (new pass)', d.tracking && d.locked && d.ranges === 0 && d.manual === 0 && (await dialogButtons()).length === 0, JSON.stringify(d));
await undo();
d = await docState();
t.check('clearing can be undone', d.locked && d.ranges > 0, JSON.stringify(d));
await flip();
t.check('opening the lock asks for confirmation', JSON.stringify(await dialogButtons()) === JSON.stringify(['Annulla', 'Sblocca pagine e scene']), JSON.stringify(await dialogButtons()));
await choose('Annulla');
d = await docState();
t.check('Annulla keeps the lock closed', d.tracking && d.locked, JSON.stringify(d));
await flip(); await choose('Sblocca pagine e scene');
d = await docState();
t.check('unlock: numbering free, no marking, bands kept', !d.tracking && !d.locked && d.ranges > 0, JSON.stringify(d));
await undo();
d = await docState();
t.check('unlock can be undone', d.locked && d.ranges > 0, JSON.stringify(d));
await page.locator('#numberingLockBtn').click(); await page.waitForTimeout(300); await choose('Sblocca pagine e scene');
d = await docState();
t.check('the badge below unlocks the same way', !d.locked && !d.tracking && d.ranges > 0, JSON.stringify(d));
await clear();
d = await docState();
t.check('clear with the lock open: no bands, numbering free', !d.tracking && !d.locked && d.ranges === 0 && d.manual === 0, JSON.stringify(d));
const menu = await page.evaluate(() => ({ lock: document.querySelector('#revisionTrackingBtn').textContent, clear: document.querySelector('#closeRevisionsBtn').textContent, unlock: !!document.querySelector('#unlockNumberingBtn') }));
t.check('menu: «Blocca pagine e scene» and «Togli tutte le evidenziazioni di revisione»', menu.lock === 'Blocca pagine e scene' && menu.clear === 'Togli tutte le evidenziazioni di revisione' && !menu.unlock, JSON.stringify(menu));

const labels = await page.evaluate(() => ({ menu: [...document.querySelectorAll('.menu-bar button')].map(b => b.textContent.trim()).filter(x => /uggeriment|sviluppatore|avvisi/i.test(x)),
  newPass: !!document.querySelector('#revisionNewBtn, [data-command="revisionNewBtn"]') }));
t.check('help menu labels are distinct, no "Nuovo giro" command', labels.menu.some(x => x.startsWith('Controllo della sintassi: avvisi')) && labels.menu.includes('Scrivi allo sviluppatore…') && !labels.menu.some(x => /^Suggerimenti/.test(x)) && !labels.newPass, JSON.stringify(labels));
const share = await page.evaluate(() => { const bar = document.querySelector('.editor-toolbar').getBoundingClientRect(), b = document.querySelector('.editor-toolbar .toolbar-share').getBoundingClientRect(); return { right: Math.round(bar.right - b.right), visible: b.width > 0 }; });
t.check('share icon at the right end of the toolbar', share.visible && share.right < 40, JSON.stringify(share));
await page.evaluate(() => document.querySelector('.editor-toolbar .toolbar-share').click()); await page.waitForTimeout(400);
const title = await page.evaluate(() => document.querySelector('dialog[open] h1, dialog[open] h2')?.textContent);
t.check('share icon opens the share dialog', title === 'Condividi', title);
await page.screenshot({ path: (await import('node:path')).join((await import('node:os')).tmpdir(), 'round-bar.png'), clip: { x: 900, y: 100, width: 700, height: 70 } });
t.report(); await t.close();
