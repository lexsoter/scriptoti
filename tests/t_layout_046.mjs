// 0.46: scene numbers without a space, ". EST.", INT/EST., a transition right
// under dialogue, spaces inside centered text, right click on the syntax check.
import { open } from './lib.mjs';
const t = await open();
const { page } = t;
const elements = () => page.evaluate(() => DraftEngine.parse(DraftEditor.state().source, { editing: true }).elements.filter(e => e.type !== 'blank').map(e => e.type === 'speech' ? ['speech', e.speaker, ...e.parts.map(p => p.kind + ':' + p.text)].join('|') : e.type + ':' + e.text + (e.type === 'scene' ? '#' + e.number : '')));
try {
  await t.load('INT. AUTO - TRAMONTO#12#\n\nTea guida.\n\n. EST. MOLO / INT. BARCA\n\nINT/EST. CINEMA - NOTTE\n\nINT./EST. BAR - SERA\n\nEST./INT. PIAZZA - GIORNO\n\nEST/INT. CORTILE - ALBA\n\nELENA\nForse sì.\n> TAGLIO SU:\n\nINT. CASA #7#\n\nUno . . . due.');
  const list = await elements();
  t.check('5 #12# without a space is the scene number', list[0] === 'scene:INT. AUTO - TRAMONTO#12', list[0]);
  t.check('5 with a space it still works', list.includes('scene:INT. CASA#7'), JSON.stringify(list));
  t.check('6 ". EST." is a scene heading', list[2] === 'scene:EST. MOLO / INT. BARCA#2', list[2]);
  t.check('7 INT/EST., INT./EST., EST./INT. and EST/INT are headings', ['INT/EST. CINEMA - NOTTE', 'INT./EST. BAR - SERA', 'EST./INT. PIAZZA - GIORNO', 'EST/INT. CORTILE - ALBA'].every(h => list.some(e => e.startsWith('scene:' + h))), JSON.stringify(list));
  t.check('8 a ">" line closes the speech and is a transition', list.includes('speech|ELENA|dialogue:Forse sì.') && list.includes('transition:TAGLIO SU:'), JSON.stringify(list));
  t.check('ellipses in action stay action', list.at(-1) === 'action:Uno . . . due.', list.at(-1));
  t.check('6 the file from another app keeps its space', (await t.src()).includes('. EST. MOLO'));
  const pdf = await page.evaluate(() => DraftEditor.context().scenes.map(s => s.number + ' ' + s.heading));
  t.check('5/6 scene list (PDF, navigator) has both', pdf.includes('12 INT. AUTO - TRAMONTO') && pdf.includes('2 EST. MOLO / INT. BARCA'), JSON.stringify(pdf));
  const shown = await page.evaluate(() => [...document.querySelectorAll('.script-page .editable-region')].map(e => e.textContent));
  t.check('6 the page shows the heading without the dot', shown.includes('EST. MOLO / INT. BARCA'), JSON.stringify(shown));

  // 6. Typed in ScripToti, the space after the dot goes away.
  await t.load('INT. CASA - NOTTE\n\nTea esce.\n\n');
  await t.caret((await t.src()).length);
  await t.type('. est. pontile');
  t.check('6 typing ". est." removes the space', (await t.src()).includes('\n\n.EST. PONTILE'), JSON.stringify(await t.src()));

  // 9. Long runs of spaces inside centered text are line breaks on screen; the file is unchanged.
  const centered = '>*prima riga,                        seconda riga*<';
  await t.load('INT. CASA\n\n' + centered + '\n\n>FINE<');
  const lines = await page.evaluate(() => [...document.querySelector('.script-page .centered').querySelectorAll('.prose-line')].map(l => l.textContent));
  t.check('9 the spaces become a line break', JSON.stringify(lines) === '["prima riga,","seconda riga"]', JSON.stringify(lines));
  t.check('9 the source keeps its spaces', (await t.src()).includes(centered));
  await t.caretAfter('seconda'); await t.type('X');
  t.check('9 typing in the second line lands in the right place', (await t.src()).includes('secondaX riga'));

  // 10. Right click on underlined text opens the explanation; elsewhere the browser menu.
  await page.evaluate(() => localStorage.setItem('scriptoti-lint', 'true'));
  await page.reload(); await page.waitForTimeout(800);
  await t.load('INT. CASA - NOTTE\n\nLia entra.\n\nINTERNO CUCINA - NOTTE\n\nMarco beve.');
  await page.waitForTimeout(900);
  const point = word => page.evaluate(word => { const s = DraftEditor.state().source, a = s.indexOf(word); const r = DraftEditor.range({ anchor: a, focus: a + word.length }).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, word);
  const p = await point('INTERNO');
  await page.mouse.move(p.x, p.y); await page.waitForTimeout(150);
  t.check('10 underlined text invites the right click', await page.evaluate(() => document.querySelector('#stage').classList.contains('lint-hover') && /Clic destro/.test(document.querySelector('#scriptEditor').title)));
  await page.mouse.click(p.x, p.y, { button: 'right' }); await page.waitForTimeout(150);
  t.check('10 the box explains the problem', await page.evaluate(() => !document.querySelector('.lint-popover').hidden && /Intestazione di scena non riconosciuta/.test(document.querySelector('.lint-popover').textContent)));
  t.check('10 the box has the panel buttons', JSON.stringify(await page.locator('.lint-popover .lint-actions button').allTextContents()) === '["Correggi","Ignora","Spiegazione"]');
  await page.locator('.lint-popover button.primary').click(); await page.waitForTimeout(300);
  t.check('10 Correggi fixes it', (await t.src()).includes('\n\nINT. CUCINA - NOTTE\n\n') && await page.evaluate(() => document.querySelector('.lint-popover').hidden));
  const q = await point('Marco');
  const prevented = await page.evaluate(({ x, y }) => { const e = new MouseEvent('contextmenu', { bubbles: true, cancelable: true, clientX: x, clientY: y }); document.elementFromPoint(x, y).dispatchEvent(e); return e.defaultPrevented; }, q);
  t.check('10 elsewhere the browser menu opens', !prevented && await page.evaluate(() => document.querySelector('.lint-popover').hidden));
} catch (error) { t.check('no exception', false, String(error.stack || error)); }
t.report();
await t.close();
