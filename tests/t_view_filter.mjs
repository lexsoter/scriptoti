import assert from 'node:assert/strict';
import { open } from './lib.mjs';

const text = `INT. CASA - GIORNO #1#

!Il telefono vibra.

MARTA
Rispondo da casa.

LIA
Torno nel pomeriggio.

===

EST. PIAZZA - NOTTE #12A#

ANGLE ON IL POZZO

!La guardia controlla il portone.

MARTA (V.O.)
Passo dalla piazza.

GIULIO
Il portone è aperto.

===

INT./EST. ATRIO - NOTTE #14#

MARTA
Entro nell’atrio.

MONTAGGIO - ALBA #15#

!Le finestre si illuminano.
`;

async function load(t) {
  await t.page.evaluate(async source => {
    const presentation = DraftProduction.lock(source, DraftDocument.defaults());
    Object.assign(presentation.locks.pages[1], { label: '12A', base: '12', serial: 1 });
    const root = await navigator.storage.getDirectory(), handle = await root.getFileHandle('filtro.fountain', { create: true });
    const writer = await handle.createWritable();
    await writer.write(new DraftComments.Store(source, [], presentation).serialize()); await writer.close();
    await DraftSafe.openHandle(handle);
  }, text);
  await t.page.waitForFunction(text => DraftEditor.state().source === text, text);
}
const blocks = t => t.page.locator('.view-filter-block');
const filter = (t, phone) => t.page.locator(phone ? '#viewFilterDialog' : '#viewFilterPanel');
async function choose(t, names, phone = false) {
  if (phone) {
    await t.page.locator('#phoneMenuBtn').tap();
    await t.page.locator('#phoneMenuPanel').getByRole('button', { name: 'Mostra solo…' }).tap();
  } else await t.page.locator('#viewFilterBtn').click();
  for (const name of names) {
    const label = new RegExp('^' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ' \\(\\d+\\)$');
    await filter(t, phone).getByRole('checkbox', { name: label }).check();
  }
  await filter(t, phone).getByRole('button', { name: 'Chiudi', exact: true }).click();
  await filter(t, phone).waitFor({ state: 'hidden' });
}
function select(t, anchor, focus = anchor) {
  return t.page.evaluate(([anchor, focus]) => { DraftEditor.selectAbsolute({ anchor, focus }); }, [anchor, focus]);
}

