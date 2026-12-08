import assert from 'node:assert/strict';
import { open } from './lib.mjs';

// << and >> become « and » in Action, Dialogue and Parentheticals only.
const t = await open();
const { page } = t;
const at = async (text, end = text.length) => page.evaluate(([text, end]) => {
  DraftEditor.load(text); DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: end, focus: end });
}, [text, end]);
try {
  const head = 'INT. CASA - NOTTE\n\n';
  await at(head + 'Lia legge ');
  await t.type('<<ciao>> e basta');
  assert.equal(await t.src(), head + 'Lia legge «ciao» e basta');

  await at(head + 'ANNA\nDice ');
  await t.type('<<vieni>>');
  assert.equal(await t.src(), head + 'ANNA\nDice «vieni»');

  await at(head + 'ANNA\n(piano)\nSì.', (head + 'ANNA\n(piano').length);
  await t.type(' <<qui>>');
  assert.equal(await t.src(), head + 'ANNA\n(piano «qui»)\nSì.');

  // Undo gives back the two signs that were typed.
  await at(head + 'Lia dice ');
  await t.type('<<');
  assert.equal(await t.src(), head + 'Lia dice «');
  await page.evaluate(() => document.querySelector('#undoBtn').click());
  assert.equal(await t.src(), head + 'Lia dice <<');

  // Untouched: scene headings, cues, transitions, centered text, notes and escaped signs.
  // Boneyard text is hidden in the editor, so the caret cannot reach it.
  for (const [text, typed, after = ''] of [
    ['INT. CASA ', '<<', '\n\nLia entra.'],
    [head + 'ANNA ', '<<', '\nCiao.'],
    [head + 'Lia esce.\n\n', '>>'],
    [head + 'Lia esce.\n\n>FINE ', '>>', '<'],
    [head + 'Lia [[nota ', '<<'],
    [head + 'Lia \\', '<<']
  ]) {
    await at(text + after, text.length);
    await t.type(typed);
    const src = await t.src();
    assert.ok(src.startsWith(text + typed + after) && !/[«»]/.test(src), JSON.stringify(src));
  }
  assert.deepEqual(t.errors, []);
  console.log('Cavalieri da << e >> in Azione, Dialogo e Parentetica, Annulla ed esclusioni: OK');
} finally { await t.close(); }
