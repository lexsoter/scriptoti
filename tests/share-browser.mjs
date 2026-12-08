export const button = (page, label) => page.locator('dialog[open]').getByRole('button', { name: label, exact: true });
export const source = page => page.evaluate(() => DraftEditor.state().source);
export const synced = (page, expected, timeout) => page.waitForFunction(text => window.DraftSafe?.shared?.joined && DraftEditor.state().source === text, expected, { timeout });

export async function person(browser, relay, name, errors) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, locale: 'it-IT', serviceWorkers: 'block' });
  await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(relay.url).origin });
  await context.addInitScript(name => localStorage.setItem('scriptoti-share-name', name), name);
  const page = await context.newPage();
  page.on('pageerror', error => errors.push(String(error)));
  return page;
}
export async function share(relay, author, original) {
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
export function prepareEdit(page, text) {
  return page.evaluate(text => {
    DraftEditor.focus();
    DraftEditor.selectAbsolute({ anchor: text.length - 1, focus: text.length - 1 });
  }, text);
}