const t = await open();
try {
  await load(t);
  const caret = text.indexOf('Rispondo') + 4;
  await select(t, caret);
  assert.equal(await t.page.evaluate(() => DraftEditor.state().selection.focus), caret);
  await choose(t, ['MARTA', 'EST. / EXT.', 'Notte']);
  assert.equal(await t.page.locator('#viewFilterBtn').getAttribute('aria-pressed'), 'true');
  assert.equal(await t.page.locator('.page-frame').isVisible(), false);
  assert.deepEqual(await blocks(t).evaluateAll(nodes => nodes.map(n => [n.dataset.sceneNumber, n.dataset.pageLabel])), [['12A', '12A'], ['14', '3']]);
  assert.match(await blocks(t).first().textContent(), /Scena 12A.*Pagina 12A.*Passo dalla piazza/s);
  await t.page.keyboard.press('Escape');
  await t.page.locator('.page-frame').waitFor({ state: 'visible' });
  assert.equal(await t.page.evaluate(() => DraftEditor.state().selection.focus), caret);

  await choose(t, ['MARTA', 'EST. / EXT.', 'Notte']);
  const at = text.indexOf('piazza.');
  await select(t, at, at + 'piazza'.length);
  await t.page.keyboard.insertText('fontana');
  const edited = text.replace('Passo dalla piazza.', 'Passo dalla fontana.');
  assert.equal(await t.src(), edited);
  await t.page.evaluate(() => document.querySelector('#undoBtn').click());
  assert.equal(await t.src(), text);
  await t.page.evaluate(() => document.querySelector('#redoBtn').click());
  assert.equal(await t.src(), edited);

  await select(t, edited.indexOf('Passo') + 1, edited.indexOf('Entro') + 2);
  await t.page.keyboard.press('Backspace');
  assert.equal(await t.src(), edited);
  assert.match(await t.page.locator('#toast').textContent(), /un solo blocco visibile/);
  await t.page.locator('#phoneWriter').dispatchEvent('paste', { clipboardData: await t.page.evaluateHandle(() => {
    const clipboard = new DataTransfer(); clipboard.setData('text/plain', 'Testo incollato'); return clipboard;
  }) });
  assert.equal(await t.src(), edited);

  const end = edited.indexOf('Passo dalla fontana.') + 'Passo dalla fontana.'.length;
  await select(t, end);
  await t.page.keyboard.press('Enter');
  await t.page.keyboard.insertText('Due passi.');
  const final = edited.replace('Passo dalla fontana.', 'Passo dalla fontana.\nDue passi.');
  assert.equal(await t.src(), final);
  await t.page.evaluate(() => DraftSafe.saveLocal(true));
  assert.equal(await t.page.evaluate(async () => DraftComments.unpack(await (await DraftSafe.disk.handle.getFile()).text()).source), final);

  // The actual print call receives all A4 sheets, regardless of the filter.
  await t.page.evaluate(() => {
    window.print = () => { window.printed = [...document.querySelectorAll('.script-page:not(.print-excluded)')].map(page => page.textContent); };
    document.querySelector('#printBtn').click();
  });
  await t.page.getByRole('button', { name: 'Esporta tutto il copione', exact: true }).click();
  await t.page.locator('#exportDialog button[type="submit"]').click();
  assert.deepEqual(await t.page.evaluate(() => window.printed.length), 3);
  assert.match(await t.page.evaluate(() => window.printed.join('\n')), /LIA.*GIULIO.*MONTAGGIO/s);
  await t.page.emulateMedia({ media: 'print' });
  assert.equal(await t.page.locator('.page-frame').isVisible(), true);
  assert.equal(await t.page.locator('#phoneWriter').isVisible(), false);
  assert.equal(((await t.page.pdf()).toString('latin1').match(/\/Type \/Page\b/g) || []).length, 3);
  await t.page.emulateMedia({ media: 'screen' });
  await t.page.evaluate(() => window.dispatchEvent(new Event('afterprint')));
  await t.page.getByRole('button', { name: 'Togli filtro', exact: true }).click();

  await choose(t, ['Azione', 'EST. / EXT.', 'Notte']);
  assert.equal(await blocks(t).count(), 2);
  assert.match(await blocks(t).first().textContent(), /Scena 12A.*ANGLE ON IL POZZO/s);
  const actionEnd = final.indexOf('controlla il portone.') + 'controlla il portone.'.length;
  await select(t, actionEnd);
  await t.page.keyboard.press('Enter');
  await t.page.keyboard.insertText('Resta immobile.');
  assert.equal(await t.src(), final.replace('controlla il portone.', 'controlla il portone.\nResta immobile.'));
  assert.equal(await blocks(t).count(), 2);
  const actionSelection = (await t.src()).indexOf('Resta immobile.');
  await select(t, actionSelection, actionSelection + 5);
  await t.page.evaluate(() => document.querySelector('#manualRevisionBtn').click());
  await blocks(t).last().locator('.revision-deletion').waitFor({ state: 'visible' });
  await t.page.evaluate(() => document.querySelector('#addCommentBtn').click());
  await t.page.locator('.comment-compose textarea').fill('Rileggere questa azione.');
  await t.page.locator('.comment-compose button[type="submit"]').click();
  await blocks(t).last().locator('[data-comment-ids]').waitFor({ state: 'visible' });
  await t.page.getByRole('button', { name: 'Togli filtro', exact: true }).click();
  await choose(t, ['Intestazioni di scena', 'Altri momenti']);
  assert.equal(await blocks(t).count(), 1);
  assert.match(await blocks(t).first().textContent(), /Scena 15.*MONTAGGIO/s);
  assert.deepEqual(t.errors, []);
  console.log('Filtro combinato, modifica protetta, pagine originali ed esportazione completa: OK');
} finally { await t.close(); }

const phone = await open({ width: 390, height: 844, hasTouch: true, isMobile: true });
try {
  await load(phone);
  await choose(phone, ['MARTA', 'EST. / EXT.', 'Notte'], true);
  assert.equal(await blocks(phone).count(), 2);
  const at = text.indexOf('piazza.');
  await select(phone, at, at + 6);
  await phone.page.keyboard.insertText('fontana');
  assert.equal(await phone.src(), text.replace('Passo dalla piazza.', 'Passo dalla fontana.'));
  await phone.page.getByRole('button', { name: 'Togli filtro', exact: true }).tap();
  assert.equal(await blocks(phone).count(), 0);
  assert.deepEqual(phone.errors, []);
  console.log('Filtro dal menu del telefono, modifica e ripristino della vista: OK');
} finally { await phone.close(); }
