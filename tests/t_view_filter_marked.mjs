// 0.47: the view filter shows only the parts with a revision band, alone or
// together with the other filters. And the lock's question can be silenced.
import { open } from './lib.mjs';
const S = 'INT. BAR - GIORNO\n\n!La porta si apre.\n\nLIA\nCiao a tutti.\n\nANNA\nBuongiorno.\n\nEST. PIAZZA - NOTTE\n\nLIA\nFa freddo.\n\n!Un cane abbaia.\n';
for (const [label, options, host] of [['computer', {}, '#viewFilterPanel'], ['phone', { width: 390, height: 800, hasTouch: true, isMobile: true }, '#viewFilterDialog'], ['english', { locale: 'en-US' }, '#viewFilterPanel']]) {
  const t = await open(options), { page } = t, en = label === 'english';
  const box = name => page.locator(host + ' label').filter({ hasText: new RegExp('^' + name + ' \\(') });
  const blocks = () => page.evaluate(() => [...document.querySelectorAll('.view-filter-block')].map(b => [...b.querySelectorAll('.editable-region')].map(n => n.textContent).join('/')));
  const shows = async (name, expected) => { await page.waitForTimeout(150); const got = await blocks(); t.check(`${label} ${name}`, JSON.stringify(got) === JSON.stringify(expected), JSON.stringify(got)); };
  const marked = en ? 'Highlighted parts' : 'Parti evidenziate';
  try {
    await t.load(S);
    // One band drawn by hand on Lia's words, one recorded by the lock on the dog.
    await page.evaluate(S => {
      const state = DraftEditor.state().document, at = S.indexOf('Fa freddo');
      DraftEditor.load(S, 'x.fountain', DraftDocument.mark(state, S, at, at + 9, false));
    }, S);
    await page.evaluate(() => document.querySelector('#revisionTrackingBtn').click()); await page.waitForTimeout(200);
    await t.caretAfter('Un cane abbaia'); await page.keyboard.insertText(' forte'); await page.waitForTimeout(200);
    await page.evaluate(() => document.querySelector('#viewFilterBtn').click()); await page.waitForTimeout(200);
    t.check(`${label} the option counts the marked blocks`, /\(2\)$/.test(await box(marked).innerText()), await box(marked).innerText());
    await box(marked).locator('input').check();
    await shows('only the marked blocks', ['LIA/Fa freddo.', 'Un cane abbaia forte.']);
    await box('LIA').locator('input').check();
    await shows('the marked words of one character', ['LIA/Fa freddo.']);
    await box('LIA').locator('input').uncheck(); await box('ANNA').locator('input').check();
    await shows('a character without marks', []);
    await box('ANNA').locator('input').uncheck(); await box(marked).locator('input').uncheck();
    if (host === '#viewFilterDialog') await page.evaluate(() => document.querySelector('#viewFilterDialog').close());
    // The question of the lock, with its checkbox.
    const lock = () => page.evaluate(() => document.querySelector('#revisionTrackingBtn').click());
    const locked = () => page.evaluate(() => Boolean(DraftEditor.state().document.locks));
    const dialog = page.locator('dialog[open]'), unlock = en ? 'Unlock pages and scenes' : 'Sblocca pagine e scene';
    await lock(); const skip = dialog.getByRole('checkbox', { name: en ? 'Do not show this message again' : 'Non mostrare più questo messaggio', exact: true });
    await skip.check(); await dialog.getByRole('button', { name: en ? 'Cancel' : 'Annulla', exact: true }).click(); await page.waitForTimeout(100);
    t.check(`${label} Cancel does not remember the choice`, await locked() && await page.evaluate(() => localStorage.getItem('scriptoti-skip-unlock')) === null);
    await lock(); t.check(`${label} the box starts empty`, !(await skip.isChecked()));
    await skip.check(); await dialog.getByRole('button', { name: unlock, exact: true }).click(); await page.waitForTimeout(150);
    t.check(`${label} it unlocks`, !(await locked()));
    await lock(); await page.waitForTimeout(150); t.check(`${label} it locks again`, await locked());
    await lock(); await page.waitForTimeout(150);
    t.check(`${label} next time there is no question`, !(await locked()) && await dialog.count() === 0);
  } catch (error) { t.check(`${label} no exception`, false, String(error.stack || error)); }
  t.report(); await t.close();
}
