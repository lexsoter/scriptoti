import assert from 'node:assert/strict';
import { open } from './lib.mjs';

const heading = 'INT. STUDIO - NOTTE\n\n';
const dialogue = 'Lancaster Space Observatory confirms.';
const cue = "NEWS ANCHOR (ON TV) (CONT'D)";
const revised = "NEWS ANCHOR (V.O.) (CONT'D)";
for (const phone of [false, true]) {
  const t = await open(phone ? { width: 390, height: 844, hasTouch: true, isMobile: true } : {});
  async function load(text, at) {
    await t.page.evaluate(({ text, at }) => {
      DraftEditor.load(text); DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: at, focus: at });
    }, { text, at });
  }
  async function checkDialogue() {
    assert.ok(await t.page.evaluate(line => {
      const speech = DraftEngine.parse(DraftEditor.state().source).elements.find(element => element.type === 'speech');
      return speech?.cue.kind === 'character' && speech.parts.some(part => part.kind === 'dialogue' && part.text === line);
    }, dialogue));
  }
  try {
    const original = heading + cue + '\n' + dialogue + '\n';
    await load(original, original.indexOf('ON TV') + 'ON TV'.length);
    for (const char of 'ON TV') await t.page.keyboard.press('Backspace');
    for (const char of 'V.O.') {
      await t.page.keyboard.insertText(char);
      assert.ok(!(await t.src()).includes('!'));
      await checkDialogue();
    }
    assert.equal(await t.src(), heading + revised + '\n' + dialogue + '\n');

    const action = heading + '!News anchor (V.O.) (CONT\'D)\n' + dialogue + '\n';
    await load(action, heading.length + 2);
    await t.page.keyboard.press('Tab');
    assert.equal(await t.src(), heading + '@' + revised + '\n' + dialogue + '\n');
    await checkDialogue();
    assert.deepEqual(t.errors, []);
    console.log(`Correzione dell’estensione e cambio in Personaggio, ${phone ? 'telefono' : 'computer'}: OK`);
  } finally { await t.close(); }
}
