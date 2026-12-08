// An invite survives restoring a normal project, a hashchange, and an open dialog.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { CHROME, CHROME_ARGS } from './lib.mjs';
import { startRelay } from './relay.mjs';

const relay = await startRelay();
let browser;
const source = '!Il laboratorio apre.\n';
const errors = [];
const dialog = page => page.locator('dialog[open]');
const action = (page, label) => dialog(page).getByRole('button', { name: label, exact: true });
const state = page => page.evaluate(() => DraftEditor.state().source);
const waitText = (page, value) => page.waitForFunction(value => DraftEditor.state().source === value, value);

async function loadFile(page) {
  await page.goto(relay.url);
  await page.waitForFunction(() => window.DraftSafe?.session);
  await page.evaluate(async text => {
    const root = await navigator.storage.getDirectory();
    const handle = await root.getFileHandle('laboratorio.fountain', { create: true });
    const writer = await handle.createWritable(); await writer.write(text); await writer.close();
    await DraftSafe.openHandle(handle);
    await DraftSafe.persistAll();
  }, source);
  await waitText(page, source);
}
async function change(from, to, suffix) {
  const before = await state(from);
  await from.evaluate(text => {
    DraftEditor.focus();
    DraftEditor.selectAbsolute({ anchor: text.length - 1, focus: text.length - 1 });
  }, before);
  await from.keyboard.insertText(suffix);
  const after = await state(from);
  assert.notEqual(after, before);
  await waitText(to, after);
}
function joined(page) {
  return page.waitForFunction(() => window.DraftSafe?.shared?.joined && !location.hash && DraftSafe.projects.some(p => p.shared));
}

try {
  browser = await chromium.launch({ executablePath: CHROME, args: CHROME_ARGS, headless: true });
  const person = async name => {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'it-IT', serviceWorkers: 'block' });
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(relay.url).origin });
    await context.addInitScript(name => localStorage.setItem('scriptoti-share-name', name), name);
    context.on('page', page => page.on('pageerror', error => errors.push(String(error))));
    return context;
  };
  const annaContext = await person('Anna'), brunoContext = await person('Bruno');
  const anna = await annaContext.newPage(), bruno = await brunoContext.newPage();
  await loadFile(anna); await loadFile(bruno);
  await anna.evaluate(() => document.querySelector('#shareBtn').click());
  await dialog(anna).getByText('Se qualcuno ti ha mandato un link o un file di condivisione', { exact: false }).waitFor();
  await action(anna, 'Avvia la condivisione').click();
  await action(anna, 'Copia link').click();
  const link = await anna.evaluate(() => navigator.clipboard.readText());
  const hash = new URL(link).hash;
  assert.match(hash, /^#s=/);
  await action(anna, 'Chiudi').click();

  const tab = await brunoContext.newPage();
  await tab.addInitScript(() => {
    const request = navigator.locks.request.bind(navigator.locks);
    let resume;
    const ready = new Promise(resolve => { resume = resolve; });
    window.resumeFile = resume;
    navigator.locks.request = async (name, ...args) => {
      if (name === 'scriptoti-file-claims') { window.reopeningFile = true; await ready; }
      return request(name, ...args);
    };
  });
  await tab.goto(link);
  await tab.waitForFunction(() => window.reopeningFile);
  assert.equal(new URL(tab.url()).hash, hash);
  await tab.evaluate(() => window.resumeFile());
  await joined(tab);
  assert.equal(await tab.evaluate(() => DraftSafe.projects.filter(p => p.fileInOtherTab && !p.shared && p.comments.source === '!Il laboratorio apre.\n').length), 1);
  await tab.getByRole('status').filter({ hasText: 'Da ora scrivi in quella scheda.' }).waitFor({ state: 'visible' });
  await change(tab, anna, ' Bruno accende la luce.');
  await change(anna, tab, ' Anna apre la porta.');
  assert.equal(await state(bruno), source);
  await tab.close();

  const truncated = hash.slice(0, hash.indexOf('.') + 22);
  const broken = await brunoContext.newPage();
  await broken.goto(new URL(truncated, relay.url).href);
  await dialog(broken).getByRole('heading', { name: 'Link di condivisione incompleto' }).waitFor();
  await dialog(broken).getByText('Chiedi a chi te l’ha mandato il file di condivisione o un nuovo link.').waitFor();
  await action(broken, 'Chiudi').click();
  await broken.close();

  await bruno.evaluate(hash => { location.hash = hash; }, hash);
  await joined(bruno);
  assert.equal(await state(bruno), await state(anna));
  await bruno.locator('#saveStatus').filter({ hasText: 'Condiviso · avviato da Anna' }).waitFor({ state: 'attached' });
  await bruno.evaluate(() => document.querySelector('#shareBtn').click());
  await dialog(bruno).getByText('Condiviso · avviato da Anna', { exact: false }).waitFor();
  await action(bruno, 'Chiudi').click();
  const normal = await bruno.evaluate(() => DraftSafe.projects.find(p => p.disk && !p.shared).session.id);
  await bruno.evaluate(id => DraftSafe.switchProject(id), normal);
  await waitText(bruno, source);
  await bruno.evaluate(() => document.querySelector('#shareBtn').click());
  await action(bruno, 'Annulla').waitFor();
  await bruno.evaluate(hash => { location.hash = hash; }, hash);
  await dialog(bruno).getByText('Chiudi questa finestra per aprire il documento condiviso.').waitFor();
  assert.equal(new URL(bruno.url()).hash, hash);
  assert.equal(await state(bruno), source);
  await action(bruno, 'Annulla').click();
  await joined(bruno);
  await bruno.locator('#viewFilterBtn').click();
  const filter = bruno.locator('#viewFilterPanel');
  await filter.getByRole('checkbox', { name: /^Azione \(\d+\)$/ }).check();
  await filter.getByRole('button', { name: 'Chiudi', exact: true }).click();
  await bruno.locator('.view-filter-block').waitFor({ state: 'visible' });
  await change(bruno, anna, ' Le due persone rileggono.');
  await change(anna, bruno, ' La rilettura continua.');
  assert.deepEqual(errors, []);
  console.log('Invito in una nuova scheda, con hashchange e dopo la chiusura di una finestra: OK');
} finally {
  await browser?.close();
  await relay.close();
}
