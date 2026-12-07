// Makes alphapad-brief-2026-11-12.pdf from today-demo-2026-11-12.html, using the page's own print layout.
// Run from the repo folder after changing the brief:  node tools/make-pdf.mjs   (needs Google Chrome)
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
import { spawn } from 'node:child_process'; import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PAGE = 'today-demo-2026-11-12.html', OUT = path.join(ROOT, 'alphapad-brief-2026-11-12.pdf');
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const SCALE = 0.8, WIDTH = 888; // A4 less 22 mm of side margins is about 710 px; at 80% the page lays out about 888 px wide
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2' };

// a small local server for the repo folder, plus a blank page to set up the demo sign-in
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  if (u === '/__blank') { r.writeHead(200, { 'content-type': 'text/html' }); return r.end('<!doctype html><title>setup</title>'); }
  const f = path.join(ROOT, path.normalize(u).replace(/^[/\\]+/, ''));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
const base = 'http://127.0.0.1:' + srv.address().port;

const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ap-pdf-'));
const ch = spawn(CHROME, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wsUrl = await new Promise((ok, no) => {
  let b = ''; ch.stderr.on('data', d => { b += d; const m = b.match(/ws:\/\/\S+/); if (m) ok(m[0]); });
  ch.on('exit', () => no(new Error('Chrome exited'))); setTimeout(() => no(new Error('Chrome did not start')), 20000);
});
const ws = new WebSocket(wsUrl); await new Promise(ok => (ws.onopen = ok));
let id = 0; const wait = new Map(), subs = [];
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { const [ok, no] = wait.get(m.id); wait.delete(m.id); m.error ? no(new Error(JSON.stringify(m.error))) : ok(m.result); } else subs.forEach(f => f(m)); };
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { const i = ++id; wait.set(i, [ok, no]); ws.send(JSON.stringify({ id: i, method, params, sessionId })); });

try {
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId: s } = await send('Target.attachToTarget', { targetId, flatten: true });
  await send('Page.enable', {}, s);
  const loaded = () => new Promise(ok => { const f = m => { if (m.sessionId === s && m.method === 'Page.loadEventFired') { subs.splice(subs.indexOf(f), 1); ok(); } }; subs.push(f); });
  await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: 1200, deviceScaleFactor: 1, mobile: false }, s);
  let l = loaded(); await send('Page.navigate', { url: base + '/__blank' }, s); await l;
  // demo sign-in and the light theme, so the paper prints white
  await send('Runtime.evaluate', { expression: `localStorage.setItem('apv1-user',JSON.stringify({name:'Trader'}));localStorage.setItem('apv1-profile','{}');localStorage.setItem('today-theme','light');localStorage.setItem('apv1-sb','rail')` }, s);
  // ?noframe keeps the page itself instead of the phone frame used on wide screens
  l = loaded(); await send('Page.navigate', { url: base + '/' + PAGE + '?noframe=1' }, s); await l;
  await send('Emulation.setEmulatedMedia', { media: 'print' }, s);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready.then(()=>new Promise(r=>setTimeout(r,1500)))', awaitPromise: true }, s);
  const { data } = await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true, scale: SCALE, displayHeaderFooter: false }, s);
  fs.writeFileSync(OUT, Buffer.from(data, 'base64'));
  console.log('Wrote ' + path.basename(OUT) + ' · ' + Math.round(fs.statSync(OUT).size / 1024) + ' KB');
} finally {
  ws.close(); srv.close();
  await new Promise(ok => { if (ch.exitCode !== null) return ok(); ch.once('exit', ok); ch.kill(); });
  fs.rmSync(prof, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
