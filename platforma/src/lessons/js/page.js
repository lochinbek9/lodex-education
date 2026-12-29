// Sahifa oynasining manbasi. Sayt (iframe) va test:jsdocs (haqiqiy brauzer) uchun bitta.
// Kod alohida, saytdan ajratilgan iframe ichida ishlaydi (sandbox: saytning xotirasi va hisobiga kira olmaydi).
export const SANDBOX = 'allow-scripts allow-modals allow-forms allow-popups';
// Chrome ajratilgan iframe ichidagi focus() ni shu ruxsatsiz bajarmaydi
export const ALLOW = 'focus-without-user-activation *';
const safe = s => s.replace(/<\/script/gi, '<\\/script');
const BOOT = `__lodex.post = m => parent.postMessage({ lodex: 1, ...m }, '*');
addEventListener('error', e => { if (!e.message) return; __lodex.failed = true; const d = e.error ? __lodex.describe(e.error) : { name: 'Error', msg: e.message }; __lodex.post({ t: 'error', error: { ...d, line: Math.max(0, e.lineno - __LINES__) } }); });
addEventListener('unhandledrejection', e => { __lodex.failed = true; __lodex.post({ t: 'error', error: { ...__lodex.describe(e.reason), line: 0 } }); });`;
// Mashq tekshiruvi sahifa yuklangach, uning ichida bajariladi. kut(ms) — kutish, hodisa(element, tur, xossalar) — foydalanuvchi amali
const CHECK = checks => `{
const kod = __KOD__;
const kut = ms => new Promise(r => setTimeout(r, ms));
const hodisa = (el, tur, x = {}) => {
  const K = /^(click|dblclick|contextmenu|mouse)/.test(tur) ? MouseEvent : /^pointer/.test(tur) ? PointerEvent : /^key/.test(tur) ? KeyboardEvent : /^focus|^blur/.test(tur) ? FocusEvent : /^input$/.test(tur) ? InputEvent : Event;
  return el.dispatchEvent(new K(tur, { bubbles: !/^(focus|blur|mouseenter|mouseleave|pointerenter|pointerleave)$/.test(tur), cancelable: true, ...x }));
};
// oyna({ en, tungi, harakatKam }) — @media shartlarini berilgan oyna uchun hisoblaydi: tekshiruv qurilma eni va sozlamasiga bog'liq bo'lmaydi
const asl = new Map();
const oyna = async ({ en = innerWidth, tungi = false, harakatKam = false } = {}) => {
  const px = v => parseFloat(v) * (/em$/.test(v) ? 16 : 1), N = '(-?[\\\\d.]+(?:px|r?em))';
  const amal = { '<': (a, b) => a < b, '<=': (a, b) => a <= b, '>': (a, b) => a > b, '>=': (a, b) => a >= b };
  const shart = f => {
    let m;
    if ((m = f.match(RegExp('^(min|max)-width: ?' + N + '$')))) return m[1] === 'min' ? en >= px(m[2]) : en <= px(m[2]);
    if ((m = f.match(RegExp('^width ?([<>]=?) ?' + N + '$')))) return amal[m[1]](en, px(m[2]));
    if ((m = f.match(RegExp('^' + N + ' ?(<=?) ?width ?(<=?) ?' + N + '$')))) return amal[m[2]](px(m[1]), en) && amal[m[3]](en, px(m[4]));
    if ((m = f.match(/^prefers-color-scheme: ?(dark|light)$/))) return (m[1] === 'dark') === tungi;
    if ((m = f.match(/^prefers-reduced-motion(?:: ?(reduce|no-preference))?$/))) return (m[1] !== 'no-preference') === harakatKam;
    return matchMedia('(' + f + ')').matches;
  };
  const hisob = t => t.split(',').some(q => { try { return Function('return !!(' + q.replace(/\\(([^()]+)\\)/g, (_, f) => ' ' + shart(f.trim()) + ' ').replace(/\\b(only|screen|all)\\b/g, m => m === 'only' ? '' : 'true').replace(/\\bprint\\b/g, 'false').replace(/\\band\\b/g, '&&').replace(/\\bor\\b/g, '||').replace(/\\bnot\\b(.*)/g, '!($1)') + ')')(); } catch { return false; } });
  const yur = rules => { for (const r of rules) { if (r instanceof CSSMediaRule) { if (!asl.has(r)) asl.set(r, r.media.mediaText); r.media.mediaText = hisob(asl.get(r)) ? 'all' : 'not all'; } if (r.cssRules) yur(r.cssRules); } };
  for (const s of document.styleSheets) yur(s.cssRules);
  document.documentElement.style.width = en === innerWidth ? '' : en + 'px';
  await kut(30);
};
const sinov = async (tekshir, teng, ushla, chiqish) => {
${checks}
};
addEventListener('load', () => setTimeout(async () => {
  __lodex.post({ t: 'checked', ...(__lodex.failed ? { passed: false } : await __lodex.check(sinov, kod)) });
}, 60));
}`;

// HTML darslikda (guard) havola va forma sahifani tashlab ketmaydi: qayerga borishi va nima yuborilishi yozib ko'rsatiladi
const GUARD = `addEventListener('click', e => {
  const a = e.target.closest?.('a[href]');
  if (!a || e.defaultPrevented) return;
  const href = a.getAttribute('href');
  if (href.startsWith('#')) { e.preventDefault(); const el = href.length > 1 ? document.getElementById(decodeURIComponent(href.slice(1))) : document.documentElement; el ? el.scrollIntoView() : console.log('[havola] ' + href + ': bunday id li element yo\\'q'); return; }
  if (a.target === '_blank' && /^https?:/.test(href)) return;
  e.preventDefault();
  console.log('[havola] ' + href + (a.hasAttribute('download') ? ' yuklab olinadi' : ' ochiladi'));
});
addEventListener('submit', e => {
  if (e.defaultPrevented) return;
  e.preventDefault();
  const f = e.target, by = e.submitter, how = ((by?.getAttribute('formmethod') || f.getAttribute('method')) || 'get').toUpperCase(), to = by?.getAttribute('formaction') || f.getAttribute('action') || '';
  const d = new URLSearchParams([...new FormData(f, by)].map(([k, v]) => [k, typeof v === 'string' ? v : v.name])).toString();
  console.log(how === 'POST' ? '[yuborildi] POST ' + (to || '(shu sahifa)') + '\\nTana: ' + (d || '(bo\\'sh)') : '[yuborildi] GET ' + to + '?' + d);
});`;

export function buildPage(harness, code, lang, checks = '', guard = false) {
  const doc = lang === 'html' ? code : `<script>\n${safe(code)}\n</script>`;
  const test = checks ? CHECK(checks).replace('__KOD__', () => JSON.stringify(code)) : '';
  // Yordamchi skript o'zini o'chiradi: o'quvchi document.scripts da faqat o'z kodini ko'radi
  const make = n => `<!doctype html><meta charset="utf-8"><style>body{font:16px/1.5 system-ui,sans-serif;margin:12px;color:#0f172a;background:#fff}</style><script>${safe(`${harness}\n${BOOT.replace('__LINES__', n)}\n${guard ? GUARD : ''}\n${test}`)}\ndocument.currentScript.remove();</script>\n`;
  const offset = make(0).split('\n').length - 1 + (lang === 'html' ? 0 : 1);
  return make(offset) + doc.replace(/^\s*<!doctype html>/i, '');
}
