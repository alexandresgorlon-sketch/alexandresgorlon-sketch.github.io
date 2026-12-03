#!/usr/bin/env node
// Isolated static server for testing agents. Never the owner's port (4321). 127.0.0.1 only. No dependencies.
//   node scripts/serve.mjs start <port>   snapshot dist/ into .team/run/<port>/site and serve it in the background
//   node scripts/serve.mjs stop <port>    stop only the server this script started on that port
// Each agent uses its own port (test-runner 4400, reviewers 4500 + n) so nobody stops another's server.
// Serves like GitHub Pages: /dir → 301 /dir/, /dir/ → /dir/index.html, unknown → 404.html with status 404.
import { createServer } from 'node:http';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { extname, join, resolve, sep } from 'node:path';

const OWNER_PORT = 4321;
const ID_PATH = '/__serve_id'; // proves a pid file belongs to a live server we started (SEC-3)
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.xml': 'application/xml', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.avif': 'image/avif', '.woff2': 'font/woff2', '.ico': 'image/x-icon', '.pdf': 'application/pdf', '.txt': 'text/plain' };

const [cmd, portArg, dirArg, token] = process.argv.slice(2);
const port = Number(portArg);
if (!Number.isInteger(port) || port < 1024 || port > 65535) fail('usage: serve.mjs start|stop <port>');
if (port === OWNER_PORT) fail(`port ${OWNER_PORT} is the owner's dev server — refused`);
const runDir = join('.team', 'run', String(port));
const pidFile = join(runDir, 'server.json'); // { pid, token }, written by the child only after listen succeeds

if (cmd === 'start') {
  if (!existsSync('dist')) fail('no dist/ — run "npm run build" first');
  if (existsSync(pidFile)) fail(`${pidFile} exists — run "serve.mjs stop ${port}" first`);
  rmSync(join(runDir, 'site'), { recursive: true, force: true });
  mkdirSync(runDir, { recursive: true });
  cpSync('dist', join(runDir, 'site'), { recursive: true });
  const id = randomBytes(16).toString('hex');
  spawn(process.execPath, [process.argv[1], 'serve', String(port), join(runDir, 'site'), id], {
    detached: true,
    stdio: 'ignore',
  }).unref();
  for (let waited = 0; !existsSync(pidFile); waited += 100) {
    if (waited >= 5000) fail(`server on ${port} did not start (port taken?)`);
    Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
  }
  const { pid } = JSON.parse(readFileSync(pidFile, 'utf8'));
  console.log(`serving a snapshot of dist/ at http://127.0.0.1:${port}/ (pid ${pid})`);
} else if (cmd === 'stop') {
  if (!existsSync(pidFile)) fail(`no server record for port ${port}`);
  const { pid, token: id } = JSON.parse(readFileSync(pidFile, 'utf8'));
  const live = await fetch(`http://127.0.0.1:${port}${ID_PATH}`).then((r) => r.text()).catch(() => null);
  if (live === id) {
    process.kill(pid);
    console.log(`stopped server on ${port} (pid ${pid})`);
  } else {
    console.warn(`server on ${port} is not running or not ours — nothing killed`);
  }
  rmSync(pidFile);
} else if (cmd === 'serve') {
  const root = resolve(dirArg);
  const pidPath = join(resolve(root, '..'), 'server.json');
  const server = createServer((req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://x');
      if (url.pathname === ID_PATH) return void res.end(token);
      const path = decodeURIComponent(url.pathname);
      let file = resolve(root, '.' + path);
      if (file !== root && !file.startsWith(root + sep)) return send(res, 403, join(root, '404.html')); // traversal
      if (existsSync(file) && statSync(file).isDirectory()) {
        if (!url.pathname.endsWith('/')) return void res.writeHead(301, { location: url.pathname + '/' }).end();
        file = join(file, 'index.html');
      }
      send(res, existsSync(file) ? 200 : 404, existsSync(file) ? file : join(root, '404.html'));
    } catch {
      res.writeHead(400).end('Bad request'); // malformed URL encoding must not kill the server (CR-4, SEC-2)
    }
  });
  server.on('error', () => process.exit(1)); // e.g. port taken: no pid file is written, start reports failure
  server.listen(port, '127.0.0.1', () => writeFileSync(pidPath, JSON.stringify({ pid: process.pid, token })));
} else {
  fail('usage: serve.mjs start|stop <port>');
}

function send(res, status, file) {
  const body = existsSync(file) ? readFileSync(file) : 'Not found';
  res.writeHead(status, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' });
  res.end(body);
}
function fail(msg) {
  console.error(`✗ ${msg}`);
  process.exit(1);
}
