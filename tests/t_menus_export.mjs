import assert from 'node:assert/strict';
import { open } from './lib.mjs';

// 0.50: the toolbar has the reading tools in one zone, the View menu gathers
// what is seen, a command wears the same icon in both, and the export window
// starts from the View menu without changing it.
const source = `Title: La chiave
Author: Prova

INT. OFFICINA - GIORNO #1#

La lampada è spenta.

NINA
Manca una vite.

INT. CORTILE - NOTTE #2#

PAOLO
Te ne presto una.
`;
const t = await open({ width: 1600, height: 900 });
const { page } = t;
const menu = name => page.locator('summary').filter({ hasText: new RegExp('^' + name + '$') });
const openExport = () => page.evaluate(() => document.querySelector('#printBtn').click());
const choices = () => page.evaluate(() => Object.fromEntries(['exportTitle', 'exportNumbers', 'exportRevisions', 'exportActors'].map(id => { const n = document.getElementById(id); return [id, n.closest('label').hidden ? null : n.checked]; })));
const view = () => page.evaluate(() => ({ numbers: document.querySelectorAll('#scriptEditor .scene-number').length, title: document.querySelectorAll('.title-page').length, revisions: !document.querySelector('#scriptEditor').classList.contains('revisions-hidden'), actors: document.querySelectorAll('#scriptEditor .actor-band').length }));
const shot = async () => { await page.locator('#exportDialog button[type=submit]').click(); await page.waitForFunction(() => window.printed); return page.evaluate(() => { const p = window.printed; window.printed = null; dispatchEvent(new Event('afterprint')); return p; }); };

