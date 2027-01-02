import * as git from './gitdocs/index.js';
import * as html from './htmldocs/index.js';
import * as js from './jsdocs/index.js';
import { VIDEOS } from './jsdocs/videos.js';
import * as py from './pydocs/index.js';
import * as sql from './sqldocs/index.js';
import { docsStore } from '../api/docs.js';
import { highlightGit } from '../lessons/git/highlight.js';
import { highlightHtml, highlightJs } from '../lessons/js/highlight.js';
import { runJs, stopJs } from '../lessons/js/runner.js';
import { highlightPython } from '../lessons/python/highlight.js';
import { runPython, stopPython } from '../lessons/python/runner.js';
import { highlightSql } from '../lessons/sql/highlight.js';
import { runSqlCode, stopSql } from '../lessons/sql/runner.js';

// Besh darslik bitta sahifalardan foydalanadi (pages/PyDocs, PyDoc, PyQuiz). Farqi shu yerda.
// guard — misoldagi havola va forma saytdan chiqib ketmaydi, nima yuborilgani sahifa ostida yoziladi (lessons/js/page.js).
// ns — i18n bo'limi, cert — sertifikat beriladi, source — mavzular tartibi olingan sayt.
export const PY_BOOK = {
  lang: 'python', base: '/python', ns: 'docs', ai: true, cert: true, source: { name: 'learnpython.org', href: 'https://www.learnpython.org/' },
  ...py, store: docsStore('docs'), run: runPython, stop: stopPython, paint: highlightPython, editor: () => null,
};
const OPENS = /[{[(]\s*$|=>\s*$/;
export const JS_BOOK = {
  lang: 'js', base: '/javascript', ns: 'jsdocs', cert: true, source: { name: 'javascript.info', href: 'https://javascript.info/' },
  ...js, videos: VIDEOS, store: docsStore('jsdocs'), run: runJs, stop: stopJs, paint: (code, lang) => (lang === 'html' ? highlightHtml : highlightJs)(code),
  editor: lang => ({ paintCode: lang === 'html' ? highlightHtml : highlightJs, opens: OPENS, tab: '  ' }),
};
export const HTML_BOOK = {
  lang: 'html', base: '/html-css', ns: 'htmldocs', guard: true, cert: true, source: { name: 'developer.mozilla.org', href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development' },
  ...html, store: docsStore('htmldocs'), run: runJs, stop: stopJs, paint: highlightHtml, editor: () => ({ paintCode: highlightHtml, opens: /<[a-z][\w-]*(\s[^<>]*)?>\s*$|\{\s*$/i, tab: '  ' }),
};
export const SQL_BOOK = {
  lang: 'sql', base: '/sql', ns: 'sqldocs', cert: true, source: { name: 'sqlite.org', href: 'https://www.sqlite.org/lang.html' },
  ...sql, store: docsStore('sqldocs'), run: runSqlCode, stop: stopSql, paint: highlightSql, editor: () => ({ paintCode: highlightSql, opens: /\(\s*$/, tab: '  ' }),
};
// Git kursida kod oynasi o'rniga terminal ochiladi (lessons/git/GitTerminal.jsx)
export const GIT_BOOK = {
  lang: 'git', base: '/git', ns: 'gitdocs', cert: true, source: { name: 'git-scm.com', href: 'https://git-scm.com/docs' },
  ...git, store: docsStore('gitdocs'), run: null, stop: () => {}, paint: highlightGit, editor: () => null,
};
