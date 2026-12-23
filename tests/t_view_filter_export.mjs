import assert from 'node:assert/strict';
import { open } from './lib.mjs';

const source = `INT. OFFICINA - GIORNO #1#

!La lampada è spenta.

PAOLO
Torno nel pomeriggio.

===

EST. CORTILE - NOTTE #12A#

!Brucia una candela.

NINA
Manca una vite.
Una vite piccola.

PAOLO
Te ne presto una.

===

INT. OFFICINA - ALBA #14#

!L’orologio segna le sei.
`;
const t = await open();
const { page } = t;
const panel = page.locator('#viewFilterPanel'), menu = page.locator('summary').filter({ hasText: /^File$/ });
const blocks = page.locator('#phoneWriter .view-filter-block');
const labels = () => blocks.evaluateAll(nodes => nodes.map(n => [n.dataset.sceneNumber, n.dataset.pageLabels]));
const file = () => page.evaluate(async () => (await DraftSafe.disk.handle.getFile()).text());
const refs = page.locator('.filtered-print .view-filter-reference');
function choose(name) { return panel.getByRole('checkbox', { name: new RegExp(`^${name} \\(\\d+\\)$`) }); }

try {
  await page.evaluate(async source => {
    const presentation = DraftProduction.lock(source, DraftDocument.defaults());
    Object.assign(presentation.locks.pages[1], { label: '12A', base: '12', serial: 1 });
    const dir = await navigator.storage.getDirectory(), handle = await dir.getFileHandle('stampa.fountain', { create: true });
    const writer = await handle.createWritable();
    await writer.write(new DraftComments.Store(source, [], presentation).serialize()); await writer.close();
    await DraftSafe.openHandle(handle);
  }, source);
  const saved = await file();
  await menu.click();
  await page.locator('#printBtn').click();
  assert.equal(await page.locator('#export-filtered').isVisible(), false);
  assert.equal(await page.locator('.export-note').isVisible(), false);
  await page.keyboard.press('Escape');
  await page.locator('#viewFilterBtn').click();
  await choose('Azione').check();
  await choose('NINA').check();
  const originalLabels = await labels();
  assert.deepEqual(originalLabels, [['1', '1'], ['12A', '12A'], ['12A', '12A'], ['14', '3']]);

  for (const phrase of ['Brucia una candela.', 'Manca una vite.']) {
    const at = source.indexOf(phrase) + phrase.length;
    await page.evaluate(at => DraftEditor.selectAbsolute({ anchor: at, focus: at }), at);
    await page.keyboard.press('Enter');
    await page.locator('.filtered-blank').waitFor({ state: 'visible' });
    assert.deepEqual(await labels(), originalLabels);
    assert.equal(await t.src(), source);
    await page.keyboard.press('Backspace');
    await page.locator('.filtered-blank').waitFor({ state: 'detached' });
    assert.deepEqual(await labels(), originalLabels);
    assert.equal(await page.evaluate(() => DraftEditor.state().selection.focus), at);
  }
  await page.evaluate(() => DraftSafe.saveLocal(true));
  assert.equal(await file(), saved);

  await choose('Azione').uncheck();
  await choose('Notte').check();
  await page.evaluate(() => { window.print = () => {}; });
  await menu.click();
  await page.locator('#printBtn').click();
  assert.equal(await page.locator('#export-filtered').isChecked(), true);
  assert.equal(await page.locator('.export-note').isVisible(), true);
  await page.locator('#exportDialog button[type="submit"]').click();
  assert.deepEqual(await refs.locator('span').allTextContents(), ['Scena 12A', 'Pagina 12A']);
  assert.equal(await page.locator('.filtered-print-criteria').textContent(), 'Battute di NINA · Notte');
  assert.equal(await page.locator('.filtered-print section').count(), 1);
  assert.match(await page.locator('.filtered-print section .speech').textContent(), /NINA.*Manca una vite\..*Una vite piccola\./s);
  assert.doesNotMatch(await page.locator('.filtered-print').textContent(), /PAOLO|candela|orologio/);
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.app').isVisible(), false);
  assert.equal(await page.locator('.filtered-print').isVisible(), true);
  const filtered = await page.pdf({ preferCSSPageSize: true });
  assert.equal((filtered.toString('latin1').match(/\/Type \/Page\b/g) || []).length, 1);
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({ media: 'screen' });
  await page.locator('.filtered-print').waitFor({ state: 'detached' });

  await menu.click();
  await page.locator('#printBtn').click();
  await page.getByRole('button', { name: 'Esporta tutto il copione', exact: true }).click();
  assert.equal(await page.locator('.export-note').isVisible(), false);
  await page.locator('#exportDialog button[type="submit"]').click();
  await page.emulateMedia({ media: 'print' });
  assert.equal(await page.locator('.app').isVisible(), true);
  assert.match(await page.locator('.document-editor').textContent(), /PAOLO.*NINA.*PAOLO.*orologio/s);
  const full = await page.pdf({ preferCSSPageSize: true });
  assert.equal((full.toString('latin1').match(/\/Type \/Page\b/g) || []).length, 3);
  await page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await page.emulateMedia({ media: 'screen' });

  const at = source.indexOf('Una vite piccola.') + 'Una vite piccola.'.length;
  await page.evaluate(at => DraftEditor.selectAbsolute({ anchor: at, focus: at }), at);
  await page.keyboard.press('Enter');
  await page.keyboard.insertText(Array.from({ length: 60 }, () => 'Racconta una storia mai sentita.').join('\n'));
  await blocks.first().filter({ hasText: 'Racconta una storia' }).waitFor();
  assert.notDeepEqual(await labels(), [['12A', '12A']]);
  assert.deepEqual(t.errors, []);
  console.log('PDF filtrato e completo, riferimenti 12A, righe vuote e nuova impaginazione con il testo: OK');
} finally { await t.close(); }
