// Google Drive: open, autosave, conflicts, Save As, reopen, rename and the
// "Open with" / "New" links from drive.google.com. Google is simulated: no
// network, no real account.
import { open } from './lib.mjs';
import { fakeDrive, installDrive } from './drive-fake.mjs';

const drive = fakeDrive();
const t = await open(); const page = t.page;
await installDrive(drive, t.context, page);
const status = () => page.evaluate(() => document.querySelector('#saveStatus')?.textContent.trim());
const click = selector => page.evaluate(s => document.querySelector(s).click(), selector);
const clickText = text => page.evaluate(label => [...document.querySelectorAll('dialog button')].find(b => b.textContent.trim() === label).click(), text);
const waitFor = async (fn, ms = 6000) => { const end = Date.now() + ms; let value; while (Date.now() < end) { if ((value = await fn())) return value; await page.waitForTimeout(100); } return value; };

// 1. Open a screenplay from Drive.
const id = drive.add('Prova.fountain', 'INT. CUCINA - NOTTE\n\nMarta apre il frigo.\n');
await page.evaluate(doc => { window.__pick = doc; }, { id, name: 'Prova.fountain' });
await click('#openDriveBtn');
await waitFor(async () => (await t.src()).includes('Marta apre il frigo.'));
t.check('1 Apri da Google Drive opens the chosen file', (await t.src()).includes('Marta apre il frigo.') && await page.evaluate(() => document.querySelector('#filename').textContent) === 'Prova.fountain', await t.src());
t.check('1 Google is asked once, on the click', await page.evaluate(() => window.__tokenRequests) === 1);
t.check('1 status says it is saved on Drive', /Salvato su Google Drive/.test(await status()), await status());

// 2. Typing autosaves to Drive.
await t.caretAfter('frigo.'); await t.type(' È vuoto.');
await waitFor(() => drive.files.get(id).content.includes('È vuoto.'));
t.check('2 typing autosaves to the Drive file', drive.files.get(id).content.includes('Marta apre il frigo. È vuoto.'), drive.files.get(id).content);
await waitFor(async () => /Salvato su Google Drive/.test(await status()));
t.check('2 status back to saved', /Salvato su Google Drive/.test(await status()), await status());

// 3. A change made elsewhere (another computer) reloads when nothing is unsaved here...
drive.set(id, drive.files.get(id).content.replace('È vuoto.', 'È pieno.'));
await page.evaluate(() => window.DraftSafe.saveLocal(false));
await waitFor(async () => (await t.src()).includes('È pieno.'));
t.check('3 outside change with no local edits: this window follows Drive', (await t.src()).includes('È pieno.'), await t.src());
// ...and becomes a conflict, never an overwrite, when both sides changed.
await page.evaluate(() => { window.__realSave = window.DraftSafe.saveLocal; window.DraftSafe.saveLocal = async () => false; });
await t.caretAfter('È pieno.'); await t.type(' Qui.');
drive.set(id, drive.files.get(id).content.replace('È pieno.', 'Altrove.'));
const outside = drive.files.get(id).content;
await page.evaluate(() => window.__realSave(false));
await waitFor(async () => /Conflitto/.test(await status()));
t.check('3 both sides changed: conflict, Drive file untouched', /Conflitto/.test(await status()) && drive.files.get(id).content === outside, await status());
await page.evaluate(() => { window.DraftSafe.saveLocal = window.__realSave; });

// 4. Save As → Google Drive creates a new file in the chosen folder.
await click('#newBtn'); await page.waitForTimeout(400);
await page.evaluate(() => window.DraftEditor.focus()); await t.type('Luca ordina un caffè.');
await page.evaluate(() => { window.__pick = { id: 'folder-1', name: 'Sceneggiature' }; });
await click('#saveBtn'); await page.waitForTimeout(200);
await page.evaluate(() => { document.querySelector('#fileNameInput').value = 'Bar'; });
await clickText('Su Google Drive');
const created = await waitFor(() => [...drive.files.values()].find(f => f.name === 'Bar.fountain' && f.content.includes('Luca ordina')));
t.check('4 Save → Su Google Drive creates Bar.fountain in the folder', created && created.parents[0] === 'folder-1', JSON.stringify(created || [...drive.files.values()].map(f => f.name)));
t.check('4 the project is now linked to Drive', /Salvato su Google Drive/.test(await status()), await status());

// 5. Reopening ScripToti relinks the Drive file by itself and keeps saving.
await page.reload(); await page.waitForTimeout(2500);
await waitFor(async () => /Google Drive/.test(await status()));
t.check('5 after reopening, the Drive file is linked by itself', /Salvato su Google Drive/.test(await status()), await status());
await t.caretAfter('caffè.'); await t.type(' Amaro.');
await waitFor(() => created.content.includes('Amaro.'));
t.check('5 and it keeps saving to Drive', created.content.includes('caffè. Amaro.'), created.content);
t.check('5 no new Google window on reopening', await page.evaluate(() => window.__tokenRequests || 0) === 0);

