// "Python darslik" bo'limi: mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Mavzular tartibi learnpython.org (Apache 2.0) dan olingan, matn va mashqlar o'zimizniki.
export const SECTIONS = [
  {
    id: 'asoslar', title: 'Asoslar', about: "Dasturlashni umuman bilmasangiz, shu yerdan boshlang.",
    topics: [
      ['salom-dunyo', 'Salom, dunyo!', "print(), izohlar va kod bloklari"],
      ['ozgaruvchilar', "O'zgaruvchilar va turlar", "Son, matn, mantiqiy qiymat va turlarni almashtirish"],
      ['royxatlar', "Ro'yxatlar", "Ko'p qiymatni bitta o'zgaruvchida saqlash"],
      ['operatorlar', 'Asosiy operatorlar', "Hisoblash, matn va ro'yxatlar ustida amallar"],
      ['matn-formatlash', 'Matnni formatlash', "f-satr, format() va % usuli"],
      ['matn-amallari', 'Matn ustida amallar', "Kesish, qidirish, almashtirish, bo'lish"],
      ['shartlar', 'Shartlar', "if, elif, else va mantiqiy operatorlar"],
      ['sikllar', 'Sikllar', "for, while, break, continue va else"],
      ['funksiyalar', 'Funksiyalar', "Kodni qayta ishlatiladigan bo'laklarga ajratish"],
      ['klasslar', 'Klasslar va obyektlar', "Ma'lumot va amallarni birlashtirish"],
      ['lugatlar', "Lug'atlar", "Kalit va qiymat juftliklari"],
      ['modullar', 'Modullar va paketlar', "Kodni fayllarga bo'lish va import"],
      ['kiritish-chiqarish', 'Kiritish va chiqarish', "input(), print() va fayllar"],
    ],
  },
  {
    id: 'malumotlar', title: "Ma'lumotlar tahlili", about: "Data science'ning ikki asosiy kutubxonasi.",
    topics: [
      ['numpy', 'NumPy massivlari', "Sonlar ustida tez hisob-kitob"],
      ['pandas', 'Pandas asoslari', "Jadval ko'rinishidagi ma'lumotlar"],
    ],
  },
  {
    id: 'yuqori', title: 'Yuqori daraja', about: "Asoslarni bilganlar uchun: professional kod yozish usullari.",
    topics: [
      ['generatorlar', 'Generatorlar', "yield va qiymatlarni birma-bir berish"],
      ['list-comprehension', "Ro'yxat ifodalari", "List comprehension: siklni bir satrda yozish"],
      ['lambda', 'Lambda funksiyalar', "Nomsiz kichik funksiyalar"],
      ['argumentlar', "Ko'p argumentli funksiyalar", "*args, **kwargs va ochib berish"],
      ['regex', 'Regular ifodalar', "Matndan andoza bo'yicha qidirish"],
      ['xatolar', 'Xatolarni ushlash', "try, except, else, finally va raise"],
      ['toplamlar', "To'plamlar", "Takrorsiz qiymatlar va to'plam amallari"],
      ['serializatsiya', 'Serializatsiya', "JSON va pickle"],
      ['partial', 'Qisman funksiyalar', "functools.partial"],
      ['introspeksiya', 'Kod introspeksiyasi', "Obyektni dastur ichidan o'rganish"],
      ['closure', 'Yopilmalar (closures)', "Qiymatni eslab qoladigan funksiyalar"],
      ['dekoratorlar', 'Dekoratorlar', "Funksiyani o'zgartirmasdan kengaytirish"],
      ['map-filter-reduce', 'Map, Filter, Reduce', "Funksional uslubning uch ustuni"],
      ['csv', "CSV fayllar bilan ishlash", "Jadvallarni o'qish va yozish"],
    ],
  },
  {
    id: 'vositalar', title: 'Vositalar', about: "Kompyuteringizda ishlash uchun kerak bo'ladi.",
    topics: [
      ['pip', 'PIP va virtual muhit', "Tashqi kutubxonalarni o'rnatish"],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about]) => ({ slug, title, about })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = slug => files[`./lessons/${slug}.md`]();
