// «Ofis dasturlari» yo'nalishi. Dars mazmuni faqat dars ochilganda, har modul alohida yuklanadi
const FILES = { w1: () => import('./word.js'), w2: () => import('./uzun.js'), w3: () => import('./bezak.js'), w4: () => import('./loyiha.js'), w5: () => import('./aniq.js'), w6: () => import('./kurs.js'), w7: () => import('./birga.js'), w8: () => import('./ish.js') };
const load = id => () => FILES[id.slice(0, 2)]().then(m => ({ id, type: 'word', ...m.WORD_LESSONS[id] }));
const lesson = (id, title, minutes) => ({ id, type: 'word', title, minutes, load: load(id) });

export const WORD = {
  slug: 'word-noldan',
  track: 'ofis',
  title: 'Word: noldan ish hujjatigacha',
  subtitle: "Ish hujjatlarini Word'ga o'xshash mashq oynasida tayyorlaysiz: kerakli tugma ko'rsatiladi, natija avtomatik tekshiriladi",
  level: "Boshlang'ich",
  status: 'open',
  free: true,
  color: 'from-blue-700 to-cyan-500',
  icon: 'doc',
  description: `Kurs Word bilan ishlamagan yoki uni «amallab» ishlatib yurgan kattalar uchun. Dastur o'rnatish shart emas: mashq oynasi brauzerda ochiladi, tugmalar joyi va nomi esa Microsoft Word'dagidek.

36 dars sakkiz modulga bo'lingan: birinchi hujjatlar, uzun hujjat, jadval va rasm, ish hujjatlari, aniq va tez ishlash, kurs ishi va diplom, birgalikda ishlash, ofis ishi. To'rtinchi modul oxirida xom matndan to'liq nizom, oltinchisida kurs ishi yig'asiz. Kurs vaqt belgilangan imtihon bilan tugaydi: uchta hujjat, ustoz yordamisiz.

Har dars ikki qismdan iborat. Avval kerakli tugma yoritiladi va siz uni o'zingiz bosasiz. Keyin shunga o'xshash hujjatni yordamsiz tayyorlaysiz. Tayyor hujjatni .docx qilib saqlab, haqiqiy Word'da ochsa bo'ladi.

Mashqlar uchun kompyuter kerak: telefonda lentadagi tugmalar sig'maydi. Mashq oynasi Microsoft kompaniyasiga tegishli emas va u bilan bog'liq emas.`,
  outcomes: [
    "Matnni belgilash, shrift va o'lchamni hujjat talabiga moslash",
    "Abzasni bo'sh joylarsiz, to'g'ri sozlamalar bilan tekislash",
    "Ro'yxat va jadval tuzish",
    "Uslublar bilan butun hujjat ko'rinishini bir joydan boshqarish va mundarija yig'ish",
    "Rasm, kolontitul va sahifa raqamlarini to'g'ri qo'yish, hujjatni chop etishga tayyorlash",
    "Yashirin belgilar, format nusxasi, tabulyatsiya va ko'p darajali raqamlash bilan tez va aniq ishlash",
    "Kurs ishi yoki diplomni rasmiylashtirish: snoska, manbalarga havola, rasm va jadvallar ro'yxati, bo'limlar, formula",
    "Hamkasblar bilan ishlash: izoh, tuzatishlarni kuzatish va hal qilish, PDF va hujjat himoyasi",
    "Jadvalda saralash va hisoblash, ro'yxat bo'yicha ommaviy xat, shablon va shartnoma tayyorlash",
    "Ariza, rasmiy xat, bayonnoma, rezyume va hisobotni talab bo'yicha rasmiylashtirib, .docx faylga saqlash",
  ],
  modules: [{
    id: 'w1', title: 'Birinchi hujjatlar',
    lessons: [
      lesson('w1-1', 'Matn va shrift', 15),
      lesson('w1-2', 'Abzas: tekislash va oraliqlar', 15),
      lesson('w1-3', "Ro'yxat va jadval", 20),
      lesson('w1-4', 'Yakuniy ish: ariza', 25),
    ],
  }, {
    id: 'w2', title: 'Uzun hujjat',
    lessons: [
      lesson('w2-1', 'Uslublar: sarlavha va matn', 15),
      lesson('w2-2', "Uslubni talabga moslash", 20),
      lesson('w2-3', 'Sahifa uzilishi va mundarija', 20),
      lesson('w2-4', 'Kolontitul va sahifa raqami', 15),
      lesson('w2-5', 'Chop etish', 15),
    ],
  }, {
    id: 'w3', title: 'Jadval va rasm',
    lessons: [
      lesson('w3-1', 'Jadvalni bezash', 20),
      lesson('w3-2', 'Rasm va uning nomi', 20),
      lesson('w3-3', 'Yotiq sahifa va keng jadval', 15),
      lesson('w3-4', 'Almashtirish va havola', 15),
    ],
  }, {
    id: 'w4', title: 'Ish hujjatlari',
    lessons: [
      lesson('w4-1', 'Rasmiy xat', 25),
      lesson('w4-2', 'Bayonnoma', 25),
      lesson('w4-3', 'Rezyume', 30),
      lesson('w4-4', 'Hisobot', 30),
      lesson('w4-5', 'Yakuniy loyiha: nizom', 50),
    ],
  }, {
    id: 'w5', title: 'Aniq va tez ishlash',
    lessons: [
      lesson('w5-1', 'Yashirin belgilar va bufer', 25),
      lesson('w5-2', 'Formatni nusxalash', 25),
      lesson('w5-3', 'Tabulyatsiya va imzo qatori', 30),
      lesson('w5-4', "Ko'p darajali raqamlash", 30),
    ],
  }, {
    id: 'w6', title: 'Kurs ishi va diplom',
    lessons: [
      lesson('w6-1', 'Snoska', 25),
      lesson('w6-2', 'Manbalar va iqtibos', 30),
      lesson('w6-3', "Havolalar, rasm va jadvallar ro'yxati", 35),
      lesson('w6-4', "Bo'limlar va raqamlash", 35),
      lesson('w6-5', 'Formula va maxsus belgilar', 30),
      lesson('w6-6', 'Yakuniy ish: kurs ishi', 60),
    ],
  }, {
    id: 'w7', title: 'Birgalikda ishlash',
    lessons: [
      lesson('w7-1', "Imlo va so'zlar soni", 30),
      lesson('w7-2', 'Izohlar', 25),
      lesson('w7-3', 'Tuzatishlarni kuzatish va hal qilish', 35),
      lesson('w7-4', 'PDF va himoya', 30),
    ],
  }, {
    id: 'w8', title: 'Ofis ishi',
    lessons: [
      lesson('w8-1', 'Jadvalda saralash va hisoblash', 35),
      lesson('w8-2', 'Ommaviy xat va shablon', 40),
      lesson('w8-3', 'Shartnoma', 45),
      lesson('w8-4', 'Yakuniy imtihon', 70),
    ],
  }],
};