// 6. Expired access: no window while typing; a click renews it, then saving resumes.
drive.tokens.clear();
await t.type(' Freddo.');
await waitFor(async () => /ricollegare/.test(await status()));
t.check('6 expired access: status asks to reconnect, no popup on keys', /ricollegare/.test(await status()) && await page.evaluate(() => window.__tokenRequests || 0) === 0, await status());
await page.mouse.click(5, 300);
await waitFor(() => created.content.includes('Freddo.'));
t.check('6 one click reconnects and the text reaches Drive', created.content.includes('Amaro. Freddo.') && await page.evaluate(() => window.__tokenRequests) === 1, created.content);
t.check('6 Google is asked for the same account', await page.evaluate(() => window.__lastHint) === 'toti@example.com', await page.evaluate(() => window.__lastHint));

// 7. Rename renames the file on Drive.
await page.click('#filename'); await page.waitForSelector('.filename-input');
await page.keyboard.press('ControlOrMeta+a'); await page.keyboard.type('Bar notturno'); await page.keyboard.press('Enter');
await waitFor(() => created.name === 'Bar notturno.fountain');
t.check('7 rename changes the name on Drive', created.name === 'Bar notturno.fountain' && await page.evaluate(() => document.querySelector('#filename').textContent) === 'Bar notturno.fountain', created.name);

// 8. Drive → Open with → ScripToti (?state=...).
const other = drive.add('Altro.fountain', 'EXT. MARE - ALBA\n\nOnde.\n');
await page.goto(t.url + '?state=' + encodeURIComponent(JSON.stringify({ ids: [other], action: 'open', userId: '123' })));
await page.waitForTimeout(2500);
await waitFor(async () => (await t.src()).includes('Onde.'));
t.check('8 Open with: the file opens at once with a live Google session', (await t.src()).includes('Onde.') && /Salvato su Google Drive/.test(await status()), await t.src());
t.check('8 the state disappears from the address', !page.url().includes('state='), page.url());

// 9. Drive → New → ScripToti, without a live session: one click, then a new file in that folder.
await page.evaluate(() => localStorage.removeItem('scriptoti-drive-token-v1'));
await page.goto(t.url + '?state=' + encodeURIComponent(JSON.stringify({ folderId: 'folder-9', action: 'create', userId: '123' })));
await page.waitForTimeout(2500);
const asked = await page.evaluate(() => document.querySelector('dialog[open] h2')?.textContent);
t.check('9 New: ScripToti asks for the name', asked === 'Nuova sceneggiatura su Google Drive', asked);
await page.evaluate(() => { document.querySelector('#driveNewName').value = 'Nuovo film'; });
await clickText('Crea');
const fresh = await waitFor(() => [...drive.files.values()].find(f => f.name === 'Nuovo film.fountain'));
t.check('9 the new file is created in that Drive folder', fresh && fresh.parents[0] === 'folder-9' && await page.evaluate(() => window.__lastHint) === '123', JSON.stringify(fresh));
await t.type('INT. STUDIO - NOTTE');
await waitFor(() => fresh?.content.includes('STUDIO'));
t.check('9 and what you type is saved there', fresh?.content.includes('INT. STUDIO - NOTTE'), fresh?.content);

// 10. Open with on several files at once: each one opens in its own tab and stays linked.
const one = drive.add('Primo.fountain', 'INT. TRENO - GIORNO\n\nUno.\n'), two = drive.add('Secondo.fountain', 'INT. NAVE - NOTTE\n\nDue.\n');
await page.goto(t.url + '?state=' + encodeURIComponent(JSON.stringify({ ids: [one, 'gone', two], action: 'open', userId: '123' })));
await page.waitForTimeout(2500);
const opened = await waitFor(async () => { const names = await page.evaluate(() => window.DraftSafe.projects.map(p => p.session.name)); return names.includes('Primo.fountain') && names.includes('Secondo.fountain') ? names : null; }, 10000);
t.check('10 several files from Drive open in separate tabs', opened, JSON.stringify(await page.evaluate(() => window.DraftSafe.projects.map(p => p.session.name))));
t.check('10 the last one is in front and saved on Drive', (await t.src()).includes('Due.') && /Salvato su Google Drive/.test(await status()), await status());
await t.caretAfter('Due.'); await t.type(' Rotta.');
await waitFor(() => drive.files.get(two).content.includes('Rotta.'));
t.check('10 it keeps saving to its own Drive file', drive.files.get(two).content.includes('Due. Rotta.') && !drive.files.get(one).content.includes('Rotta.'), drive.files.get(two).content);
await page.evaluate(id => window.DraftSafe.switchProject(id), await page.evaluate(() => window.DraftSafe.projects.find(p => p.session.name === 'Primo.fountain').session.id));
await page.waitForTimeout(500);
await t.caretAfter('Uno.'); await t.type(' Binario.');
await waitFor(() => drive.files.get(one).content.includes('Binario.'));
t.check('10 the other tab saves to its own Drive file too', drive.files.get(one).content.includes('Uno. Binario.'), drive.files.get(one).content);

t.report(); await t.close();
