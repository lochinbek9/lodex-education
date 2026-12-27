// Tungi rejim. Tanlov platforma bilan umumiy (localStorage: lodex:theme), tanlanmagan bo'lsa qurilma sozlamasiga ergashadi.
// <head> ichida stillardan oldin ulanadi: sahifa oq bo'lib yonib ketmaydi. Nusxasi: simulyator/theme.js va qollanma/theme.js.
(function () {
  const KEY = 'lodex:theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  function apply(dark) {
    root.classList.toggle('dark', dark);
    document.querySelectorAll('[data-theme-toggle]').forEach(b => b.setAttribute('aria-pressed', dark));
    window.dispatchEvent(new CustomEvent('themechange', { detail: { dark } }));
  }
  const refresh = () => { const s = saved(); apply(s ? s === 'dark' : system.matches); };
  refresh();
  document.addEventListener('DOMContentLoaded', refresh);
  system.addEventListener('change', refresh);
  // Platformada yoki boshqa oynada almashtirilsa (dars ichidagi iframe ham), shu sahifa ham moslashadi
  window.addEventListener('storage', e => { if (e.key === KEY || e.key === null) refresh(); });
  document.addEventListener('click', e => {
    if (!e.target.closest('[data-theme-toggle]')) return;
    const dark = !root.classList.contains('dark');
    try { localStorage.setItem(KEY, dark ? 'dark' : 'light'); } catch (err) { /* saqlanmasa ham almashadi */ }
    apply(dark);
  });
})();
