// Compare the editing latency using the same inputs and relay on either version.
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createHash } from 'node:crypto';
import { once } from 'node:events';
import { chromium } from 'playwright-core';
import { CHROME, CHROME_ARGS, PHP } from './lib.mjs';
import { startRelay } from './relay.mjs';

const baseline = process.env.SCRIPTOTI_TEST_BASELINE === '1';
const errors = [];
const original = '!Il cielo sopra il porto.\n';
let browser;
const button = (page, label) => page.locator('dialog[open]').getByRole('button', { name: label, exact: true });
const source = page => page.evaluate(() => DraftEditor.state().source);
const synced = (page, expected) => page.waitForFunction(text => window.DraftSafe?.shared?.joined && DraftEditor.state().source === text, expected);
const isPull = url => url.searchParams.get('action') === 'pull';

async function person(relay, name) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'it-IT', serviceWorkers: 'block' });
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(relay.url).origin });
  await context.addInitScript(name => localStorage.setItem('scriptoti-share-name', name), name);
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(String(error)));
  return page;
}
async function share(relay, author) {
  await author.goto(relay.url);
  await author.waitForFunction(() => window.DraftSafe?.session);
  await author.evaluate(text => {
    const state = DraftEditor.state();
    DraftEditor.replaceText(0, state.source.length, text, state.source, state.document);
    document.querySelector('#shareBtn').click();
  }, original);
  await button(author, 'Avvia la condivisione').click();
  await button(author, 'Copia link').click();
  const link = await author.evaluate(() => navigator.clipboard.readText());
  await button(author, 'Chiudi').click();
  return link;
}
function prepareEdit(page, text) {
  return page.evaluate(text => {
    DraftEditor.focus();
    DraftEditor.selectAbsolute({ anchor: text.length - 1, focus: text.length - 1 });
  }, text);
}

async function benchmark(relay) {
  const a = await person(relay, 'Anna'), b = await person(relay, 'Bruno');
  const link = await share(relay, a);
  const waiting = [a, b].map(page => baseline ? null : page.waitForRequest(request => {
    const url = new URL(request.url());
    return isPull(url) && url.searchParams.get('wait') === '1';
  }));
  await b.goto(link);
  await Promise.all([synced(a, original), synced(b, original), ...waiting]);
  if (!baseline) await a.waitForFunction(() => DraftSafe.shared.people === 1);

  const samples = [];
  let expected = original;
  for (let i = 0; i < 50; i++) {
    const [writer, reader] = i % 2 ? [b, a] : [a, b];
    const addition = i % 2 ? ' B' : ' A';
    await prepareEdit(writer, expected);
    expected = expected.slice(0, -1) + addition + '\n';
    const started = performance.now();
    await Promise.all([writer.keyboard.insertText(addition), synced(reader, expected)]);
    samples.push(performance.now() - started);
    assert.equal(await source(writer), expected, `edit ${i + 1}`);
  }
  const mean = samples.reduce((sum, value) => sum + value, 0) / samples.length, max = Math.max(...samples);
  console.log(`50 modifiche alternate, ${baseline ? '0.39' : 'long polling'}: media ${mean.toFixed(1)} ms, massimo ${max.toFixed(1)} ms`);
  if (!baseline) {
    assert.ok(max < 400, `Tempo massimo: ${max.toFixed(1)} ms`);
    // The old relay request still reads all the updates, and can write one of its own.
    const legacy = await a.evaluate(async ({ link, expected }) => {
      const { DraftShare: share } = window, { descriptor } = share.parseLink(new URL(link).hash, new URL('sync/relay.php', location.href).href);
      const doc = new share.Y.Doc(), client = new share.Client({ descriptor, doc });
      try {
        const reply = await client.pull();
        const text = doc.getText('source');
        if (text.toString() !== expected || Object.hasOwn(reply, 'waited')) return false;
        text.insert(text.length - 1, ' Vecchio client.');
        await client.push();
        return true;
      } finally { client.destroy(); }
    }, { link, expected });
    assert.ok(legacy);
    expected = expected.slice(0, -1) + ' Vecchio client.\n';
    await Promise.all([synced(a, expected), synced(b, expected)]);
    await b.evaluate(() => DraftSafe.projects.find(project => project.shared).shared.client.stop());
    await a.waitForFunction(() => DraftSafe.shared.people === 0, null, { timeout: 5000 });
    console.log('Compatibilità senza wait e uscita di un collaboratore: OK');
  }
  await Promise.all([a.context().close(), b.context().close()]);
}

