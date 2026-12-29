import harness from './harness.py?raw';

// Bitta Python oqimi barcha darslar uchun: Pyodide faqat bir marta yuklanadi
const LIMIT_MS = 10000;
let worker = null;
let pending = null;

function stop(result) {
  worker?.terminate();
  worker = null;
  finish(result);
}

function finish(result) {
  if (!pending) return;
  const p = pending;
  pending = null;
  clearTimeout(p.timer);
  p.resolve(result);
}

// Natija: { kind: 'result', out, error, passed, message } yoki { kind: 'timeout' | 'stopped' | 'loadError' }
export function runPython({ src, checks = '', stdin = '', prelude = '', onStart }) {
  if (pending) stop({ kind: 'stopped' });
  if (!worker) {
    worker = new Worker(new URL('./pyWorker.js', import.meta.url));
    worker.onmessage = ({ data }) => {
      if (!pending) return;
      if (data.type === 'started') {
        pending.onStart?.();
        pending.timer = setTimeout(() => stop({ kind: 'timeout' }), LIMIT_MS);
      } else if (data.type === 'result') finish({ kind: 'result', ...data.result });
      else stop({ kind: data.type === 'loadError' ? 'loadError' : 'stopped' });
    };
    worker.onerror = () => stop({ kind: 'loadError' });
  }
  return new Promise(resolve => {
    pending = { resolve, onStart, timer: null };
    worker.postMessage({ harness, src, checks, stdin, prelude });
  });
}

// Hech narsa ishlamayotgan bo'lsa, tayyor oqim saqlanadi: keyingi darsda Python qayta yuklanmaydi
export const stopPython = () => { if (pending) stop({ kind: 'stopped' }); };
