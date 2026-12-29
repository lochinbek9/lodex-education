import harness from './harness.js?raw';
import { explainError } from './errors.js';

// Har ishga tushirishda yangi worker: dastur toza holatdan boshlanadi, cheksiz sikl esa sahifani qotirmaydi.
const LIMIT_MS = 10000;
const NAME = /dastur\.js/;
let current = null;

const BOOT = `
self.addEventListener('error', e => { e.preventDefault(); self.__fail(e.error, e.message, e.lineno); });
self.addEventListener('unhandledrejection', e => { e.preventDefault(); const m = String(e.reason && e.reason.stack || '').match(/blob:[^)\\s]*:(\\d+):\\d+/); self.__fail(e.reason, '', m ? +m[1] : 0); });
self.__fail = (err, message, line) => {
  if (self.__failed) return; self.__failed = true;
  const d = err === undefined || err === null ? { name: (message.match(/(\\w*Error)/) || ['', 'Error'])[1], msg: message.replace(/^Uncaught /, '').replace(/^\\w*Error: /, '') } : __lodex.describe(err);
  self.__post({ t: 'error', error: { ...d, line } });
};
self.__post = self.postMessage.bind(self);
__lodex.post = self.__post;
self.onmessage = ({ data }) => {
  self.onmessage = null;
  __lodex.fakeDialogs(data.inputs);
  __lodex.idle(async () => {
    if (!data.checks || self.__failed) { self.__post({ t: 'done' }); return; }
    importScripts(data.checks);
    self.__post({ t: 'done', ...(await __lodex.check(self.__lodexChecks, data.code)) });
  });
  self.__post({ t: 'started' });
  importScripts(data.url);
};`;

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

// Sahifa oynasi: kod alohida, saytdan ajratilgan iframe ichida ishlaydi (sandbox: saytning xotirasi va hisobiga kira olmaydi)
const PAGE = `__lodex.post = m => parent.postMessage({ lodex: 1, ...m }, '*');
addEventListener('error', e => { const d = e.error ? __lodex.describe(e.error) : { name: 'Error', msg: e.message }; __lodex.post({ t: 'error', error: { ...d, line: e.lineno - __LINES__ } }); });
addEventListener('unhandledrejection', e => __lodex.post({ t: 'error', error: { ...__lodex.describe(e.reason), line: 0 } }));`;
export function pageSource(code, lang) {
  const doc = lang === 'html' ? code : `<script>\n${code.replace(/<\/script/gi, '<\\/script')}\n</script>`;
  const make = n => `<!doctype html><meta charset="utf-8"><style>body{font:16px/1.5 system-ui,sans-serif;margin:12px;color:#0f172a;background:#fff}</style><script>${harness}\n${PAGE.replace('__LINES__', n)}</script>\n`;
  const offset = make(0).split('\n').length - 1 + (lang === 'html' ? 0 : 1);
  return make(offset) + doc.replace(/^\s*<!doctype html>/i, '');
}
export { withHint };
