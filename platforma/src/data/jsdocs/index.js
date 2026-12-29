import { textLoader } from '../../text.js';

// "JavaScript darslik": mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Mavzular qamrovi va tartibi javascript.info dan olingan, matn, misol va mashqlar o'zimizniki.
// Har mavzu: [slug, nomi, qisqacha mazmuni, javascript.info dagi manzili]
export const SECTIONS = [
  {
    id: 'kirish', title: 'Kirish', about: "Til qayerda ishlaydi va ish uchun nima kerak.",
    topics: [
      ['javascript-nima', 'JavaScript nima?', "Dvigatel, brauzer va Node.js, tilning imkoniyat va cheklovlari", 'intro'],
      ['manbalar', "Qo'llanma va spetsifikatsiya", "MDN, ECMA-262, moslik jadvallari, xatoni qidirish", 'manuals-specifications'],
      ['muharrirlar', 'Kod muharrirlari', "VS Code, WebStorm, kerakli kengaytmalar", 'code-editors'],
      ['brauzer-konsoli', 'Brauzer konsoli', "Xatolarni ko'rish, buyruqni joyida sinash", 'devtools'],
    ],
  },
  {
    id: 'asoslar', title: 'Til asoslari', about: "Dasturlashni umuman bilmasangiz ham, shu bo'limdan keyin mustaqil kod yoza olasiz.",
    topics: [
      ['salom-dunyo', 'Salom, dunyo!', "script tegi, tashqi fayl, src, defer", 'hello-world'],
      ['kod-tuzilishi', 'Kod tuzilishi', "Ko'rsatmalar, nuqtali vergul, izohlar", 'structure'],
      ['use-strict', 'Zamonaviy rejim: "use strict"', "Qat'iy rejim nimani o'zgartiradi va qachon kerak", 'strict-mode'],
      ['ozgaruvchilar', "O'zgaruvchilar", "let, const, var, nomlash qoidalari", 'variables'],
      ['malumot-turlari', "Ma'lumot turlari", "Sakkiz tur, null va undefined, typeof", 'types'],
      ['muloqot', 'alert, prompt, confirm', "Foydalanuvchidan qiymat olish va tasdiqlash", 'alert-prompt-confirm'],
      ['tur-ozgartirish', "Turlarni o'zgartirish", "String, Number, Boolean va yashirin aylantirish", 'type-conversions'],
      ['operatorlar', 'Asosiy operatorlar', "Arifmetika, ustuvorlik, o'zlashtirish, ++ va bit amallari", 'operators'],
      ['taqqoslash', 'Taqqoslash', "== va === farqi, satrlar, null va undefined", 'comparison'],
      ['shartlar', 'Shartlar: if va ?', "if, else if, shartli operator", 'ifelse'],
      ['mantiqiy-operatorlar', 'Mantiqiy operatorlar', "||, &&, ! va qisqa tutashuv", 'logical-operators'],
      ['nullish', 'Birlashtirish operatori ??', "|| dan farqi, ??= va ustuvorlik", 'nullish-coalescing-operator'],
      ['sikllar', 'Sikllar: while va for', "break, continue, belgilar (label)", 'while-for'],
      ['switch', 'switch', "Ko'p tarmoqli tanlash, break, guruhlash", 'switch'],
      ['funksiyalar', 'Funksiyalar', "Parametr, qaytarish, ko'rinish sohasi, nomlash", 'function-basics'],
      ['funksiya-ifodalari', 'Funksiya ifodalari', "Funksiya — qiymat, callback, e'lon bilan farqi", 'function-expressions'],
      ['strelkali-funksiyalar', 'Strelkali funksiyalar', "Qisqa yozuv, bir va ko'p satrli shakl", 'arrow-functions-basics'],
      ['takrorlash', "Bo'lim xulosasi", "Asoslarning hammasi bitta sahifada", 'javascript-specials'],
    ],
  },
  {
    id: 'sifat', title: 'Kod sifati', about: "Ishlaydigan koddan boshqalar o'qiy oladigan va tekshirilgan kodga.",
    topics: [
      ['debugging', 'Brauzerda xato qidirish', "To'xtash nuqtasi, qadamlar, chaqiruvlar steki", 'debugging-chrome'],
      ['uslub', 'Kod uslubi', "Joylashtirish, ichma-ichlik, linter va formatter", 'coding-style'],
      ['izohlar', 'Izohlar', "Qachon yoziladi, qachon kod o'zi gapirishi kerak, JSDoc", 'comments'],
      ['yomon-kod', 'Yomon kod san\'ati', "Loyihani buzadigan odatlar va ularning davosi", 'ninja-code'],
      ['testlash', 'Avtomatik testlash', "describe, it, assert va testdan boshlab yozish", 'testing-mocha'],
      ['polifillar', 'Polifil va transpilyator', "Yangi imkoniyatni eski brauzerda ishlatish", 'polyfills'],
    ],
  },
  {
    id: 'obyektlar', title: 'Obyektlar asoslari', about: "JavaScriptning markaziy tushunchasi: xossalar, havolalar, this va konstruktorlar.",
    topics: [
      ['obyektlar', 'Obyektlar', "Xossalar, hisoblanadigan nomlar, in, for..in", 'object'],
      ['obyekt-nusxasi', 'Havola va nusxa olish', "Obyekt havola bo'yicha uzatiladi, yuza va chuqur nusxa", 'object-copy'],
      ['axlat-yiguvchi', "Axlat yig'uvchi", "Yetib boriladigan qiymatlar, xotira sizishi", 'garbage-collection'],
      ['metodlar-this', 'Metodlar va this', "this chaqiruv paytida aniqlanadi, uni yo'qotish", 'object-methods'],
      ['konstruktor-new', 'Konstruktor va new', "new nima qiladi, new.target, return", 'constructor-new'],
      ['ixtiyoriy-zanjir', "Ixtiyoriy zanjir '?.'", "Yo'q bo'lishi mumkin bo'lgan xossani xatosiz o'qish", 'optional-chaining'],
      ['symbol', 'Symbol turi', "Takrorlanmas kalitlar, global reyestr, tizim belgilari", 'symbol'],
      ['obyekt-primitiv', 'Obyektni primitivga aylantirish', "Symbol.toPrimitive, toString, valueOf", 'object-toprimitive'],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about, source]) => ({ slug, title, about, source: `https://javascript.info/${source}` })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());

// Bo'lim oxiridagi testlar: quiz/<bo'lim id>.md
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = id => quizzes[`./quiz/${id}.md`]();
