«Jami tushum» — bitta son. «Har **oy** bo'yicha tushum», «har **turkumda** nechta mahsulot», «har **mijoz** qancha xarid qilgan» — bir necha son, har guruhga bittadan. Hisobotlarning asosiy vositasi — `GROUP BY`.

## Qanday ishlaydi

```sql run rows=4
SELECT turkum, COUNT(*) AS soni, AVG(narx) AS ortacha
FROM mahsulotlar
GROUP BY turkum;
```

Baza uch qadam bajaradi:

1. Qatorlarni `turkum` qiymati bo'yicha **uyumlarga** ajratadi.
2. Har uyum ustida `COUNT` va `AVG` ni hisoblaydi.
3. Har uyumdan **bitta** qator chiqaradi.

15 mahsulot 4 qatorga aylandi. Natijaning bitta qatori endi mahsulot emas, **turkum**. Shuni aytib olsangiz, keyingi qoida o'z-o'zidan tushunarli.

## Oltin qoida

`SELECT` da faqat ikki narsa turishi mumkin:

- `GROUP BY` da yozilgan ustun;
- yig'uvchi funksiya ichidagi ustun.

```sql run rows=4
SELECT turkum, nom, COUNT(*) AS soni
FROM mahsulotlar
GROUP BY turkum;
```

«Kanselyariya» uyumida 5 ta nom bor, natijada esa bitta katak. Qaysi biri chiqsin? SQLite **tasodifiysini** oladi va indamaydi. PostgreSQL xato beradi: `column "nom" must appear in the GROUP BY clause or be used in an aggregate function`. Bu xabarni ish joyida ko'p ko'rasiz. Yechimi: nomni olib tashlash, `GROUP BY` ga qo'shish (guruhlar maydalanadi) yoki yig'uvchi ichiga olish: `MIN(nom)`, `GROUP_CONCAT(nom, ', ')`.

## Bir necha ustun

```sql run rows=6
SELECT holat, tolov, COUNT(*) AS soni, SUM(summa) AS jami
FROM buyurtmalar
WHERE holat <> 'yangi'
GROUP BY holat, tolov
ORDER BY holat, tolov;
```

Har **juftlik** — alohida guruh. Mavjud bo'lmagan juftlik uchun qator **chiqmaydi**: nol bilan to'ldirilmaydi. «Yanvarda sotuv nol» degan qator kerak bo'lsa, uni boshqa jadvaldan qo'shish kerak bo'ladi, buni `LEFT JOIN` bilan qilamiz.

## Hisob bo'yicha guruhlash

```sql run rows=5
SELECT
  strftime('%Y-%m', sana) AS oy,
  COUNT(*)                AS buyurtma,
  SUM(summa)              AS tushum
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY strftime('%Y-%m', sana)
ORDER BY oy;
```

Klassik oylik hisobot. `GROUP BY oy` deb qisqa ham yozsa bo'ladi: SQLite, PostgreSQL va MySQL taxallusni tushunadi, SQL Server va Oracle (eski versiyalari) tushunmaydi.

Xuddi shu usul bilan narx oralig'i, ismning bosh harfi, hafta kuni bo'yicha ham guruhlanadi.

## Eng kattalari

«Eng ko'p xarid qilgan uch mijoz»:

```sql run rows=3
SELECT mijoz_id, COUNT(*) AS soni, SUM(summa) AS jami
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY mijoz_id
ORDER BY jami DESC, mijoz_id
LIMIT 3;
```

Bu andozani yodlab oling: saralash, guruhlash, tartiblash, kesish. Rahbarlarning yarim savoli shu shaklda. Ism o'rniga raqam chiqyapti: ismni `mijozlar` jadvalidan olish [JOIN](/sql/inner-join) ning ishi.

## NULL ham guruh

```sql run rows=6
SELECT shahar, COUNT(*) AS soni
FROM mijozlar
GROUP BY shahar
ORDER BY soni DESC, shahar;
```

Shahri noma'lumlar bitta guruhga yig'ildi. Hisobotda unga nom bering: `COALESCE(shahar, 'Noma''lum')`.

## Ulush

Har turkum umumiy mahsulotlar sonining necha foizi?

