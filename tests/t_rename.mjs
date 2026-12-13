// Renaming as in Google Docs: click the name at the top or File → Rinomina….
// A linked file is renamed on the device too, keeps saving under its new name,
// and a name already used by another open screenplay is refused. A real file
// on the disk is renamed in place too.
import { open } from './lib.mjs';
const t = await open(); const page = t.page;
const name = () => page.evaluate(() => ({ label: document.querySelector('#filename').textContent, session: window.DraftSafe.session.name }));
const files = () => page.evaluate(async () => { const out = {}; for await (const [n, h] of (await navigator.storage.getDirectory()).entries()) if (h.kind === 'file') out[n] = await (await h.getFile()).text(); return out; });
const rename = async (text, key = 'Enter', how = 'click') => {
  if (how === 'click') await page.click('#filename'); else await page.evaluate(() => document.querySelector('#renameFileBtn').click());
  await page.waitForSelector('.filename-input'); await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type(text); await page.keyboard.press(key); await page.waitForTimeout(800);
};
await t.load('!Una bozza.\n');
const before = await t.src();
await rename('Titolo provvisorio');
let n = await name();
t.check('draft: clicking the name renames it', n.session === 'Titolo provvisorio.fountain' && n.label === 'Titolo provvisorio.fountain', JSON.stringify(n));
t.check('typing the name does not touch the screenplay', (await t.src()) === before, JSON.stringify(await t.src()));
await rename('Non questo', 'Escape');
t.check('Escape keeps the old name', (await name()).session === 'Titolo provvisorio.fountain', JSON.stringify(await name()));

// A file on the device (the browser's private disk stands in for a folder).
await page.evaluate(async () => {
  const r = await navigator.storage.getDirectory();
  for (const [n, text] of [['a.fountain', '!Testo di A.\n'], ['c.fountain', '!Testo di C.\n']]) { const w = await (await r.getFileHandle(n, { create: true })).createWritable(); await w.write(text); await w.close(); }
  await window.DraftSafe.openHandle(await r.getFileHandle('c.fountain'));
  await window.DraftSafe.openHandle(await r.getFileHandle('a.fountain'));
});
await page.waitForTimeout(800);
await rename('Bozza finale', 'Enter', 'menu');
let f = await files();
t.check('File → Rinomina… renames the file on the device', f['Bozza finale.fountain'] === '!Testo di A.\n' && !('a.fountain' in f) && (await name()).label === 'Bozza finale.fountain', JSON.stringify(Object.keys(f)));
await t.caretAfter('Testo di A.'); await t.type(' Ancora.'); await page.waitForTimeout(3500);
f = await files();
t.check('it keeps saving under the new name', f['Bozza finale.fountain']?.includes('Testo di A. Ancora.') && !('a.fountain' in f), JSON.stringify(f));
await rename('c');
f = await files(); n = await name();
t.check('a name used by another open screenplay is refused, nothing replaced', f['c.fountain'] === '!Testo di C.\n' && 'Bozza finale.fountain' in f && n.session === 'Bozza finale.fountain', JSON.stringify(Object.keys(f)) + ' ' + JSON.stringify(n));
// These destinations have never been opened or entered in Recent.
await page.evaluate(async () => {
  const root = await navigator.storage.getDirectory();
  for (const [n, text] of [['unopened.fountain', '!Non sovrascrivere.\n'], ['empty.fountain', '']]) {
    const writer = await (await root.getFileHandle(n, { create: true })).createWritable(); await writer.write(text); await writer.close();
  }
  await root.getDirectoryHandle('folder.fountain', { create: true });
});
for (const target of ['unopened', 'empty', 'folder']) {
  const before = await files(); await rename(target); const after = await files();
  t.check('refuses unknown existing destination: ' + target, JSON.stringify(before) === JSON.stringify(after) && (await name()).session === 'Bozza finale.fountain', JSON.stringify(after));
}
// A real file on the disk: the browser's private folder cannot see it, so the
// name check is left to Chrome, which refuses to move onto a file it was not given.
await page.evaluate(() => {
  window.__resolve = FileSystemDirectoryHandle.prototype.resolve;
  window.__move = FileSystemFileHandle.prototype.move; window.__moves = 0;
  FileSystemDirectoryHandle.prototype.resolve = async () => null;
  FileSystemFileHandle.prototype.move = function (...args) { window.__moves++; return window.__move.apply(this, args); };
});
await rename('Sul disco');
f = await files(); n = await name();
t.check('real file: renamed in place, no copy left', n.session === 'Sul disco.fountain' && 'Sul disco.fountain' in f && !('Bozza finale.fountain' in f) && await page.evaluate(() => window.__moves) === 1, JSON.stringify(Object.keys(f)) + ' ' + JSON.stringify(n));
await page.evaluate(() => { FileSystemFileHandle.prototype.move = async () => { throw new DOMException('exists', 'NotAllowedError'); }; });
await rename('Occupato');
const refused = await page.evaluate(() => {
  FileSystemDirectoryHandle.prototype.resolve = window.__resolve;
  FileSystemFileHandle.prototype.move = window.__move;
  return { message: document.querySelector('#toast').textContent };
});
f = await files(); n = await name();
t.check('real file: a name Chrome refuses keeps the old name and says it is taken', /Esiste già/.test(refused.message) && n.session === 'Sul disco.fountain' && 'Sul disco.fountain' in f, JSON.stringify(refused) + JSON.stringify(n));
await rename('Bozza finale');
await rename('nome/sbagliato');
t.check('an invalid name is refused', (await name()).session === 'Bozza finale.fountain', JSON.stringify(await name()));
await page.reload(); await page.waitForTimeout(2500);
const st = await page.evaluate(() => ({ name: window.DraftSafe.session?.name, status: document.querySelector('#saveStatus').textContent.trim(), tabs: [...document.querySelectorAll('.project-tab button:first-child')].map(b => b.textContent) }));
t.check('after reopening: new name, still linked to the file', st.tabs.includes('Bozza finale') && /Salvato sul file/.test(st.status), JSON.stringify(st));
// Salva con nome… opens in the folder of the original file.
const saveAs = () => page.evaluate(async () => {
  const r = await navigator.storage.getDirectory(); window.__startIn = 'none';
  window.showSaveFilePicker = async options => { window.__startIn = options.startIn ? (await options.startIn.isSameEntry(window.DraftSafe.disk?.handle || options.startIn) ? options.startIn.name : 'other') : 'none'; return r.getFileHandle(options.suggestedName, { create: true }); };
  document.querySelector('#newDraftBtn').click();
  await new Promise(ok => setTimeout(ok, 200));
  [...document.querySelectorAll('dialog[open] button')].find(b => b.textContent.trim() === 'Sul dispositivo').click();
  await new Promise(ok => setTimeout(ok, 1500));
  return window.__startIn;
});
const linked = await saveAs();
t.check('Salva con nome starts in the folder of the linked file', linked === 'Bozza finale.fountain', linked);
await page.evaluate(() => window.DraftEditor.load('!Nuovo.\n', 'Senza file.fountain'));
await page.evaluate(() => document.querySelector('#newBtn').click()); await page.waitForTimeout(800);
const draft = await saveAs();
t.check('a draft without a file keeps the usual folder', draft === 'none', draft);
t.report();
await t.close();
