import base from './harness.js?raw';
import server from './server.js?raw';
import { explainError } from './errors.js';
import { buildPage } from './page.js';
import { WORKER_BOOT as BOOT } from './worker.js';

// Har ishga tushirishda yangi worker: dastur toza holatdan boshlanadi, cheksiz sikl esa sahifani qotirmaydi.
const harness = `${base}\n${server}`;
const LIMIT_MS = 10000;
const NAME = /dastur\.js/;
let current = null;


const blob = s => URL.createObjectURL(new Blob([s], { type: 'text/javascript' }));

// Natija Python bilan bir xil: { kind: 'result', out, error, passed, message } yoki { kind: 'timeout' | 'stopped' | 'loadError', out }
export function runJs({ src, checks = '', stdin = '', onStart }) {
  stopJs();
  return new Promise(resolve => {
    const urls = [blob(`${harness}\n${BOOT}`), blob(`${src}\n//# sourceURL=dastur.js`), ...(checks ? [blob(`${harnessChecks(checks)}`)] : [])];
    const lines = [];
    let error = null;
    const worker = new Worker(urls[0]);
    const finish = res => {
      if (current !== me) return;
      current = null;
      clearTimeout(timer);
      worker.terminate();
      urls.forEach(u => URL.revokeObjectURL(u));
      resolve({ out: lines.join('\n'), error, ...res });
    };
    const me = { stop: () => finish({ kind: 'stopped' }) };
    current = me;
    let timer = setTimeout(() => finish({ kind: 'timeout' }), LIMIT_MS);
    worker.onerror = e => { e.preventDefault(); if (!error) error = withHint({ name: 'Error', msg: e.message || '', line: NAME.test(e.filename || '') ? e.lineno : 0 }); finish({ kind: e.message ? 'result' : 'loadError' }); };
    worker.onmessage = ({ data }) => {
      if (data.t === 'started') onStart?.();
      else if (data.t === 'log') lines.push(data.text);
      else if (data.t === 'error') error = withHint(data.error);
      else if (data.t === 'done') finish({ kind: 'result', passed: !!data.passed, message: data.message });
    };
    worker.postMessage({ url: urls[1], checks: urls[2] || '', code: src, inputs: stdin ? stdin.split('\n') : [] });
  });
}
const harnessChecks = src => `globalThis.__lodexChecks = async (tekshir, teng, ushla, chiqish, kod) => {\n${src}\n};`;
const withHint = e => ({ ...e, hint: explainError(e.name, e.msg) });
export const stopJs = () => current?.stop();

export const pageSource = (code, lang, checks, guard) => buildPage(harness, code, lang, checks, guard);
export { withHint };
