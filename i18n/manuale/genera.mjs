// Builds the manual as a site of its own (public/manuale/, public/manuale/en/)
// and as plain text for the «scriptoti» skill (skill/scriptoti/references/).
// The only source is the manual inside public/index.html with its translations,
// so the program, the site and the skill always say the same things.
// It runs by itself inside  node i18n/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url)), top = path.join(here, '..', '..');
const SITE = 'https://scriptoti.salvatorefrisina.com/manuale/';
const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const GUIDE = new Set(['prassi', 'documenti', 'mondo']);
const WORDS = {
  it: { name: 'Manuale', title: 'Manuale di ScripToti', lead: 'Come si usa ScripToti e come si scrive una sceneggiatura: regole, abitudini, eccezioni ed esempi.', open: 'Apri ScripToti', back: 'Torna a ScripToti', index: 'Indice', search: 'Cerca', find: 'Cerca nel manuale', skip: 'Vai al testo', theme: 'Tema chiaro o scuro', themeShort: 'Tema', other: 'English', otherLang: 'en',
    use: 'Usare ScripToti', useLead: 'Il programma, dai primi passi al PDF.', guide: 'Guida alla sceneggiatura', guideLead: 'La prassi professionale, in Italia e negli altri Paesi.', none: 'Nessuna voce trovata. Prova con altre parole.', results: 'Risultati', previous: 'Capitolo precedente', next: 'Capitolo successivo', version: 'Versione', first: 'Inizia da qui',
    quick: [['legenda', 'Legenda Fountain'], ['scorciatoie', 'Scorciatoie da tastiera'], ['cap-problemi', 'Problemi frequenti'], ['g-lunghezza', '']], head: ['Che cosa', 'Come si scrive', 'Esempio'], license: 'Il manuale funziona anche senza internet, se hai già aperto ScripToti su questo dispositivo.' },
  en: { name: 'Manual', title: 'ScripToti manual', lead: 'How to use ScripToti and how to write a screenplay: rules, habits, exceptions and examples.', open: 'Open ScripToti', back: 'Back to ScripToti', index: 'Contents', search: 'Search', find: 'Search the manual', skip: 'Skip to the text', theme: 'Light or dark theme', themeShort: 'Theme', other: 'Italiano', otherLang: 'it',
    use: 'Using ScripToti', useLead: 'The program, from the first steps to the PDF.', guide: 'Guide to screenwriting', guideLead: 'Professional practice, in Italy and elsewhere.', none: 'No entry found. Try other words.', results: 'Results', previous: 'Previous chapter', next: 'Next chapter', version: 'Version', first: 'Start here',
    quick: [['legenda', 'Fountain guide'], ['scorciatoie', 'Keyboard shortcuts'], ['cap-problemi', 'Common problems'], ['g-lunghezza', '']], head: ['What', 'How to write it', 'Example'], license: 'The manual also works offline, once you have opened ScripToti on this device.' }
};
// How to install ScripToti, by browser: [device, name, step, drawing of the button to press].
const ICON = {
  monitor: '<path d="M21 12v5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17V6.5A1.5 1.5 0 0 1 4.5 5H12M8 21.5h8M17 3v8m-3.2-3.2L17 11l3.2-3.2"/>',
  share: '<path d="M8 9.5H5.5v11h13v-11H16M12 14.5V3M8.5 6.5L12 3l3.5 3.5"/>',
  dots: '<path d="M12 5.2v.1M12 12v.1M12 18.7v.1" stroke-width="3"/>'
};
const INSTALL = {
  it: { title: 'Installa ScripToti', text: 'ScripToti è un’app web: si installa dal browser in due clic, senza passare da un negozio di app. Avrà la sua icona e la sua finestra, e potrai scrivere anche senza internet. Per condividere e per Google Drive serve la rete.', now: 'Installa ora', tip: 'Per installare ScripToti clicca l’icona qui sopra, nella barra degli indirizzi', here: 'qui', done: 'ScripToti è installata. La trovi tra le tue app: aprila da lì.', others: 'Su un altro dispositivo', more: 'Tutto sull’installazione',
    ways: [['chrome', 'Chrome o Edge, su computer', 'Clicca l’icona di installazione in fondo alla barra degli indirizzi, poi **Installa**.', 'monitor'], ['safari', 'Safari, su Mac', 'Clicca **Condividi** in alto a destra, poi **Aggiungi al Dock**. Serve macOS Sonoma o successivo.', 'share'], ['ios', 'iPhone e iPad', 'Tocca **Condividi**, poi **Aggiungi alla schermata Home**. Se non vedi Condividi, è nel menu con i puntini.', 'share'], ['android', 'Android', 'In Chrome tocca il menu con i tre puntini, poi **Installa app** o **Aggiungi a schermata Home**.', 'dots'], ['other', 'Firefox e altri browser', 'Apri questa pagina in Chrome, Edge o Safari e segui i passaggi di quel browser.', '']] },
  en: { title: 'Install ScripToti', text: 'ScripToti is a web app: you install it from the browser in two clicks, with no app store. It gets its own icon and window, and you can write without internet. Sharing and Google Drive need a connection.', now: 'Install now', tip: 'To install ScripToti, click the icon up here, in the address bar', here: 'here', done: 'ScripToti is installed. You will find it among your apps: open it from there.', others: 'On another device', more: 'All about installing',
    ways: [['chrome', 'Chrome or Edge, on a computer', 'Click the install icon at the end of the address bar, then **Install**.', 'monitor'], ['safari', 'Safari, on a Mac', 'Click **Share** at the top right, then **Add to Dock**. It needs macOS Sonoma or later.', 'share'], ['ios', 'iPhone and iPad', 'Tap **Share**, then **Add to Home Screen**. If you don’t see Share, it is in the menu with the dots.', 'share'], ['android', 'Android', 'In Chrome, tap the menu with the three dots, then **Install app** or **Add to Home screen**.', 'dots'], ['other', 'Firefox and other browsers', 'Open this page in Chrome, Edge or Safari and follow the steps for that browser.', '']] }
};
const icon = name => `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name]}</svg>`;
function install(lang) {
  const I = INSTALL[lang];
  const drawing = name => name ? `<div class="drawing" aria-hidden="true"><div class="bar"><span>scriptoti.salvatorefrisina.com</span><b>${icon(name)}</b></div><div class="point"><em>${I.here}</em><svg viewBox="0 0 60 44" width="60" height="44" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 38C26 40 44 30 46 6M37 14l9-9 8 10"/></svg></div></div>` : '';
  const way = ([id, name, step, art]) => `<li data-way="${id}"><h3>${name}</h3>${drawing(art)}<p>${inline(step, lang, new Map())}</p></li>`;
  return `<section class="install" id="m-installa"><h2>${I.title}</h2><p>${I.text}</p><button type="button" id="m-installa-ora" hidden>${I.now}</button><p class="done" hidden>${I.done}</p>
<div class="ways"><ul class="mine">${I.ways.map(way).join('')}</ul><details hidden><summary>${I.others}</summary><ul></ul></details></div><p class="all"><a href="#installare">${I.more}</a></p></section>`;
}
const script = (html, mark) => { const at = html.indexOf(mark); if (at < 0) throw new Error('Manca in index.html: ' + mark); return html.slice(html.lastIndexOf('<script>', at) + 8, html.indexOf('</script>', at)); };

