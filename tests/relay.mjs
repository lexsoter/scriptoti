import { once } from 'node:events';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { PHP, ROOT } from './lib.mjs';

export async function startRelay() {
  const data = await fs.mkdtemp(path.join(os.tmpdir(), 'scriptoti-sync-'));
  const socket = net.createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const php = spawn(PHP, ['-S', `127.0.0.1:${port}`, '-t', ROOT], {
    env: { ...process.env, SCRIPTOTI_SYNC_DIR: data }, stdio: ['ignore', 'ignore', 'pipe']
  });
  const stopped = once(php, 'close');
  const close = async () => { php.kill(); await stopped.catch(() => {}); await fs.rm(data, { force: true, recursive: true }); };
  try {
    await new Promise((resolve, reject) => {
      php.stderr.on('data', chunk => { if (chunk.toString().includes('Development Server')) resolve(); });
      stopped.then(([code]) => reject(new Error(`PHP stopped during startup (${code})`)), reject);
    });
    return { data, url: `http://127.0.0.1:${port}/index.html`, close };
  } catch (error) { await close(); throw error; }
}
