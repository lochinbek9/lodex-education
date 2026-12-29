import { lazyModules } from '../python/modules.js';

// Bolalar uchun Python: toshbaqa Toshvoy bilan rasm chizib o'rganiladi. Kattalar kursi alohida: /python (data/pydocs).
// Yangi modul: mN.md yozing, `npm run test:bolalar -- --write` rasm/mN.json ni yaratadi. Buyruqlar: lessons/turtle/toshbaqa.py, chizmalar: lessons/figures-tosh*.js.
const drawings = import.meta.glob('./rasm/m*.json', { import: 'default' });
const withDrawings = m => ({
  ...m,
  lessons: m.lessons.map(l => (l.type !== 'turtle' ? l : {
    ...l,
    load: async () => {
      const [lesson, all] = await Promise.all([l.load(), drawings[`./rasm/m${m.id.slice(2)}.json`]()]);
      return { ...lesson, rasm: all[l.id] };
    },
  })),
});

export const PYTHON_BOLALAR = {
  slug: 'python-bolalar',
  track: 'dasturlash',
  title: 'Python bolalar uchun',
  subtitle: "Toshbaqa Toshvoyga buyruq bering, u esa ekranda rasm chizadi. 10–14 yosh, dasturlashni bilish shart emas",
  level: '10–14 yosh',
  guest: true, // 15 yoshgacha: hisobsiz o'qiladi
  status: 'open',
  free: true,
  color: 'from-lime-500 to-emerald-600',
  icon: 'sparkle',
  description: `Bu kursda uzun nazariya yo'q. Har darsda qisqa hikoya, tushuntiruvchi rasm va tayyor misol bor. Siz misoldagi sonni o'zgartirasiz, nima bo'lganini ko'rasiz va keyin o'zingiz chizasiz. Toshvoy qaysi satrni bajarayotgani ekranda ko'rinib turadi.

Buyruqlar o'zbekcha, lekin til haqiqiy Python: o'zgaruvchi, shart, takrorlash va funksiya bu yerda ham xuddi kattalarnikidek yoziladi. Kurs oxirida o'z o'yiningiz yoki rasmingizni yaratasiz va xohlasangiz, kattalar Python kursiga o'tasiz.`,
  outcomes: [
    "Buyruqlarni to'g'ri tartibda yozish va xatosini topish",
    "Burchak va o'lchamni hisoblab, shakl chizish",
    "O'zgaruvchi, shart va takrorlashdan foydalanish",
    "O'z buyrug'ingizni (funksiya) yaratish",
    "Kichik o'yin va o'z loyihangizni yasash",
  ],
  modules: lazyModules('kp', import.meta.glob('./m*.md', { query: '?meta', import: 'default', eager: true }), import.meta.glob('./m*.md', { query: '?raw', import: 'default' })).map(withDrawings),
};
