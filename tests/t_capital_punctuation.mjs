import assert from 'node:assert/strict';
import { open } from './lib.mjs';

for (const phone of [false, true]) {
  const t = await open(phone ? { width: 390, height: 844, hasTouch: true, isMobile: true } : {});
  try {
    for (const prefix of ['!Ho sonno', 'ANNA\nHo sonno', '!È tardi.\nHo sonno', 'ANNA\nÈ tardi.\nHo sonno']) for (const punctuation of ['?', '!']) {
      const before = 'INT. CASA - NOTTE\n\n' + prefix + punctuation + ' ';
      await t.page.evaluate(text => {
        DraftEditor.load(text); DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: text.length, focus: text.length });
      }, before);
      assert.equal(await t.page.evaluate(() => document.activeElement.id), phone ? 'phoneWriter' : 'scriptEditor');
      await t.page.keyboard.insertText('n');
      assert.equal(await t.src(), before + 'N');
      await t.page.evaluate(() => document.querySelector('#undoBtn').click());
      assert.equal(await t.src(), before + 'n');
    }
    // An ellipsis does not end the sentence: «...io... pensavo...» stays lowercase.
    for (const prefix of ['!Ho sonno', 'ANNA\nHo sonno', 'ANNA\n']) for (const punctuation of ['…', '...']) {
      const before = 'INT. CASA - NOTTE\n\n' + prefix + punctuation + (prefix.endsWith('\n') ? '' : ' ');
      await t.page.evaluate(text => {
        DraftEditor.load(text); DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: text.length, focus: text.length });
      }, before);
      await t.page.keyboard.insertText('p');
      assert.equal(await t.src(), before + 'p');
    }
    assert.deepEqual(t.errors, []);
    console.log(`Maiuscole e Annulla in Azione e Dialogo, ${phone ? 'telefono' : 'computer'}: OK`);
  } finally { await t.close(); }
}
