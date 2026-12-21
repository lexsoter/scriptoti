// 0.46: with suggestions open, Tab accepts and Enter keeps what was typed.
// Extensions are suggested after the parenthesis beside a name.
import { open } from './lib.mjs';
const t = await open();
const { page } = t;
const head = 'INT. PARCO - GIORNO\n\nRAGAZZO CARINO\nCiao.\n\nMARCO (O.S.)\nEhi.\n\nLUCA (FILTERED)\nPronto?\n\nAnna corre.\n\n';
const fresh = async () => { await t.load(''); await t.caret(0); await page.keyboard.insertText(head); await page.waitForTimeout(300); };
const items = () => page.evaluate(() => document.querySelector('#completionPopup').hidden ? [] : [...document.querySelectorAll('#completionPopup button[role=option] span')].map(b => b.textContent));
const tail = async () => (await t.src()).slice(head.length);
try {
  await fresh();
  await t.type('RAGAZZO');
  t.check('C the longer name is suggested', JSON.stringify(await items()) === '["RAGAZZO CARINO"]', JSON.stringify(await items()));
  await t.press('Enter'); await t.type('Ok.');
  t.check('C12 Enter keeps RAGAZZO and moves to the dialogue', await tail() === 'RAGAZZO\nOk.', JSON.stringify(await tail()));
  await fresh();
  await t.type('RAGAZ'); await t.press('Tab');
  t.check('C11 Tab accepts RAGAZZO CARINO', await tail() === 'RAGAZZO CARINO', JSON.stringify(await tail()));
  await t.press('Enter'); await t.type('Sì.');
  t.check('C11 then Enter moves to the dialogue', await tail() === 'RAGAZZO CARINO\nSì.', JSON.stringify(await tail()));
  await fresh();
  await t.type('RAGAZ'); await t.press('Escape'); await t.press('Tab');
  t.check('C13 after Esc, Tab changes the line type again', !(await tail()).startsWith('RAGAZZO CARINO'), JSON.stringify(await tail()));
  // Scene headings: Enter no longer accepts the location.
  await fresh();
  await t.type('INT. PA');
  t.check('C the location is suggested', (await items()).includes('PARCO'), JSON.stringify(await items()));
  await t.press('Enter');
  t.check('C12 Enter keeps the heading as typed', (await tail()).startsWith('INT. PA\n'), JSON.stringify(await tail()));

  // D. Extensions after the parenthesis.
  await fresh();
  await t.type('MARCO (');
  const all = await items();
  t.check('D16 order: used by the character, V.O., O.S., O.C., F.C., V.F.C., then the document', JSON.stringify(all) === '["O.S.","V.O.","O.C.","F.C.","V.F.C.","FILTERED"]', JSON.stringify(all));
  t.check('D17 V.O. and O.S. explain themselves', await page.evaluate(() => [...document.querySelectorAll('#completionPopup small')].map(s => s.textContent).join('|').includes('la voce viene da altrove')));
  t.check('D20 CONT\'D is never offered', !all.some(x => /CONT/.test(x)));
  await t.type('V');
  t.check('D18 "MARCO (V" narrows to V.O. and V.F.C.', JSON.stringify(await items()) === '["V.O.","V.F.C."]', JSON.stringify(await items()));
  await t.press('Tab');
  const end = await page.evaluate(() => DraftEditor.state().selection.focus);
  t.check('D19 Tab gives MARCO (V.O.) with the caret at the end', await tail() === 'MARCO (V.O.)' && end === (await t.src()).length, JSON.stringify([await tail(), end]));
  await fresh();
  await t.type('MARCO'); await t.press('Enter'); await t.type('(');
  t.check('D21 no suggestions on the parenthetical below', (await items()).length === 0);
} catch (error) { t.check('no exception', false, String(error.stack || error)); }
t.report();
await t.close();

// English interface: no F.C. and V.F.C.
const en = await open({ locale: 'en-US' });
await en.page.evaluate(() => window.ScripTotiI18n?.set?.('en'));
await en.load(''); await en.caret(0); await en.page.keyboard.insertText('INT. PARK - DAY\n\nMARCO\nHi.\n\n'); await en.page.waitForTimeout(300);
await en.type('MARCO (');
const list = await en.page.evaluate(() => [...document.querySelectorAll('#completionPopup button[role=option] span')].map(b => b.textContent));
en.check('D16 English interface: V.O., O.S., O.C. only', JSON.stringify(list) === '["V.O.","O.S.","O.C."]', JSON.stringify(list));
en.report();
await en.close();
