import { lazyModules } from './modules.js';

// Darslar matni o'zimizniki. Mavzular Stack Overflow'da eng ko'p ovoz olgan Python savollari
// bo'yicha tanlangan, ko'pchilik darslarda asl savollarga havola bor.
export const PYTHON = {
  slug: 'python-noldan',
  track: 'dasturlash',
  title: 'Python: noldan murakkabgacha',
  subtitle: "Birinchi print() dan dekoratorlar va algoritmlargacha: kodni brauzerda yozasiz, natija avtomatik tekshiriladi",
  level: "Noldan yuqorigacha",
  status: 'open',
  free: true,
  color: 'from-sky-600 to-emerald-500',
  icon: 'code',
  description: `Kurs dasturlashni umuman bilmaydiganlar uchun boshlanadi va murakkab mavzulargacha boradi. Hech narsa o'rnatish shart emas: Python to'g'ridan-to'g'ri brauzerda ishlaydi.

Mavzular Stack Overflow'da butun dunyo dasturchilari eng ko'p so'ragan savollar asosida tanlangan. Har bir darsda o'zbekcha tushuntirish, amaliy topshiriq, maslahatlar, ko'pchiligida esa asl savollarga havolalar bor. Kurs oxirida uchta loyiha bajariladi.`,
  outcomes: [
    "O'zgaruvchi, shart, sikl va funksiyalar bilan mustaqil dastur yozish",
    "Ro'yxat, lug'at, fayl va JSON ma'lumotlari bilan ishlash",
    "Class, meros, generator va dekoratorlardan foydalanish",
    "Xatolarni topish va eng ko'p uchraydigan tuzoqlardan qochish",
    "Tez ishlaydigan kod yozish: murakkablik va memoizatsiya",
    "Robot tili, labirintda yo'l topish va datchik tahlili loyihalari",
  ],
  modules: lazyModules('pym',
    import.meta.glob('./m*.md', { query: '?meta', import: 'default', eager: true }),
    import.meta.glob('./m*.md', { query: '?raw', import: 'default' }),
  ),
};
