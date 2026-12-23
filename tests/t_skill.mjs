// The «scriptoti» skill: its reading of a script must be the program's own.
import { open } from './lib.mjs';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
const skill = path.join(import.meta.dirname, '..', 'skill', 'scriptoti'), script = path.join(skill, 'scripts', 'analisi.py');
const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'skill-'));
const python = ['python3', 'python'].find(p => spawnSync(p, ['--version']).status === 0);
const run = (...args) => { const r = spawnSync(python, ['-I', script, ...args], { encoding: 'utf8', maxBuffer: 5e7, env: { ...process.env, PYTHONIOENCODING: 'utf-8' } }); if (r.status !== 0) throw new Error(r.stderr); return r.stdout; };

// Invented scripts: every kind of text, then long random ones.
let seed = 7; const random = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n, pick = list => list[random(list.length)];
const words = 'porta luce mano strada treno acqua voce finestra lento forte apre chiude guarda prende corre tavolo sedia chiave notte mare *piano* **ora** perché città è però'.split(' ');
const sentence = n => Array.from({ length: n }, () => pick(words)).join(' ') + pick(['.', '?', '!', '…']);
function invented(scenes) {
  const out = [];
  for (let s = 0; s < scenes; s++) {
    out.push(pick(['INT.', 'EST.', 'INT./EST.', 'EXT.']) + ' ' + pick(['CASA DI NORA', 'MOLO', 'AUTO', 'Bar Sport - cucina']) + ' - ' + pick(['NOTTE', 'GIORNO', 'ALBA', 'CONTINUOUS']) + (random(9) ? '' : ' #' + (s + 1) + 'A#'), '');
    for (let n = random(9) + 1; n; n--) {
      const kind = random(12);
      if (kind < 5) out.push(sentence(random(70) + 3), '');
      else if (kind < 10) { out.push(pick(['NORA', 'DARIO', 'NORA (V.O.)', 'SIGNOR ZETA', "L'ALTRO"])); if (!random(4)) out.push('(' + sentence(random(5) + 1) + ')'); out.push(sentence(random(60) + 1)); if (!random(8)) out.push('(pausa)', sentence(random(30) + 1)); out.push(''); }
      else if (kind === 10) out.push(pick(['> STACCO SU:', 'CUT TO:', '> *FINE* <', '~la la la', '[[una nota]]', '= sinossi', '']), '');
      else out.push('NORA', sentence(8), '', 'DARIO ^', sentence(20), '');
    }
  }
  return out.join('\n');
}
const samples = {
  tipi: 'Title: Prova\nAuthor: Nessuno\n\n# Atto primo\n\nINT. CUCINA - NOTTE\n\nNora apre.\nPoi chiude.\n\nNORA (V.O.)\n(piano)\nChi è?\n\n> STACCO SU:\n\n.FLASHBACK\n\n!MAIUSCOLO\nresta azione.\n\n@McCoy\nEccomi.\n> TAGLIO SU:\n\n[[nota\ndi due righe]]\n\nMONTAGGIO - LA CITTÀ\n\n**INT. AUTO - GIORNO**\n\n> FINE <\n\n===\n\nEST/INT. PORTO - ALBA #12#\n\nNORA\nUno.\n\nDARIO ^\nDue.\n\n/* tolto\n\nINT. NIENTE - NOTTE */\n\n~canto\n\nINT/EST AUTO - SERA\n\nFINE',
  breve: 'INT. BAR - DAY\n\nHe waits.\n\nTOM\nNo.', prosa: 'Solo un appunto.\nSenza scene.',
  uno: invented(14), due: invented(40), tre: invented(90), quattro: invented(60)
};
const t = await open();
for (const [name, source] of Object.entries(samples)) {
  const file = path.join(folder, name + '.fountain'); fs.writeFileSync(file, source);
  const mine = JSON.parse(run(file, '--json'));
  const app = await t.page.evaluate(text => {
    const E = window.DraftEngine || DraftEngine, doc = E.parse(text), id = s => E.plain(s).replace(/\([^)]*\)/g, '').trim().replace(/\s+/g, ' ').toUpperCase();
    const elements = E.characterContinuations(doc.elements), pages = E.paginate(elements).pages, scenes = [], cues = [];
    for (const e of doc.elements) { if (e.type === 'scene') scenes.push(E.plain(e.text).toUpperCase()); for (const s of e.type === 'speech' ? [e] : e.type === 'dual' ? [e.left, e.right] : []) cues.push(id(s.speaker)); }
    const starts = []; pages.forEach((p, n) => p.forEach(i => { if (i.type === 'scene' && i.number !== null) starts.push(n + 1); }));
    return { pages: pages.length, scenes, cues, starts };
  }, source);
  t.check(`${name}: same scenes`, JSON.stringify(mine.scene.map(s => s.titolo)) === JSON.stringify(app.scenes), JSON.stringify([mine.scene.map(s => s.titolo).filter((s, i) => s !== app.scenes[i]).slice(0, 3), mine.scene.length, app.scenes.length]));
  t.check(`${name}: same speeches, in the same order`, JSON.stringify(mine.battute.map(b => b.chi)) === JSON.stringify(app.cues), mine.battute.length + ' / ' + app.cues.length);
  t.check(`${name}: same pages (${app.pages})`, mine.pagine === app.pages, mine.pagine + ' / ' + app.pages);
  t.check(`${name}: every scene starts on the same page`, JSON.stringify(mine.scene.map(s => Math.floor(s.inizio) + 1)) === JSON.stringify(app.starts), JSON.stringify(mine.scene.map(s => Math.floor(s.inizio) + 1)).slice(0, 200) + ' / ' + JSON.stringify(app.starts).slice(0, 200));
}
// The report, in both languages, and the comparison of two versions.
const one = path.join(folder, 'uno.fountain'), two = path.join(folder, 'due.fountain');
t.check('report in Italian', /## Quadro generale[\s\S]*## Ritmo per quarti[\s\S]*## Tutte le scene/.test(run(one)));
t.check('report in English, comparison', /## Overview[\s\S]*## Every scene[\s\S]*## Comparison/.test(run(two, '--lang', 'en', '--compare', one)));
t.check('a text with no scenes is said so', /non ci sono scene/.test(run(path.join(folder, 'prosa.fountain'))));
// The package: name, description within the limit, every linked file there.
const main = fs.readFileSync(path.join(skill, 'SKILL.md'), 'utf8'), description = /^description: (.+)$/m.exec(main)?.[1] || '';
t.check('SKILL.md: name and description', /^---\nname: scriptoti\n/.test(main) && description.length > 100 && description.length <= 1024 && !/[<>]/.test(description), description.length);
const links = [...main.matchAll(/\]\(([^)#]+)\)/g)].map(m => m[1]).filter(l => !/^https?:/.test(l));
t.check('SKILL.md: every file it names exists', links.length >= 6 && links.every(l => fs.existsSync(path.join(skill, l))), links.filter(l => !fs.existsSync(path.join(skill, l))).join());
const version = await t.page.evaluate(() => document.querySelector('meta[name="scriptoti-version"]').content), titles = await t.page.evaluate(() => window.ScripTotiManual.entries.map(e => e.title));
const manual = fs.readFileSync(path.join(skill, 'references', 'manuale.it.md'), 'utf8');
t.check('the manual in the skill is whole and current', manual.includes(`(${version})`) && titles.every(x => manual.includes('### ' + x + '\n')));
fs.rmSync(folder, { recursive: true, force: true });
t.report(); await t.close();
