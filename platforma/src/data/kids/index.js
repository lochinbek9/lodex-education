import { lazyModules } from '../python/modules.js';

// Bolalar uchun sun'iy intellekt darslari. Mavzular "Yangi O'zbekiston universiteti"ning "Sun'iy idrok" qo'llanmalariga mos,
// matn va mashqlar o'zimizniki. Yangi yosh kursi: papka oching (masalan, b14/m1.md) va shu ro'yxatga qo'shing.
export const KIDS_7 = {
  slug: 'si-bolalar',
  track: 'bolalar',
  title: "Zukko bilan sun'iy intellekt",
  subtitle: "Dilnoza, Sardor va dastur Zukko hikoyalari, o'yinlar hamda birinchi o'rgatilgan model",
  level: '7–10 yosh',
  guest: true, // 15 yoshgacha: hisobsiz o'qiladi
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
  guest: true, // 15 yoshgacha: hisobsiz o'qiladi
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

export const KIDS_14 = {
  slug: 'si-14-15',
  optional: ['kd12'], // qo'shimcha modul: sertifikat va foizga kirmaydi
  track: 'bolalar',
  title: "Sun'iy intellekt: 14–15 yosh",
  subtitle: "Neyronni sozlang, robotga mukofot tuzing, xato narxini hisoblang va Python'da birinchi modelingizni yozing",
  level: '14–15 yosh',
  guest: true, // 15 yoshgacha: hisobsiz o'qiladi
  status: 'open',
  free: true,
  color: 'from-emerald-600 to-cyan-500',
  icon: 'network',
  description: `Bu kurs «SI nima?» degan savoldan «u nega shunday qaror qildi va buni kim tekshiradi?» degan savolgacha olib boradi. Siz neyron vaznlarini qo'lda sozlaysiz, yorliqsiz ma'lumotni guruhlaysiz, robotning noto'g'ri mukofotini tuzatasiz, qaror chegarasini tanlaysiz va kichik tizimni audit qilasiz.

Asosiy o'n bir mavzu uchun dasturlash kerak emas. Kurs jamoaviy loyiha himoyasi bilan tugaydi. Undan keyin istaganlar shu g'oyalarni qo'shimcha modulda Python kodida yozadi.`,
  outcomes: [
    "Qoidali dastur va o'rgangan modelni dalil bilan ajratish",
    "O'lchash, tanish va qaror xatolarini farqlash",
    'Algoritmlarni tezligi va mezoni bo\'yicha solishtirish',
    "Bitta neyron qanday hisoblashi va o'rganishini ko'rsatish",
    "Nazoratli, nazoratsiz va rag'bat asosida o'rganishni qo'llash",
    'Biryoqlamalikni guruhlar bo\'yicha o\'lchash, sababni birga o\'zgarishdan ajratish',
    'Xato narxiga qarab qaror chegarasini tanlash',
    "Chatbot da'volari va deepfake'ni tekshirish",
    "Ilovani olti maxfiylik qoidasi bo'yicha baholash",
    'Kichik modelni Python\'da yozish (qo\'shimcha)',
    'SI loyihasini tuzish va himoya qilish',
  ],
  modules: lazyModules('kd', import.meta.glob('./b14/m*.md', { query: '?meta', import: 'default', eager: true }), import.meta.glob('./b14/m*.md', { query: '?raw', import: 'default' })),
};

export const KIDS_16 = {
  slug: 'si-16-18',
  optional: ['ke12'], // qo'shimcha modul: sertifikat va foizga kirmaydi
  track: 'bolalar',
  title: "Sun'iy intellekt: 16–18 yosh",
  subtitle: "Gradient tushish, tokenlar, adolat o'lchovlari va anonimlik: tizimni ichidan tushuning, sinang va audit qiling",
  level: '16–18 yosh',
  status: 'open',
  free: true,
  color: 'from-slate-700 to-indigo-500',
  icon: 'network',
  description: `Bu kurs tayyor javoblarni emas, tekshirish usullarini beradi. Siz yo'qotish chizig'ida eng past nuqtani topasiz, modelning yodlayotganini aniqlaysiz, o'zbekcha matndan token lug'ati yaratasiz, adolatning uch o'lchovi nega to'qnashishini ko'rasiz va jadvalni anonimlashtirasiz.

Har mavzu kichik tadqiqot bilan tugaydi. Asosiy o'n bir mavzu uchun dasturlash kerak emas, maktab algebrasi yetadi. Kurs bitiruv loyihasi va model kartasi himoyasi bilan yakunlanadi. Undan keyin istaganlar qo'shimcha modulda gradient tushish, tokenlashtirgich va audit vositasini Python'da yozadi.`,
  outcomes: [
    "Tor va umumiy SI haqidagi da'volarni ta'rif va sinov bilan baholash",
    'Model qaysi belgiga tayanganini tajribada topish',
    "Algoritmlarni ma'lumot o'sishi va mezon bo'yicha solishtirish",
    "Gradient tushish va teskari uzatish g'oyasini tushuntirish, bir necha qadamini qo'lda hisoblash",
    'Ortiqcha moslashishni aniqlash va halol sinov tuzish',
    "Adolatning uch o'lchovini hisoblash va tanlovni asoslash",
    'Kalibrlash, aniqlik darajasi va qamrovni farqlash',
    "Til modeli qanday ishlashi va nega to'qishini tushuntirish",
    'Mualliflik, deepfake va SI yordamidan halol foydalanish masalalarini tahlil qilish',
    "Ma'lumotni anonimlashtirish va tizim xavfini baholash",
    "Loyihani asos bilan solishtirib, model kartasi bilan himoya qilish",
  ],
  modules: lazyModules('ke', import.meta.glob('./b16/m*.md', { query: '?meta', import: 'default', eager: true }), import.meta.glob('./b16/m*.md', { query: '?raw', import: 'default' })),
};
