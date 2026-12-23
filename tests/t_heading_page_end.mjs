// 0.48: a scene heading never closes a page. It moves with the first piece of
// what follows, whatever that is and however long. Notes take no space.
import { open } from './lib.mjs';
const t = await open({}), { page } = t;
try {
  const swept = await page.evaluate(() => {
    const words = n => 'Parola lunga '.repeat(200).slice(0, 34 * n).trim();
    const tails = {
      'short action': 'Breve.', 'long action': words(9), 'one-line dialogue': 'MARTA\n' + words(1), 'two-line dialogue': 'MARTA\n' + words(2),
      'three-line dialogue': 'MARTA\n' + words(3), 'long dialogue': 'MARTA\n' + words(12), parenthetical: 'MARTA\n(piano)\n' + words(3),
      'dual dialogue': 'MARTA\n' + words(3) + '\n\nLUCA ^\n' + words(3), 'another heading': 'INT. BAGNO - GIORNO\n\nBreve.',
      'another heading and dialogue': 'INT. BAGNO - GIORNO\n\nMARTA\n' + words(3), shot: 'ANGLE ON PORTA\n\nBreve.', 'blank rows': '\n\n\nBreve.',
      transition: 'CUT TO:\n\nBreve.', centered: '> Testo <\n\nBreve.', note: '[[nota]]\n\nMARTA\n' + words(3), synopsis: '= Sinossi\n\nBreve.'
    }, out = {};
    for (const [name, tail] of Object.entries(tails)) {
      const bad = new Set(); let lost = 0, moved = 0;
      for (const spacing of [1, 1.5]) for (let n = 8; n <= 31; n++) for (const odd of [0, 1]) {
        const source = (odd ? 'Riga doppia '.repeat(7).trim() + '\n\n' : '') + Array.from({ length: n }, (_, i) => 'Riga ' + i + '.').join('\n\n') + '\n\nINT. CASA - GIORNO\n\n' + tail;
        const doc = DraftEngine.parse(source, { layout: { lineSpacing: spacing } }), { pages } = DraftEngine.paginate(DraftEngine.characterContinuations(doc.elements), 59, 60);
        if (pages.flat().filter(i => i.type === 'scene').length !== doc.elements.filter(e => e.type === 'scene').length) lost++;
        pages.slice(0, -1).forEach(p => { if (p.filter(i => i.type !== 'blank').at(-1)?.type === 'scene') bad.add(spacing + ':' + n + (odd ? '+' : '')); });
        pages.forEach(p => { if (p.reduce((sum, i) => sum + i.gap + i.height, 0) > 59.001) lost++; });
        if (pages[1]?.[0]?.type === 'scene') moved++;
      }
      out[name] = { bad: [...bad], lost, moved };
    }
    return out;
  });
  for (const [name, r] of Object.entries(swept)) t.check(`never last before ${name}`, !r.bad.length && !r.lost && r.moved > 0, JSON.stringify(r));

  // The heading follows the paragraph as it is right now, in the editor too.
  const lines = n => Array.from({ length: n }, (_, i) => 'Riga ' + i + '.').join('\n\n') + '\n\n';
  const pageOf = text => page.evaluate(text => [...document.querySelectorAll('#scriptEditor > .script-page')].findIndex(p => p.textContent.includes(text)), text);
  const doc = 'Riga doppia '.repeat(7).trim() + '\n\n' + lines(25) + 'INT. CASA - GIORNO\n\nMARTA\nCiao.';
  await t.load(doc); await page.waitForTimeout(300);
  const before = [await pageOf('INT. CASA'), await pageOf('Ciao.')];
  await t.caretAfter('Ciao.'); await t.type(' E poi ancora tante altre parole, per tre righe intere di battuta.'); await page.waitForTimeout(500);
  const after = [await pageOf('INT. CASA'), await pageOf('Ciao.')];
  t.check('short dialogue: heading stays with it', before[0] === 0 && before[1] === 0, JSON.stringify(before));
  t.check('longer dialogue: both on the same page', after[0] === 1 && after[1] === 1, JSON.stringify({ before, after }));

  await t.press('Backspace', 60); await page.waitForTimeout(500);
  const shorter = [await pageOf('INT. CASA'), await pageOf('Ciao.')];
  t.check('shortened again: both back on the first page', shorter[0] === 0 && shorter[1] === 0, JSON.stringify(shorter));

  const shape = await page.evaluate(() => {
    const f = s => DraftEngine.parse(s).elements.map(e => e.type + (e.count || '')).join(' ');
    const A = 'Uno.', S = 'INT. CASA - NOTTE';
    return { plain: f(`${S}\n\n${A}`), after: f(`${S}\n\n[[SC 01]]\n\n${A}`), attached: f(`${S}\n[[SC 01]]\n\n${A}`), cut: f(`${S}\n\n/* via\n\nvia */\n\n${A}`), two: f(`${S}\n\n[[a]]\n[[b]]\n\n${A}`),
      wide: f(`${S}\n\n\n\n${A}`), wideNote: f(`${S}\n\n[[a]]\n\n\n\n${A}`), first: f(`[[a]]\n\n${S}\n\n${A}`), last: f(`${S}\n\n${A}\n\n[[a]]`), inside: f(`${S}\n\nUno [[a]] due.`), between: f(`${A}\n\n[[a]]\n\n${A}`) };
  });
  const base = 'scene action';
  t.check('a note alone on its row takes no space', [shape.after, shape.attached, shape.cut, shape.two, shape.inside].every(x => x === base), JSON.stringify(shape));
  t.check('also at the start, at the end and between actions', shape.first === base && shape.last === base && shape.between === 'action action', JSON.stringify(shape));
  t.check('blank rows added on purpose stay, with or without a note', shape.wide === 'scene blank2 action' && shape.wideNote === shape.wide, JSON.stringify(shape));

  // Writing in the row next to a note keeps the note and the text.
  const noted = 'INT. CASA - NOTTE\n\n[[SC 01]]\n\nLia entra.\n';
  await t.load(noted); await t.caretAfter('Lia entra.'); await t.press('Enter'); await t.type('Lia esce.'); await page.waitForTimeout(300);
  const wrote = await t.src();
  t.check('writing after a note', wrote.includes('[[SC 01]]\n\nLia entra.\n\nLia esce.'), JSON.stringify(wrote));
  await t.load(noted); await t.caretAfter('INT. CASA - NOTTE'); await t.press('Enter'); await t.type('Prima.'); await page.waitForTimeout(300);
  const middle = await t.src();
  t.check('writing between heading and note', middle.includes('NOTTE\n\nPrima.') && middle.includes('[[SC 01]]') && middle.includes('Lia entra.'), JSON.stringify(middle));
  await t.load(noted); await t.caretAfter('Lia'); await t.press('ArrowUp'); await t.type('X'); await page.waitForTimeout(300);
  const up = await t.src();
  t.check('arrow up skips the note', /^IN?.*X.*\n\n\[\[SC 01\]\]\n\nLia entra\.\n$/s.test(up), JSON.stringify(up));
} catch (error) { t.check('no exception', false, String(error.stack || error)); }
t.report(); await t.close();
