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
const sinov = async (tekshir, teng, ushla, chiqish) => {
${checks}
};
addEventListener('load', () => setTimeout(async () => {
  __lodex.post({ t: 'checked', ...(__lodex.failed ? { passed: false } : await __lodex.check(sinov, kod)) });
}, 60));
}`;

export function buildPage(harness, code, lang, checks = '') {
  const doc = lang === 'html' ? code : `<script>\n${safe(code)}\n</script>`;
  const test = checks ? CHECK(checks).replace('__KOD__', () => JSON.stringify(code)) : '';
  // Yordamchi skript o'zini o'chiradi: o'quvchi document.scripts da faqat o'z kodini ko'radi
  const make = n => `<!doctype html><meta charset="utf-8"><style>body{font:16px/1.5 system-ui,sans-serif;margin:12px;color:#0f172a;background:#fff}</style><script>${safe(`${harness}\n${BOOT.replace('__LINES__', n)}\n${test}`)}\ndocument.currentScript.remove();</script>\n`;
  const offset = make(0).split('\n').length - 1 + (lang === 'html' ? 0 : 1);
  return make(offset) + doc.replace(/^\s*<!doctype html>/i, '');
}
