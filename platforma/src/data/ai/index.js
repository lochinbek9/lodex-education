import { parseModule } from '../python/parse.js';
import m1 from './m1.md?raw';
import m2 from './m2.md?raw';
import m3 from './m3.md?raw';

// AI kursi bosqichma-bosqich chiqadi. Yangi modul: mN.md yozing, shu yerga ulang va nomini upcoming dan olib tashlang.
// upcoming bo'sh bo'lmaguncha kurs tugallangan hisoblanmaydi va sertifikat berilmaydi.
export const AI = {
  slug: 'ai-noldan',
  track: 'ai',
  title: 'AI: noldan amaliyotgacha',
  subtitle: "Ma'lumot tayyorlashdan neyron tarmoqlar va til modellarigacha: algoritmlarni o'zingiz yozasiz, natija brauzerda tekshiriladi",
  level: "Boshlang'ich – O'rta",
  status: 'open',
  free: true,
  color: 'from-violet-600 to-fuchsia-500',
  icon: 'network',
  description: `Kurs mashinali o'qitishni tayyor kutubxona tugmasini bosish emas, uning ichida nima bo'layotganini tushunish orqali o'rgatadi. Avval algoritmni NumPy'da o'zingiz yozasiz, keyin kasbiy kutubxonalarga o'tasiz.

Kod brauzerning o'zida ishlaydi: hech narsa o'rnatilmaydi, pullik xizmat yoki kalit kerak emas. Boshlash uchun Python asoslari (ro'yxat, sikl, funksiya) kifoya. Kurs modulma-modul chiqadi: dastlabki uchtasi ochiq, qolganlari tayyorlanmoqda.`,
  outcomes: [
    "Jadval ma'lumotini tozalash va modelga tayyorlash",
    "Chiziqli regressiya va gradient tushishini noldan yozish",
    "Modelni sodda asos bilan solishtirib, xatosini to'g'ri o'lchash",
    "Ortiqcha moslashish va ma'lumot sizishini aniqlash",
    "Kross-validatsiya bilan sozlama tanlash",
    "Logistik regressiya va softmaxni noldan yozish",
    "Precision, recall va ROC AUC ni to'g'ri o'qish",
    "Qaror chegarasini xatoning narxiga qarab tanlash",
    "Qaror daraxti, tasodifiy o'rmon va gradient boostingni qurish hamda sozlash",
    "Model nimaga tayanganini belgilar muhimligi bilan tushuntirish",
    "Javobsiz ma'lumotni k-means va PCA bilan tahlil qilish",
    "scikit-learn'da tozalashdan bashoratgacha to'liq quvur qurish",
  ],
  modules: [m1, m2, m3].map((raw, i) => parseModule(`aim${i + 1}`, raw)),
  upcoming: [
    'Neyron tarmoqlar noldan',
    'Matn va til modellari',
    'Yakuniy loyihalar va ishga tayyorgarlik',
  ],
};
