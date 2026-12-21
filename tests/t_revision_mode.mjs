// 0.46 group F: the lock (pages, scenes and grey marks), bands that compare
// with the start of the pass, highlighter and eraser as tools (choose, then
// drag; Alt swaps them; Esc or typing closes), the clear icon, lens and actor
// icon outside the revision box, cut scenes as «34 TAGLIATA». Invented text only.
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

  // The lock replaces the switch: icon only, the text is in the tooltip.
  const bar = await page.evaluate(() => {
    const box = document.querySelector('.editor-toolbar .revision-tools'), lock = box.querySelector('[data-command="revisionTrackingBtn"]');
    return { text: lock.textContent.trim(), aria: lock.getAttribute('aria-label'), title: lock.title, menu: document.querySelector('#revisionTrackingBtn').textContent, old: !!document.querySelector('#revisionTrackingSwitch, .revision-switch'),
      inside: [...box.querySelectorAll('[data-command]')].map(n => n.dataset.command),
      lens: !!document.querySelector('.editor-toolbar .tool-group:not(.revision-tools) [data-command="replaceMenuBtn"]'), actor: !!document.querySelector('.editor-toolbar .tool-group:not(.revision-tools) [data-command="actorHighlightBtn"]') };
  });
  t.check('lock icon without text, «Blocca pagine e scene» as its name and in the menu', bar.text === '' && bar.aria === 'Blocca pagine e scene' && bar.menu === 'Blocca pagine e scene' && !bar.old, JSON.stringify(bar));
  t.check('lock tooltip explains locked numbers, grey lines, 12A and TAGLIATA', bar.title.startsWith('Blocca i numeri di pagina e di scena e segna in grigio le righe che cambi: le scene nuove diventano 12A, quelle tagliate restano come TAGLIATA.'), bar.title);
  t.check('30 revision box: lock, highlighter, eraser, clear, eye; lens and actor elsewhere', JSON.stringify(bar.inside) === JSON.stringify(['revisionTrackingBtn', 'manualRevisionBtn', 'eraseRevisionBtn', 'closeRevisionsBtn', 'revisionVisibleBtn']) && bar.lens && bar.actor, JSON.stringify(bar));

  await tool('revisionTrackingBtn').click(); await page.waitForTimeout(300);
  let r = await revisions();
  t.check('closing the lock marks changes and locks the numbering', r.tracking && await page.locator('#numberingLockBtn').isVisible() && await tool('revisionTrackingBtn').getAttribute('aria-pressed') === 'true', JSON.stringify(r));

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

  // Highlighter as a tool: choose it, then drag over the text.
  const stageClass = () => page.evaluate(() => document.querySelector('#stage').className);
  const drag = async text => {
    const box = await page.locator('#scriptEditor .editable-region', { hasText: text }).first().boundingBox();
    await page.mouse.move(box.x + 3, box.y + box.height / 2); await page.mouse.down();
    await page.mouse.move(box.x + box.width - 3, box.y + box.height / 2, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(300);
  };
  await t.caret(0);
  await tool('manualRevisionBtn').click(); await page.waitForTimeout(150);
  t.check('29 highlighter button turns the tool on (pressed, pointer changes)', /revision-tool-mark/.test(await stageClass()) && await tool('manualRevisionBtn').getAttribute('aria-pressed') === 'true', await stageClass());
  const cursor = await page.evaluate(() => getComputedStyle(document.querySelector('#scriptEditor .editable-region')).cursor);
  t.check('29 the pointer over the text is the highlighter', /^url\(/.test(cursor), cursor);
  await drag('Il vento');
  r = await revisions();
  t.check('29 dragging with the highlighter marks the text; the tool stays on', r.manual.length === 1 && /revision-tool-mark/.test(await stageClass()), JSON.stringify(r.manual));
  await t.caretAfter('le antenne'); await page.keyboard.press('Escape'); await page.waitForTimeout(100);
  t.check('29 Esc closes the tool', !/revision-tool/.test(await stageClass()), await stageClass());
  await t.type('!'); await t.press('Backspace');
  r = await revisions();
  t.check('28 highlighter bands stay when the text comes back', r.manual.length === 1 && r.ranges.length === 0, JSON.stringify(r));

  // 29: Alt swaps the tools: icon and pointer change; Alt+drag erases.
  const face = () => page.evaluate(() => { const b = document.querySelector('.editor-toolbar [data-command="manualRevisionBtn"]'); return { mark: getComputedStyle(b.querySelector('.mark-face')).display, erase: getComputedStyle(b.querySelector('.erase-face')).display, label: b.getAttribute('aria-label'), cursor: getComputedStyle(document.querySelector('#scriptEditor .editable-region')).cursor }; });
  await tool('manualRevisionBtn').click(); await page.waitForTimeout(150);
  const normal = await face();
  await page.keyboard.down('Alt'); await page.waitForTimeout(100);
  const held = await face();
  t.check('29 holding Alt shows the eraser on the button and as pointer', normal.mark !== 'none' && normal.erase === 'none' && held.mark === 'none' && held.erase !== 'none' && /^Gomma/.test(held.label) && held.cursor !== normal.cursor, JSON.stringify([normal, held]));
  await drag('Il vento');
  await page.keyboard.up('Alt'); await page.waitForTimeout(100);
  r = await revisions();
  const after = await face();
  t.check('29 Alt+drag with the highlighter erases; without Alt the icon comes back', r.manual.length === 0 && after.mark !== 'none' && after.erase === 'none', JSON.stringify([r, after]));
  await t.caretAfter('le antenne'); await t.type('X');
  t.check('29 typing closes the tool', !/revision-tool/.test(await stageClass()), await stageClass());
  await t.press('Backspace');

  // A selection made before choosing the tool is used at once; the eraser tool too.
  const s0 = await t.src(), m1 = s0.indexOf('Il vento'), m2 = m1 + 'Il vento muove le antenne.'.length;
  await t.caret(m1, m2); await tool('manualRevisionBtn').click(); await page.waitForTimeout(250);
  r = await revisions();
  t.check('29 a selection made first is marked at once', r.manual.length === 1, JSON.stringify(r.manual));
  await tool('eraseRevisionBtn').click(); await page.waitForTimeout(150);
  t.check('29 eraser button turns the eraser tool on', /revision-tool-erase/.test(await stageClass()) && await tool('eraseRevisionBtn').getAttribute('aria-pressed') === 'true', await stageClass());
  await drag('Il vento');
  r = await revisions();
  t.check('29 dragging with the eraser removes the band', r.manual.length === 0, JSON.stringify(r.manual));
  await tool('eraseRevisionBtn').click(); await page.waitForTimeout(150);
  t.check('29 pressing the tool again turns it off', !/revision-tool/.test(await stageClass()), await stageClass());

  // 29: the tools work with the lock open as well.
  await tool('revisionTrackingBtn').click(); await page.waitForTimeout(250);
  await page.getByRole('button', { name: 'Sblocca pagine e scene', exact: true }).last().click(); await page.waitForTimeout(300);
  await t.caret(m1, m2); await tool('manualRevisionBtn').click(); await page.waitForTimeout(250);
  r = await revisions();
  t.check('29 highlighter works with the lock open', !r.tracking && r.manual.length === 1, JSON.stringify(r));
  await page.keyboard.press('Escape');

  // The clear icon removes every band; with the lock open numbering stays free.
  await tool('closeRevisionsBtn').click(); await page.waitForTimeout(300);
  r = await revisions();
  t.check('clear icon removes all bands', r.manual.length === 0 && r.ranges.length === 0 && !await page.locator('#numberingLockBtn').isVisible(), JSON.stringify(r));
  await tool('revisionTrackingBtn').click(); await page.waitForTimeout(300);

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

// English interface: «Lock pages and scenes», English tooltip, «OMITTED».
const e = await open({ locale: 'en-US' });
try {
  await e.page.evaluate(() => { if (window.ScripTotiI18n?.lang !== 'en') window.ScripTotiI18n?.set?.('en'); });
  await e.page.waitForTimeout(300);
  await e.load(script);
  const lang = await e.page.evaluate(() => window.ScripTotiI18n?.lang);
  const bar = await e.page.evaluate(() => { const b = document.querySelector('.editor-toolbar [data-command="revisionTrackingBtn"]'); return { label: b.getAttribute('aria-label'), title: b.title }; });
  e.check('English: «Lock pages and scenes» and its tooltip', lang === 'en' && bar.label === 'Lock pages and scenes' && bar.title.startsWith('Locks page and scene numbers and marks the lines you change in grey: new scenes become 12A, cut scenes stay as OMITTED.'), lang + ' ' + JSON.stringify(bar));
  await e.page.locator('.editor-toolbar [data-command="revisionTrackingBtn"]').click(); await e.page.waitForTimeout(300);
  const s = await e.src(), a = s.indexOf('INT. SCALE'), b = s.indexOf('INT. CORTILE');
  await e.caret(a, b); await e.press('Backspace');
  const text = await e.page.evaluate(() => document.querySelector('#scriptEditor .omitted-scene')?.textContent || '');
  e.check('31 English: «2 OMITTED»', /OMITTED/.test(text) && text.startsWith('OMITTED') && text.includes('2'), text);
} finally {
  e.report();
  await e.close();
}
