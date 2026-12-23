// The manual page: one chapter at a time, index, search, theme and language.
// Without this script every chapter stays visible, one after the other.
(() => {
  'use strict';
  const root = document.documentElement, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const T = JSON.parse($('#m-testi').textContent), english = root.lang === 'en';
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  if (mac) for (const k of $$('kbd[data-k]')) k.textContent = k.dataset.k.replace(/Mod/g, 'Cmd').replace(/Alt/g, 'Option').replace(/Shift/g, english ? 'Shift' : 'Maiusc').replace(/Invio/g, english ? 'Enter' : 'Invio');

  // Opened from ScripToti: the button closes this tab and leaves the writer
  // where they were, instead of opening the document a second time.
  const back = $('#m-app');
  if (window.opener) {
    back.querySelector('.txt').textContent = T.back; back.setAttribute('aria-label', T.back);
    back.onclick = event => { event.preventDefault(); window.close(); setTimeout(() => { location.href = back.href; }, 400); };
  }

  const theme = $('#m-tema');
  theme.onclick = () => { const next = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = next; try { localStorage.setItem('scriptoti-manuale-tema', next); } catch {} };

  const home = $('#m-inizio-manuale'), side = $('.side'), tree = $('#m-albero'), foundBox = $('#m-risultati'), find = $('.find'), chapters = $$('.chapter'), language = $('#m-lingua');
  const languageHref = language.getAttribute('href'), title = document.title;
  let current = null;

  // Installing: the steps for this browser first, the others on request. Where
  // the browser says it is ready, a real button and an arrow to its own icon.
  const agent = navigator.userAgent, ios = /iPhone|iPad/.test(agent) || /Mac/.test(agent) && navigator.maxTouchPoints > 1, phone = ios || /Android/.test(agent);
  const mine = ios ? 'ios' : /Firefox/.test(agent) ? 'other' : /Android/.test(agent) ? 'android' : /Chrome|Chromium|Edg/.test(agent) ? 'chrome' : /Safari/.test(agent) && mac ? 'safari' : 'other';
  const box = $('#m-installa'), ways = box.querySelector('.mine'), rest = box.querySelector('details'), now = $('#m-installa-ora'), tip = $('#m-freccia');
  let installPrompt = null;
  rest.querySelector('ul').append(...[...ways.children].filter(li => li.dataset.way !== mine)); rest.hidden = false;
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) box.hidden = true;
  addEventListener('beforeinstallprompt', event => { event.preventDefault(); installPrompt = event; now.hidden = false; tip.hidden = Boolean(current) || phone; });
  addEventListener('appinstalled', () => { installPrompt = null; now.hidden = tip.hidden = true; box.querySelector('.ways').hidden = true; box.querySelector('.done').hidden = false; });
  now.onclick = async () => { const prompt = installPrompt; if (!prompt) return; installPrompt = null; now.hidden = tip.hidden = true; prompt.prompt(); await prompt.userChoice; };

  function menu(open) { root.classList.toggle('menu', open); $('#m-indice').setAttribute('aria-expanded', String(open)); }
  function mark(id) {
    let link = null;
    for (const a of $$('.side .chap ul a')) { const on = a.hash === '#' + id; if (on) { a.setAttribute('aria-current', 'true'); link = a; } else a.removeAttribute('aria-current'); }
    if (link && !root.classList.contains('menu')) {
      const box = link.getBoundingClientRect(), view = side.getBoundingClientRect();
      if (box.top < view.top + 20 || box.bottom > view.bottom - 20) side.scrollTop += box.top - view.top - view.height / 3;
    }
  }
  function show(chapter) {
    current = chapter;
    home.hidden = Boolean(chapter); tip.hidden = Boolean(chapter) || !installPrompt || phone;
    for (const c of chapters) c.hidden = c !== chapter;
    for (const li of $$('.side .chap')) li.classList.toggle('open', Boolean(chapter) && li.dataset.id === chapter.id);
  }
  function route() {
    let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch {}
    const target = id ? document.getElementById(id) : null, chapter = target?.closest('.chapter') || null;
    show(chapter); menu(false);
    language.href = languageHref + (chapter ? location.hash : '');
    const entry = chapter && target !== chapter ? target : null;
    document.title = chapter ? (entry || chapter).querySelector('h1,h2').textContent + ' · ' + title : title;
    if (entry) entry.scrollIntoView({ block: 'start' }); else scrollTo(0, 0);
    mark(entry ? entry.id : '');
  }
  addEventListener('hashchange', route);
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href^="#"]');
    // The same link again changes no address, but must still lead there.
    if (a && a.hash === location.hash && !a.classList.contains('skip')) { event.preventDefault(); route(); }
    else if (a && a.getAttribute('href') === '#') { event.preventDefault(); if (location.hash) location.hash = ''; else route(); }
  });

  // The entry being read is the one marked in the index.
  let frame = 0;
  addEventListener('scroll', () => {
    if (frame || !current) return;
    frame = requestAnimationFrame(() => {
      frame = 0; if (!current || current.hidden) return;
      const list = [...current.querySelectorAll('article')], end = innerHeight + scrollY >= document.body.scrollHeight - 4;
      let on = null; for (const a of list) if (a.getBoundingClientRect().top < 150) on = a;
      const marked = $('.side [aria-current]')?.hash.slice(1);
      // At the bottom of a chapter a short last entry cannot reach the top.
      if (end && marked && list.findIndex(a => a.id === marked) > list.indexOf(on)) return;
      if ((on?.id || '') !== (marked || '')) mark(on ? on.id : '');
    });
  }, { passive: true });

  // Search: the same engine as «Chiedi a ScripToti», plus words not yet finished.
  // The results take the place of the index, on every screen.
  const Search = window.DraftHelpSearch, index = Search.index(T.entries), fold = s => Search.fold(s).toLowerCase(), chapterOf = new Map(T.sections.map(s => [s.id, s.title]));
  function results() {
    const query = find.value.trim(), q = fold(query), list = new Map();
    foundBox.hidden = !query; tree.hidden = Boolean(query);
    if (!query) return;
    for (const e of T.entries) if (fold(e.title).includes(q)) list.set(e.id, e);
    for (const r of Search.search(index, query, 12)) if (r.coverage >= 0.2) list.set(r.entry.id, r.entry);
    if (q.length > 2) for (const e of T.entries) if (list.size < 12 && fold(e.keys + ' ' + e.short).includes(q)) list.set(e.id, e);
    foundBox.querySelector('.none').hidden = list.size > 0;
    foundBox.querySelector('ul').replaceChildren(...[...list.values()].slice(0, 12).map(e => {
      const li = document.createElement('li'), a = document.createElement('a'), s = document.createElement('small');
      a.href = '#' + e.id; s.textContent = chapterOf.get(e.section); a.append(e.title, s); li.append(a); return li;
    }));
    side.scrollTop = 0;
  }
  find.oninput = results;
  find.onkeydown = event => {
    const links = foundBox.hidden ? [] : [...foundBox.querySelectorAll('a')];
    if (event.key === 'Enter' && links[0]) { event.preventDefault(); links[0].click(); }
    else if (event.key === 'ArrowDown' && links[0]) { event.preventDefault(); links[0].focus(); }
    else if (event.key === 'Escape' && find.value) { event.stopPropagation(); event.preventDefault(); find.value = ''; results(); }
  };
  foundBox.onkeydown = event => {
    if (!/^Arrow(Up|Down)$/.test(event.key)) return;
    const links = [find, ...foundBox.querySelectorAll('a')], at = links.indexOf(document.activeElement);
    event.preventDefault(); links[Math.max(0, Math.min(links.length - 1, at + (event.key === 'ArrowDown' ? 1 : -1)))].focus();
  };
  const searchNow = () => { if (getComputedStyle($('#m-cerca')).display !== 'none') menu(true); find.focus(); find.select(); };
  $('#m-cerca').onclick = searchNow;
  addEventListener('keydown', event => {
    if (event.key === 'Escape') menu(false);
    else if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input')) { event.preventDefault(); searchNow(); }
  });
  $('#m-indice').onclick = () => menu(!root.classList.contains('menu'));
  $('.shade').onclick = () => menu(false);
  route();
})();
