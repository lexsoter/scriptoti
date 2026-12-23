// Copies the English translations (i18n/en-*.json) into public/index.html,
// between the I18N-EN markers, so the app stays a single offline file.
// Run after changing a translation:  node i18n/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { files as manualFiles } from './manuale/genera.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const page = path.join(here, '..', 'public', 'index.html');
const read = name => JSON.parse(fs.readFileSync(path.join(here, name), 'utf8'));
const files = fs.readdirSync(here).filter(name => /^en-.*\.json$/.test(name)).sort();

const ui = {}, manual = {};
let sections = {};
for (const name of files) {
  const data = read(name);
  if (name.startsWith('en-interfaccia')) Object.assign(ui, data);
  else if (name.startsWith('en-manuale')) {
    const { _sections, ...entries } = data;
    if (_sections) sections = { ...sections, ..._sections };
    Object.assign(manual, entries);
  }
}
// Keys whose Italian equals the English (already English, or code) add nothing.
for (const [key, value] of Object.entries(ui)) if (key === value) delete ui[key];

const json = JSON.stringify({ ui, manual, sections }).replace(/<\/(script)/gi, '<\\/$1');
const html = fs.readFileSync(page, 'utf8');
const start = '/* I18N-EN-START */', end = '/* I18N-EN-END */';
const a = html.indexOf(start), b = html.indexOf(end);
if (a < 0 || b < a) throw new Error('I18N-EN markers not found in index.html');
const next = html.slice(0, a + start.length) + json + html.slice(b);
// The manual as a site of its own, and as text for the skill.
const made = manualFiles(next, { manual, sections }), content = new Map(made);
// Reuse this step to fingerprint the offline release, even without a version bump.
const worker = path.join(here, '..', 'public', 'sw.js'), sw = fs.readFileSync(worker, 'utf8');
const assets = JSON.parse(sw.match(/const ASSETS = (\[[^;]+\]);/)[1].replace(/'/g, '"'));
const normalize = text => text.replace(/const (BUILD|SHELL) = '[^']*';/g, "const $1 = '';");
const hash = data => createHash('sha256').update(data).digest('hex');
const release = createHash('sha256').update(normalize(sw));
for (const asset of assets) {
  release.update(asset).update('\0');
  const file = path.join(here, '..', 'public', asset.replace(/\/$/, '/index.html'));
  release.update(file === page ? next : content.get(file) ?? fs.readFileSync(file)).update('\0');
}
const stamped = sw.replace(/const BUILD = '[^']*';/, "const BUILD = '" + release.digest('hex') + "';").replace(/const SHELL = '[^']*';/, "const SHELL = '" + hash(next) + "';");
if (process.argv.includes('--check')) {
  if (next !== html) { console.error('index.html non contiene le traduzioni aggiornate: esegui node i18n/build.mjs'); process.exit(1); }
  if (stamped !== sw) { console.error('Copia offline non aggiornata: esegui node i18n/build.mjs'); process.exit(1); }
  for (const [file, text] of made) if (!fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text) { console.error(path.relative(path.join(here, '..'), file) + ' non aggiornato: esegui node i18n/build.mjs'); process.exit(1); }
  console.log('Traduzioni, manuale e copia offline aggiornati.');
} else {
  fs.writeFileSync(page, next);
  for (const [file, text] of made) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, text); }
  fs.writeFileSync(worker, stamped);
  console.log(`Traduzioni inserite: ${Object.keys(ui).length} testi, ${Object.keys(manual).length} pagine del manuale.`);
}
