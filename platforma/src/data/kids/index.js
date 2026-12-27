import { lazyModules } from '../python/modules.js';

// Bolalar uchun sun'iy intellekt darslari. Mavzular "Yangi O'zbekiston universiteti"ning "Sun'iy idrok" qo'llanmalariga mos,
// matn va mashqlar o'zimizniki. Yangi yosh kursi: papka oching (masalan, b14/m1.md) va shu ro'yxatga qo'shing.
export const KIDS_7 = {
  slug: 'si-bolalar',
  track: 'bolalar',
  title: "Zukko bilan sun'iy intellekt",
  subtitle: "Dilnoza, Sardor va dastur Zukko hikoyalari, o'yinlar hamda birinchi o'rgatilgan model",
  level: '7–10 yosh',
  status: 'open',
  free: true,
  color: 'from-amber-500 to-pink-500',
  icon: 'sparkle',
  description: `Dilnoza sinfiga sun'iy intellekt haqida gapirib berishi kerak. U Zukko bilan tanishadi va birga savol berishni, modelni o'rgatishni, xatoni topishni o'rganadi. Har bir mavzuda qisqa hikoya, o'yin va kichik test bor.

Matnlar qisqa. O'qishni endi o'rganayotgan bolalar darslarni kattalar bilan birga o'tishi mumkin.`,
  outcomes: [
    "Sun'iy intellekt robot ham, sehr ham emasligini tushuntirish",
    'Aniq savol va aniq ko\'rsatma berish',
    "Rasm chizib, kichik modelni o'zi o'rgatish",
    'Dastur nega adashishini topish',
    "Nimani internetda yozmaslik kerakligini bilish",
    "Qachon kattalarga murojaat qilishni ajratish",
  ],
  modules: lazyModules('kb', import.meta.glob('./b7/m*.md', { query: '?meta', import: 'default', eager: true }), import.meta.glob('./b7/m*.md', { query: '?raw', import: 'default' })),
};

export const KIDS_11 = {
  slug: 'si-11-13',
  track: 'bolalar',
  title: "Sun'iy intellekt: 11–13 yosh",
  subtitle: "Sensordan deepfake'gacha: modelni o'rgating, ma'lumotni davolang, lentani boshqaring va o'z loyihangizni himoya qiling",
  level: '11–13 yosh',
  status: 'open',
  free: true,
  color: 'from-violet-600 to-sky-500',
  icon: 'network',
  description: `Bu kurs sun'iy intellektni sinab ko'rib o'rgatadi. Siz o'z rasmlaringiz bilan model o'rgatasiz, yorliqlarni buzib, natijasini ko'rasiz, robot dasturidagi xatoni tuzatasiz va ilovalarning ortiqcha ruxsatlarini yopasiz.

Dasturlashni bilish shart emas. Har bir mavzu amaliy ish bilan tugaydi: ularni uyda ham, sinfda ham bajarsa bo'ladi. Oxirida maktabingiz uchun SI loyihasini tayyorlaysiz.`,
  outcomes: [
    'Sun\'iy intellektni oddiy dasturdan ajratish',
    'Kompyuter rasmni sonlar orqali qanday "ko\'rishini" tushuntirish',
    'Algoritm tuzish va uning xatosini topish',
    "Modelni o'rgatish, sinash va xatosining sababini aniqlash",
    "Biryoqlama ma'lumotni topib, to'plamni yaxshilash",
    'Taxmin, mezon va qarorni farqlash',
    "Chatbot javobi va deepfake'ni tekshirish",
    "Shaxsiy ma'lumotni himoya qilish",
    "O'z SI loyihasini tuzish va himoya qilish",
  ],
  modules: lazyModules('kc', import.meta.glob('./b11/m*.md', { query: '?meta', import: 'default', eager: true }), import.meta.glob('./b11/m*.md', { query: '?raw', import: 'default' })),
};
