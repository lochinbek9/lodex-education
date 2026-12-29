// Sahifa misollari va mashqlarini haqiqiy Chrome'da (oynasiz) ishga tushiradi: saytdagi bilan bir xil iframe, bir xil manba.
// Kompyuterda Chrome bo'lmasa, null qaytaradi. Boshqa joyda o'rnatilgan bo'lsa: CHROME=/yo'l npm run test:jsdocs
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { ALLOW, SANDBOX, buildPage } from '../src/lessons/js/page.js';
import { WORKER_BOOT } from '../src/lessons/js/worker.js';

const PLACES = [process.env.CHROME, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', 'C:/Program Files/Google/Chrome/Application/chrome.exe'];
const PUBLIC = path.resolve(import.meta.dirname, '../public/darslik');
const TYPES = { '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.webm': 'video/webm', '.mp4': 'video/mp4', '.wav': 'audio/wav' };
const wait = ms => new Promise(r => setTimeout(r, ms));

// Brauzer ichida bajariladi: bitta sahifani ochib, chiqqan satrlar, xato va tekshiruv natijasini yig'adi
const HOST = (src, sandbox, allow, height, limit, width) => new Promise(resolve => {
  const f = document.createElement('iframe');
  const r = { lines: [], error: null };
  const end = x => { removeEventListener('message', on); clearTimeout(t); f.remove(); resolve({ ...r, ...x }); };
  const t = setTimeout(() => end({ timeout: true }), limit);
  const on = ({ source, data }) => {
    if (source !== f.contentWindow || !data?.lodex) return;
    if (data.t === 'log') r.lines.push(data.text);
    if (data.t === 'error') r.error ??= data.error;
    if (data.t === 'checked') end({ passed: data.passed, message: data.message });
  };
  addEventListener('message', on);
  f.setAttribute('sandbox', sandbox);
  f.allow = allow;
  f.style.cssText = `width:${width}px;border:0;height:${height}px`;
  document.body.append(f);
  // Saytdagi kabi: avval oyna joylashadi, keyin kod yuklanadi, aks holda skript o'lchamlarni 0 deb ko'radi
  setTimeout(() => { f.srcdoc = src; f.focus(); }, 40);
});

// Xuddi saytdagi runner.js kabi, lekin worker ichida: IndexedDB ishlatadigan dasturlar uchun
const WORK = (boot, src, checks, limit) => new Promise(resolve => {
  const url = x => URL.createObjectURL(new Blob([x], { type: 'text/javascript' }));
  const w = new Worker(url(boot)), r = { lines: [], error: null };
  const end = x => { clearTimeout(t); w.terminate(); resolve({ ...r, ...x }); };
  const t = setTimeout(() => end({ timeout: true }), limit);
  w.onmessage = ({ data }) => {
    if (data.t === 'log') r.lines.push(data.text);
    if (data.t === 'error') r.error ??= data.error;
    if (data.t === 'done') end({ passed: data.passed, message: data.message });
  };
  w.postMessage({ url: url(src + '\n//# sourceURL=dastur.js'), checks: checks ? url('globalThis.__lodexChecks = async (tekshir, teng, ushla, chiqish, kod) => {\n' + checks + '\n};') : '', code: src, inputs: [] });
});

export async function runPages(harness, jobs, tabs = 6) {
  const exe = PLACES.find(p => p && fs.existsSync(p));
  if (!exe) return null;
  // about:blank ichidagi sandbox iframe Chrome'ni qulatadi, shuning uchun oddiy sahifa kerak
  const server = http.createServer((q, a) => {
    // Darslikdagi rasm va video fayllari (public/darslik)
    const name = q.url.match(/^\/darslik\/([\w.-]+)$/)?.[1], file = name && path.join(PUBLIC, name);
    if (file && fs.existsSync(file)) return a.setHeader('content-type', TYPES[path.extname(file)] || 'application/octet-stream').end(fs.readFileSync(file));
    return a.setHeader('content-type', 'text/html').end('<!doctype html><title>sinov</title><body>');
  });
  await new Promise(ok => server.listen(0, '127.0.0.1', ok));
  const home = `http://127.0.0.1:${server.address().port}/`;
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'lodex-chrome-'));
  const chrome = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--window-size=900,1000', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', 'about:blank'], { stdio: 'ignore' });
  try {
    const portFile = path.join(profile, 'DevToolsActivePort');
    for (let i = 0; i < 150 && !fs.existsSync(portFile); i++) await wait(100);
    await wait(100);
    const [port, url] = fs.readFileSync(portFile, 'utf8').split('\n');
    const ws = new WebSocket(`ws://127.0.0.1:${port}${url}`);
    await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
    const pending = new Map();
    let id = 0;
    const send = (method, params = {}, sessionId) => new Promise((ok, no) => { pending.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
    ws.onmessage = ({ data }) => {
      const m = JSON.parse(data);
      if (m.id) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.no(new Error(m.error.message)) : p.ok(m.result); }
      // alert, confirm, prompt: foydalanuvchi o'rniga OK bosiladi
      else if (m.method === 'Page.javascriptDialogOpening') send('Page.handleJavaScriptDialog', { accept: true }, m.sessionId).catch(() => {});
    };
    ws.onclose = () => { for (const p of pending.values()) p.no(new Error('Chrome yopilib qoldi')); };
    // Worker ishlari bitta brauzer xotirasini bo'lishadi, shuning uchun ular navbat bilan, birinchi oynada ishlaydi
    const queue = jobs.filter(j => !j.solo), solo = jobs.filter(j => j.solo), out = [];
    await Promise.all(Array.from({ length: Math.min(tabs, jobs.length) }, async (_, k) => {
      const { targetId } = await send('Target.createTarget', { url: home, newWindow: true });
      const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
      await send('Page.enable', {}, sessionId);
      await send('Emulation.setFocusEmulationEnabled', { enabled: true }, sessionId);
      for (let i = 0; i < 50; i++) { if ((await send('Runtime.evaluate', { expression: "document.title === 'sinov' && !!document.body" }, sessionId)).result.value) break; await wait(50); }
      for (let j; (j = (k === 0 && solo.shift()) || queue.shift());) {
        const args = (j.worker ? [`${harness}\n${WORKER_BOOT}`, j.code, j.checks, 10000] : [buildPage(harness, j.code, j.lang, j.checks, j.guard), SANDBOX, ALLOW, j.height, 10000, j.width || 640]).map(x => JSON.stringify(x)).join(',');
        const { result, exceptionDetails } = await send('Runtime.evaluate', { expression: `(${j.worker ? WORK : HOST})(${args})`, awaitPromise: true, returnByValue: true }, sessionId);
        out.push({ id: j.id, ...(exceptionDetails ? { lines: [], error: { name: 'Error', msg: exceptionDetails.text, line: 0 } } : result.value) });
      }
    }));
    await Promise.race([send('Browser.close').catch(() => {}), wait(1500)]);
    return out;
  } finally {
    if (chrome.exitCode === null && !chrome.signalCode) { const gone = new Promise(ok => chrome.once('exit', ok)); chrome.kill(); await Promise.race([gone, wait(3000)]); }
    server.close();
    // Chrome yordamchi jarayonlari papkaga yana yozib ulgurishi mumkin: vaqtinchalik papka qolib ketsa, tekshiruv buzilmasin
    try { fs.rmSync(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 }); } catch { /* tizim keyin o'zi tozalaydi */ }
  }
}
