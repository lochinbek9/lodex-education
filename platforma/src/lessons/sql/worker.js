// SQLite alohida oqimda ishlaydi: cheksiz so'rov sahifani qotirmaydi, uni to'xtatish mumkin.
import initSqlJs from 'sql.js/dist/sql-wasm.js';
import wasm from 'sql.js/dist/sql-wasm.wasm?url';
import { runSql } from './engine.js';

let ready = null;
self.onmessage = async ({ data }) => {
  let SQL;
  try { SQL = await (ready ||= initSqlJs({ locateFile: () => wasm, useOldExtensionFunctions: false })); }
  catch { ready = null; self.postMessage({ type: 'loadError' }); return; }
  self.postMessage({ type: 'started' });
  try { self.postMessage({ type: 'result', result: runSql(SQL, data) }); }
  catch (e) { self.postMessage({ type: 'crash', message: String(e) }); }
};
