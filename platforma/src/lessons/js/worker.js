// Worker ichidagi boshlang'ich kod: sayt (runner.js) va test:jsdocs (haqiqiy brauzer) uchun bitta.
export const WORKER_BOOT = `
self.addEventListener('error', e => { e.preventDefault(); self.__fail(e.error, e.message, e.lineno); });
self.addEventListener('unhandledrejection', e => { e.preventDefault(); const m = String(e.reason && e.reason.stack || '').match(/blob:[^)\\s]*:(\\d+):\\d+/); self.__fail(e.reason, '', m ? +m[1] : 0); });
self.__fail = (err, message, line) => {
  if (self.__failed) return; self.__failed = true;
  const d = err === undefined || err === null ? { name: (message.match(/(\\w*Error)/) || ['', 'Error'])[1], msg: message.replace(/^Uncaught /, '').replace(/^\\w*Error: /, '') } : __lodex.describe(err);
  self.__post({ t: 'error', error: { ...d, line } });
};
self.__post = self.postMessage.bind(self);
__lodex.post = self.__post;
if (self.IDBFactory) {
  const open = IDBFactory.prototype.open, del = IDBFactory.prototype.deleteDatabase, tx = IDBDatabase.prototype.transaction;
  const watch = r => { const free = __lodex.hold(); for (const t of ['success', 'error', 'blocked']) r.addEventListener(t, () => setTimeout(free)); return r; };
  IDBFactory.prototype.open = function (...a) { return watch(open.apply(this, a)); };
  IDBFactory.prototype.deleteDatabase = function (...a) { return watch(del.apply(this, a)); };
  IDBDatabase.prototype.transaction = function (...a) { const t = tx.apply(this, a), free = __lodex.hold(); for (const k of ['complete', 'abort']) t.addEventListener(k, () => setTimeout(free)); return t; };
}
self.onmessage = ({ data }) => {
  self.onmessage = null;
  __lodex.fakeDialogs(data.inputs);
  __lodex.idle(async () => {
    if (!data.checks || self.__failed) { self.__post({ t: 'done' }); return; }
    importScripts(data.checks);
    self.__post({ t: 'done', ...(await __lodex.check(self.__lodexChecks, data.code)) });
  }, data.code);
  self.__post({ t: 'started' });
  importScripts(data.url);
};`;