```sql run rows=4
SELECT
  turkum,
  COUNT(*) AS soni,
  ROUND(100.0 * COUNT(*) / (SELECT COUNT(*) FROM mahsulotlar), 1) AS foiz
FROM mahsulotlar
GROUP BY turkum;
```

Qavs ichidagi so'rov umumiy sonni bitta marta hisoblaydi. Bunday so'rovlar haqida batafsil: [ichki so'rov](/sql/ichki-sorov). Tekshirish: foizlar yig'indisi 100 ga yaqin chiqishi kerak.

## O'zini tekshirish

Guruhlangan natijaga ishonishdan oldin guruhlar yig'indisini umumiy son bilan solishtiring:

```sql run rows=1
SELECT SUM(soni) AS guruhlardan, (SELECT COUNT(*) FROM buyurtmalar) AS umumiy
FROM (SELECT holat, COUNT(*) AS soni FROM buyurtmalar GROUP BY holat);
```

Teng bo'lmasa, qayerdadir qator yo'qolgan yoki ikki marta sanalgan.

## Xulosa

- `GROUP BY` har guruhdan bitta qator qoldiradi.
- `SELECT` da: guruh ustuni yoki yig'uvchi funksiya. Boshqasi — xato.
- Oylik hisobotda `'%Y-%m'`, eng kattalari uchun `ORDER BY ... DESC LIMIT`.
- Bo'sh guruh chiqmaydi, NULL esa alohida guruh.

--- task
Har **turkum** bo'yicha ombor hisoboti: `turkum`, `tur` (mahsulot turlari soni), `dona` (jami qoldiq), `qiymat` (narx × qoldiq yig'indisi). Qiymati kattasi birinchi.
--- starter
SELECT turkum, COUNT(*) AS tur, qoldiq AS dona, narx * qoldiq AS qiymat
FROM mahsulotlar
GROUP BY turkum;
--- checks
tartib
nomlar
--- solution
SELECT
  turkum,
  COUNT(*) AS tur,
  SUM(qoldiq) AS dona,
  SUM(narx * qoldiq) AS qiymat
FROM mahsulotlar
GROUP BY turkum
ORDER BY qiymat DESC;
--- expected
| turkum | tur | dona | qiymat |
| --- | ---: | ---: | ---: |
| Kitob | 4 | 77 | 4186000 |
| Texnika | 4 | 47 | 4114000 |
| Kanselyariya | 5 | 545 | 3730000 |
| Sumka | 2 | 17 | 3420000 |
--- hints
- qoldiq va narx * qoldiq guruh ustuni emas, ularni SUM ichiga oling.
- ORDER BY qiymat DESC.

--- task
**Oy va to'lov turi** bo'yicha tushum: `oy` (`2026-08` ko'rinishida), `tolov`, `soni`, `tushum`. Bekor qilinganlar kirmasin. Oy, keyin to'lov bo'yicha tartiblang.
--- starter
SELECT strftime('%m', sana) AS oy, COUNT(*) AS soni, SUM(summa) AS tushum
FROM buyurtmalar
GROUP BY oy;
--- checks
tartib
nomlar
--- solution
SELECT
  strftime('%Y-%m', sana) AS oy,
  tolov,
  COUNT(*) AS soni,
  SUM(summa) AS tushum
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY oy, tolov
ORDER BY oy, tolov;
--- expected
| oy | tolov | soni | tushum |
| --- | --- | ---: | ---: |
| 2026-08 | karta | 3 | 618500 |
| 2026-08 | naqd | 2 | 505000 |
| 2026-09 | karta | 3 | 404000 |
| 2026-09 | naqd | 1 | 48000 |
| 2026-10 | karta | 2 | 373000 |
| 2026-10 | naqd | 1 | 84000 |
| 2026-11 | karta | 2 | 279000 |
| 2026-11 | naqd | 1 | 95000 |
| 2026-12 | karta | 4 | 689000 |
| 2026-12 | naqd | 2 | 202500 |
--- hints
- Andoza '%Y-%m' bo'lsin, faqat '%m' yillarni aralashtiradi.
- GROUP BY da ikki ustun: oy, tolov.
