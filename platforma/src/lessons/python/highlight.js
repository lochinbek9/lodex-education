// Python sintaksisini bo'yash (kutubxonasiz). Natija — xavfsiz HTML: butun matn avval escape qilinadi.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const KEYWORDS = new Set('False None True and as assert async await break class continue def del elif else except finally for from global if import in is lambda match case nonlocal not or pass raise return try while with yield'.split(' '));
const BUILTINS = new Set('abs all any bool bytes callable dict dir divmod enumerate filter float format frozenset getattr globals hasattr hash help id input int isinstance issubclass iter len list map max min next object open pow print property range repr reversed round set setattr slice sorted staticmethod classmethod str sum super tuple type vars zip self'.split(' '));
const TOKEN = /(#[^\n]*)|((?:\b[rbfuRBFU]{1,2})?(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(@[\w.]+)|(\b\d[\w.]*)|([^\W\d]\w*)/gu;

export function highlightPython(code) {
  let html = '';
  let last = 0;
  let prev = '';
  for (const m of code.matchAll(TOKEN)) {
    html += esc(code.slice(last, m.index));
    last = m.index + m[0].length;
    const [all, comment, string, decorator, number, word] = m;
    let cls = '';
    if (comment) cls = 'text-slate-400 italic';
    else if (string) cls = 'text-emerald-300';
    else if (decorator) cls = 'text-amber-300';
    else if (number) cls = 'text-orange-300';
    else if (word && KEYWORDS.has(word)) cls = 'text-fuchsia-300';
    else if (word && (prev === 'def' || prev === 'class')) cls = 'text-amber-200';
    else if (word && BUILTINS.has(word)) cls = 'text-sky-300';
    html += cls ? `<span class="${cls}">${esc(all)}</span>` : esc(all);
    prev = word || '';
  }
  return html + esc(code.slice(last));
}
