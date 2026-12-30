// SQL sintaksisini bo'yash. Natija — xavfsiz HTML: butun matn avval escape qilinadi.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KEYWORDS = new Set('select from where and or not in is null like between order by asc desc limit offset group having distinct as case when then else end join inner left right full outer cross on using union all except intersect exists with recursive insert into values update set delete returning conflict do nothing create table view index unique drop alter add column rename to primary key foreign references check default constraint begin commit rollback transaction over partition rows range preceding following current row unbounded escape glob collate explain query plan pragma if cast nulls first last filter true false'.split(' '));
const TOKEN = /(--[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|('(?:[^']|'')*'?)|("[^"]*"?)|(\b\d[\d.]*)|([^\W\d]\w*)(?=(\s*\()?)/gu;

export function highlightSql(code) {
  let html = '', last = 0;
  for (const m of code.matchAll(TOKEN)) {
    html += esc(code.slice(last, m.index));
    last = m.index + m[0].length;
    const [all, comment, string, , number, word, call] = m;
    const cls = comment ? 'text-slate-400 italic' : string ? 'text-emerald-300' : number ? 'text-orange-300'
      : word && KEYWORDS.has(word.toLowerCase()) ? 'text-fuchsia-300' : word && call ? 'text-sky-300' : '';
    html += cls ? `<span class="${cls}">${esc(all)}</span>` : esc(all);
  }
  return html + esc(code.slice(last));
}
