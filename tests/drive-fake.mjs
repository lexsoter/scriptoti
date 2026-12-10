// A simulated Google Drive for the tests: REST calls, sign-in and picker.
import { createHash } from "node:crypto";

// A tiny in-memory Drive with the REST calls ScripToti uses.
export function fakeDrive() {
  const files = new Map(), tokens = new Set();
  let next = 1, clock = Date.parse('2026-12-10T10:00:00Z');
  const md5 = text => createHash('md5').update(text).digest('hex');
  const meta = f => ({ id: f.id, name: f.name, size: String(Buffer.byteLength(f.content)), md5Checksum: md5(f.content), modifiedTime: new Date(f.modified).toISOString(), trashed: false, mimeType: f.mimeType, parents: f.parents });
  const drive = {
    files, tokens, calls: [],
    add(name, content, parents = ['root']) { const id = 'f' + next++; files.set(id, { id, name, content, parents, mimeType: 'text/plain', modified: clock += 1000 }); return id; },
    set(id, content) { const f = files.get(id); f.content = content; f.modified = clock += 1000; },
    async handle(route) {
      const request = route.request(), url = new URL(request.url()), method = request.method();
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': 'authorization, content-type', 'access-control-allow-methods': 'GET, POST, PATCH, OPTIONS' };
      if (method === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
      const reply = (status, body) => route.fulfill({ status, headers: { ...cors, 'content-type': typeof body === 'string' ? 'text/plain; charset=utf-8' : 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body) });
      const auth = (request.headers().authorization || '').replace(/^Bearer /, '');
      drive.calls.push(method + ' ' + url.pathname + (url.searchParams.get('alt') ? '?alt=' + url.searchParams.get('alt') : ''));
      if (!tokens.has(auth)) return reply(401, { error: { code: 401 } });
      if (url.pathname === '/drive/v3/about') return reply(200, { user: { emailAddress: 'toti@example.com' } });
      if (method === 'POST' && url.pathname === '/drive/v3/files') {
        const body = JSON.parse(request.postData() || '{}'), id = 'f' + next++;
        files.set(id, { id, name: body.name, content: '', parents: body.parents, mimeType: body.mimeType || 'text/plain', modified: clock += 1000 });
        return reply(200, { id, name: body.name });
      }
      const m = url.pathname.match(/^\/(upload\/)?drive\/v3\/files\/([^/]+)$/);
      const f = m && files.get(decodeURIComponent(m[2]));
      if (!f) return reply(404, { error: { code: 404 } });
      if (m[1] && method === 'PATCH') { f.content = request.postDataBuffer()?.toString('utf8') || ''; f.modified = clock += 1000; return reply(200, meta(f)); }
      if (method === 'PATCH') { Object.assign(f, JSON.parse(request.postData() || '{}')); return reply(200, meta(f)); }
      if (url.searchParams.get('alt') === 'media') return reply(200, f.content);
      return reply(200, meta(f));
    }
  };
  return drive;
}

// Google's sign-in and picker scripts, simulated in the page.
const gis = `window.google = window.google || {}; google.accounts = { oauth2: {
  initTokenClient(config) { const client = { callback: config.callback, error_callback: null, requestAccessToken(options) {
    window.__tokenRequests = (window.__tokenRequests || 0) + 1; window.__lastHint = options && options.hint;
    setTimeout(() => window.__denyToken ? client.error_callback && client.error_callback({ type: 'popup_closed' }) : window.__grant().then(token => client.callback({ access_token: token, expires_in: 3600 })), 20);
  } }; return client; },
  hasGrantedAllScopes: () => true } };`;
const picker = `window.gapi = { load(name, options) { setTimeout(() => (options.callback || options)(), 0); } };
window.google = window.google || {};
class View { constructor(id) { this.id = id; } } for (const m of ['setIncludeFolders', 'setSelectFolderEnabled', 'setMimeTypes', 'setOwnedByMe', 'setMode']) View.prototype[m] = function () { return this; };
class Builder { constructor() { this.views = []; } addView(v) { this.views.push(v); return this; } setCallback(cb) { this.cb = cb; return this; }
  build() { const cb = this.cb, views = this.views; return { setVisible() { window.__pickerViews = views.map(v => v.id); setTimeout(() => cb(window.__pick ? { action: 'picked', docs: [window.__pick] } : { action: 'cancel' }), 20); } }; } }
for (const m of ['setAppId', 'setOAuthToken', 'setDeveloperKey', 'setLocale', 'setTitle']) Builder.prototype[m] = function () { return this; };
google.picker = { DocsView: View, PickerBuilder: Builder, ViewId: { DOCS: 'docs', FOLDERS: 'folders' }, Action: { PICKED: 'picked', CANCEL: 'cancel' } };`;


// Routes Google for one browser context; tokens are issued by the page on request.
export async function installDrive(drive, context, page) {
  let issued = 0;
  await page.exposeFunction("__grant", async () => { const token = "tok-" + Math.random().toString(36).slice(2) + ++issued; drive.tokens.add(token); return token; });
  await context.route("https://www.googleapis.com/**", route => drive.handle(route));
  await context.route("https://accounts.google.com/gsi/client", route => route.fulfill({ status: 200, contentType: "text/javascript", body: gis }));
  await context.route("https://apis.google.com/js/api.js", route => route.fulfill({ status: 200, contentType: "text/javascript", body: picker }));
}
