import { once } from 'node:events';
import { spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { PHP, ROOT } from './lib.mjs';

async function servePHP(data, workers = 0) {
  const socket = net.createServer().listen(0, '127.0.0.1');
  await once(socket, 'listening');
  const port = socket.address().port;
  await new Promise(resolve => socket.close(resolve));
  const php = spawn(PHP, ['-S', `127.0.0.1:${port}`, '-t', ROOT], {
    env: { ...process.env, SCRIPTOTI_SYNC_DIR: data, ...(workers ? { PHP_CLI_SERVER_WORKERS: String(workers) } : {}) },
    stdio: ['ignore', 'ignore', 'pipe'], detached: Boolean(workers), windowsHide: true
  });
  const stopped = once(php, 'close');
  const close = async () => {
    if (workers && php.pid) { try { process.kill(-php.pid, 'SIGTERM'); } catch (error) { if (error.code !== 'ESRCH') throw error; } }
    else php.kill();
    await stopped.catch(() => {});
  };
  try {
    await new Promise((resolve, reject) => {
      php.stderr.on('data', chunk => { if (chunk.toString().includes('Development Server')) resolve(); });
      stopped.then(([code]) => reject(new Error(`PHP stopped during startup (${code})`)), reject);
    });
    return { port, close };
  } catch (error) { await close(); throw error; }
}

export async function startRelay() {
  const data = await fs.mkdtemp(path.join(os.tmpdir(), 'scriptoti-sync-'));
  const workers = [];
  let gateway;
  const close = async () => {
    if (gateway) { gateway.close(); gateway.closeAllConnections(); }
    await Promise.all(workers.map(worker => worker.close()));
    await fs.rm(data, { force: true, recursive: true });
  };
  try {
    if (process.platform !== 'win32') {
      const worker = await servePHP(data, 16); workers.push(worker);
      return { data, url: `http://127.0.0.1:${worker.port}/index.html`, close };
    }
    // PHP's built-in server cannot fork on Windows. Give each request an idle
    // PHP process behind one loopback address, all sharing the same test data.
    for (let i = 0; i < 16; i++) workers.push(await servePHP(data));
    const idle = new Set(workers);
    gateway = http.createServer((request, response) => {
      const worker = idle.values().next().value;
      if (!worker) { response.writeHead(503, { 'Content-Type': 'application/json' }); response.end('{"ok":false,"error":"busy"}'); return; }
      idle.delete(worker);
      const upstream = http.request({ hostname: '127.0.0.1', port: worker.port, method: request.method, path: request.url, headers: request.headers, agent: false }, reply => {
        if (!response.destroyed) response.writeHead(reply.statusCode, reply.headers);
        reply.on('data', chunk => { if (!response.destroyed) response.write(chunk); });
        reply.on('end', () => { idle.add(worker); response.end(); });
        reply.on('error', () => { idle.add(worker); response.destroy(); });
      });
      upstream.on('error', () => { idle.add(worker); response.destroy(); });
      request.on('aborted', () => upstream.end());
      request.pipe(upstream);
    }).listen(0, '127.0.0.1');
    await once(gateway, 'listening');
    return { data, url: `http://127.0.0.1:${gateway.address().port}/index.html`, close };
  } catch (error) { await close(); throw error; }
}
