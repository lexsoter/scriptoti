// 0.46 group F: «Modalità revisione». One switch, bands that compare with the
// start of the revision round, Alt turns the highlighter into the eraser, the
// lens and the actor icon live outside the revision box, cut scenes show as
// «34 TAGLIATA» lines. Invented text only.
import { open } from './lib.mjs';

const script = 'INT. CUCINA - GIORNO\n\nLuca cammina piano verso la finestra.\n\nMARTA\nChiudi pure, fa freddo.\n\nINT. SCALE - GIORNO\n\nUn gatto dorme sul gradino.\n\nINT. CORTILE - SERA\n\nLe luci si accendono una alla volta.\n\nINT. TETTO - NOTTE\n\nIl vento muove le antenne.\n';
const mod = process.platform === 'darwin' ? 'Meta' : 'Control';
const t = await open();
const { page } = t;
const revisions = () => page.evaluate(() => { const r = window.DraftEditor.state().document.revisions; return { tracking: r.tracking, ranges: r.ranges, manual: r.manual }; });
const tool = cmd => page.locator(`.editor-toolbar [data-command="${cmd}"]`).first();
const bands = () => page.evaluate(() => document.querySelectorAll('#scriptEditor .revision-band:not(.actor-band)').length);
try {
  await t.load(script);

  // 27/30: one switch with the new name and help text; lens and actor elsewhere.
  const bar = await page.evaluate(() => {
    const box = document.querySelector('.editor-toolbar .revision-tools'), input = box.querySelector('#revisionTrackingSwitch');
    return { label: box.querySelector('.revision-switch span').textContent, aria: input.getAttribute('aria-label'), title: input.title, menu: document.querySelector('#revisionTrackingBtn').textContent,
      inside: [...box.querySelectorAll('[data-command]')].map(n => n.dataset.command),
      lens: !!document.querySelector('.editor-toolbar .tool-group:not(.revision-tools) [data-command="replaceMenuBtn"]'), actor: !!document.querySelector('.editor-toolbar .tool-group:not(.revision-tools) [data-command="actorHighlightBtn"]') };
  });
  t.check('27 switch is «Modalità revisione» in toolbar and menu', bar.label === 'Modalità revisione' && bar.aria === 'Modalità revisione' && bar.menu === 'Modalità revisione', JSON.stringify(bar));
  t.check('27 tooltip explains grey lines, locked numbers, 12A and TAGLIATA', bar.title === 'Segna in grigio le righe che cambi e blocca i numeri di pagina e di scena: le scene nuove diventano 12A, quelle tagliate restano come TAGLIATA.', bar.title);
  t.check('30 revision box holds highlighter, eraser and eye only; lens and actor have their own place', JSON.stringify(bar.inside) === JSON.stringify(['manualRevisionBtn', 'eraseRevisionBtn', 'revisionVisibleBtn']) && bar.lens && bar.actor, JSON.stringify(bar));

  await page.locator('.editor-toolbar #revisionTrackingSwitch').click(); await page.waitForTimeout(300);
  let r = await revisions();
  t.check('27 switch turns revision mode on and locks the numbering', r.tracking && await page.locator('#numberingLockBtn').isVisible(), JSON.stringify(r));

  // 28: typing and deleting by hand leaves no band.
  await t.caretAfter('cammina piano'); await t.type(' molto');
  r = await revisions();
  t.check('28 typed words get a grey band', r.ranges.length === 1 && await bands() > 0, JSON.stringify(r.ranges));
  await t.press('Backspace', 6);
  r = await revisions();
  t.check('28 deleting them by hand takes the band away', (await t.src()) === script && r.ranges.length === 0 && await bands() === 0, JSON.stringify(r.ranges));

  // 28: undo also leaves no band.
  await t.caretAfter('Chiudi pure'); await t.type(' la porta');
  await t.press(mod + '+z', 3);
  r = await revisions();
  t.check('28 undo back to the start leaves no band', (await t.src()) === script && r.ranges.length === 0, JSON.stringify(r.ranges) + JSON.stringify(await t.src()));

  // 28: deleting a word and typing it again leaves no band.
  await t.caretAfter('cammina piano'); await t.press('Backspace', 5);
  r = await revisions();
  t.check('28 a deletion is marked', r.ranges.length === 1, JSON.stringify(r.ranges));
  await t.type('piano');
  r = await revisions();
  t.check('28 typing the same word again takes the band away', (await t.src()) === script && r.ranges.length === 0, JSON.stringify(r.ranges));

  // 28: a real change stays marked after other edits elsewhere come back.
  await t.caretAfter('Un gatto dorme'); await t.type(' tranquillo');
  await t.caretAfter('Le luci'); await t.type('X'); await t.press('Backspace');
  r = await revisions();
  const changed = (await t.src()).indexOf('tranquillo');
  t.check('28 only the line really changed keeps its band', r.ranges.length === 1 && r.ranges[0].start <= changed && r.ranges[0].end >= changed, JSON.stringify(r.ranges));

  // 28: the comparison survives saving and reopening (stored anchors).
  const kept = await page.evaluate(() => { const s = window.DraftEditor.state(); const back = DraftDocument.reanchor(JSON.parse(JSON.stringify(DraftDocument.stored(s.document, s.source))), s.source); return back.revisions.ranges; });
  t.check('28 reopened file still knows the round text', kept.length === 1 && kept[0].original === '', JSON.stringify(kept));
  await t.caretAfter('dorme tranquillo'); await t.press('Backspace', 11);
  r = await revisions();
  t.check('28 removing the change clears the band', (await t.src()) === script && r.ranges.length === 0, JSON.stringify(r.ranges));

  // 28: bands drawn with the highlighter stay even when the text is equal again.
  const s0 = await t.src(), m1 = s0.indexOf('Il vento'), m2 = m1 + 'Il vento muove le antenne.'.length;
  await t.caret(m1, m2); await tool('manualRevisionBtn').click(); await page.waitForTimeout(250);
  await t.caretAfter('le antenne'); await t.type('!'); await t.press('Backspace');
  r = await revisions();
  t.check('28 highlighter bands stay when the text comes back', r.manual.length === 1 && r.ranges.length === 0, JSON.stringify(r));

  // 29: Alt turns the highlighter into the eraser, icon included.
  const face = () => page.evaluate(() => { const b = document.querySelector('.editor-toolbar [data-command="manualRevisionBtn"]'); return { mark: getComputedStyle(b.querySelector('.mark-face')).display, erase: getComputedStyle(b.querySelector('.erase-face')).display, label: b.getAttribute('aria-label') }; });
  const normal = await face();
  await page.keyboard.down('Alt'); await page.waitForTimeout(100);
  const held = await face();
  t.check('29 holding Alt shows the eraser on the highlighter', normal.mark !== 'none' && normal.erase === 'none' && held.mark === 'none' && held.erase !== 'none' && /^Gomma/.test(held.label), JSON.stringify([normal, held]));
  await t.caret(m1, m2);
  await tool('manualRevisionBtn').click({ modifiers: ['Alt'] }); await page.waitForTimeout(250);
  await page.keyboard.up('Alt'); await page.waitForTimeout(100);
  r = await revisions();
  const after = await face();
  t.check('29 Alt+click erases instead of marking; icon back without Alt', r.manual.length === 0 && after.mark !== 'none' && after.erase === 'none', JSON.stringify([r, after]));

  // 29: highlighter and eraser work with revision mode off as well.
  await page.locator('.editor-toolbar #revisionTrackingSwitch').click(); await page.waitForTimeout(200);
  const leave = page.getByRole('button', { name: 'Tieni bloccata', exact: true });
  if (await leave.count()) await leave.last().click();
  await page.waitForTimeout(250);
  await t.caret(m1, m2); await tool('manualRevisionBtn').click(); await page.waitForTimeout(250);
  r = await revisions();
  t.check('29 highlighter works with revision mode off', !r.tracking && r.manual.length === 1, JSON.stringify(r));
  await t.caret(m1, m2); await tool('eraseRevisionBtn').click(); await page.waitForTimeout(250);
  r = await revisions();
  t.check('29 eraser works with revision mode off', r.manual.length === 0, JSON.stringify(r));
  await page.locator('.editor-toolbar #revisionTrackingSwitch').click(); await page.waitForTimeout(300);
  const same = page.getByRole('button', { name: 'Continua il giro', exact: true });
  if (await same.count()) await same.last().click();
  await page.waitForTimeout(250);

  // 31: a cut scene leaves «2 TAGLIATA», numbers on both sides, also in print.
  const s1 = await t.src(), a = s1.indexOf('INT. SCALE'), b = s1.indexOf('INT. CORTILE');
  await t.caret(a, b); await t.press('Backspace');
  const cut = () => page.evaluate(() => [...document.querySelectorAll('#scriptEditor .omitted-scene')].map(n => ({ text: n.querySelector('.editable-region, .generated:not(.scene-number)')?.textContent, numbers: [...n.querySelectorAll('.scene-number')].map(x => x.textContent), editable: n.querySelector('[contenteditable="true"]') !== null })));
  let lines = await cut();
  t.check('31 cut scene shows «2 TAGLIATA» with its number', lines.length === 1 && lines[0].text === 'TAGLIATA' && lines[0].numbers.join() === '2,2' && !lines[0].editable, JSON.stringify(lines));
  t.check('31 the TAGLIATA line is not in the Fountain text', !(await t.src()).includes('TAGLIATA'));
  if (!await page.evaluate(() => document.querySelector('#sceneNumbersToggle').checked)) { await page.evaluate(() => document.querySelector('#sceneNumbersToggle').click()); await page.waitForTimeout(300); }
  const numbers = await page.evaluate(() => [...document.querySelectorAll('#scriptEditor .layout-unit.scene')].map(n => n.querySelector('.scene-number')?.textContent || ''));
  t.check('31 the other scenes keep 1, 3, 4', JSON.stringify(numbers) === JSON.stringify(['1', '2', '3', '4']), JSON.stringify(numbers));
  await page.emulateMedia({ media: 'print' });
  const printed = await page.evaluate(() => { const n = document.querySelector('#scriptEditor .omitted-scene'); return n && getComputedStyle(n).display !== 'none' && getComputedStyle(n.querySelector('.scene-number')).display !== 'none'; });
  await page.emulateMedia({ media: 'screen' });
  t.check('31 the TAGLIATA line is printed in the PDF', printed);

  // 31: a new scene after 3 becomes 3A, not 3bis.
  await t.caretAfter('una alla volta.'); await page.keyboard.insertText('\n\nINT. CANTINA - SERA\n\nUna lampadina oscilla.');
  await page.waitForTimeout(300);
  const added = await page.evaluate(() => [...document.querySelectorAll('#scriptEditor .layout-unit.scene')].map(n => (n.querySelector('.scene-number')?.textContent || '') + ' ' + n.textContent.replace(/\d+[A-Z]?$/, '').replace(/^\d+[A-Z]?/, '')));
  t.check('31 new scene between 3 and 4 is 3A', added.some(x => x.startsWith('3A ') && x.includes('CANTINA')), JSON.stringify(added));

  // 31: undo brings the scene back and the TAGLIATA line goes away.
  await t.press(mod + '+z', 4);
  lines = await cut();
  t.check('31 undo restores the scene and removes TAGLIATA', (await t.src()).includes('INT. SCALE') && lines.length === 0, JSON.stringify(lines));
} finally {
  t.report();
  await t.close();
}

