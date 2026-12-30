Yil boshidan **shu kungacha** qancha sotdik? Hisobda har kuni qancha pul qoldi? Oxirgi uch oyning o'rtachasi qanday o'zgaryapti? Bularda har qatorga o'zidan **oldingi hamma** qatorlar yig'indisi kerak.

## SUM OVER

```sql run rows=5
WITH oylik AS (
  SELECT strftime('%Y-%m', sana) AS oy, SUM(summa) AS tushum
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY oy
)
SELECT
  oy,
  tushum,
  SUM(tushum) OVER (ORDER BY oy) AS yigilib
FROM oylik
ORDER BY oy;
```

Farq faqat `OVER` ichidagi `ORDER BY` da:

| Yozuv | Natija |
| --- | --- |
| `SUM(x) OVER ()` | Hammasining yig'indisi, har qatorda bir xil |
| `SUM(x) OVER (ORDER BY oy)` | Boshidan **shu qatorgacha** |
| `SUM(x) OVER (PARTITION BY yil ORDER BY oy)` | Har yil noldan boshlanadi |

Oxirgi qator umumiy yig'indiga teng bo'lishi kerak: 3 298 000. Bu — tayyor tekshiruv.

## Ulush

Bo'sh `OVER ()` foizni ichki so'rovsiz hisoblaydi:

```sql run rows=9
WITH xarid AS (
  SELECT mijoz_id, SUM(summa) AS jami
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY mijoz_id
)
SELECT
  m.ism,
  x.jami,
  ROUND(100.0 * x.jami / SUM(x.jami) OVER (), 1) AS foiz,
  ROUND(100.0 * SUM(x.jami) OVER (ORDER BY x.jami DESC) / SUM(x.jami) OVER (), 1) AS yigilib_foiz
FROM xarid AS x
JOIN mijozlar AS m ON m.id = x.mijoz_id
ORDER BY x.jami DESC;
```

Oxirgi ustun — **Pareto** tahlili: tushumning yarmidan ko'pi (52,1%) atigi ikki mijozdan. Shu ikkisi ketib qolsa, do'kon tushumining yarmini yo'qotadi.

## Teng qiymatlar tuzog'i

```sql run rows=8
SELECT
  ism,
  maosh,
  SUM(maosh) OVER (ORDER BY maosh) AS notogri,
  SUM(maosh) OVER (ORDER BY maosh ROWS UNBOUNDED PRECEDING) AS togri
FROM xodimlar
ORDER BY maosh, ism;
```

Parizod va Rustamning maoshi teng. `notogri` ustunida ikkalasida **bir xil** son: sukut bo'yicha oyna «shu **qiymatgacha**» degani, tenglar birga qo'shiladi. Bir kunda bir necha buyurtma bo'lsa, xuddi shu hol yuz beradi.

`ROWS` esa qatorlarni sanaydi. O'sib boruvchi yig'indida uni aniq yozing yoki `ORDER BY` ga noyob ustun qo'shing: `ORDER BY sana, id`.

## Oyna chegarasi

```sql
ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
```

| So'z | Ma'nosi |
| --- | --- |
| `UNBOUNDED PRECEDING` | Eng boshidan |
| `2 PRECEDING` | 2 qator oldindan |
| `CURRENT ROW` | Shu qatorgacha |
| `1 FOLLOWING` | 1 qator keyingacha |
| `UNBOUNDED FOLLOWING` | Oxirigacha |

## Sirg'aluvchi o'rtacha

Bitta tasodifiy katta oy grafikni sakratadi. Oxirgi uch oyning o'rtachasi yo'nalishni silliqroq ko'rsatadi:

```sql run rows=5
WITH oylik AS (
  SELECT strftime('%Y-%m', sana) AS oy, SUM(summa) AS tushum
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY oy
)
SELECT
  oy,
  tushum,
  ROUND(AVG(tushum) OVER (ORDER BY oy ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)) AS uch_oylik,
  COUNT(*) OVER (ORDER BY oy ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) AS nechta_oy
FROM oylik
ORDER BY oy;
```

Birinchi ikki qatorda uch oy yig'ilmagan: o'rtacha bitta va ikkita oydan olingan. Hisobotda ularni ko'rsatmaslik yoki belgilash kerak.

## Qoldiq hisobi

Kirim musbat, chiqim manfiy bo'lsa, `SUM(miqdor) OVER (ORDER BY sana, id)` har amaldan keyingi qoldiqni beradi. Bank ko'chirmasi va ombor daftari shunday tuziladi:

```sql run rows=4
WITH amal(id, sana, izoh, miqdor) AS (
  VALUES (1, '2026-12-01', 'boshlang''ich', 50),
         (2, '2026-12-03', 'sotildi', -12),
         (3, '2026-12-03', 'sotildi', -20),
         (4, '2026-12-05', 'keldi', 40)
)
SELECT sana, izoh, miqdor, SUM(miqdor) OVER (ORDER BY sana, id) AS qoldiq
FROM amal
ORDER BY sana, id;
```

