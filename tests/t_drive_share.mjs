// A script opened from Google Drive and shared live: what the guest writes
// reaches the owner and is saved into the Drive file, with no extra step.
import { chromium } from 'playwright-core';
import { CHROME, CHROME_ARGS, finish } from './lib.mjs';
import { startRelay } from './relay.mjs';
import { fakeDrive, installDrive } from './drive-fake.mjs';

const relay = await startRelay(), { url } = relay;
const browser = await chromium.launch({ executablePath: CHROME, args: CHROME_ARGS, headless: true });
const results = [], errors = [];
const check = (name, ok, detail = '') => results.push({ name, ok: !!ok, detail });
async function person(name) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'it-IT', serviceWorkers: 'block' });
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(url).origin });
  await context.addInitScript(name => localStorage.setItem('scriptoti-share-name', name), name);
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(name + ': ' + e));
  return { context, page };
}
const src = page => page.evaluate(() => window.DraftEditor.state().source);
const clickText = (page, text) => page.evaluate(t => { const b = [...document.querySelectorAll('dialog[open] button')].find(b => b.textContent.trim() === t); if (!b) throw new Error('button ' + t); b.click(); }, text);
const until = async (fn, ms = 10000) => { const end = Date.now() + ms; let v; while (Date.now() < end) { if ((v = await fn())) return v; await new Promise(r => setTimeout(r, 150)); } return v; };
const typeAtEnd = async (page, text) => { await page.evaluate(() => { const n = window.DraftEditor.state().source.replace(/\n+$/, '').length; window.DraftEditor.focus(); window.DraftEditor.selectAbsolute({ anchor: n, focus: n }); }); await page.keyboard.type(text, { delay: 20 }); };

try {
  const drive = fakeDrive();
  const id = drive.add('Condiviso.fountain', 'INT. CASA - GIORNO\n\nLuca entra.\n');
  const A = await person('Anna');
  await installDrive(drive, A.context, A.page);
  await A.page.goto(url, { waitUntil: 'load' }); await A.page.waitForTimeout(800);
  await A.page.evaluate(doc => { window.__pick = doc; document.querySelector('#openDriveBtn').click(); }, { id, name: 'Condiviso.fountain' });
  await until(async () => (await src(A.page)).includes('Luca entra.'));
  check('Anna opens the script from Drive', (await src(A.page)).includes('Luca entra.'));

  await A.page.evaluate(() => document.querySelector('#shareBtn').click()); await A.page.waitForTimeout(400);
  await clickText(A.page, 'Avvia la condivisione'); await A.page.waitForTimeout(2500);
  await clickText(A.page, 'Copia link'); await A.page.waitForTimeout(300);
  const link = await A.page.evaluate(() => navigator.clipboard.readText());
  await clickText(A.page, 'Chiudi');
  check('share started from a Drive file', /#/.test(link), link.slice(0, 60));
  await until(() => drive.files.get(id).content !== 'INT. CASA - GIORNO\n\nLuca entra.\n');
  check('the Drive file now carries the share (hidden block), text intact', drive.files.get(id).content.startsWith('INT. CASA - GIORNO\n\nLuca entra.') && drive.files.get(id).content.length > 40, JSON.stringify(drive.files.get(id).content.slice(0, 120)));

  const B = await person('Bruno');
  await B.page.goto(link, { waitUntil: 'load' });
  await until(async () => (await src(B.page)).includes('Luca entra.'));
  check('Bruno joins and sees the script', (await src(B.page)).includes('Luca entra.'), JSON.stringify(await src(B.page)));

  await typeAtEnd(B.page, ' Bruno scrive.');
  await until(async () => (await src(A.page)).includes('Bruno scrive.'));
  check('Bruno’s text reaches Anna', (await src(A.page)).includes('Luca entra. Bruno scrive.'), JSON.stringify(await src(A.page)));
  await until(() => drive.files.get(id).content.includes('Bruno scrive.'), 15000);
  check('and Anna’s window saves it into the Drive file', drive.files.get(id).content.includes('Luca entra. Bruno scrive.'), JSON.stringify(drive.files.get(id).content.slice(0, 120)));

  await typeAtEnd(A.page, ' Anna risponde.');
  await until(() => drive.files.get(id).content.includes('Anna risponde.'), 15000);
  await until(async () => (await src(B.page)).includes('Anna risponde.'));
  check('Anna’s own text reaches Bruno and Drive', drive.files.get(id).content.includes('Bruno scrive. Anna risponde.') && (await src(B.page)).includes('Anna risponde.'), JSON.stringify(drive.files.get(id).content.slice(0, 120)));
} catch (error) { check('no crash', false, String(error)); }
finally { finish(results, errors); await browser.close(); await relay.close(); }