// English interface: «Revision mode», English tooltip, «OMITTED».
const e = await open({ locale: 'en-US' });
try {
  await e.page.evaluate(() => { if (window.ScripTotiI18n?.lang !== 'en') window.ScripTotiI18n?.set?.('en'); });
  await e.page.waitForTimeout(300);
  await e.load(script);
  const lang = await e.page.evaluate(() => window.ScripTotiI18n?.lang);
  const bar = await e.page.evaluate(() => ({ label: document.querySelector('.editor-toolbar .revision-switch span').textContent, title: document.querySelector('#revisionTrackingSwitch').title }));
  e.check('27 English: «Revision mode» and its tooltip', lang === 'en' && bar.label === 'Revision mode' && bar.title === 'Marks the lines you change in grey and locks page and scene numbers: new scenes become 12A, cut scenes stay as OMITTED.', lang + ' ' + JSON.stringify(bar));
  await e.page.locator('.editor-toolbar #revisionTrackingSwitch').click(); await e.page.waitForTimeout(300);
  const s = await e.src(), a = s.indexOf('INT. SCALE'), b = s.indexOf('INT. CORTILE');
  await e.caret(a, b); await e.press('Backspace');
  const text = await e.page.evaluate(() => document.querySelector('#scriptEditor .omitted-scene')?.textContent || '');
  e.check('31 English: «2 OMITTED»', /OMITTED/.test(text) && text.startsWith('OMITTED') && text.includes('2'), text);
} finally {
  e.report();
  await e.close();
}