try {
  await t.load(source);
  await page.evaluate(() => { window.print = () => { window.printed = { numbers: document.querySelectorAll('#scriptEditor .scene-number').length, title: document.querySelectorAll('.title-page:not(.print-excluded)').length, revisions: !document.querySelector('#scriptEditor').classList.contains('revisions-hidden'), actors: document.querySelectorAll('#scriptEditor .actor-band').length }; }; });

  // Toolbar: one zone in the order asked, then the whole comments box.
  const bar = await page.evaluate(() => {
    const box = document.querySelector('.editor-toolbar .find-tools');
    return { zone: [...box.querySelectorAll('button')].map(b => b.dataset.command || b.id), next: box.nextElementSibling.className, gone: ['sceneNumbersToggle', 'darkModeToggle', 'actorHighlightBtn'].filter(id => document.querySelector(`.editor-toolbar [data-command="${id}"]`)) };
  });
  assert.deepEqual(bar.zone, ['replaceMenuBtn', 'viewFilterBtn', 'renameBtn', 'lintToggle']);
  assert.match(bar.next, /comment-tools/); assert.deepEqual(bar.gone, []);

  // Same command, same icon; every label starts at the same point.
  const icons = await page.evaluate(() => {
    const drawing = node => [...node.querySelectorAll('path,circle')].map(n => n.outerHTML).join('');
    const wrong = [];
    for (const button of document.querySelectorAll('.editor-toolbar [data-command]')) {
      const entry = document.getElementById(button.dataset.command).closest('.menu-panel>button,.menu-panel>label'); if (!entry) continue;
      const icon = entry.querySelector('.menu-icon');
      if (!icon || (button.querySelector('svg') && !drawing(button).includes(drawing(icon)))) wrong.push(button.dataset.command);
    }
    return { wrong, funnel: drawing(document.querySelector('#viewFilterMenuBtn')) === drawing(document.querySelector('#viewFilterBtn')), none: !document.querySelector('#newBtn .menu-icon, #darkModeToggle ~ .menu-icon') };
  });
  assert.deepEqual(icons, { wrong: [], funnel: true, none: true });
  for (const name of ['File', 'Modifica', 'Formato', 'Revisione', 'Commenti', 'Vista', 'Aiuto']) {
    await menu(name).click();
    const starts = await page.evaluate(() => [...new Set([...document.querySelectorAll('.menu-dropdown[open] .menu-panel>button, .menu-dropdown[open] .menu-panel>label')].filter(n => n.offsetParent).map(n => {
      const walker = document.createTreeWalker(n, NodeFilter.SHOW_TEXT, { acceptNode: x => x.data.trim() && !x.parentElement.closest('.menu-icon') ? 1 : 2 }), r = document.createRange(); r.selectNodeContents(walker.nextNode()); return Math.round(r.getBoundingClientRect().left);
    }))]);
    assert.ok(Math.max(...starts) - Math.min(...starts) <= 1, name + ' ' + starts);
    await page.keyboard.press('Escape');
  }

  // The View menu drives the same settings as the other menus.
  const titleBefore = (await view()).title;
  await menu('Vista').click(); await page.locator('#titleViewToggle').click();
  assert.equal((await view()).title, 1 - titleBefore);
  if (titleBefore) await page.locator('#titleViewToggle').click();
  assert.equal(await page.locator('#titleViewToggle').isChecked(), true);
  await page.locator('#sceneNumbersToggle').check(); await page.locator('#revisionViewToggle').uncheck();
  assert.equal(await page.locator('#revisionVisibleBtn').getAttribute('aria-pressed'), 'false');
  await page.locator('#revisionViewToggle').check();
  await page.locator('#titleViewEditBtn').click(); assert.ok(await page.locator('dialog[open]').count()); await page.keyboard.press('Escape');
  await menu('Vista').click(); await page.locator('#actorViewBtn').click();
  await page.locator('.actor-option').filter({ hasText: 'NINA' }).locator('[type=checkbox]').check(); await page.locator('#actorApplyBtn').click();
  assert.equal((await view()).actors > 0, true);

  // The window starts from the View menu…
  await openExport();
  assert.deepEqual(await choices(), { exportTitle: true, exportNumbers: true, exportRevisions: null, exportActors: true });
  // …a change is for that PDF only…
  await page.locator('#exportTitle').uncheck(); await page.locator('#exportNumbers').uncheck(); await page.locator('#exportActors').uncheck();
  const before = await view(); let pdf = await shot();
  assert.deepEqual({ ...pdf, revisions: true }, { numbers: 0, title: 0, revisions: true, actors: 0 });
  assert.deepEqual(await view(), before); assert.equal(await page.locator('#sceneNumbersToggle').isChecked(), true);
  // …and the next opening matches the View menu again.
  await openExport(); assert.deepEqual(await choices(), { exportTitle: true, exportNumbers: true, exportRevisions: null, exportActors: true });
  await page.keyboard.press('Escape');
  await menu('Vista').click(); await page.locator('#sceneNumbersToggle').uncheck(); await page.locator('#titleViewToggle').uncheck(); await page.keyboard.press('Escape');
  await openExport(); const hidden = await choices();
  assert.equal(hidden.exportTitle, false); assert.equal(hidden.exportNumbers, false);
  // What is hidden on the page can still be put in the PDF.
  await page.locator('#exportTitle').check(); await page.locator('#exportNumbers').check(); pdf = await shot();
  assert.equal(pdf.numbers, 4); assert.equal(pdf.title, 1);
  assert.equal((await view()).numbers, 0); assert.equal((await view()).title, 0);

  // Revision highlights, when there are any.
  const at = source.indexOf('La lampada');
  await page.evaluate(at => DraftEditor.selectAbsolute({ anchor: at, focus: at + 10 }), at);
  await page.evaluate(() => document.querySelector('#manualRevisionBtn').click()); await page.waitForTimeout(200);
  await openExport(); assert.equal((await choices()).exportRevisions, true);
  await page.locator('#exportRevisions').uncheck(); pdf = await shot();
  assert.equal(pdf.revisions, false); assert.equal((await view()).revisions, true);
  assert.equal(await t.src(), source);

  // One export entry in the File menu, and «Segnala un problema».
  assert.equal(await page.locator('#fileMenu button').filter({ hasText: 'Esporta PDF' }).count(), 1);
  await menu('Aiuto').click(); await page.locator('#reportBtn').click();
  assert.equal(await page.locator('.report-dialog h1').textContent(), 'Segnala un problema');
  assert.deepEqual(t.errors, []);
  console.log('Barra, icone uguali nei menu, Vista e finestra di esportazione allineate: OK');
} finally { await t.close(); }

const en = await open({ width: 1600, height: 900, locale: 'en-US' });
try {
  await en.load(source);
  assert.match(await en.page.locator('#reportBtn').textContent(), /^Report a problem…$/);
  assert.match(await en.page.locator('#viewFilterMenuBtn').textContent(), /Show only…/);
  await en.page.evaluate(() => document.querySelector('#printBtn').click());
  const text = await en.page.locator('#exportDialog').textContent();
  assert.match(text, /Include.*Title page.*Scene numbers.*Dialogue colors by actor/s); assert.doesNotMatch(text, /Includi|Numeri|Solo/);
  // «Annulla» is Cancel in a dialog, Undo only as the command.
  const cancel = await en.page.evaluate(() => [...document.querySelectorAll('dialog button')].map(b => b.textContent.trim()).filter(x => /^(Undo|Cancel|Annulla)$/.test(x)));
  assert.ok(cancel.length >= 4 && cancel.every(x => x === 'Cancel'), String(cancel)); assert.equal(await en.page.locator('#undoBtn').textContent(), 'Undo');
  assert.deepEqual(en.errors, []);
  console.log('In inglese: OK');
} finally { await en.close(); }
