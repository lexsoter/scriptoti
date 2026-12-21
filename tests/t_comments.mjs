// 0.46: comments: marks on the text, the box over the text, edit, delete
// with confirmation and Undo, go to the text, resizable column.
import { open } from './lib.mjs';
const t = await open();
const { page } = t;
const typeAll = async text => { await t.load(''); await t.caret(0); await page.keyboard.insertText(text); await page.waitForTimeout(300); };
const comment = async (text, length, note) => {
  await page.evaluate(([text, length]) => { const s = DraftEditor.state().source, a = s.indexOf(text); DraftEditor.selectAbsolute({ anchor: a, focus: a + length }); }, [text, length]);
  await page.evaluate(() => document.querySelector('#addCommentBtn').click());
  await page.locator('.comment-compose textarea').fill(note);
  await page.locator('.comment-compose button[type=submit]').click();
  await page.waitForTimeout(300);
};
try {
  await typeAll('INT. SERRA - GIORNO\n\nTea annaffia le piante una per una.\n\nOSVALDO\nServe aiuto?\n\nTea scuote la testa.');
  await comment('annaffia', 8, 'Verbo più preciso?');
  await comment('Serve', 5, 'Battuta da tagliare.');
  t.check('A1 bigger text in the column', await page.evaluate(() => parseFloat(getComputedStyle(document.querySelector('.comment-message p')).fontSize) >= 15 && parseFloat(getComputedStyle(document.querySelector('.comment-quote')).fontSize) >= 14));
  t.check('A2 one mark per open comment', await page.locator('.comment-mark').count() === 2);
  await page.evaluate(() => document.querySelector('.comments-panel .comment-card.open .comment-card-tools button:last-child').click());
  t.check('A3 × closes the open comment', await page.locator('.comments-panel .comment-card.open').count() === 0);
  await page.locator('.comment-mark').first().click(); await page.waitForTimeout(200);
  t.check('A2 the mark opens the box over the text', await page.evaluate(() => !document.querySelector('.comment-popover').hidden && document.querySelector('.comment-popover').textContent.includes('Verbo più preciso?')));
  t.check('A2 the same comment is highlighted in the column', await page.evaluate(() => document.querySelector('.comments-panel .comment-card.selected')?.textContent.includes('Verbo più preciso?')));
  await page.locator('.comment-popover .comment-link').first().click();
  await page.locator('.comment-popover .comment-edit textarea').fill('Usa «bagna».');
  await page.locator('.comment-popover .comment-edit button[type=submit]').click(); await page.waitForTimeout(200);
  t.check('A3 a comment can be edited', await page.evaluate(() => DraftSafe.comments.threads[0].messages[0].text === 'Usa «bagna».'));
  await page.locator('.comment-popover .comment-reply textarea').fill('Va bene.');
  await page.locator('.comment-popover .comment-reply button[type=submit]').click(); await page.waitForTimeout(200);
  t.check('A2 the box can reply', await page.evaluate(() => DraftSafe.comments.threads[0].messages.length === 2));
  await page.keyboard.press('Escape');
  await page.locator('.comments-panel .comment-card').nth(1).click(); await page.waitForTimeout(150);
  await page.locator('.comments-panel .comment-card.open .comment-card-tools button').first().click(); await page.waitForTimeout(200);
  const selected = await page.evaluate(() => { const s = DraftEditor.state(); return s.source.slice(Math.min(s.selection.anchor, s.selection.focus), Math.max(s.selection.anchor, s.selection.focus)); });
  t.check('A3 the arrow selects the commented text', selected === 'Serve', selected);
  await page.locator('.comments-panel .comment-card').nth(1).click(); await page.waitForTimeout(150);
  await page.locator('.comments-panel .comment-card.open .comment-delete').click();
  t.check('A3 deleting asks first', await page.locator('dialog[open]').count() === 1 && await page.evaluate(() => DraftSafe.comments.threads.length) === 2);
  await page.locator('dialog[open] button', { hasText: 'Cancella commento' }).click(); await page.waitForTimeout(250);
  t.check('A3 the comment is deleted, its mark too', await page.evaluate(() => DraftSafe.comments.threads.length) === 1 && await page.locator('.comment-mark').count() === 1);
  t.check('A3 the file keeps the same comment format', /\/\* SCRIPTTOTI-COMMENTS-V1\n[A-Za-z0-9+/=]+\n\*\/$/.test(await page.evaluate(() => DraftSafe.comments.serialize())));
  await page.locator('.comment-undo button').click(); await page.waitForTimeout(250);
  t.check('A3 Undo brings the comment back', JSON.stringify(await page.evaluate(() => DraftSafe.comments.threads.map(x => x.quote))) === '["annaffia","Serve"]');
  const edge = await page.locator('.comments-resizer').boundingBox();
  const before = await page.evaluate(() => document.querySelector('.comments-panel').getBoundingClientRect().width);
  await page.mouse.move(edge.x + 3, edge.y + 300); await page.mouse.down(); await page.mouse.move(edge.x - 120, edge.y + 300, { steps: 4 }); await page.mouse.up();
  const after = await page.evaluate(() => [document.querySelector('.comments-panel').getBoundingClientRect().width, Number(localStorage.getItem('scriptoti-comments-width'))]);
  t.check('A4 dragging the edge widens the column and is remembered', Math.abs(after[0] - before - 120) < 6 && after[1] === Math.round(after[0]), JSON.stringify([before, after]));
  await page.mouse.move(edge.x - 117, edge.y + 300); await page.mouse.down(); await page.mouse.move(edge.x + 900, edge.y + 300, { steps: 4 }); await page.mouse.up();
  t.check('A4 the column has a minimum width', await page.evaluate(() => document.querySelector('.comments-panel').getBoundingClientRect().width) === 280);
  await page.reload(); await page.waitForTimeout(800);
  await page.evaluate(() => { if (document.querySelector('.comments-panel').hidden) document.querySelector('#commentsBtn').click(); }); await page.waitForTimeout(200);
  { const w = await page.evaluate(() => [document.querySelector('.comments-panel').getBoundingClientRect().width, document.querySelector('.comments-panel').hidden, localStorage.getItem('scriptoti-comments-width')]); t.check('A4 the width survives a reload', w[0] === 280, JSON.stringify(w)); }
} catch (error) { t.check('no exception', false, String(error.stack || error)); }
t.report();
await t.close();

// Phones keep the column over the page, with no edge to drag.
const phone = await open({ width: 390, height: 800, hasTouch: true, isMobile: true });
await phone.page.evaluate(() => document.querySelector('#commentsBtn').click()); await phone.page.waitForTimeout(300);
phone.check('A4 no resizer on the phone', await phone.page.evaluate(() => getComputedStyle(document.querySelector('.comments-resizer')).display === 'none'));
phone.report();
await phone.close();