`ORDER BY` dan `id` ni olib tashlab ko'ring: 3-dekabrdagi ikki qatorda bir xil qoldiq chiqadi.

## Bo'lim tugadi

Reyting, solishtirish va o'suvchi yig'indi — tahlilchi ishining asosi. Shu uchta mavzuni bemalol yozadigan odam ko'p suhbatlarning SQL qismidan o'ta oladi.

## Xulosa

- `SUM(x) OVER (ORDER BY ...)` boshidan shu yergacha, `OVER ()` hammasi.
- Tenglar birga qo'shiladi: `ROWS` yozing yoki `id` qo'shing.
- Sirg'aluvchi o'rtacha: `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW`.
- Oxirgi qator umumiy yig'indiga teng chiqsin.

--- task
Azizaning (`mijoz_id` = 1) xaridlari tarixi: `sana`, `summa`, `yigilib` (shu paytgacha jami), `bonus` — jami **500 000 dan oshgan** bo'lsa `ha`, aks holda `yo'q`. Bekor qilinganlar kirmaydi. Sana bo'yicha tartiblang.
--- starter
SELECT sana, summa, SUM(summa) OVER () AS yigilib
FROM buyurtmalar
WHERE mijoz_id = 1
ORDER BY sana;
--- checks
tartib
nomlar
--- solution
WITH t AS (
  SELECT id, sana, summa, SUM(summa) OVER (ORDER BY sana, id) AS yigilib
  FROM buyurtmalar
  WHERE mijoz_id = 1 AND holat <> 'bekor'
)
SELECT
  sana,
  summa,
  yigilib,
  CASE WHEN yigilib > 500000 THEN 'ha' ELSE 'yo''q' END AS bonus
FROM t
ORDER BY sana, id;
--- expected
| sana | summa | yigilib | bonus |
| --- | ---: | ---: | --- |
| 2026-08-03 | 77500 | 77500 | yo'q |
| 2026-08-24 | 418000 | 495500 | yo'q |
| 2026-10-02 | 84000 | 579500 | ha |
| 2026-11-25 | 125000 | 704500 | ha |
| 2026-12-27 | 240000 | 944500 | ha |
--- hints
- OVER () hammasini qo'shadi. Shu paytgacha: OVER (ORDER BY sana, id).
- Yig'indini WITH ga oling, tashqarida CASE yozing.

--- task
**ABC tahlil**: mahsulotlar tushumi. `nom`, `tushum` (soni × sotilgan narx, hamma buyurtmalar), `yigilib_foiz` (tushumi kattasidan boshlab yig'ilib borgan ulush, bir xonagacha). Tushumi kattasi birinchi, teng bo'lsa nomi bo'yicha: yig'ilish ham **shu tartibda** bo'lsin.
--- starter
SELECT p.nom, SUM(q.soni * q.narx) AS tushum
FROM buyurtma_qatorlari AS q
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
GROUP BY p.id, p.nom
ORDER BY tushum DESC;
--- checks
tartib
nomlar
--- solution
WITH t AS (
  SELECT p.nom, SUM(q.soni * q.narx) AS tushum
  FROM buyurtma_qatorlari AS q
  JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
  GROUP BY p.id, p.nom
)
SELECT
  nom,
  tushum,
  ROUND(100.0 * SUM(tushum) OVER (ORDER BY tushum DESC, nom) / SUM(tushum) OVER (), 1) AS yigilib_foiz
FROM t
ORDER BY tushum DESC, nom;
--- expected
| nom | tushum | yigilib_foiz |
| --- | ---: | ---: |
| Maktab sumkasi | 740000 | 19.4 |
| Quloqchin | 600000 | 35.1 |
| USB fleshka, 64 GB | 540000 | 49.2 |
| Stol chirog'i | 390000 | 59.5 |
| Python darsligi | 280000 | 66.8 |
| Daftar, 48 varaq | 270000 | 73.9 |
| Kichkina shahzoda | 216000 | 79.5 |
| Daftar, 96 varaq | 198000 | 84.7 |
| O'tkan kunlar | 144000 | 88.5 |
| Rangli qalam, 12 ta | 144000 | 92.2 |
| Ruchka, ko'k | 140000 | 95.9 |
| Kalkulyator | 136000 | 99.5 |
| Chizg'ich, 30 sm | 20000 | 100 |
--- hints
- Boshlang'ich so'rovni WITH ga oling.
- Yig'ilish: SUM(tushum) OVER (ORDER BY tushum DESC, nom). Bo'luvchi: SUM(tushum) OVER ().
- 100.0 * bilan boshlang va ROUND(..., 1).
