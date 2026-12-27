import { lazyModules } from '../python/modules.js';

// AI kursi bosqichma-bosqich chiqadi. Yangi modul: mN.md yozing (o'zi ulanadi) va nomini upcoming dan olib tashlang.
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

Kod brauzerning o'zida ishlaydi: hech narsa o'rnatilmaydi, pullik xizmat yoki kalit kerak emas. Boshlash uchun Python asoslari (ro'yxat, sikl, funksiya) kifoya. Kurs modulma-modul chiqadi: dastlabki beshtasi ochiq, oxirgisi tayyorlanmoqda.`,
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
    "Neyron tarmoq, orqaga tarqatish va Adamni NumPy'da noldan yozish",
    "Qo'lda yozilgan raqamlarni taniydigan tarmoq qurish va uning zaif joyini topish",
    "O'zbekcha matnni tozalash, tasniflash va undan qidirish",
    "Tokenizator, attention va kichik transformerni noldan yozish",
    "Til modeli javobini tekshiradigan ishonchli dastur va RAG qidiruvini qurish",
    "scikit-learn'da tozalashdan bashoratgacha to'liq quvur qurish",
  ],
  modules: lazyModules('aim',
    import.meta.glob('./m*.md', { query: '?meta', import: 'default', eager: true }),
    import.meta.glob('./m*.md', { query: '?raw', import: 'default' }),
  ),
  upcoming: [
    'Yakuniy loyihalar va ishga tayyorgarlik',
  ],
};
