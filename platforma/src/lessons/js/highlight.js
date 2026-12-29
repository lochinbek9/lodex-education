// JavaScript va HTML sintaksisini bo'yash (kutubxonasiz). Natija — xavfsiz HTML: butun matn avval escape qilinadi.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KEYWORDS = new Set('as async await break case catch class const continue debugger default delete do else export extends finally for from function get if import in instanceof let new of return set static super switch this throw try typeof var void while with yield'.split(' '));
const VALUES = new Set('true false null undefined NaN Infinity'.split(' '));
const BUILTINS = new Set('Array BigInt Boolean Date Error Function Infinity Intl JSON Map Math Number Object Promise Proxy RangeError ReferenceError Reflect RegExp Set String Symbol SyntaxError TypeError WeakMap WeakRef WeakSet alert confirm console document fetch globalThis isFinite isNaN parseFloat parseInt prompt queueMicrotask structuredClone setInterval setTimeout clearInterval clearTimeout window'.split(' '));
const TOKEN = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|`(?:\\[\s\S]|[^`\\])*`?)|(\b\d[\w.]*)|([\p{L}_$#][\p{L}\p{N}_$]*)|(\/(?![/*\s])(?:\\.|\[(?:\\.|[^\]\\\n])*\]|[^/\\\n[])+\/[a-z]*)|([)\]}])|([^\s\p{L}\p{N}])/gu;
const span = (cls, s) => (cls ? `<span class="${cls}">${esc(s)}</span>` : esc(s));

export function highlightJs(code) {
  let html = '', last = 0, prev = '', value = false;   // value: oldingi bo'lak qiymatmi (unda / — bo'lish, regex emas)
  for (let m; (TOKEN.lastIndex = last, m = TOKEN.exec(code));) {
    html += esc(code.slice(last, m.index));
    const [all, comment, string, number, word, regex] = m;
    if (regex && value) { html += '/'; last = m.index + 1; value = false; continue; }
    last = m.index + all.length;
    let cls = '';
    if (comment) cls = 'text-slate-400 italic';
    else if (string || regex) cls = 'text-emerald-300';
    else if (number) cls = 'text-orange-300';
    else if (word && prev !== '.') {
      if (KEYWORDS.has(word)) cls = 'text-fuchsia-300';
      else if (VALUES.has(word)) cls = 'text-orange-300';
      else if (prev === 'function' || prev === 'class') cls = 'text-amber-200';
      else if (BUILTINS.has(word)) cls = 'text-sky-300';
    }
    html += span(cls, all);
    if (!comment) { prev = all; value = !!(string || number || regex || m[6] || (word && !KEYWORDS.has(word)) || all === 'this' || all === 'super'); }
  }
  return html + esc(code.slice(last));
}

export function highlightHtml(code) {
  return code.split(/(<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>|<style\b[^>]*>[\s\S]*?<\/style>|<\/?[a-zA-Z][^>]*>|<!DOCTYPE[^>]*>)/i).map(x => {
    if (/^<!--/.test(x)) return span('text-slate-400 italic', x);
    const s = x.match(/^(<script\b[^>]*>)([\s\S]*?)(<\/script>)$/i), c = x.match(/^(<style\b[^>]*>)([\s\S]*?)(<\/style>)$/i);
    if (s) return tag(s[1]) + highlightJs(s[2]) + tag(s[3]);
    if (c) return tag(c[1]) + esc(c[2]) + tag(c[3]);
    return x.startsWith('<') ? tag(x) : esc(x);
  }).join('');
}
const tag = s => s.replace(/^(<[/!]?)([\w-]+)([\s\S]*?)(>?)$/, (_, a, name, rest, end) => esc(a) + span('text-fuchsia-300', name)
  + rest.split(/("[^"]*"|'[^']*')/).map(p => (/^["']/.test(p) ? span('text-emerald-300', p) : esc(p))).join('') + esc(end));
