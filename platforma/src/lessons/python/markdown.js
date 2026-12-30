import { Marked } from 'marked';
import { highlightPython } from './highlight.js';
import { highlightGit } from '../git/highlight.js';
import { highlightSql } from '../sql/highlight.js';
import { highlightCss, highlightHtml, highlightJs } from '../js/highlight.js';

const PAINT = { python: highlightPython, js: highlightJs, html: highlightHtml, css: highlightCss, sql: highlightSql, git: highlightGit };
// Matn o'zimizniki (data/pydocs), tashqi foydalanuvchi kiritmasi emas
const md = new Marked({
  gfm: true,
  renderer: { code: ({ text, lang }) => (PAINT[lang] ? `<pre><code>${PAINT[lang](text)}</code></pre>` : false) },
});

// Keng jadval telefonda sahifani emas, o'zini yon tomonga suradi
export const wrapTables = html => html.replace(/<table>/g, '<div class="doc-table"><table>').replace(/<\/table>/g, '</table></div>');
export const toHtml = text => wrapTables(md.parse(text));
export const toInline = text => md.parseInline(text);
