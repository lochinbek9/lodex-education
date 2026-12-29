import * as js from './jsdocs/index.js';
import * as py from './pydocs/index.js';
import { docsStore } from '../api/docs.js';
import { highlightHtml, highlightJs } from '../lessons/js/highlight.js';
import { runJs, stopJs } from '../lessons/js/runner.js';
import { highlightPython } from '../lessons/python/highlight.js';
import { runPython, stopPython } from '../lessons/python/runner.js';

// Ikki darslik bitta sahifalardan foydalanadi (pages/PyDocs, PyDoc, PyQuiz). Farqi shu yerda.
// ns — i18n bo'limi, course — davomi bo'lgan kurs, source — mavzular tartibi olingan sayt.
export const PY_BOOK = {
  lang: 'python', base: '/python', ns: 'docs', ai: true, course: '/kurslar/python-noldan', source: { name: 'learnpython.org', href: 'https://www.learnpython.org/' },
  ...py, store: docsStore('docs'), run: runPython, stop: stopPython, paint: highlightPython, editor: () => null,
};
const OPENS = /[{[(]\s*$|=>\s*$/;
export const JS_BOOK = {
  lang: 'js', base: '/javascript', ns: 'jsdocs', source: { name: 'javascript.info', href: 'https://javascript.info/' },
  ...js, store: docsStore('jsdocs'), run: runJs, stop: stopJs, paint: (code, lang) => (lang === 'html' ? highlightHtml : highlightJs)(code),
  editor: lang => ({ paintCode: lang === 'html' ? highlightHtml : highlightJs, opens: OPENS, tab: '  ' }),
};
