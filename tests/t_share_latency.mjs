import assert from 'node:assert/strict';
import { setTimeout as pause } from 'node:timers/promises';
import { chromium } from 'playwright-core';
import { CHROME, CHROME_ARGS } from './lib.mjs';
import { startRelay } from './relay.mjs';
import { person, prepareEdit, share, source, synced } from './share-browser.mjs';

const edits = 320, limit = 1500, errors = [];
const original = '!Il vento batte sul vetro.\n';
const endpoint = '**/sync/relay.php';
const relay = await startRelay();
let browser;

async function edit(writer, reader, before, addition, timeout) {
  await prepareEdit(writer, before);
  const after = before.slice(0, -1) + addition + '\n';
  const start = performance.now();
  await Promise.all([writer.keyboard.insertText(addition), synced(reader, after, timeout)]);
  const elapsed = performance.now() - start;
  assert.equal(await source(writer), after);
  return { after, elapsed };
}

async function pair() {
  const a = await person(browser, relay, 'Anna', errors), b = await person(browser, relay, 'Bruno', errors);
  const link = await share(relay, a, original);
  const waiting = [a, b].map(page => page.waitForRequest(request => new URL(request.url()).searchParams.get('wait') === '1'));
  await b.goto(link);
  await Promise.all([synced(a, original), synced(b, original), ...waiting]);
  return [a, b];
}

async function benchmark() {
  const [a, b] = await pair();
  const samples = [];
  let expected = original;
  try {
    for (let i = 0; i < edits; i++) {
      // Reproducible, uneven pacing. Delivery is checked against the actual text.
      await pause(13 + i * 31 % 53);
      const [writer, reader] = i % 2 ? [b, a] : [a, b];
      if (i % 79 === 78) await reader.evaluate(() => {
        const client = DraftSafe.projects.find(project => project.shared).shared.client;
        client.start(8000); client.start(1500);
      });
      const result = await edit(writer, reader, expected, i % 2 ? ' B' : ' A', 12000);
      samples.push(result.elapsed); expected = result.after;
    }
    const max = Math.max(...samples), mean = samples.reduce((sum, value) => sum + value, 0) / edits;
    console.log(`${edits} modifiche alternate: media ${mean.toFixed(1)} ms, massimo ${max.toFixed(1)} ms (modifica ${samples.indexOf(max) + 1})`);
    assert.ok(max < limit, `Tempo massimo: ${max.toFixed(1)} ms`);
    assert.deepEqual(await Promise.all([source(a), source(b)]), [expected, expected]);
  } finally { await Promise.all([a.context().close(), b.context().close()]); }
}

async function blockedPost(action, label) {
  const [a, b] = await pair(), release = Promise.withResolvers();
  try {
    await b.waitForFunction(() => !DraftSafe.projects.find(project => project.shared).shared.client.presenceSending);
    await b.route(endpoint, async route => {
      const params = new URLSearchParams(route.request().postData());
      if (params.get('action') === action && !params.has('leave')) await release.promise;
      await route.continue();
    });
    const held = b.waitForRequest(request => new URLSearchParams(request.postData()).get('action') === action, { timeout: 5000 });
    await b.evaluate(action => {
      const client = DraftSafe.projects.find(project => project.shared).shared.client;
      if (action === 'presence') {
        client.presenceSent = 0; void client.sendPresence(true).catch(() => {});
      } else {
        // Make the next pull attempt compaction without generating 150 more edits.
        client.hasPulled = false; client.compactedAt = -150; Math.random = () => 0;
      }
      client.start(1400);
    }, action);
    await held;
    const { elapsed } = await edit(a, b, original, ' La porta è aperta.', limit);
    assert.ok(elapsed < limit);
    console.log(`Ricezione durante ${label}: ${elapsed.toFixed(1)} ms`);
  } finally {
    release.resolve(); await b.unrouteAll({ behavior: 'wait' });
    await Promise.all([a.context().close(), b.context().close()]);
  }
}

async function failedPush() {
  const [a, b] = await pair();
  let failed = false;
  try {
    await a.route(endpoint, route => {
      const params = new URLSearchParams(route.request().postData());
      if (params.get('action') !== 'push' || failed) return route.continue();
      failed = true; return route.abort('connectionreset');
    });
    const { elapsed } = await edit(a, b, original, ' La finestra è chiusa.', limit);
    assert.ok(failed && elapsed < limit);
    console.log(`Consegna dopo un invio fallito: ${elapsed.toFixed(1)} ms`);
  } finally { await Promise.all([a.context().close(), b.context().close()]); }
}

try {
  browser = await chromium.launch({ executablePath: CHROME, args: CHROME_ARGS, headless: true });
  await benchmark();
  await blockedPost('presence', 'una richiesta di presenza sospesa');
  await blockedPost('snapshot', 'una richiesta di riepilogo sospesa');
  await failedPush();
  assert.deepEqual(errors, []);
} finally { await browser?.close(); await relay.close(); }
