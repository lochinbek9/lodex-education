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
  {
    id: 'boglash', title: "Jadvallarni bog'lash", about: "Bir necha jadvaldagi ma'lumotni bitta natijaga yig'ish va bunda sonlarni buzib qo'ymaslik.",
    topics: [
      ['boglanish-turlari', "Bog'lanish turlari", "Birga-ko'p, ko'pga-ko'p, birga-bir, JOIN qanday ishlaydi", 'foreignkeys.html'],
      ['inner-join', 'INNER JOIN', "ON sharti, taxallus, bir xil nomli ustunlar, yo'qolgan qatorlar", 'lang_select.html#determination_of_input_data_from_clause_processing_'],
      ['left-join', 'LEFT JOIN', "Jufti yo'q qatorlar, ON va WHERE farqi, nol bilan hisobot", 'lang_select.html#determination_of_input_data_from_clause_processing_'],
      ['kop-jadval', "Uch va undan ko'p jadval", "Zanjir, bosqichma-bosqich yozish, chekdan hisobotgacha", 'lang_select.html#determination_of_input_data_from_clause_processing_'],
      ['self-join', "Jadvalni o'ziga bog'lash", "Xodim va boshliq, juftliklar, CROSS JOIN", 'lang_select.html#determination_of_input_data_from_clause_processing_'],
      ['ikki-marta', "Ikki marta sanalgan yig'indi", "JOIN qatorni ko'paytirganda SUM nega xato va uni qanday tuzatish", 'lang_aggfunc.html'],
      ['union', 'UNION, INTERSECT, EXCEPT', "Natijalarni ustma-ust qo'yish, umumiy va farqli qatorlar", 'lang_select.html#compound_select_statements'],
    ],
  },
  {
    id: 'murakkab', title: "Murakkab so'rovlar", about: "So'rov ichida so'rov, bosqichlarga ajratish, reyting va davrlarni solishtirish.",
    topics: [
      ['ichki-sorov', "Ichki so'rov", "Bitta qiymat, ro'yxat, jadval o'rnida so'rov, bog'langan ichki so'rov", 'lang_expr.html#subquery_expressions'],
      ['exists', 'EXISTS va NOT EXISTS', "Bor-yo'qligini tekshirish, NOT IN tuzog'i", 'lang_expr.html#the_exists_operator'],
      ['with', "WITH: so'rovni bosqichlarga ajratish", "Nomlangan so'rovlar, bir necha bosqich, o'qiladigan kod", 'lang_with.html'],
      ['rekursiv', "Rekursiv so'rov", "Sanalar ro'yxati, bo'sh kunlarni to'ldirish, bo'ysunuvchilar daraxti", 'lang_with.html#recursive_common_table_expressions'],
      ['reyting', 'Reyting: oynali funksiyalar', "OVER, PARTITION BY, ROW_NUMBER, RANK, har guruhdan eng yaxshisi", 'windowfunctions.html'],
      ['lag-lead', 'Oldingi qator bilan solishtirish', "LAG va LEAD, o'sish foizi, buyurtmalar orasidagi kunlar", 'windowfunctions.html#built_in_window_functions'],
      ['osuvchi-yigindi', "O'sib boruvchi yig'indi", "SUM OVER, sirg'aluvchi o'rtacha, ulush, oyna chegarasi", 'windowfunctions.html#frame_specifications'],
    ],
  },
  {
    id: 'ozgartirish', title: "Ma'lumotni o'zgartirish", about: "Qator qo'shish, tuzatish va o'chirish: bazani buzmasdan.",
    topics: [
      ['insert', "INSERT: qator qo'shish", "Bir va bir necha qator, so'rovdan ko'chirish, RETURNING, cheklov xatolari", 'lang_insert.html'],
      ['update-delete', 'Xavfsiz UPDATE va DELETE', "Avval SELECT, WHERE unutilganda, boshqa jadval bo'yicha tuzatish", 'lang_update.html'],
      ['upsert', "Bor bo'lsa yangilash: UPSERT", "ON CONFLICT DO UPDATE, DO NOTHING, qayta yuklash", 'lang_upsert.html'],
      ['tranzaksiya', 'Tranzaksiya', "BEGIN, COMMIT, ROLLBACK, ACID, bir vaqtda ishlash", 'lang_transaction.html'],
    ],
  },
  {
    id: 'loyihalash', title: 'Bazani loyihalash', about: "Jadvallarni noldan qurish: noto'g'ri ma'lumot kira olmaydigan va keyin og'riqsiz o'zgaradigan qilib.",
    topics: [
      ['jadval-yaratish', 'CREATE TABLE: jadval yaratish', "Ustun turlari, pul va sana, nomlash, sukut qiymati, DROP", 'lang_createtable.html'],
      ['cheklovlar', 'Cheklovlar', "NOT NULL, UNIQUE, CHECK, tashqi kalit, ON DELETE", 'lang_createtable.html#sql_data_constraints'],
      ['normallashtirish', 'Normallashtirish', "Takrorlangan ma'lumot xavfi, 1NF, 2NF, 3NF, katta jadvalni bo'lish", 'foreignkeys.html'],
      ['kopdan-kopga', "Ko'pdan-ko'pga bog'lanish", "Bog'lovchi jadval, qo'shma kalit, tarixli bog'lanish", 'foreignkeys.html#fk_composite'],
      ['bazani-ozgartirish', "Bazani o'zgartirish: ALTER TABLE", "Ustun qo'shish, nomini o'zgartirish, migratsiya, jadvalni qayta qurish", 'lang_altertable.html'],
    ],
  },
  {
    id: 'amaliyot', title: 'Ish amaliyoti', about: "Haqiqiy loyihada kerak bo'ladigani: tezlik, xavfsizlik va katta bazaga o'tish.",
    topics: [
      ['indeks', 'Indeks', "Nega tezlashtiradi, qo'shma indeks, qachon ishlamaydi, narxi", 'queryplanner.html'],
      ['sekin-sorov', "Sekin so'rovni topish", "EXPLAIN QUERY PLAN, SCAN va SEARCH, tekshirish tartibi", 'eqp.html'],
      ['view', "VIEW: saqlangan so'rov", "Murakkab so'rovga nom berish, ruxsat, materiallashtirilgan ko'rinish", 'lang_createview.html'],
      ['inyeksiya', 'SQL inyeksiyadan himoya', "Hujum qanday ishlaydi, parametrli so'rov, oq ro'yxat, huquqlar", 'lang_expr.html#parameters'],
      ['postgresql', "PostgreSQL'ga o'tish", "Turlar, sana funksiyalari, qattiq qoidalar, o'rnatish va psql", 'quirks.html'],
    ],
  },
  {
    // exam: bu bo'limning testi butun kurs bo'yicha yakuniy imtihon
    id: 'loyihalar', title: 'Yakuniy loyihalar', about: "O'tilganlarni birlashtiradigan to'rtta ish va butun kurs bo'yicha imtihon.", exam: true,
    topics: [
      ['loyiha-dokon', "Loyiha 1: do'kon hisoboti", "Oylik ko'rsatkichlar, to'lov turlari, ombor, tayyor ko'rinish", 'lang_select.html'],
      ['loyiha-maktab', 'Loyiha 2: maktab bazasi', "Talabdan sxemagacha: jadvallar, cheklovlar, baholar hisoboti", 'lang_createtable.html'],
      ['loyiha-mijozlar', 'Loyiha 3: mijozlar tahlili', "RFM, qaytish darajasi, kogorta, yo'qolayotgan mijozlar", 'windowfunctions.html'],
      ['loyiha-suhbat', 'Loyiha 4: suhbat masalalari', "Takrorlar, ketma-ket kunlar, eng yaxshi N, savolga yondashuv", 'windowfunctions.html'],
    ],
  },
].map(s => ({ ...s, topics: s.topics.map(([slug, title, about, source]) => ({ slug, title, about, source: `https://www.sqlite.org/${source}` })) }));

export const TOPICS = SECTIONS.flatMap(s => s.topics.map(t => ({ ...t, section: s.title, sectionId: s.id, exam: s.exam })));

const files = import.meta.glob('./lessons/*.md', { query: '?raw', import: 'default' });
export const loadTopic = textLoader(slug => files[`./lessons/${slug}.md`]());

// Bo'lim oxiridagi testlar: quiz/<bo'lim id>.md
const quizzes = import.meta.glob('./quiz/*.md', { query: '?raw', import: 'default' });
export const loadQuiz = id => quizzes[`./quiz/${id}.md`]();
