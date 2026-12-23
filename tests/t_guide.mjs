// «Chiedi a ScripToti»: the professional guide in both languages, and an honest
// «non lo so» when the guide does not cover the question.
import { open } from './lib.mjs';
// [language, question, accepted entries]; "?" = "I don't know".
const CASES = [
  ["it", "Come scrivo una telefonata tra due personaggi in due luoghi diversi?", "g-telefonata"],
  ["it", "Come si usa INTERCUT?", "g-telefonata"],
  ["it", "Come scrivo un messaggio di testo sul cellulare?", "g-messaggi"],
  ["it", "Come scrivo una chat o una email sullo schermo?", "g-messaggi"],
  ["it", "Come si scrive un montaggio?", "g-montaggio"],
  ["it", "Differenza tra montage e series of shots", "g-montaggio"],
  ["it", "Come scrivo un flashback?", "g-flashback"],
  ["it", "Come scrivo una sequenza di sogno?", "g-sogno"],
  ["it", "Come scrivo un dialogo in lingua straniera con i sottotitoli?", "g-sottotitoli"],
  ["it", "Come metto una scritta in sovrimpressione?", "g-scritte"],
  ["it", "Quando si usa CONTINUOUS?", "g-continuous"],
  ["it", "Come indico che è lo stesso momento?", "g-continuous"],
  ["it", "Che differenza c'è tra sceneggiatura americana e italiana?", "g-usa-mondo|g-due-colonne"],
  ["it", "Cos'è il formato all'italiana a due colonne?", "g-due-colonne"],
  ["it", "Perché Courier 12?", "g-courier"],
  ["it", "Una pagina vale davvero un minuto?", "g-minuto"],
  ["it", "Quante pagine deve avere una sceneggiatura?", "g-lunghezza"],
  ["it", "Devo numerare le scene nella prima stesura?", "g-numeri"],
  ["it", "Cos'è uno spec script?", "g-spec"],
  ["it", "Cos'è uno shooting script?", "g-spec"],
  ["it", "Colori delle pagine di revisione", "g-colori"],
  ["it", "Che cosa vuol dire OMITTED?", "g-omitted"],
  ["it", "Come presento un personaggio la prima volta?", "g-presentare"],
  ["it", "Quando si scrive in maiuscolo nell'azione?", "g-maiuscole"],
  ["it", "Posso scrivere i movimenti di macchina?", "g-macchina"],
  ["it", "Come scrivo una soggettiva POV?", "g-pov"],
  ["it", "Come scrivo i suoni?", "g-suoni"],
  ["it", "Come scrivo una canzone o la musica?", "g-suoni"],
  ["it", "Come scrivo una scena in auto INT/EXT?", "g-auto"],
  ["it", "Come formatto una serie TV con atti e teaser?", "g-serie"],
  ["it", "Come scrivo una sitcom multicamera?", "g-sitcom"],
  ["it", "Come scrivo un cartone animato?", "g-animazione"],
  ["it", "Cos'è il soggetto e cos'è il trattamento?", "g-soggetto"],
  ["it", "Cos'è un logline?", "g-logline"],
  ["it", "Quanto deve essere lungo un paragrafo di azione?", "g-azione-lunga"],
  ["it", "Quante parentetiche posso usare?", "g-parentetiche"],
  ["it", "Differenza tra O.S. e O.C.", "estensioni"],
  ["it", "Differenza tra V.O. e fuori campo", "estensioni"],
  ["it", "Come cambia il nome di un personaggio da giovane a vecchio?", "g-eta"],
  ["it", "Come scrivo una folla che parla?", "g-folla"],
  ["it", "Come scrivo una scena senza dialoghi?", "g-silenzio"],
  ["it", "Come si scrive il titolo di testa e i credits?", "g-titoli"],
  ["it", "Formato A4 o Letter?", "g-courier"],
  ["it", "Come si scrive per un bando del Ministero?", "g-bando"],
  ["it", "Come scrivevano le sceneggiature negli anni 30?", "g-storia"],
  ["it", "Cosa vuol dire MOS?", "g-mos"],
  ["it", "Cosa significa beat?", "g-beat"],
  ["it", "Come deposito la sceneggiatura in SIAE?", "g-siae"],
  ["it", "Come rendo più tesa una scena?", "g-tensione"],
  ["it", "quanto dura il mio film se ho 87 pagine", "g-minuto|g-lunghezza"],
  ["it", "il mio copione è di 140 pagine, è troppo?", "g-lunghezza"],
  ["it", "posso usare chatgpt per i dialoghi?", "g-ia"],
  ["it", "in francia come si fa?", "g-francia"],
  ["it", "copione per la bbc", "g-regno-unito"],
  ["it", "come divido una pagina in ottavi", "g-spoglio"],
  ["it", "bibbia della serie", "g-bibbia"],
  ["it", "scritto da o sceneggiatura di?", "g-crediti"],
  ["it", "inseguimento in macchina", "g-scene-azione|g-auto"],
  ["it", "finale a sorpresa", "g-tensione"],
  ["it", "cos'è il sottotesto", "g-dialogo"],
  ["it", "tre atti", "g-struttura"],
  ["it", "come condivido un documento?", "condividere"],
  ["it", "dove va la parentetica?", "parentetica|g-parentetiche"],
  ["it", "come scrivo STACCO SU?", "transizioni|g-transizioni-uso"],
  ["it", "differenza tra V.O. e O.S.", "estensioni"],
  ["it", "come esporto in pdf", "pdf"],
  ["it", "come salvo su google drive", "google-drive"],
  ["it", "come metto il grassetto", "enfasi"],
  ["it", "il led è rosso", "led|p-condivisione"],
  ["it", "come blocco le pagine", "blocco"],
  ["it", "come cambio il nome di un personaggio", "rinomina"],
  ["it", "come installo l'app sul telefono", "installare|telefono"],
  ["it", "come aggiungo un commento", "commenti"],
  ["it", "qual è la capitale della Francia?", "?"],
  ["it", "ricetta della carbonara", "?"],
  ["it", "che tempo fa domani", "?"],
  ["it", "chi ha vinto l'oscar per la sceneggiatura nel 2025?", "?"],
  ["it", "quanto guadagna uno sceneggiatore?", "?"],
  ["it", "come trovo un agente?", "g-agente"],
  ["it", "quale obiettivo uso per un primo piano?", "?|g-macchina"],
  ["it", "come si monta un drone sul set", "?"],
  ["it", "qual è il miglior film di Fellini?", "?"],
  ["it", "come cucino il riso", "?"],
  ["it", "mi scrivi una scena d'amore?", "?"],
  ["it", "come si illumina una stanza di notte", "?"],
  ["it", "quanto costa una cinepresa", "?"],
  ["it", "come investo in borsa", "?"],
  ["it", "come aggiusto la lavatrice", "?"],
  ["it", "come iscrivo mio figlio a scuola", "?"],
  ["it", "asdf qwerty", "?"],
  ["it", "posso usare l'intelligenza artificiale", "g-ia"],
  ["it", "posso usare l'ia per scrivere", "g-ia"],
  ["it", "ai personaggi serve un cognome?", "?|personaggio|g-presentare"],
  ["it", "come vendo il mio copione", "g-agente"],
  ["it", "numero di telefono dell'idraulico", "?"],
  ["it", "come faccio un backup", "salvare"],
  ["it", "come annullo l'ultima modifica", "?|scorciatoie"],
  ["it", "non riconosce il personaggio", "p-personaggio"],
  ["it", "margini della pagina", "margini"],
  ["it", "come scrivo un corto", "g-corto"],
  ["it", "intervista nel documentario", "g-documentario"],
  ["en", "How do I write a phone call?", "g-telefonata"],
  ["en", "How do I format text messages?", "g-messaggi"],
  ["en", "how to write a montage", "g-montaggio"],
  ["en", "flashback format", "g-flashback"],
  ["en", "how do I write a dream sequence", "g-sogno"],
  ["en", "subtitles for foreign dialogue", "g-sottotitoli"],
  ["en", "when do I use CONTINUOUS", "g-continuous"],
  ["en", "what does MOS mean", "g-mos"],
  ["en", "what is a beat", "g-beat"],
  ["en", "is one page one minute", "g-minuto"],
  ["en", "how many pages should my script be", "g-lunghezza"],
  ["en", "should I number scenes", "g-numeri"],
  ["en", "what is a shooting script", "g-spec"],
  ["en", "order of the revision colors", "g-colori"],
  ["en", "how do I introduce a character", "g-presentare"],
  ["en", "can I write camera movements", "g-macchina"],
  ["en", "how do I write a cartoon", "g-animazione"],
  ["en", "multicam sitcom format", "g-sitcom"],
  ["en", "what is a treatment", "g-soggetto"],
  ["en", "how do I write a logline", "g-logline"],
  ["en", "how to protect my screenplay", "g-siae"],
  ["en", "can I use AI", "g-ia"],
  ["en", "difference between American and European scripts", "g-usa-mondo"],
  ["en", "who wrote scripts in the 1930s and how", "g-storia"],
  ["en", "how do I write a fight", "g-scene-azione"],
  ["en", "how do I share a document", "condividere"],
  ["en", "what is the difference between V.O. and O.S.", "estensioni"],
  ["en", "how do I export a PDF", "pdf"],
  ["en", "crowd talking", "g-folla"],
  ["en", "radio play", "g-radio"],
  ["en", "what is the capital of France", "?"],
  ["en", "best pasta recipe", "?"],
  ["en", "how much do screenwriters earn", "?"],
  ["en", "who won the oscar last year", "?"],
  ["en", "which lens for a close up", "?|g-macchina"],
  ["en", "how do I fix my car engine", "?"],
  ["en", "will it rain tomorrow", "?"],
  ["en", "how do I find an agent", "g-agente"],
  ["en", "write me a love scene", "?"]
];
for (const lang of ['it', 'en']) {
  const t = await open({ locale: lang === 'it' ? 'it-IT' : 'en-US' }), { page } = t;
  await page.waitForFunction(() => window.DraftHelp && window.ScripTotiManual);

  const mine = CASES.filter(c => c[0] === lang);
  const got = await page.evaluate(list => {
    const S = window.DraftHelpSearch, index = S.index(window.ScripTotiManual.entries);
    return list.map(q => { const f = S.search(index, q, 3); return S.sure(f) ? f[0].entry.id : '?'; });
  }, mine.map(c => c[1]));
  mine.forEach(([, q, want], i) => t.check(`${lang}: ${q}`, want.split('|').includes(got[i]), `voluto ${want}, avuto ${got[i]}`));

  // Every question written inside an entry finds that entry, or one that shares it.
  const own = await page.evaluate(() => {
    const S = window.DraftHelpSearch, M = window.ScripTotiManual, index = S.index(M.entries), lost = [];
    for (const e of M.entries) for (const q of e.q || []) { const f = S.search(index, q, 3); if (!S.sure(f) || !f.some(r => r.entry.id === e.id)) lost.push(e.id + ': ' + q); }
    return lost;
  });
  t.check(`${lang}: the questions listed in the manual are answered`, !own.length, own.join(' | '));

  // Structure: sections, examples read as the guide says, references to real titles.
  const facts = await page.evaluate(() => {
    const M = window.ScripTotiManual, titles = new Set(M.entries.map(e => e.title)), sections = new Set(M.sections.map(s => s.id));
    const broken = [], names = [], headings = [];
    for (const e of M.entries) {
      if (!sections.has(e.section)) broken.push('section ' + e.id);
      if (!e.id.startsWith('g-')) continue;
      for (const p of [e.short, ...e.body]) {
        for (const m of p.matchAll(document.documentElement.lang === 'it' ? /[Vv]edi «([^»]+)»/g : /[Ss]ee “([^”]+)”/g)) if (!titles.has(m[1].replace(/[.,]$/, ''))) broken.push(e.id + ' → ' + m[1]);
        if (!p.startsWith('> ')) continue;
        if (p.split('\n').some(l => l.replace(/^> ?/, '').includes('|') && l.length > 36)) broken.push('too wide ' + e.id);
        const source = p.split('\n').map(l => l.replace(/^> ?/, '')).join('\n'), parsed = DraftEngine.parse(source), list = parsed.elements || parsed;
        for (const x of list) for (const s of x.type === 'dual' ? [x.left, x.right] : x.type === 'speech' ? [x] : []) names.push(s?.name ?? s?.character ?? s?.cue ?? '');
        const wanted = source.split('\n').filter(l => /^(?:INT|EST|EXT)\b/.test(l)).length, found = list.filter(x => x.type === 'scene' && /^(?:INT|EST|EXT)\b/.test(x.text)).length;
        if (wanted !== found) headings.push(e.id + ' ' + found + '/' + wanted);
      }
    }
    return { broken, names: names.map(n => typeof n === 'string' ? n : n?.text || ''), headings, count: M.entries.filter(e => e.id.startsWith('g-')).length };
  });
  t.check(`${lang}: sections and references exist`, !facts.broken.length, facts.broken.join(' | '));
  t.check(`${lang}: the headings in the examples are headings`, !facts.headings.length, facts.headings.join(' | '));
  t.check(`${lang}: no technical line in the examples becomes a character`, !facts.names.some(n => /INTERCUT|MONTA|FINE|END|BEGIN|INIZIO|SCHERMO|SPLIT|TITLE|TITOLI|INSERT|ATMOS|FX|POV|BACK TO/i.test(n)), facts.names.join(', '));
  t.check(`${lang}: the guide has all its entries`, facts.count >= 58, facts.count);

  // The chat: a sure answer, an honest one, the closest entries as buttons.
  const log = page.locator('.help-chat-log'), ask = async q => { await page.fill('.help-chat-input', q); await page.press('.help-chat-input', 'Enter'); };
  await page.evaluate(() => window.DraftHelp.openChat());
  await page.locator('.help-chip', { hasText: lang === 'it' ? 'Come scrivo una telefonata?' : 'How do I write a phone call?' }).click();
  t.check(`${lang}: a suggested question gets its answer`, /INTERCUT/.test(await log.innerText()), (await log.innerText()).slice(-300));
  await ask(lang === 'it' ? 'ricetta della carbonara' : 'best pasta recipe');
  t.check(`${lang}: it says it does not know`, (lang === 'it' ? /Non lo so/ : /I don’t know: the guide/).test(await log.innerText()), (await log.innerText()).slice(-300));
  await ask('qwerty zxcvbn');
  const topic = log.locator('.help-chip', { hasText: lang === 'it' ? 'Guida: formati, storia e Paesi' : 'Guide: formats, history and countries' }).last();
  await topic.click();
  const seen = await page.evaluate(() => { const h = document.querySelector('[data-section="mondo"]'), p = h?.closest('.help-panel')?.getBoundingClientRect(), b = h?.getBoundingClientRect(); return Boolean(b && b.top >= p.top && b.bottom <= p.bottom); });
  t.check(`${lang}: a topic opens the manual at its section`, seen);
  if (process.env.SHOT) { await page.screenshot({ path: `${process.env.SHOT}/guide-${lang}.png` }); await page.evaluate(() => window.DraftHelp.openPanel('manual', 'g-telefonata')); await page.screenshot({ path: `${process.env.SHOT}/guide-entry-${lang}.png` }); }
  await page.setViewportSize({ width: 800, height: 900 });
  await page.evaluate(() => { window.DraftHelp.openChat(); window.DraftHelp.answer('INTERCUT'); });
  await log.locator('.help-chip', { hasText: lang === 'it' ? 'Leggi tutto nel manuale' : /Read .*manual/i }).last().click();
  t.check(`${lang}: on a narrow screen the chat leaves room for the entry`, await page.locator('.help-chat').isHidden() && /INTERCUT/.test(await page.locator('.help-title').innerText()));
  t.check(`${lang}: no page errors`, !t.errors.length, JSON.stringify(t.errors));
  t.report(); await t.close();
}
