// Two tabs can keep separate drafts, but only one can write to a linked file.
import assert from 'node:assert/strict';
import { open } from './lib.mjs';

const t = await open();
const second = await t.context.newPage();
second.on('pageerror', error => t.errors.push(String(error)));
second.on('dialog', dialog => dialog.accept());
const original = '!Il cielo è chiaro.\n';

function current(page) { return page.evaluate(() => DraftEditor.state().source); }
async function status(page, text) { await page.waitForFunction(() => window.DraftSafe); return page.locator('#saveStatus').filter({ hasText: text }).waitFor({ state: 'attached' }); }
async function write(page, text) {
  await page.evaluate(() => {
    const at = DraftEditor.state().source.length - 1;
    DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: at, focus: at });
  });
  await page.keyboard.insertText(text);
  await page.evaluate(() => DraftSafe.persistAll());
}
function disk(page) {
  return page.evaluate(async () => {
    const dir = await navigator.storage.getDirectory();
    return (await (await dir.getFileHandle('scena.fountain')).getFile()).text();
  });
}

try {
  await t.page.evaluate(async text => {
    const dir = await navigator.storage.getDirectory();
    const handle = await dir.getFileHandle('scena.fountain', { create: true });
    const writer = await handle.createWritable(); await writer.write(text); await writer.close();
    await DraftSafe.openHandle(handle); await DraftSafe.persistAll();
  }, original);
  await second.goto(t.url);
  await status(second, 'File già aperto in un’altra scheda');
  assert.equal(await current(second), original);
  const originalDraft = await t.page.evaluate(() => DraftSafe.activeId);
  const browserDraft = await second.evaluate(() => DraftSafe.activeId);
  assert.notEqual(originalDraft, browserDraft);
  await write(second, ' La copia di Bruno.');
  assert.equal(await second.evaluate(() => DraftSafe.saveLocal(true)), false);
  assert.equal(await disk(t.page), original);

  await write(t.page, ' La copia di Anna.');
  assert.equal(await t.page.evaluate(() => DraftSafe.saveLocal(true)), true);
  assert.match(await disk(t.page), /copia di Anna/);
  await t.page.reload();
  await status(t.page, 'Salvato sul file');
  assert.equal(await t.page.evaluate(() => DraftSafe.activeId), originalDraft);
  assert.equal(await current(t.page), await disk(t.page));
  await second.reload();
  await status(second, 'File già aperto in un’altra scheda');
  assert.equal(await second.evaluate(() => DraftSafe.activeId), browserDraft);
  assert.match(await current(second), /copia di Bruno/);

  // The same basename in a different folder is a different file.
  await second.evaluate(async () => {
    const root = await navigator.storage.getDirectory();
    const dir = await root.getDirectoryHandle('altro', { create: true });
    const handle = await dir.getFileHandle('scena.fountain', { create: true });
    await DraftSafe.openHandle(handle);
  });
  await status(second, 'Salvato sul file');
  assert.equal(await second.evaluate(() => DraftSafe.disk?.handle.name), 'scena.fountain');
  assert.deepEqual(t.errors, []);
  console.log('Due schede, due copie di recupero, un solo salvataggio per file: OK');
} finally { await t.close(); }
