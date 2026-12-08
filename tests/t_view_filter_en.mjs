import assert from 'node:assert/strict';
import { open } from './lib.mjs';

const t = await open({ locale: 'en-US' });
const { page } = t;
const source = 'INT. STUDIO - GIORNO #40#\n\nNINA\nConosco questo posto.\n\nEST. STRADA - NOTTE #41#\n\nELIA\nLa strada è vuota.\n';
const criteria = page.locator('#viewFilterPanel'), clear = page.locator('.view-filter-bar button');
const refs = page.locator('.view-filter-reference');
try {
  await page.evaluate(source => DraftEditor.load(source), source);
  await page.locator('#viewFilterBtn').click();
  await criteria.getByRole('checkbox', { name: /^NINA\b/ }).check();
  // The panel's own Clear filter button stays above the page counter.
  assert.equal(await page.evaluate(() => {
    const b = [...document.querySelectorAll('#viewFilterPanel button')].find(n => n.textContent.trim() === 'Clear filter'), r = b.getBoundingClientRect();
    return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === b;
  }), true);
  await criteria.getByRole('button', { name: 'Close', exact: true }).click();
  assert.deepEqual(await refs.locator('span').allTextContents(), ['Scene 40', 'Page 1']);
  assert.equal(await clear.textContent(), 'Clear filter');
  assert.equal(await page.evaluate(() => ScripTotiI18n.t('Scena')), 'Scene heading');

  const switchTo = lang => page.evaluate(lang => {
    const select = document.querySelector('#uiLanguage');
    select.value = lang; select.dispatchEvent(new Event('change'));
  }, lang);
  let reloads = 0;
  page.on('load', () => reloads++);
  await switchTo('it');
  assert.equal(await clear.textContent(), 'Togli filtro');
  assert.deepEqual(await refs.locator('span').allTextContents(), ['Scena 40', 'Pagina 1']);
  await switchTo('en');
  assert.equal(await clear.textContent(), 'Clear filter');
  assert.deepEqual(await refs.locator('span').allTextContents(), ['Scene 40', 'Page 1']);
  assert.match(await page.locator('#currentPage').textContent(), /^Page \d+ of \d+$/);
  assert.equal(await t.src(), source);
  assert.equal(reloads, 0);

  await page.locator('#viewFilterBtn').click();
  await criteria.getByRole('checkbox', { name: /^Night\b/ }).check();
  await criteria.getByRole('button', { name: 'Close', exact: true }).click();
  await page.getByText('No blocks match the filter.', { exact: true }).waitFor();
  assert.deepEqual(t.errors, []);
  console.log('English scene and page labels, empty view and live language switch: OK');
} finally { await t.close(); }
