«Mijozlarimiz qaysi shaharlardan?» — ro'yxatda Toshkent to'rt marta chiqsa, bu javob emas. `DISTINCT` natijadagi **takror qatorlarni** bitta qiladi.

## Bitta ustun

```sql run rows=6
SELECT DISTINCT shahar
FROM mijozlar
ORDER BY shahar;
```

`DISTINCT` ni olib tashlab, farqini ko'ring. NULL ham bitta qiymat sifatida bir marta chiqdi: `=` da NULL NULL'ga teng emas, `DISTINCT` esa ularni **bir xil** deb hisoblaydi.

Notanish jadvalda birinchi qilinadigan ishlardan biri shu: ustunda qanday qiymatlar bor, imlosi bir xilmi.

```sql run rows=5
SELECT DISTINCT holat, tolov
FROM buyurtmalar
WHERE holat <> 'yetkazildi';
```

## Bir necha ustun: juftliklar

`DISTINCT` **butun qatorga** tegishli, birinchi ustunga emas. Yuqorida `bekor` ikki marta chiqdi, chunki to'lovi har xil: `bekor, karta` va `bekor, naqd` — ikki xil juftlik.

Qavs qo'yish yordam bermaydi: `SELECT DISTINCT (holat), tolov` yozuvi `DISTINCT holat, tolov` bilan bir xil. Ko'pchilik bunda «faqat holat bo'yicha takrorsiz» bo'ladi deb o'ylaydi.

Shu sababdan `id` qo'shilsa, `DISTINCT` ning foydasi qolmaydi: har qator noyob bo'lib qoladi.

## Har xillarini sanash

```sql run rows=1
SELECT
  COUNT(*)                 AS buyurtmalar,
  COUNT(DISTINCT mijoz_id) AS mijozlar
FROM buyurtmalar;
```

24 ta buyurtmani 10 kishi bergan. Bu ikki sonni chalkashtirish hisobotdagi eng qimmat xatolardan: «24 ta **mijozimiz** bor».

`COUNT(DISTINCT ustun)` NULL'ni sanamaydi, `SELECT DISTINCT ustun` esa uni **ko'rsatadi**. Yuqoridagi shaharlar ro'yxatida 6 qator, lekin `COUNT(DISTINCT shahar)` — 5.

Saytlardagi «noyob foydalanuvchi» ham shunday sanaladi: kirishlar emas, odamlar. Oylik noyoblar soni kunliklarning yig'indisi **emas**: bir odam har kuni kirgan bo'lishi mumkin.

## Bo'sh joy va harf farqi

```sql run rows=3
SELECT DISTINCT x FROM (
  SELECT 'Toshkent' AS x UNION ALL SELECT 'toshkent' UNION ALL SELECT 'Toshkent '
);
```

Odam uchun bitta shahar, baza uchun uchta. Avval tozalang: `SELECT DISTINCT LOWER(TRIM(shahar))`. Ikki so'rov natijasini takrorsiz birlashtirish esa [UNION](/sql/union) ning ishi.

## DISTINCT qachon xatoni yashiradi

Jadvallarni bog'laganda qatorlar kutilmaganda ko'payib ketadi. Shunda ko'pchilik `DISTINCT` qo'shib qo'yadi: takrorlar yo'qoladi, natija to'g'riga o'xshaydi. Lekin yig'indi hali ham noto'g'ri, so'rov esa sekinroq: takrorni topish uchun baza hamma qatorni solishtirib chiqadi.

Qoida: `DISTINCT` yozishdan oldin **nega takror borligini** ayta oling. «Bir mijoz ko'p buyurtma bergan» — tushunarli sabab. «Bilmayman, lekin yo'qoldi» — xato.

## DISTINCT yoki GROUP BY

```sql run rows=4
SELECT turkum FROM mahsulotlar GROUP BY turkum;
```

Natija `SELECT DISTINCT turkum` bilan bir xil. Faqat ro'yxat kerak bo'lsa — `DISTINCT`. Har biri bo'yicha **hisob** kerak bo'lsa (nechta, qancha) — [GROUP BY](/sql/group-by).

## Xulosa

- `DISTINCT` butun qatorni solishtiradi, NULL'larni bitta deb oladi.
- `COUNT(DISTINCT ustun)` — har xillar soni, NULL'siz.
- Buyurtmalar soni va mijozlar soni boshqa-boshqa.
- Takrorning sababini bilmasdan `DISTINCT` qo'ymang.

--- task
2026-yil **oktabrdan boshlab** (oktabr ham kiradi) kamida bir marta buyurtma bergan mijozlarning raqamlari: `mijoz_id`, takrorsiz, o'sish tartibida. Bekor qilingan buyurtmalar **hisobga olinmasin**.
--- starter
SELECT mijoz_id
FROM buyurtmalar
WHERE sana >= '2026-10-01';
--- checks
tartib
--- solution
SELECT DISTINCT mijoz_id
FROM buyurtmalar
WHERE sana >= '2026-10-01' AND holat <> 'bekor'
ORDER BY mijoz_id;
--- expected
| mijoz_id |
| ---: |
| 1 |
| 2 |
| 3 |
| 4 |
| 6 |
| 7 |
| 8 |
| 10 |
--- hints
- SELECT dan keyin DISTINCT.
- Ikkinchi shart: holat <> 'bekor'. Oxirida ORDER BY mijoz_id.

--- task
Bitta qatorda: `buyurtma` — yetkazilgan buyurtmalar soni, `mijoz` — ularni bergan **har xil** mijozlar soni, `chastota` — bitta mijozga o'rtacha nechta buyurtma to'g'ri keladi, 2 xonagacha yaxlitlangan.
--- starter
SELECT COUNT(*) AS buyurtma, COUNT(mijoz_id) AS mijoz
FROM buyurtmalar
WHERE holat = 'yetkazildi';
--- checks
nomlar
--- solution
SELECT
  COUNT(*) AS buyurtma,
  COUNT(DISTINCT mijoz_id) AS mijoz,
  ROUND(1.0 * COUNT(*) / COUNT(DISTINCT mijoz_id), 2) AS chastota
FROM buyurtmalar
WHERE holat = 'yetkazildi';
--- expected
| buyurtma | mijoz | chastota |
| ---: | ---: | ---: |
| 17 | 9 | 1.89 |
--- hints
- COUNT(mijoz_id) hamma qatorni sanaydi. DISTINCT qavs ichida: COUNT(DISTINCT mijoz_id).
- Butun bo'lishdan qoching: 1.0 * COUNT(*) / ...