// The manual in both languages, read from the program itself.
export function read(html, english) {
  const box = { addEventListener() {} }; box.globalThis = box;
  vm.runInNewContext(script(html, 'ScripToti user manual'), box);
  const it = JSON.parse(JSON.stringify(box.ScripTotiManual));
  return { it, en: { sections: it.sections.map(s => ({ ...s, title: english.sections[s.id] || s.title })), entries: it.entries.map(e => ({ ...e, ...(english.manual[e.id] || {}) })) } };
}

function inline(text, lang, titles) {
  return text.split(/(`[^`]+`|\[\[[^\]]+\]\]|\*\*[^*]+\*\*|«[^»]+»|“[^”]+”)/).map(t => {
    if (t.startsWith('`')) return `<code>${esc(t.slice(1, -1))}</code>`;
    if (t.startsWith('[[')) { const k = t.slice(2, -2); return `<kbd data-k="${esc(k)}">${esc(keys(k, lang))}</kbd>`; }
    if (t.startsWith('**')) return `<strong>${inline(t.slice(2, -2), lang, titles)}</strong>`;
    const quoted = /^[«“](.+)[»”]$/.exec(t), id = quoted && titles.get(quoted[1].replace(/[.,]$/, ''));
    return id ? `${t[0]}<a href="#${id}">${esc(quoted[1])}</a>${t.at(-1)}` : quoted ? t[0] + inline(quoted[1], lang, titles) + t.at(-1) : esc(t);
  }).join('');
}
const keys = (k, lang) => k.replace(/Mod/g, 'Ctrl').replace(/Shift/g, lang === 'en' ? 'Shift' : 'Maiusc').replace(/Invio/g, lang === 'en' ? 'Enter' : 'Invio');
function blocks(entry, lang, titles) {
  if (entry.id === 'legenda') return legend(entry, lang, titles);
  let out = '', open = '';
  const close = () => { if (open) out += open === 'ul' ? '</ul>' : '</pre>'; open = ''; };
  for (const b of entry.body) {
    if (b.startsWith('- ')) { if (open !== 'ul') { close(); out += '<ul>'; open = 'ul'; } out += `<li>${inline(b.slice(2), lang, titles)}</li>`; continue; }
    if (b.startsWith('> ')) { const text = esc(b.split('\n').map(l => l.replace(/^> ?/, '')).join('\n')); if (open === 'pre') out += '\n' + text; else { close(); out += '<pre>' + text; open = 'pre'; } continue; }
    close(); out += b.startsWith('## ') ? `<h3>${inline(b.slice(3), lang, titles)}</h3>` : `<p>${inline(b, lang, titles)}</p>`;
  }
  close(); return out;
}
// The legend is a list in the program («name: how → example») and a table here.
function legend(entry, lang, titles) {
  const row = /^- \*\*(.+?)\*\*: (.+) → `(.+)`$/, rows = entry.body.map(b => row.exec(b)).filter(Boolean), rest = entry.body.filter(b => !row.test(b));
  return `<table class="legend"><tbody>${rows.map(r => `<tr><th scope="row">${esc(r[1])}</th><td>${inline(r[2], lang, titles)}</td><td><code>${esc(r[3])}</code></td></tr>`).join('')}</tbody></table>` + rest.map(b => `<p>${inline(b, lang, titles)}</p>`).join('');
}

