import assert from 'node:assert/strict';
import { open } from './lib.mjs';

const source = `INT. CUCINA - GIORNO

!La luce si accende.

LIA
Vedo la finestra.

ANNA
È ancora aperta.

EST. GIARDINO - NOTTE

!La luce si spegne.

ANNA
Prendo una torcia.
`;
const option = (panel, name, count) => panel.getByRole('checkbox', { name: `${name} (${count})`, exact: true });
const t = await open();
try {
  const { page } = t, panel = page.locator('#viewFilterPanel'), funnel = page.locator('#viewFilterBtn');
  await page.evaluate(source => DraftEditor.load(source), source);
  await funnel.click();
  await option(panel, 'LIA', 1).waitFor();
  for (const [name, count] of [['ANNA', 2], ['Giorno', 4], ['Notte', 3], ['Tutti i dialoghi', 3], ['Azione', 2]]) await option(panel, name, count).waitFor();
  const blocks = page.locator('.view-filter-block');
  await option(panel, 'LIA', 1).check();
  assert.equal(await blocks.count(), 1);
  await option(panel, 'Azione', 3).waitFor();
  await option(panel, 'ANNA', 3).waitFor();
  const night = option(panel, 'Notte', 0), day = option(panel, 'Giorno', 1);
  await night.waitFor();
  assert.equal(await night.isEnabled(), true);
  assert.equal(await night.evaluate(node => node.closest('label').classList.contains('no-matches')), true);
  assert.notEqual(await night.evaluate(node => getComputedStyle(node.closest('label')).color), await day.evaluate(node => getComputedStyle(node.closest('label')).color));
  await night.check();
  await page.locator('.view-filter-empty').waitFor();
  await night.uncheck();
  await option(panel, 'Azione', 3).check();
  assert.equal(await blocks.count(), 3);
  await option(panel, 'LIA', 3).uncheck();
  assert.equal(await blocks.count(), 2);
  await option(panel, 'Tutti i dialoghi', 5).check();
  assert.equal(await blocks.count(), 5);

  const cue = blocks.getByText('LIA', { exact: true });
  const sidebar = await panel.boundingBox(), editor = await page.locator('#stage').boundingBox();
  assert.ok(sidebar.width >= 260 && sidebar.width <= 300 && sidebar.x + sidebar.width <= editor.x + 1);
  await cue.click();
  await page.evaluate(() => {
    const at = DraftEditor.state().source.indexOf('LIA\n');
    DraftEditor.selectAbsolute({ anchor: at, focus: at + 3 });
  });
  await page.keyboard.insertText('MIA');
  await option(panel, 'MIA', 5).waitFor();
  assert.equal(await panel.isVisible(), true);
  assert.equal(await panel.getByRole('checkbox', { name: /^LIA\b/ }).count(), 0);
  await blocks.getByText('MIA', { exact: true }).waitFor();

  await option(panel, 'MIA', 5).focus();
  await page.keyboard.press('Escape');
  assert.equal(await panel.isVisible(), true);
  assert.equal(await funnel.getAttribute('aria-pressed'), 'false');
  await option(panel, 'ANNA', 2).check();
  await funnel.click();
  await panel.waitFor({ state: 'hidden' });
  assert.equal(await blocks.count(), 2);
  assert.deepEqual(t.errors, []);
  console.log('Pannello non modale, conteggi combinati, zero selezionabile e aggiornamento dal testo: OK');
} finally { await t.close(); }

const phone = await open({ width: 390, height: 844, hasTouch: true, isMobile: true });
try {
  const { page } = phone, panel = page.locator('#viewFilterDialog');
  await page.evaluate(source => DraftEditor.load(source), source);
  await page.locator('#phoneMenuBtn').tap();
  await page.locator('#phoneMenuPanel').getByRole('button', { name: 'Filtro della vista' }).tap();
  await option(panel, 'LIA', 1).check();
  await option(panel, 'Notte', 0).waitFor();
  assert.equal(await page.locator('#viewFilterPanel').isVisible(), false);
  const frame = await panel.boundingBox();
  assert.equal(frame.width, 390);
  assert.equal(frame.height, 844);
  assert.deepEqual(phone.errors, []);
  console.log('Filtro a schermo intero con conteggi sul telefono: OK');
} finally { await phone.close(); }
