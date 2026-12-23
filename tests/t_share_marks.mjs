// 0.47: in a shared document the comments' edits and deletions and the
// highlighter's bands reach the others, and each person can undo their own.
import { chromium } from 'playwright-core';
import { CHROME, CHROME_ARGS, finish } from './lib.mjs';
import { startRelay } from './relay.mjs';
import { person, share, source, synced } from './share-browser.mjs';

const relay = await startRelay(), browser = await chromium.launch({ executablePath: CHROME, args: CHROME_ARGS, headless: true });
const results = [], errors = [], check = (name, ok, detail = '') => results.push({ name, ok: !!ok, detail: String(detail) });
const S = 'INT. BAR - GIORNO\n\n!La porta si apre.\n\nLIA\nCiao a tutti.\n\nANNA\nBuongiorno.\n\n!Un cane abbaia.\n';
const wait = (page, fn, arg) => page.waitForFunction(fn, arg, { timeout: 8000 }).then(() => true, () => false);
const select = (page, text) => page.evaluate(text => { const at = DraftEditor.state().source.indexOf(text); DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: at, focus: at + text.length }); }, text);
const press = (page, id) => page.evaluate(id => document.querySelector('#' + id).click(), id);
const marks = page => page.evaluate(() => { const s = DraftEditor.state(); return s.document.revisions.manual.map(r => s.source.slice(r.start, r.end)); });
const hasMarks = (page, list) => wait(page, list => { const s = window.DraftEditor?.state(); return s && JSON.stringify(s.document.revisions.manual.map(r => s.source.slice(r.start, r.end))) === JSON.stringify(list); }, list);
const messages = (page, list) => wait(page, list => JSON.stringify(DraftSafe.comments.threads.map(t => t.messages.map(m => m.text))) === JSON.stringify(list), list);
const comment = async (page, text, note) => { await select(page, text); await press(page, 'addCommentBtn'); await page.locator('.comment-compose textarea').fill(note); await page.locator('.comment-compose button[type=submit]').click(); };
const open = (page, n = 0) => page.evaluate(async n => { if (document.querySelector('.comments-panel').hidden) document.querySelector('#commentsBtn').click(); await new Promise(r => setTimeout(r, 200)); const card = document.querySelectorAll('.comments-panel .comment-card')[n]; if (!card.classList.contains('open')) card.click(); }, n);
try {
  const a = await person(browser, relay, 'Anna', errors), b = await person(browser, relay, 'Bruno', errors);
  // A band drawn before sharing goes along with the text.
  await a.goto(relay.url); await a.waitForFunction(() => window.DraftSafe?.session);
  await a.evaluate(S => { const at = S.indexOf('La porta'); const st = DraftEditor.state(); DraftEditor.replaceText(0, st.source.length, S, st.source, st.document); }, S);
  await select(a, 'La porta si apre.'); await press(a, 'manualRevisionBtn'); await press(a, 'manualRevisionBtn'); await a.keyboard.press('Escape'); await a.waitForTimeout(200);
  await a.evaluate(() => document.querySelector('#shareBtn').click());
  const dialog = label => a.locator('dialog[open]').getByRole('button', { name: label, exact: true });
  await dialog('Avvia la condivisione').click(); await dialog('Copia link').click();
  const link = await a.evaluate(() => navigator.clipboard.readText()); await dialog('Chiudi').click();
  await b.goto(link); await synced(b, S); await b.bringToFront();
  check('a band drawn before sharing reaches the others', await hasMarks(b, ['La porta si apre.']), JSON.stringify(await marks(b)));

  await select(b, 'Ciao a tutti.'); await press(b, 'manualRevisionBtn'); await b.keyboard.press('Escape');
  check('a new band reaches the author', await hasMarks(a, ['La porta si apre.', 'Ciao a tutti.']), JSON.stringify(await marks(a)));
  await a.evaluate(() => { const at = DraftEditor.state().source.indexOf('La porta'); DraftEditor.focus(); DraftEditor.selectAbsolute({ anchor: at, focus: at }); });
  await a.keyboard.insertText('Rumori. '); await a.waitForTimeout(1500);
  const shifted = (await marks(b));
  check('bands follow the text written by someone else', shifted.at(-1) === 'Ciao a tutti.' && JSON.stringify(shifted) === JSON.stringify(await marks(a)), JSON.stringify([shifted, await marks(a)]));
  await a.keyboard.press('Control+z'); await a.waitForTimeout(1200);
  // Both draw at the same time: neither band is lost.
  await Promise.all([select(a, 'Un cane abbaia.').then(() => press(a, 'manualRevisionBtn')), select(b, 'Buongiorno.').then(() => press(b, 'manualRevisionBtn'))]);
  await a.keyboard.press('Escape'); await b.keyboard.press('Escape');
  const all = ['La porta si apre.', 'Ciao a tutti.', 'Buongiorno.', 'Un cane abbaia.'];
  check('two bands drawn together both stay', await hasMarks(a, all) && await hasMarks(b, all), JSON.stringify([await marks(a), await marks(b)]));
  await press(b, 'undoBtn');
  check('Undo takes back only one’s own band', await hasMarks(a, all.filter(x => x !== 'Buongiorno.')) && await hasMarks(b, all.filter(x => x !== 'Buongiorno.')), JSON.stringify(await marks(a)));
  await select(b, 'Ciao a tutti.'); await press(b, 'eraseRevisionBtn'); await b.keyboard.press('Escape');
  check('the eraser reaches the others', await hasMarks(a, ['La porta si apre.', 'Un cane abbaia.']), JSON.stringify(await marks(a)));
  check('the author sees the band on the page', await a.evaluate(() => document.querySelectorAll('.revision-band').length) === 2);

  await comment(a, 'Un cane', 'Di chi è?'); check('a comment arrives', await messages(b, [['Di chi è?']]));
  await open(b); await b.locator('.comments-panel .comment-card.open .comment-link').first().click();
  await b.locator('.comments-panel .comment-edit textarea').fill('Di che razza è?'); await b.locator('.comments-panel .comment-edit button[type=submit]').click();
  check('an edited comment reaches the others', await messages(a, [['Di che razza è?']]), JSON.stringify(await a.evaluate(() => DraftSafe.comments.threads)));
  check('and is redrawn in the column', await wait(a, () => document.querySelector('.comments-panel').textContent.includes('Di che razza è?')));
  await open(a); await a.locator('.comments-panel .comment-reply textarea').fill('Un bassotto.'); await a.locator('.comments-panel .comment-reply button[type=submit]').click();
  check('a reply arrives', await messages(b, [['Di che razza è?', 'Un bassotto.']]));
  await open(b); await b.locator('.comments-panel .comment-delete').click(); await b.locator('dialog[open]').getByRole('button', { name: 'Cancella commento', exact: true }).click();
  check('a deleted comment goes away for everyone', await messages(a, []) && await a.locator('.comment-mark').count() === 0);
  await b.locator('.comment-undo button').click();
  check('and its Undo brings it back for everyone', await messages(a, [['Di che razza è?', 'Un bassotto.']]));

  await press(a, 'closeRevisionsBtn');
  check('«Togli tutte le evidenziazioni» works in a shared document', await hasMarks(b, []) && await hasMarks(a, []), JSON.stringify(await marks(b)));
  await press(a, 'undoBtn'); check('and can be undone', await hasMarks(b, ['La porta si apre.', 'Un cane abbaia.']), JSON.stringify(await marks(b)));
  await press(a, 'revisionTrackingBtn'); await a.waitForTimeout(200);
  check('the lock stays unavailable, with a notice', await a.evaluate(() => !DraftEditor.state().document.locks && /non è ancora disponibile|non sono ancora disponibili/.test(document.querySelector('.toast, #toast')?.textContent || document.body.innerText)));
  await b.reload(); await b.waitForFunction(() => window.DraftSafe?.shared?.joined);
  check('after a reload everything is still there', await hasMarks(b, ['La porta si apre.', 'Un cane abbaia.']) && await messages(b, [['Di che razza è?', 'Un bassotto.']]) && await source(a) === await source(b));

  // A document shared by 0.46: each one's bands were only on their computer.
  const c = await person(browser, relay, 'Carla', errors), d = await person(browser, relay, 'Dario', errors);
  const link2 = await share(relay, c, S); await synced(c, S); await d.goto(link2); await synced(d, S); await d.waitForTimeout(2500);
  await d.evaluate(() => { const s = DraftEditor.state(), at = s.source.indexOf('Ciao a tutti.'), next = structuredClone(s.document); next.revisions.manual = [{ start: at, end: at + 13 }]; DraftSafe.comments.document = next; DraftSafe.session.edit(DraftSafe.comments.serialize()); DraftEditor.remote(s.source, null, null, next); });
  await d.evaluate(() => DraftSafe.persistAll()); await d.reload(); await d.waitForFunction(() => window.DraftSafe?.shared?.joined); await d.waitForTimeout(800);
  check('the old local band is still there', JSON.stringify(await marks(d)) === '["Ciao a tutti."]', JSON.stringify(await marks(d)));
  await select(c, 'Un cane abbaia.'); await press(c, 'manualRevisionBtn'); await c.keyboard.press('Escape');
  check('the first shared band does not wipe the local ones', await hasMarks(d, ['Ciao a tutti.', 'Un cane abbaia.']) && await hasMarks(c, ['Ciao a tutti.', 'Un cane abbaia.']), JSON.stringify([await marks(c), await marks(d)]));
} catch (error) { check('no exception', false, error.stack || error); }
finish(results, errors); await browser.close(); await relay.close();
