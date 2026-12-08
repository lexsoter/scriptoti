import assert from 'node:assert/strict';
import { open } from './lib.mjs';

const t = await open();
const prefix = 'draft-safe-emergency-';
const { page, context } = t;

async function seed(id, { size = 0, copy = 'same' } = {}) {
  await page.evaluate(async ({ id, size, copy, prefix }) => {
    const record = { id, name: id + '.fountain', source: '!Una scena inventata. ' + 'x'.repeat(size) + '\n', updated: 100 };
    localStorage.setItem(prefix + id, JSON.stringify(record));
    if (copy === 'same') await DraftSafe.journal.draft(record);
    if (copy === 'newer') await DraftSafe.journal.draft({ ...record, source: '!La seconda stesura.\n', updated: 101 });
    if (copy === 'older') await DraftSafe.journal.draft({ ...record, source: '!La prima stesura.\n', updated: 99 });
  }, { id, size, copy, prefix });
}
function hasCopy(id, tab = page) { return tab.evaluate(key => localStorage.getItem(key) !== null, prefix + id); }
function ready(tab) { return tab.waitForFunction(() => window.DraftSafe?.activeId); }
async function fillStorage() {
  await page.evaluate(() => {
    let fits = 0, exceeds = 6 * 1024 * 1024;
    while (exceeds - fits > 1) {
      const length = Math.floor((fits + exceeds) / 2);
      try { localStorage.setItem('test-quota-padding', 'x'.repeat(length)); fits = length; }
      catch (error) { if (error.name !== 'QuotaExceededError') throw error; exceeds = length; }
    }
  });
}
async function write(text) {
  await page.evaluate(() => {
    const at = DraftEditor.state().source.length - 1;
    DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: at, focus: at });
  });
  await page.keyboard.insertText(text);
}

try {
  await ready(page);
  await page.evaluate(async () => {
    const root = await navigator.storage.getDirectory(), handle = await root.getFileHandle('vento.fountain', { create: true });
    const writer = await handle.createWritable(); await writer.write('!Il vento apre la porta.\n'); await writer.close();
    await DraftSafe.openHandle(handle); await DraftSafe.persistAll();
  });
  page.on('dialog', dialog => dialog.accept());
  const active = await page.evaluate(() => DraftSafe.activeId);
  assert.ok(await hasCopy(active));
  const closed = Array.from({ length: 18 }, (_, i) => `chiuso-${i}`);
  for (const [i, id] of closed.entries()) await seed(id, { size: 24000, copy: i % 2 ? 'same' : 'newer' });
  await seed('sola-copia', { copy: 'none' });
  await seed('copia-piu-recente', { copy: 'older' });
  await seed('altra-scheda');
  await seed('altro-documento');

  const second = await context.newPage();
  second.on('pageerror', error => t.errors.push(String(error)));
  await second.addInitScript(() => sessionStorage.setItem('scriptoti-workspace-v1', JSON.stringify({
    version: 1, open: ['altra-scheda', 'altro-documento'], active: 'altra-scheda', updated: Date.now()
  })));
  await second.goto(t.url);
  await ready(second);
  assert.equal(await second.evaluate(() => DraftSafe.activeId), 'altra-scheda');
  assert.ok(await hasCopy(active), 'another tab must keep the first tab’s open document');

  await page.reload();
  await ready(page);
  assert.equal(await page.evaluate(() => DraftSafe.activeId), active);
  assert.ok((await Promise.all(closed.map(id => hasCopy(id)))).every(present => !present));
  for (const id of [active, 'altra-scheda', 'altro-documento', 'sola-copia', 'copia-piu-recente']) assert.ok(await hasCopy(id), id);
  assert.match(await page.evaluate(() => DraftSafe.journal.recoveryDraft('chiuso-0').then(copy => copy.source)), /seconda stesura/);

  await seed('spazio-da-liberare', { size: 180000 });
  await fillStorage();
  await write(' Sul pavimento c’è una lettera.');
  await page.waitForFunction(({ key, evicted }) => localStorage.getItem(evicted) === null && JSON.parse(localStorage.getItem(key))?.source.includes('lettera'), { key: prefix + active, evicted: prefix + 'spazio-da-liberare' });
  await page.locator('#recoveryIssueBtn').waitFor({ state: 'hidden' });
  assert.ok(await hasCopy('altro-documento'));

  await fillStorage();
  await write(' Dentro c’è un disegno.');
  await page.locator('#recoveryIssueBtn').click();
  const dialog = page.locator('.safe-dialog[open]');
  await dialog.getByText('Lo spazio del browser per le copie d’emergenza è pieno.', { exact: true }).waitFor();
  await page.waitForFunction(() => DraftSafe.session.recoveredSource?.includes('disegno'));
  assert.ok(await hasCopy('sola-copia'));
  await page.evaluate(() => localStorage.removeItem('test-quota-padding'));
  await dialog.getByRole('button', { name: 'Riprova recupero' }).click();
  await page.locator('#recoveryIssueBtn').waitFor({ state: 'hidden' });
  assert.match(await page.evaluate(key => JSON.parse(localStorage.getItem(key)).source, prefix + active), /disegno/);

  await second.evaluate(() => DraftSafe.closeProject('altra-scheda'));
  const confirmation = second.locator('.safe-dialog[open]');
  await confirmation.getByRole('button', { name: 'Non salvare' }).click();
  await second.waitForFunction(key => localStorage.getItem(key) === null, prefix + 'altra-scheda');
  assert.ok(await hasCopy('altro-documento'));
  assert.match(await page.evaluate(() => DraftSafe.journal.recoveryDraft('altra-scheda').then(copy => copy.source)), /scena inventata/);
  assert.deepEqual(t.errors, []);
  console.log('Pulizia all’avvio e alla chiusura, quota piena, riprova e protezione fra schede: OK');
} finally { await t.close(); }
