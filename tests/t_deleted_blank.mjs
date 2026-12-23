// 0.47: the empty row left by a deleted scene or action goes away when the
// caret leaves it without writing. Blank lines put there on purpose stay.
import { open } from './lib.mjs';
const S = 'INT. CASA - NOTTE\n\nLia entra.\n\nINT. BAR - SERA\n\nUgo beve.\n\nUGO\nCiao.\n\nINT. PARCO - GIORNO\n\nPiove.\n';
const noBar = 'INT. CASA - NOTTE\n\nLia entra.\n\nINT. PARCO - GIORNO\n\nPiove.\n';
async function run(label, options) {
  const t = await open(options), { page } = t, at = text => S.indexOf(text);
  const undo = () => page.evaluate(() => document.querySelector('#undoBtn').click());
  const leave = async text => { await t.caretAfter(text); await page.waitForTimeout(250); };
  const remove = async (source, a, b, key = 'Delete') => { await t.load(source); await t.caret(a, b); await t.press(key); };
  const is = async (name, expected) => { const got = await t.src(); t.check(`${label} ${name}`, got === expected, JSON.stringify(got)); };
  try {
    const end = at('Ciao.') + 5;
    for (const [name, a, b] of [['heading to end of text', at('INT. BAR'), end], ['heading to next heading', at('INT. BAR'), at('INT. PARCO')], ['from the end of the text above', at('entra.') + 6, end]]) {
      await remove(S, a, b); await leave('Lia'); await is(name, noBar);
    }
    await remove(S, at('INT. BAR'), end, 'Backspace');
    t.check(`${label} the row stays while the caret is there`, (await t.src()).includes('entra.\n\n\n\nINT. PARCO'));
    await t.type('Nuova azione.'); await leave('Lia'); await is('writing at once keeps normal spacing', noBar.replace('INT. PARCO', 'Nuova azione.\n\nINT. PARCO'));
    await remove(S, at('INT. BAR'), end); await leave('Piove.');
    await undo(); await page.waitForTimeout(200); await is('one Undo brings the scene back', S);
    await leave('Lia'); await is('nothing changes after Undo', S);
    await remove(S, at('Ugo beve.'), at('Ugo beve.') + 9); await leave('Lia'); await is('a whole action', S.replace('Ugo beve.\n\n', ''));
    await remove(S, 0, at('Lia entra.') + 10); await leave('Piove.'); await is('the first scene', S.slice(at('INT. BAR')));
    // Blank lines on purpose: after the deleted action, and elsewhere.
    const wide = S.replace('beve.\n\n', 'beve.\n\n\n\n').replace('Ciao.\n\n', 'Ciao.\n\n\n\n\n');
    await remove(wide, wide.indexOf('Ugo beve.'), wide.indexOf('Ugo beve.') + 9); await leave('Lia'); await is('the author’s own blank lines stay', wide.replace('Ugo beve.\n\n', ''));
    await t.load(wide); await leave('Lia'); await leave('Ciao.'); await is('moving the caret removes nothing', wide);
    // The caret stays where the author put it.
    await remove(S, at('INT. BAR'), end); await leave('Piove.'); await t.type(' Forte.'); await is('the caret does not move', noBar.replace('Piove.', 'Piove. Forte.'));
  } catch (error) { t.check(`${label} no exception`, false, String(error.stack || error)); }
  t.report(); await t.close();
}
await run('computer', {});
await run('phone', { width: 390, height: 800, hasTouch: true, isMobile: true });