export function page(html, manual, lang, version) {
  const W = WORDS[lang], root = lang === 'it' ? '../' : '../../', titles = new Map(manual.entries.map(e => [e.title, e.id]));
  const of = id => manual.entries.filter(e => e.section === id), clean = s => s.title.replace(/^(?:Guida|Guide): (.)/, (_, c) => c.toUpperCase());
  const parts = [[W.use, W.useLead, manual.sections.filter(s => !GUIDE.has(s.id))], [W.guide, W.guideLead, manual.sections.filter(s => GUIDE.has(s.id))]];
  const order = parts.flatMap(p => p[2]);
  const fonts = [...html.matchAll(/@font-face\s*\{[^}]*\}/g)].map(m => m[0]).filter(f => /"Figtree"/.test(f) || /"Courier Prime"; font-style:normal; font-weight:400/.test(f));
  if (fonts.length !== 2) throw new Error('Caratteri del manuale non trovati in index.html');
  const css = fonts.join('\n').replace(/font-display:block/g, 'font-display:swap') + '\n' + fs.readFileSync(path.join(here, 'pagina.css'), 'utf8');
  const data = { back: W.back, sections: manual.sections.map(s => ({ id: s.id, title: clean(s) })), entries: manual.entries.map(({ id, section, title, keys, q, short, body }) => ({ id, section, title, keys, q, short, body })) };
  const turn = (s, label, side) => s ? `<a href="#cap-${s.id}"${side}><small>${label}</small>${esc(clean(s))}</a>` : '';
  const chapter = (s, i) => `<section class="chapter" id="cap-${s.id}">
<h1>${esc(clean(s))}</h1>
${of(s.id).map(e => `<article id="${e.id}"><h2><a href="#${e.id}">${esc(e.title)}</a></h2>
<p class="short">${inline(e.short, lang, titles)}</p>
${blocks(e, lang, titles)}</article>`).join('\n')}
<nav class="turn" aria-label="${W.index}">${turn(order[i - 1], W.previous, '')}${turn(order[i + 1], W.next, ' rel="next"')}</nav>
</section>`;
  const other = lang === 'it' ? 'en/' : '../';
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<!-- Generated by i18n/build.mjs from the manual in index.html: do not edit by hand. -->
<meta name="scriptoti-manual-version" content="${version}">
<title>${W.title}</title>
<meta name="description" content="${esc(W.lead)}">
<link rel="canonical" href="${SITE}${lang === 'en' ? 'en/' : ''}">
<link rel="alternate" hreflang="it" href="${SITE}"><link rel="alternate" hreflang="en" href="${SITE}en/">
<link rel="manifest" href="${root}manifest.webmanifest">
<link rel="icon" href="${root}icon-s2-32.png"><link rel="apple-touch-icon" href="${root}icon-s2-180.png"><meta name="apple-mobile-web-app-title" content="ScripToti">
<script>(() => { const r = document.documentElement; r.classList.add('js'); let t = null; try { t = localStorage.getItem('scriptoti-manuale-tema') || JSON.parse(localStorage.getItem('draft-options') || '{}').theme; } catch {} r.dataset.theme = t === 'dark' || t === 'light' ? t : matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light'; })();</script>
<style>
${css}</style>
</head>
<body>
<a class="skip" href="#m-testo">${W.skip}</a>
<p class="tip" id="m-freccia" hidden>${INSTALL[lang].tip}<svg viewBox="0 0 60 44" width="46" height="34" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 38C26 40 44 30 46 6M37 14l9-9 8 10"/></svg></p>
<header class="top">
<button type="button" id="m-indice" class="narrow" aria-expanded="false" aria-controls="m-lato">${W.index}</button>
<a class="home" href="#"><img src="${root}icon-s2-mark.png" alt="" width="28" height="28"><b>ScripToti</b> <span>${W.name}</span></a>
<button type="button" id="m-cerca" class="narrow">${W.search}</button>
<a class="act" id="m-lingua" href="${other}" hreflang="${W.otherLang}" lang="${W.otherLang}"><span class="long">${W.other}</span><span class="abbr">${W.otherLang.toUpperCase()}</span></a>
<button type="button" id="m-tema" aria-label="${W.theme}" title="${W.theme}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg></button>
<a class="act" id="m-app" href="${root}" aria-label="${W.open}"><span class="txt long">${W.open}</span><span class="abbr" aria-hidden="true">←</span></a>
</header>
<div class="shell">
<nav class="side" id="m-lato" aria-label="${W.index}">
<input class="find" type="search" placeholder="${W.find}" aria-label="${W.find}" autocomplete="off">
<div class="found" id="m-risultati" role="region" aria-label="${W.results}" hidden><ul></ul><p class="none" hidden>${W.none}</p></div>
<div id="m-albero">
${parts.map(([name, , list]) => `<h2>${name}</h2>
<ul>${list.map(s => `<li class="chap" data-id="cap-${s.id}"><a href="#cap-${s.id}">${esc(clean(s))}</a><ul>${of(s.id).map(e => `<li><a href="#${e.id}">${esc(e.title)}</a></li>`).join('')}</ul></li>`).join('\n')}</ul>`).join('\n')}
</div>
</nav>
<div class="shade"></div>
<main id="m-testo">
<section id="m-inizio-manuale">
<h1>${W.title}</h1>
<p class="lead">${W.lead}</p>
${install(lang)}
<ul class="quick">${W.quick.map(([id, label]) => `<li><a href="#${id}">${esc(label || manual.entries.find(e => e.id === id).title)}</a></li>`).join('')}</ul>
<div class="parts">${parts.map(([name, lead, list]) => `<div><h2>${name}</h2><p>${lead}</p><ul>${list.map(s => `<li><a href="#cap-${s.id}">${esc(clean(s))} <small>${of(s.id).length}</small></a></li>`).join('')}</ul></div>`).join('')}</div>
<p class="foot">${W.license}<br>${W.version} ${version}</p>
</section>
${order.map(chapter).join('\n')}
</main>
</div>
<script type="application/json" id="m-testi">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<script>${script(html, 'Question answering over the manual')}</script>
<script>
${fs.readFileSync(path.join(here, 'pagina.js'), 'utf8')}</script>
</body>
</html>
`;
}

// Plain Markdown, for the skill: the whole manual in one file per language.
export function markdown(manual, lang, version) {
  const text = s => s.replace(/`[^`]+`|\[\[([^\]]+)\]\]/g, (all, key) => key || all);
  const block = b => b.startsWith('> ') ? '```fountain\n' + b.split('\n').map(l => l.replace(/^> ?/, '')).join('\n') + '\n```' : b.startsWith('## ') ? '**' + text(b.slice(3)) + '**' : text(b);
  return `# ${WORDS[lang].title} (${version})\n\n${lang === 'it' ? 'Generato dal manuale del programma: non modificare a mano. In «Mod» leggi Cmd su Mac, Ctrl altrove.' : 'Generated from the manual in the program: do not edit by hand. Read “Mod” as Cmd on a Mac, Ctrl elsewhere.'}\n\n` +
    manual.sections.map(s => `## ${s.title}\n\n` + manual.entries.filter(e => e.section === s.id).map(e => `### ${e.title}\n\n${text(e.short)}\n\n${e.body.map(block).join('\n\n').replace(/^(- .*)\n\n(?=- )/gm, '$1\n')}\n`).join('\n')).join('\n');
}

// Every generated file, as [path, content].
export function files(html, english) {
  const manual = read(html, english), version = /name="scriptoti-version" content="([^"]+)"/.exec(html)[1], out = [];
  for (const lang of ['it', 'en']) {
    out.push([path.join(top, 'public', 'manuale', lang === 'en' ? 'en/index.html' : 'index.html'), page(html, manual[lang], lang, version)]);
    out.push([path.join(top, 'skill', 'scriptoti', 'references', `manuale.${lang}.md`), markdown(manual[lang], lang, version)]);
  }
  return out;
}
