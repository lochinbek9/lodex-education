// Terminal chiqishini va buyruq satrini bo'yash. Natija — xavfsiz HTML: matn avval escape qilinadi.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (c, s) => `<span class="${c}">${esc(s)}</span>`;
const RED = 'text-rose-300', GREEN = 'text-emerald-300', CYAN = 'text-sky-300', YELLOW = 'text-amber-300', BOLD = 'font-semibold text-white';

const labels = s => { const m = s.match(/^( ?\()(.*)(\).*)$/s); return m ? esc(m[1]) + m[2].split(', ').map(x => span(/^HEAD/.test(x) ? CYAN : /^tag/.test(x) ? YELLOW : GREEN, x)).join(', ') + esc(m[3]) : esc(s); };
export function paintOutput(cmd, text) {
  const sub = cmd.match(/git\s+([\w-]+)/)?.[1];
  if (!sub) return esc(text);
  let staged = false, two = false;
  return text.split('\n').map(l => {
    if (sub === 'status' || sub === 'commit' || (sub === 'stash' && /^(\t|Changes|Unmerged|Untracked)/.test(l))) {
      if (/^Changes to be committed/.test(l)) staged = true; else if (/^(Changes not|Untracked|Unmerged)/.test(l)) staged = false;
      if (/^\t/.test(l)) return span(staged ? GREEN : RED, l);
      const m = l.match(/^([ MADRU?])([ MADRU?]) (?=\S)/);
      return m ? span(m[1] === '?' ? RED : GREEN, m[1]) + span(RED, m[2]) + esc(l.slice(2)) : esc(l);
    }
    if (/^CONFLICT/.test(l)) return span(RED, l);
    if (/^(diff|show|log|merge|pull|stash)$/.test(sub)) {
      if (/^diff --/.test(l)) two = /^diff --cc/.test(l);
      if (two && /^( [+-]|[+-] )/.test(l)) return span(/\+/.test(l.slice(0, 2)) ? GREEN : RED, l);
      if (/^(diff --\w+|index |--- |\+\+\+ |new file|deleted file|similarity|rename )/.test(l)) return span(BOLD, l);
      if (/^@@/.test(l)) return l.replace(/^(@@@?.*?@@@?)(.*)$/, (_, a, b) => span(CYAN, a) + esc(b));
      if (l[0] === '+') return span(GREEN, l);
      if (l[0] === '-') return span(RED, l);
      const c = l.match(/^(commit [0-9a-f]{40})(.*)$/);
      if (c) return span(YELLOW, c[1]) + labels(c[2]);
      const s = l.match(/^( .+\| +\d+ )(\+*)(-*)$/);
      if (s) return esc(s[1]) + span(GREEN, s[2]) + span(RED, s[3]);
    }
    const h = l.match(/^([*|\\/_ ]*)([0-9a-f]{7,40})( \(.*?\))?( .*)$/);
    if (h && /^(log|reflog|show|branch)$/.test(sub)) return esc(h[1]) + span(YELLOW, h[2]) + (h[3] ? labels(h[3]) : '') + esc(h[4]);
    if (sub === 'branch' && l[0] === '*') return `* ${span(GREEN, l.slice(2))}`;
    return esc(l);
  }).join('\n');
}

// Buyruq satri: birinchi so'z, belgilar (-m, --oneline), matn va izoh. Chiqish satrlari o'zgarmaydi
export const highlightGit = code => code.split('\n').map(line => {
  let word = 0, html = '', last = 0;
  if (/^\s*#/.test(line)) return span('italic text-slate-400', line);
  for (const m of line.matchAll(/("(?:[^"\\]|\\.)*"?|'[^']*'?)|(&&|\|\||[|;]|>>?)|(\s#.*$)|([^\s"'|;>&]+)/g)) {
    html += esc(line.slice(last, m.index)); last = m.index + m[0].length;
    const [all, str, op, com, w] = m;
    if (op) { word = /^>/.test(op) ? 9 : 0; html += span('text-slate-400', all); continue; }
    html += str ? span('text-emerald-300', all) : com ? span('italic text-slate-400', all) : word === 0 ? span('text-sky-300', all) : /^-/.test(w) ? span('text-amber-300', all) : esc(all);
    word++;
  }
  return html + esc(line.slice(last));
}).join('\n');
