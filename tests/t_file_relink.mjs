// 0.47: «File già aperto in un’altra scheda» lasts only while it is true. The
// copy links to its file again, and never writes over a different text by itself.
import { open } from './lib.mjs';
const original = '!Il cielo è chiaro.\n', busy = 'File già aperto in un’altra scheda';
const src = page => page.evaluate(() => DraftEditor.state().source);
const status = page => page.locator('#saveStatus').textContent();
const waits = (page, text) => page.locator('#saveStatus').filter({ hasText: text }).waitFor({ state: 'attached', timeout: 8000 }).then(() => true, () => false);
const disk = page => page.evaluate(async () => (await (await (await navigator.storage.getDirectory()).getFileHandle('scena.fountain')).getFile()).text());
async function write(page, text) {
  await page.evaluate(() => { const at = DraftEditor.state().source.length - 1; DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: at, focus: at }); });
  await page.keyboard.insertText(text); await page.evaluate(() => DraftSafe.persistAll());
}
const press = (page, name) => page.locator('dialog[open]').getByRole('button', { name, exact: true }).click();
async function scene(name, task) {
  const t = await open();
  const tab = async () => { const page = await t.context.newPage(); page.on('pageerror', e => t.errors.push(String(e))); page.on('dialog', d => d.accept()); await page.goto(t.url); await page.waitForTimeout(700); return page; };
  t.page.on('dialog', d => d.accept());
  try {
    await t.page.evaluate(async text => {
      const handle = await (await navigator.storage.getDirectory()).getFileHandle('scena.fountain', { create: true });
      const writer = await handle.createWritable(); await writer.write(text); await writer.close();
      await DraftSafe.openHandle(handle); await DraftSafe.persistAll();
    }, original);
    await task({ t, first: t.page, tab, ok: (label, value, detail = '') => t.check(name + ': ' + label, value, String(detail)) });
  } catch (error) { t.check(name + ': no exception', false, String(error.stack || error)); }
  t.report(); await t.close();
}
await scene('unchanged copy', async ({ first, tab, ok }) => {
  const second = await tab();
  ok('the notice is there while the first tab is open', await waits(second, busy));
  await first.close(); await second.reload();
  ok('after closing the first tab and reloading, the copy is linked', await waits(second, 'Salvato sul file'), await status(second));
  await write(second, ' Poi piove.');
  ok('autosave writes to the file again', await waits(second, 'Salvato sul file') && await second.waitForTimeout(2500).then(() => disk(second)) === original.replace('.\n', '. Poi piove.\n'), await disk(second));
});
await scene('only one tab later', async ({ t, first, tab, ok }) => {
  const second = await tab(); await waits(second, busy);
  const keep = await t.context.newPage(); await first.close(); await second.close();
  const third = await tab();
  ok('no notice in the only tab', !(await status(third)).includes(busy), await status(third));
  ok('it is linked to the file', await waits(third, 'Salvato sul file'), await status(third)); await keep.close();
});
await scene('without a reload', async ({ first, tab, ok }) => {
  const second = await tab(); await waits(second, busy); await first.close();
  await second.evaluate(() => window.dispatchEvent(new Event('focus')));
  ok('coming back to the tab is enough', await waits(second, 'Salvato sul file'), await status(second));
});
await scene('different copy', async ({ first, tab, ok }) => {
  const second = await tab(); await waits(second, busy);
  await write(second, ' La copia di Bruno.');
  await first.close(); await second.reload();
  ok('the difference is announced', await waits(second, 'Conflitto sul file'), await status(second));
  await second.waitForTimeout(3000);
  ok('the file is not touched', await disk(second) === original, await disk(second));
  ok('the copy keeps its text', (await src(second)).includes('Bruno'));
  await second.reload(); await waits(second, 'Conflitto sul file'); await write(second, ' Ancora.'); await second.waitForTimeout(3000);
  ok('nor after another reload and more writing', await disk(second) === original && (await src(second)).includes('Ancora'), await disk(second));
  await second.evaluate(() => document.querySelector('#saveBtn').click()); await second.waitForTimeout(400);
  ok('Save shows the two versions', await second.locator('dialog[open] textarea').count() === 2);
  await press(second, 'Apri la versione del file'); 
  ok('the file version can be opened', await waits(second, 'Salvato sul file') && await src(second) === original, await src(second));
});
await scene('changed on both sides', async ({ first, tab, ok }) => {
  const second = await tab(); await waits(second, busy);
  await write(second, ' La copia di Bruno.'); await write(first, ' La copia di Anna.');
  await first.evaluate(() => DraftSafe.saveLocal(true)); await first.close(); await second.reload();
  await waits(second, 'Conflitto sul file'); await second.waitForTimeout(2500);
  ok('the first tab’s text stays in the file', (await disk(second)).includes('Anna'), await disk(second));
});
await scene('file changed, copy unchanged', async ({ first, tab, ok }) => {
  const second = await tab(); await waits(second, busy);
  await write(first, ' La copia di Anna.'); await first.evaluate(() => DraftSafe.saveLocal(true)); await first.close(); await second.reload();
  ok('the copy takes the file’s text', await waits(second, 'Salvato sul file') && (await src(second)).includes('Anna'), await src(second));
});
await scene('from Recenti', async ({ first, tab, ok }) => {
  const second = await tab(); await waits(second, busy); await write(second, ' La copia di Bruno.');
  await second.evaluate(async () => { document.querySelector('#newBtn').click(); }); await second.waitForTimeout(500);
  await second.evaluate(() => document.querySelector('.project-tab [data-project-id]') && [...document.querySelectorAll('#projectTabs .project-tab-close')].at(0).click()); await second.waitForTimeout(700);
  if (await second.locator('dialog[open]').count()) await second.locator('dialog[open]').getByRole('button', { name: 'Non salvare' }).click();
  await second.waitForTimeout(500); await first.close();
  await second.evaluate(() => document.querySelector('#recentBtn').click()); await second.waitForTimeout(400);
  const names = await second.locator('dialog[open] .safe-recovery-item').allTextContents();
  await second.locator('dialog[open] .safe-recovery-item').filter({ hasText: 'scena.fountain' }).getByRole('button', { name: 'Apri copia' }).click(); await second.waitForTimeout(800);
  ok('no false notice', !(await status(second)).includes(busy), await status(second) + ' ' + names.join('|'));
  ok('the file is not touched', await disk(second) === original && (await src(second)).includes('Bruno'), await disk(second));
});
