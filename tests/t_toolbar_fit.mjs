import assert from 'node:assert/strict';
import { open } from './lib.mjs';

// The toolbar never scrolls: labels go, alignments fold, groups move to «Altro»;
// Share stays last. «+» after the tabs opens a new document. The microphone is
// as large as the other icons.
const state = page => page.evaluate(() => {
  const bar = document.querySelector('.editor-toolbar'), share = bar.querySelector('.toolbar-share').getBoundingClientRect(), box = bar.getBoundingClientRect();
  return { cls: bar.className, overflow: bar.scrollWidth - bar.clientWidth, more: !bar.querySelector('.tb-more').hidden, moved: bar.querySelectorAll('.tb-more-panel > *').length, shareLast: box.right - share.right < 30 && [...bar.querySelectorAll('button')].filter(b => b.offsetParent && b.getBoundingClientRect().left > share.left).length === 0 };
});
for (const width of [1700, 1440, 1200, 1000, 820]) {
  const t = await open({ width, height: 760 });
  try {
    const { page } = t;
    await t.load('INT. CASA - GIORNO\n\nLia entra.\n');
    await page.waitForTimeout(300);
    const s = await state(page);
    assert.equal(s.overflow, 0, width + ' ' + JSON.stringify(s));
    assert.ok(s.shareLast, width + ' ' + JSON.stringify(s));
    if (width === 1700) assert.ok(!s.more && !/tb-/.test(s.cls), JSON.stringify(s));
    if (width === 820) {
      assert.ok(s.more && s.moved > 0 && /tb-no-labels/.test(s.cls) && /tb-compact/.test(s.cls), JSON.stringify(s));
      // A command inside «Altro» works and closes the menu.
      await page.click('.tb-more-btn');
      await page.locator('.tb-more-panel').waitFor();
      await page.locator('.tb-more-panel [data-command="revisionVisibleBtn"]').click();
      await page.locator('.tb-more-panel').waitFor({ state: 'hidden' });
      // The folded alignments: one button, four choices.
      await t.caretAfter('Lia entra.');
      await page.click('.tb-align-toggle');
      await page.locator('.tb-align-set [data-command="alignCenterBtn"]').click();
      await page.waitForFunction(() => !document.querySelector('.tb-align-set').classList.contains('open'));
      assert.match(await t.src(), /Lia entra\./);
      assert.equal(await page.evaluate(() => getComputedStyle(document.querySelector('.tb-align-set')).display), 'none');
      // Escape closes «Altro».
      await page.click('.tb-more-btn'); await page.keyboard.press('Escape');
      await page.locator('.tb-more-panel').waitFor({ state: 'hidden' });
    }
    if (width === 1200) {
      const mic = await page.evaluate(() => { const b = document.querySelector('#dictateBtn'); b.hidden = false; return b.querySelector('svg').getBoundingClientRect().width; });
      assert.ok(mic >= 19, String(mic));
      // «+» after the last tab opens a new document next to one being written.
      await t.caretAfter('Lia entra.'); await t.type(' Esce.');
      const tabs = () => page.locator('#projectTabs .project-tab').count();
      const before = await tabs();
      await page.click('.project-tab-new');
      await page.waitForFunction(n => document.querySelectorAll('#projectTabs .project-tab').length === n + 1, before);
      const last = await page.evaluate(() => { const tabs = [...document.querySelectorAll('#projectTabs > *')]; return tabs.at(-1).classList.contains('project-tab-new'); });
      assert.ok(last);
    }
    assert.deepEqual(t.errors, []);
  } finally { await t.close(); }
}
console.log('Barra senza scorrimento, «Altro», allineamenti raccolti, Condividi ultimo, «+» nuova scheda, microfono: OK');