async function saturated(relay) {
  const endpoint = new URL('sync/relay.php', relay.url), write = 'test-wait-slots';
  const post = (action, params) => fetch(endpoint, { method: 'POST', headers: { 'X-Scriptoti': '1' }, body: new URLSearchParams({ action, ...params }) }).then(response => response.json());
  const room = (await post('create', { writeHash: createHash('sha256').update(write).digest('hex') })).room;
  const url = new URL(endpoint);
  url.search = new URLSearchParams({ action: 'pull', room, after: '0', wait: '1' });
  // Keep the twelve relay slots reserved until the browsers finish the test.
  // Using idle HTTP pulls here would let the slots expire during browser startup.
  const reservation = spawn(PHP, ['-r', `
    $slots = [];
    for ($i = 0; $i < 12; $i++) {
      $slot = fopen($argv[1] . '/wait-' . $i . '.lock', 'c');
      if (!$slot || !flock($slot, LOCK_EX | LOCK_NB)) exit(1);
      $slots[] = $slot;
    }
    fwrite(STDOUT, "ready\\n");
    fgets(STDIN);
  `, '--', relay.data], { stdio: ['pipe', 'pipe', 'inherit'], windowsHide: true });
  const closed = once(reservation, 'close');
  try {
    await Promise.race([
      once(reservation.stdout, 'data').then(([chunk]) => assert.equal(chunk.toString().trim(), 'ready')),
      closed.then(([code]) => assert.fail(`Prenotazione dei posti di attesa terminata (${code})`))
    ]);
    const overflow = await fetch(url, { signal: AbortSignal.timeout(1500) }).then(response => response.json());
    assert.equal(overflow.waited, false);

    const anna = await person(relay, 'Anna'), bruno = await person(relay, 'Bruno');
    const link = await share(relay, anna);
    const fallback = bruno.waitForResponse(async response => {
      const url = new URL(response.url());
      return isPull(url) && url.searchParams.has('wait') && (await response.json()).waited === false;
    });
    await bruno.bringToFront();
    await bruno.goto(link);
    await fallback;
    const regular = bruno.waitForRequest(request => {
      const url = new URL(request.url());
      return isPull(url) && !url.searchParams.has('wait');
    }, { timeout: 4000 });
    await prepareEdit(anna, original);
    await anna.keyboard.insertText(' Il relay continua.');
    await Promise.all([regular, synced(bruno, '!Il cielo sopra il porto. Il relay continua.\n')]);
    await Promise.all([anna.context().close(), bruno.context().close()]);
  } finally {
    reservation.stdin.end(); await closed;
  }
  const updated = await post('push', { room, write, data: 'YQ==' });
  assert.equal(updated.ok, true);
  const resumed = await fetch(url).then(response => response.json());
  assert.equal(resumed.waited, true);
  assert.equal(resumed.updates.length, 1);
  console.log('Limite globale raggiunto, risposta immediata e sincronizzazione al ritmo normale: OK');
}

try {
  browser = await chromium.launch({ executablePath: CHROME, args: CHROME_ARGS, headless: true });
  const relay = await startRelay();
  try { await benchmark(relay); } finally { await relay.close(); }
  if (!baseline) {
    const limited = await startRelay();
    try { await saturated(limited); } finally { await limited.close(); }
  }
  assert.deepEqual(errors, []);
} finally { await browser?.close(); }
