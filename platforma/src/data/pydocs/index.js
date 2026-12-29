import { textLoader } from '../../text.js';
import { REQUIRES } from './requires.js';

// Python kursi (/python): mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Mavzular tartibi learnpython.org (Apache 2.0) dan olingan, matn va mashqlar o'zimizniki.
export const SECTIONS = [
  {
    id: 'asoslar', title: 'Asoslar', about: "Dasturlashni umuman bilmasangiz, shu yerdan boshlang.",
    topics: [
      ['salom-dunyo', 'Salom, dunyo!', "Python qanday ishlaydi, print(), izohlar, otstup, traceback"],
      ['ozgaruvchilar', "O'zgaruvchilar va turlar", "Nom va obyekt, o'zgaruvchanlik, sonlar aniqligi, tiplash"],
      ['royxatlar', "Ro'yxatlar", "Kesim, metodlar murakkabligi, saralash, nusxa olish, tuple"],
      ['operatorlar', 'Asosiy operatorlar', "Arifmetika, bajarilish tartibi, bit amallari, :="],
      ['matn-formatlash', 'Matnni formatlash', "f-satr, format tavsifi, format() va % usuli"],
      ['matn-amallari', 'Matn ustida amallar', "Kesim, qidirish, bo'lish, Unicode va kodirovka"],
      ['shartlar', 'Shartlar', "if, qisqa tutashuv, rostlik qiymati, is, match"],
      ['sikllar', 'Sikllar', "for, while, else, iterator protokoli, itertools"],
      ['funksiyalar', 'Funksiyalar', "Argumentlar, ko'rinish sohasi, tur izohlari, rekursiya"],
      ['klasslar', 'Klasslar va obyektlar', "Maxsus metodlar, property, meros, dataclass"],
      ['lugatlar', "Lug'atlar", "Xesh-jadval, get, Counter, defaultdict"],
      ['modullar', 'Modullar va paketlar', "import tizimi, nomlar fazosi, paketlar, __init__.py"],
      ['kiritish-chiqarish', 'Kiritish va chiqarish', "input(), oqimlar, fayllar, pathlib"],
    ],
  },
  {
    id: 'yuqori', title: 'Yuqori daraja', about: "Asoslarni bilganlar uchun: professional kodda ishlatiladigan usullar.",
    topics: [
      ['generatorlar', 'Generatorlar', "yield, iterator protokoli, quvurlar, send()"],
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
    id: 'chuqur', title: "Chuqur Python", about: "Til ichki tomondan qanday ishlashi: o'rta darajadagi dasturchidan so'raladigan bilim.",
    topics: [
      ['xotira-modeli', "Xotira modeli", "Havolalar, axlat yig'uvchi, weakref, __slots__"],
      ['obyekt-modeli', "Obyekt modeli", "Deskriptorlar, MRO va super(), metaklass, xesh"],
      ['standart-tuzilmalar', "Standart tuzilmalar", "collections, itertools, heapq, bisect, functools, enum"],
      ['kontekst-menejerlari', "Kontekst menejerlari", "with, contextlib, tranzaksiya"],
      ['tiplash', "Tur izohlari", "mypy, generiklar, Protocol, Pydantic"],
      ['parallellik', "Oqimlar va jarayonlar", "GIL, qulf, navbat, ProcessPoolExecutor"],
      ['asyncio', "Asinxron dasturlash", "async, await, TaskGroup, cheklov va vaqt chegarasi"],
      ['vaqt', "Sana va vaqt", "datetime, vaqt mintaqalari, ISO 8601"],
      ['samaradorlik', "Samaradorlik", "timeit, cProfile, keshlash, sekin joylarni topish"],
    ],
  },
  {
    id: 'algoritmlar', title: "Algoritmlar va suhbat", about: "Texnik suhbatning asosiy qismi: masala yechish va savollarga javob berish.",
    topics: [
      ['murakkablik', "Murakkablik (Big O)", "Vaqt va xotira bahosi, uni koddan aniqlash"],
      ['qidirish-saralash', "Qidirish va saralash", "Ikkilik qidiruv, ikki ko'rsatkich, sirpanuvchi oyna"],
      ['malumot-tuzilmalari', "Ma'lumot tuzilmalari", "Stek, bog'langan ro'yxat, daraxt, trie"],
      ['graflar', "Graflar", "BFS, DFS, topologik saralash, Deykstra"],
      ['dinamik', "Rekursiya va dinamik dasturlash", "Backtracking, memoizatsiya, jadval usuli"],
      ['suhbat', "Suhbat savollari", "Eng ko'p so'raladigan savollar va javoblar"],
    ],
  },
  {
    id: 'kasb', title: "Ishga tayyorlik", about: "Haqiqiy jamoada ishlash uchun kerakli vositalar va ko'nikmalar.",
    topics: [
      ['pip', "PIP va virtual muhit", "Paketlar, versiyalar, venv, xavfsizlik"],
      ['loyiha-tuzilishi', "Loyiha tuzilishi", "src, pyproject.toml, sozlamalar, argparse, ruff"],
      ['toza-kod', "Toza kod", "Nomlash, SOLID, naqshlar, refaktoring"],
      ['testlash', "Testlash", "pytest, fixture, mock, qamrov"],
      ['xato-qidirish', "Logging va xato qidirish", "logging, pdb, xatoni izlash usuli"],
      ['git', "Git va jamoada ishlash", "Branch, merge, rebase, pull request"],
      ['sql', "SQL va ma'lumotlar bazasi", "JOIN, GROUP BY, indeks, tranzaksiya, ORM"],
      ['http-api', "HTTP va API bilan ishlash", "Metodlar, statuslar, requests, qayta urinish"],
      ['fastapi', "Veb-xizmat yaratish", "FastAPI: marshrutlar, validatsiya, bog'liqliklar, test"],
      ['xavfsizlik', "Xavfsizlik", "In'ektsiya, parollar, tokenlar, sirlar"],
      ['deploy', "Docker, CI va ishga tushirish", "Konteyner, GitHub Actions, muhit sozlamalari"],
      ['ishga-tayyorlik', "Portfolio va ish topish", "O'quv rejasi, loyihalar, rezyume, suhbat"],
    ],
  },
  {
    id: 'malumotlar', title: "Ma'lumotlar tahlili", about: "Tahlilchi va data science yo'nalishi uchun ikki asosiy kutubxona.",
    topics: [
      ['numpy', 'NumPy massivlari', "Vektorlashtirish, broadcasting, o'qlar, chiziqli algebra"],
      ['pandas', 'Pandas asoslari', "DataFrame, loc va iloc, groupby, merge"],
    ],
  },
  {
    // exam: bu bo'limning testi butun kurs bo'yicha yakuniy imtihon
    id: 'loyihalar', title: "Yakuniy loyihalar", about: "O'tilganlarni birlashtiradigan uchta loyiha va butun kurs bo'yicha imtihon.", exam: true,
    topics: [
      ['loyiha-robot-tili', "Loyiha 1: robot buyruqlari tili", "Interpretator: matnni o'qish, daraxt, bajarish, xato xabari"],
      ['loyiha-labirint', "Loyiha 2: labirintda eng yaxshi yo'l", "BFS, yo'lni tiklash, narxli xarita va Deykstra"],
      ['loyiha-datchik', "Loyiha 3: datchik ma'lumotlari tahlili", "Generatorli quvur, buzilgan satrlar, silliqlash, mediana"],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about]) => ({ slug, title, about, ...REQUIRES[slug] })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id, exam: s.exam })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());

// Bo'lim oxiridagi testlar: quiz/<bo'lim id>.md
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = id => quizzes[`./quiz/${id}.md`]();
