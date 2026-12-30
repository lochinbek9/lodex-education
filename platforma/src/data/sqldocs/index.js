import { textLoader } from '../../text.js';

// "SQL" kursi (/sql): mavzular ro'yxati. Dars matnlari lessons/<slug>.md fayllarida, sahifa ochilganda yuklanadi.
// Matn, misol va mashqlar o'zimizniki, qoidalar SQLite hujjatlari bilan solishtirilgan. Namuna baza: baza.js
// Har mavzu: [slug, nomi, qisqacha mazmuni, sqlite.org dagi manzili]
export const SECTIONS = [
  {
    id: 'kirish', title: 'Kirish', about: "Ma'lumotlar bazasi nima, jadval qanday tuzilgan va undan birinchi savolni qanday so'rash kerak.",
    topics: [
      ['baza-nima', "Ma'lumotlar bazasi nima?", "Excel'dan farqi, server, SQL tili, SQLite, PostgreSQL va MySQL", 'whentouse.html'],
      ['jadval-va-kalit', 'Jadval, qator va kalit', "Ustun turi, birlamchi va tashqi kalit, sxemani o'qish", 'lang_createtable.html'],
      ['select', "SELECT: birinchi so'rov", "Ustun tanlash, AS bilan nom berish, hisoblangan ustun, yozuv qoidalari", 'lang_select.html'],
      ['order-by', 'ORDER BY va LIMIT', "Tartiblash, bir necha ustun, eng kattalari, sahifalash", 'lang_select.html#the_order_by_clause'],
    ],
  },
  {
    id: 'saralash', title: 'Saralash va hisoblash', about: "Kerakli qatorlarni tanlash, matn, son va sana ustida amallar.",
    topics: [
      ['where', 'WHERE: qatorlarni saralash', "Solishtirish, BETWEEN, IN, matn va sana sharti", 'lang_expr.html'],
      ['and-or-not', 'AND, OR, NOT', "Shartlarni birlashtirish, ustuvorlik, qavs, NOT IN", 'lang_expr.html#operators_and_parse_affecting_attributes'],
      ['like', 'Matn qidirish: LIKE', "Foiz va pastki chiziq, katta-kichik harf, ESCAPE", 'lang_expr.html#the_like_glob_regexp_match_and_extract_operators'],
      ['null', "NULL: qiymat yo'q", "IS NULL, uch qiymatli mantiq, COALESCE, NULLIF", 'nulls.html'],
      ['hisoblash', 'Hisob-kitob', "Amallar, butun bo'lish, foiz, yaxlitlash", 'lang_mathfunc.html'],
      ['matn-funksiyalari', 'Matn funksiyalari', "Ulash, UPPER, TRIM, SUBSTR, INSTR, REPLACE", 'lang_corefunc.html'],
      ['sana-vaqt', 'Sana va vaqt', "ISO format, oy va yil, kunlar farqi, davr sharti", 'lang_datefunc.html'],
      ['turlar', 'Turlar va CAST', "Matn va son farqi, CAST, printf, tartibdagi tuzoq", 'datatype3.html'],
    ],
  },
  {
    id: 'guruhlash', title: 'Guruhlash', about: "Ko'p qatordan bitta javob: soni, yig'indi, o'rtacha va guruhlar bo'yicha hisobot.",
    topics: [
      ['aggregat', "COUNT, SUM, AVG", "Yig'uvchi funksiyalar, NULL ta'siri, FILTER", 'lang_aggfunc.html'],
      ['distinct', 'DISTINCT: takrorsiz', "Takror qatorlar, COUNT(DISTINCT), juftliklar", 'lang_select.html#removal_of_duplicate_rows_distinct_processing_'],
      ['group-by', 'GROUP BY', "Guruhlar, bir necha ustun, oylik hisobot, ortiqcha ustun xatosi", 'lang_select.html#resultset'],
      ['having', 'HAVING: guruhlarni saralash', "WHERE va HAVING farqi, guruh sharti", 'lang_select.html#resultset'],
      ['case', 'CASE: shartli qiymat', "Toifalash, shartli yig'indi, burilgan jadval (pivot)", 'lang_expr.html#the_case_expression'],
      ['bajarilish-tartibi', "So'rovning bajarilish tartibi", "FROM dan LIMIT gacha, taxallus qayerda ishlaydi, so'rovni bosqichma-bosqich yozish", 'lang_select.html'],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about, source]) => ({ slug, title, about, source: `https://www.sqlite.org/${source}` })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id, exam: s.exam })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());

// Bo'lim oxiridagi testlar: quiz/<bo'lim id>.md
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = id => quizzes[`./quiz/${id}.md`]();
