// Tashriflar statistikasi (Vercel Web Analytics). Cookie yo'q; ism, email, javob va kod yuborilmaydi.
// Skriptni Vercel o'zi beradi: loyihada Analytics yoqilib, sayt qayta chiqarilgach ishlaydi. Sahifadan sahifaga o'tishni o'zi sanaydi.
const SRC = '/_vercel/insights/script.js';
const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/;

// Manzildagi ? va # qismi yuborilmaydi: faqat qaysi sahifa ochilgani kerak
export const cleanEvent = e => ({ ...e, url: e.url.split(/[?#]/)[0] });

// Brauzerida "kuzatilmasin" belgisini yoqqan odam sanalmaydi
export const allowed = (loc, nav) => !LOCAL.test(loc.hostname) && nav.doNotTrack !== '1' && !nav.globalPrivacyControl;

export function startStats() {
  if (!import.meta.env.PROD || !allowed(window.location, navigator)) return;
  window.va = window.va || function va(...args) { (window.vaq = window.vaq || []).push(args); };
  window.va('beforeSend', cleanEvent);
  const s = document.createElement('script');
  s.src = SRC;
  s.defer = true;
  document.head.appendChild(s);
}
