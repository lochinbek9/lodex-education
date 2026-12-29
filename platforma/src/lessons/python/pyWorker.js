// Python alohida oqimda ishlaydi: cheksiz sikl sahifani qotirmaydi, uni to'xtatish mumkin.
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/';
let ready = null;

function load(harness) {
  ready ||= (async () => {
    importScripts(`${PYODIDE_URL}pyodide.js`);
    const py = await self.loadPyodide({ indexURL: PYODIDE_URL });
    py.runPython(harness);
    return py;
  })();
  return ready;
}

self.onmessage = async e => {
  const { harness, src, checks, stdin, prelude } = e.data;
  let py;
  try {
    py = await load(harness);
    // numpy, pandas kabi kutubxonalar kod import qilsagina yuklanadi (vaqt chegarasiga kirmaydi)
    // Tekshiruv kodi ham numpy ishlatishi mumkin, o'quvchi import satrini o'chirib qo'ygan bo'lsa ham
    for (const code of [src, checks]) if (code) await py.loadPackagesFromImports(code, { messageCallback: () => {} });
    // sklearn importi bir necha soniya oladi: u ham vaqt chegarasidan oldin bajariladi
    const preload = py.globals.get('_preload');
    preload(src);
    preload.destroy();
  } catch {
    ready = null;
    self.postMessage({ type: 'loadError' });
    return;
  }
  self.postMessage({ type: 'started' });
  try {
    const fn = py.globals.get('run_code');
    const proxy = fn(src, checks, stdin, prelude || '');
    const result = proxy.toJs({ dict_converter: Object.fromEntries });
    proxy.destroy();
    fn.destroy();
    self.postMessage({ type: 'result', result });
  } catch (err) {
    self.postMessage({ type: 'crash', message: String(err) });
  }
};
