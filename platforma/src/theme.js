import { useEffect, useState } from 'react';

// Kunduzgi yoki tungi rejim. Foydalanuvchi tanlamaguncha qurilma sozlamasiga ergashadi.
// Birinchi holatni index.html dagi skript qo'yadi.
const KEY = 'lodex:theme';
const root = () => document.documentElement;
const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };

export function useTheme() {
  const [dark, setDark] = useState(() => typeof document !== 'undefined' && root().classList.contains('dark'));
  useEffect(() => { root().classList.toggle('dark', dark); }, [dark]);
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const follow = () => { if (!saved()) setDark(system.matches); };
    // Boshqa oynada almashtirilsa, bu oyna ham moslashadi
    const sync = e => { if (e.key === KEY) setDark(e.newValue ? e.newValue === 'dark' : system.matches); };
    system.addEventListener('change', follow);
    window.addEventListener('storage', sync);
    return () => { system.removeEventListener('change', follow); window.removeEventListener('storage', sync); };
  }, []);
  const toggle = () => {
    try { localStorage.setItem(KEY, dark ? 'light' : 'dark'); } catch { /* saqlanmasa ham almashadi */ }
    setDark(!dark);
  };
  return [dark, toggle];
}
