// Bitta SQLite oqimi barcha darslar uchun. Natija: { kind: 'result', tables, notes, error, passed, message } yoki { kind: 'timeout' | 'stopped' | 'loadError' }
const LIMIT_MS = 5000;
let worker = null, pending = null;

function finish(result) {
  const p = pending;
  pending = null;
  if (p) { clearTimeout(p.timer); p.resolve(result); }
}
function stop(result) { worker?.terminate(); worker = null; finish(result); }

export function runSqlCode({ src, checks, solution, onStart }) {
  if (pending) stop({ kind: 'stopped' });
  if (!worker) {
    worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
    worker.onmessage = ({ data }) => {
      if (!pending) return;
      if (data.type === 'started') { pending.onStart?.(); pending.timer = setTimeout(() => stop({ kind: 'timeout' }), LIMIT_MS); }
      else if (data.type === 'result') finish({ kind: 'result', ...data.result });
      else stop({ kind: data.type === 'loadError' ? 'loadError' : 'stopped' });
    };
    worker.onerror = () => stop({ kind: 'loadError' });
  }
  return new Promise(resolve => { pending = { resolve, onStart }; worker.postMessage({ src, checks, solution }); });
}
export const stopSql = () => { if (pending) stop({ kind: 'stopped' }); };
