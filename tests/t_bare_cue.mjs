// 0.46: a character name left without dialogue keeps being a character: when
// the caret leaves it, ScripToti puts an invisible "@" in front.
import { open } from './lib.mjs';
const kinds = t => t.page.evaluate(() => DraftEngine.parse(DraftEditor.state().source, { editing: true }).elements.filter(e => e.type !== 'blank').map(e => e.type === 'speech' ? 'speech:' + e.speaker : e.type + ':' + e.text));
async function run(label, options) {
  const t = await open(options);
  const { page } = t;
  const fresh = async text => { await t.load(''); await t.caret(0); await page.keyboard.insertText(text); await page.waitForTimeout(300); };
  const head = 'INT. CASA - NOTTE\n\nLia entra.\n\n';
  try {
    await fresh(head);
    await t.type('MARCO'); await t.press('Enter');
    await t.caretAfter('Lia entra'); await t.type(' piano');
    t.check(`${label} E the name stays a character after an edit above`, (await t.src()).endsWith('\n\n@MARCO\n') && (await kinds(t)).includes('speech:MARCO'), JSON.stringify(await t.src()));
    const saved = await t.src();
    await t.load(saved);
    t.check(`${label} E it stays a character when reopened`, (await kinds(t)).includes('speech:MARCO'));
    await t.caretAfter('MARCO'); await t.press('Enter'); await t.type('Chi è?');
    t.check(`${label} E the dialogue can be written later`, (await t.src()).endsWith('@MARCO\nChi è?\n') || (await t.src()).endsWith('@MARCO\nChi è?'), JSON.stringify(await t.src()));
    await fresh(head);
    await t.type('BUM!'); await t.press('Enter');
    await t.caretAfter('Lia entra'); await t.type(' piano');
    t.check(`${label} E uppercase action stays action`, !(await t.src()).includes('@') && (await kinds(t)).includes('action:BUM!'), JSON.stringify(await t.src()));
    await fresh(head);
    await t.type('MARCO'); await t.press('Enter');
    await t.caretAfter('MARCO'); await t.press('Backspace', 5);
    await t.caretAfter('Lia');
    t.check(`${label} E deleting the name takes the @ away`, !(await t.src()).includes('@'), JSON.stringify(await t.src()));
    // A name at the top of a new page.
    const filler = Array.from({ length: 27 }, (_, i) => `Riga di azione numero ${i + 1}, abbastanza lunga da occupare spazio.`).join('\n\n');
    await fresh(head + filler + '\n\n');
    await t.type('OSVALDO'); await t.press('Enter');
    const page2 = await page.evaluate(() => { const r = [...document.querySelectorAll('.script-page .editable-region')].find(e => e.textContent === 'OSVALDO'); return r ? [...document.querySelectorAll('.script-page')].indexOf(r.closest('.script-page')) : -1; });
    await t.caretAfter('Lia entra'); await t.type(' piano');
    t.check(`${label} E at the top of a new page it stays a character`, (await t.src()).includes('\n\n@OSVALDO') && (await kinds(t)).includes('speech:OSVALDO'), JSON.stringify([page2, (await t.src()).slice(-30)]));
  } catch (error) { t.check(`${label} no exception`, false, String(error.stack || error)); }
  t.report();
  await t.close();
}
await run('computer', {});
await run('phone', { width: 390, height: 800, hasTouch: true, isMobile: true });

// C14 on the phone: the keyboard's Enter keeps the name; SmartTab accepts it.
const t = await open({ width: 390, height: 844, hasTouch: true, isMobile: true });
const { page } = t;
const head = 'INT. PARCO - GIORNO\n\nRAGAZZO CARINO\nCiao.\n\n';
// The keyboard is simulated through visualViewport, as in t_phone.
const keyboard = () => page.evaluate(() => { Object.defineProperties(visualViewport, { height: { configurable: true, get: () => 440 }, offsetTop: { configurable: true, get: () => 0 } }); visualViewport.dispatchEvent(new Event('resize')); });
try {
  await t.load(head); await t.caret(head.length); await keyboard(); await page.waitForTimeout(200);
  await t.type('RAGAZZO'); await page.waitForTimeout(200);
  t.check('phone C14 the suggestion is in the strip', await page.evaluate(() => !document.querySelector('#completionPopup').hidden && Boolean(document.querySelector('#completionPopup').closest('#phoneSuggestions'))));
  await t.press('Enter'); await t.type('Ok.');
  t.check('phone C14 Enter does not accept', (await t.src()).slice(head.length).trimEnd() === 'RAGAZZO\nOk.', JSON.stringify(await t.src()));
  await t.load(head); await t.caret(head.length); await keyboard(); await page.waitForTimeout(200);
  await t.type('RAGAZ'); await page.waitForTimeout(200);
  await page.locator('#phoneTab').tap(); await page.waitForTimeout(300);
  t.check('phone C14 SmartTab accepts', (await t.src()).slice(head.length).trimEnd() === 'RAGAZZO CARINO', JSON.stringify(await t.src()));
} catch (error) { t.check('phone no exception', false, String(error.stack || error)); }
t.report();
await t.close();
