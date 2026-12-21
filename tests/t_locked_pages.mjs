import assert from 'node:assert/strict';
import { open } from './lib.mjs';

// Locked numbering: emptied pages join the page before (2-5), Backspace still
// reaches the text above, added pages take capital letters, and the numbering
// can be freed without losing revision highlights.
let source = '';
for (let i = 1; i <= 30; i++) source += `INT. LUOGO ${i} - GIORNO\n\nAzione della scena ${i}, abbastanza lunga da riempire una riga intera del copione.\n\nANNA\nBattuta numero ${i}, con qualche parola in più.\n\nBRUNO\nRisposta ${i}.\n\n`;
const t = await open();
const { page } = t;
const labels = () => page.evaluate(() => [...document.querySelectorAll('#scriptEditor > .script-page')].map(p => p.dataset.pageLabel));
const blanks = () => page.evaluate(() => [...document.querySelectorAll('#scriptEditor > .script-page')].filter(p => !p.querySelector('.paper-body').textContent.trim()).length);
try {
  await page.evaluate(async source => {
    const presentation = DraftProduction.lock(source, DraftDocument.defaults());
    presentation.revisions.manual = [{ start: source.indexOf('Risposta 2.'), end: source.indexOf('Risposta 2.') + 11 }];
    const dir = await navigator.storage.getDirectory(), handle = await dir.getFileHandle('bloccato.fountain', { create: true });
    const writer = await handle.createWritable(); await writer.write(new DraftComments.Store(source, [], presentation).serialize()); await writer.close();
    await DraftSafe.openHandle(handle);
  }, source);
  await page.locator('#numberingLockBtn').waitFor();
  assert.deepEqual(await labels(), ['1', '2', '3', '4', '5', '6', '7']);

  // Cut scenes 5-24: pages 2-5 are now empty and join page 1.
  const from = source.indexOf('INT. LUOGO 5 '), to = source.indexOf('INT. LUOGO 25 ');
  await page.evaluate(([a, b]) => { DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: a, focus: b }); }, [from, to]);
  await page.keyboard.press('Backspace');
  // Each cut scene leaves its «TAGLIATA» line (0.46): 20 lines need page 6A.
  assert.deepEqual(await labels(), ['1-5', '6', '6A', '7']);
  assert.equal(await page.evaluate(() => document.querySelectorAll('#scriptEditor .omitted-scene').length), 20);
  assert.equal(await blanks(), 0);
  assert.match(await page.locator('#currentPage').textContent(), / di 7$/);

  // Backspace at the first word below the cut reaches the text above.
  const before = await t.src(), joint = before.indexOf('INT. LUOGO 25 ');
  await page.evaluate(at => DraftEditor.selectAbsolute({ anchor: at, focus: at }), joint);
  await page.keyboard.press('Backspace');
  assert.equal((await t.src()).length, before.length - 1);
  await page.keyboard.press('Backspace');
  assert.equal((await t.src()).length, before.length - 2);

  // Extra text goes on pages 7A, 7B…
  const end = (await t.src()).indexOf('Risposta 28.');
  await page.evaluate(at => DraftEditor.selectAbsolute({ anchor: at, focus: at }), end);
  await page.keyboard.insertText(Array.from({ length: 70 }, (_, i) => `Riga aggiunta ${i}.`).join('\n\n') + '\n\n');
  const grown = await labels();
  assert.ok(grown.includes('7A') && grown.includes('7B') && !grown.some(l => /[a-z]$/.test(l)), JSON.stringify(grown));

  // Unlock: numbering is free again, the highlight stays.
  await page.locator('#numberingLockBtn').click();
  await page.getByRole('button', { name: 'Sblocca la numerazione', exact: true }).last().click();
  await page.locator('#numberingLockBtn').waitFor({ state: 'hidden' });
  const free = await labels();
  assert.deepEqual(free, free.map((_, i) => String(i + 1)));
  assert.equal(await page.evaluate(() => DraftDocument && JSON.parse(JSON.stringify(window.DraftEditor.state().document?.revisions?.manual || [])).length), 1);
  assert.deepEqual(t.errors, []);
  console.log('Pagine bloccate: unione 1-5, Backspace oltre il taglio, lettere maiuscole, sblocco con evidenziazioni: OK');
} finally { await t.close(); }
