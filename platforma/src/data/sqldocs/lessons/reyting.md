«Har turkumning eng qimmat **uchta** mahsuloti». `GROUP BY` guruhni bitta qatorga siqadi, uchtasi kerak. `LIMIT 3` butun natijadan kesadi, har guruhdan emas. **Oynali funksiyalar** qatorlarni siqmasdan, har birining yoniga guruh bo'yicha hisob qo'yadi. Tahlilchi suhbatlarida eng ko'p so'raladigan mavzu shu.

## OVER

```sql run rows=8
SELECT
  ism,
  maosh,
  RANK() OVER (ORDER BY maosh DESC) AS orin
FROM xodimlar
ORDER BY orin, ism;
```

`OVER` — «quyidagi oyna bo'yicha hisobla». Qavs ichida oyna tasviri: bu yerda hamma xodimlar, maoshi kamayish tartibida. Qatorlar soni **o'zgarmadi**: 8 xodim, 8 qator.

`OVER` ichidagi `ORDER BY` faqat **hisob** uchun. Natijaning chiqish tartibini oxirgi `ORDER BY` belgilaydi.

## Uch xil raqamlash

```sql run rows=8
SELECT
  ism,
  maosh,
  ROW_NUMBER() OVER (ORDER BY maosh DESC, id) AS tartib,
  RANK()       OVER (ORDER BY maosh DESC)     AS orin,
  DENSE_RANK() OVER (ORDER BY maosh DESC)     AS daraja
FROM xodimlar
ORDER BY tartib;
```

Parizod va Rustamning maoshi teng, 5 200 000. Farq shu yerda:

| Funksiya | Tenglar | Keyingisi | Qachon |
| --- | --- | --- | --- |
| `ROW_NUMBER` | 4, 5 | 6 | Aynan bittasi kerak, takrorni tozalash |
| `RANK` | 4, 4 | **6** | Sport: ikki to'rtinchi o'rin, beshinchisi yo'q |
| `DENSE_RANK` | 4, 4 | **5** | «Nechanchi **eng katta maosh**» |

`ROW_NUMBER` da tenglardan qaysi biri oldin turishi noma'lum: shuning uchun `ORDER BY` ga `id` qo'shildi.

## PARTITION BY: har guruhda alohida

```sql run rows=15
SELECT
  turkum,
  nom,
  narx,
  RANK() OVER (PARTITION BY turkum ORDER BY narx DESC) AS orin
FROM mahsulotlar
ORDER BY turkum, orin;
```

`PARTITION BY turkum` — hisob har turkumda **boshidan** boshlanadi. `GROUP BY` ga o'xshaydi, lekin qatorlar saqlanib qoladi.

## Har guruhdan N tasi

`WHERE orin <= 2` yozmoqchimiz, lekin:

```sql run error
SELECT turkum, nom, narx
FROM mahsulotlar
WHERE RANK() OVER (PARTITION BY turkum ORDER BY narx DESC) <= 2;
```

Oynali funksiya `WHERE`, `GROUP BY`, `HAVING` dan **keyin**, `SELECT` paytida hisoblanadi. Shuning uchun u bir bosqichda hisoblanadi, keyingisida saralanadi:

```sql run rows=8
WITH tartiblangan AS (
  SELECT
    turkum, nom, narx,
    ROW_NUMBER() OVER (PARTITION BY turkum ORDER BY narx DESC, id) AS orin
  FROM mahsulotlar
)
SELECT turkum, nom, narx
FROM tartiblangan
WHERE orin <= 2
ORDER BY turkum, narx DESC;
```

Bu andozani yoddan biling: raqamla, keyin sarala. Undan bir necha mashhur savol yechiladi.

**Har mijozning oxirgi buyurtmasi**: `PARTITION BY mijoz_id ORDER BY sana DESC, id DESC`, `orin = 1`.

```sql run rows=10
WITH t AS (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY mijoz_id ORDER BY sana DESC, id DESC) AS orin
  FROM buyurtmalar
)
SELECT m.ism, t.sana, t.summa, t.holat
FROM t
JOIN mijozlar AS m ON m.id = t.mijoz_id
WHERE t.orin = 1
ORDER BY t.sana DESC;
```

**Takrorlarni tozalash**: `PARTITION BY telefon ORDER BY id`, `orin > 1` bo'lganlar — ortiqcha nusxalar.

**Ikkinchi eng katta maosh**: `DENSE_RANK`, `orin = 2`. `LIMIT 1 OFFSET 1` tenglar bo'lganda xato javob beradi.

## Guruh hisobi qator yonida

Yig'uvchi funksiyalar ham `OVER` bilan ishlaydi:

```sql run rows=15
SELECT
  nom,
  turkum,
  narx,
  ROUND(AVG(narx) OVER (PARTITION BY turkum)) AS turkum_ortachasi,
  narx - ROUND(AVG(narx) OVER (PARTITION BY turkum)) AS farq
FROM mahsulotlar
ORDER BY turkum, narx DESC;
```

Oldin bu ish uchun bog'langan ichki so'rov yozgan edik. Oynali varianti qisqaroq va odatda tezroq.

## Qismlarga bo'lish

`NTILE(4) OVER (ORDER BY jami DESC)` qatorlarni teng to'rt guruhga bo'ladi: 1 — eng ko'p xarid qilgan chorak. Mijozlarni toifalashda ishlatiladi.

Oynali funksiyalar PostgreSQL'da, SQLite 3.25 va MySQL 8 dan boshlab bor. Yozilishi hammasida bir xil.

## Xulosa

- `OVER` qatorlarni siqmaydi, yoniga hisob qo'yadi.
- `PARTITION BY` — har guruhda alohida, `ORDER BY` — hisob tartibi.
- `ROW_NUMBER` noyob, `RANK` bo'sh o'rin qoldiradi, `DENSE_RANK` qoldirmaydi.
- Natijasi bo'yicha saralash — keyingi bosqichda.

--- task
Har turkumning **eng arzon ikkita** mahsuloti: `turkum`, `nom`, `narx`, `orin` (1 yoki 2). Narxi teng bo'lsa, `id` si kichigi oldin. Turkum, keyin o'rin bo'yicha tartiblang.
--- starter
SELECT turkum, nom, narx,
  ROW_NUMBER() OVER (ORDER BY narx) AS orin
FROM mahsulotlar
ORDER BY turkum, orin
LIMIT 2;
--- checks
tartib
nomlar
--- solution
WITH t AS (
  SELECT turkum, nom, narx,
    ROW_NUMBER() OVER (PARTITION BY turkum ORDER BY narx, id) AS orin
  FROM mahsulotlar
)
SELECT turkum, nom, narx, orin
FROM t
WHERE orin <= 2
ORDER BY turkum, orin;
--- expected
| turkum | nom | narx | orin |
| --- | --- | ---: | ---: |
| Kanselyariya | Ruchka, ko'k | 3500 | 1 |
| Kanselyariya | Chizg'ich, 30 sm | 5000 | 2 |
| Kitob | Kichkina shahzoda | 36000 | 1 |
| Kitob | O'tkan kunlar | 48000 | 2 |
| Sumka | Maktab sumkasi | 185000 | 1 |
| Sumka | Noutbuk sumkasi | 240000 | 2 |
| Texnika | Kalkulyator | 68000 | 1 |
| Texnika | USB fleshka, 64 GB | 90000 | 2 |
--- hints
- Har turkumda alohida: PARTITION BY turkum.
- LIMIT butun natijani kesadi. Raqamlashni WITH ga oling, tashqarida WHERE orin <= 2.

--- task
**Ikkinchi eng katta** maosh oladigan **sotuvchi(lar)**: `ism`, `maosh`. Faqat lavozimi `Sotuvchi` bo'lganlar orasida. Eng katta maoshni bir necha kishi olsa ham, ikkinchi **miqdor** kerak. Ism bo'yicha tartiblang.
--- starter
SELECT ism, maosh
FROM xodimlar
WHERE lavozim = 'Sotuvchi'
ORDER BY maosh DESC
LIMIT 1 OFFSET 1;
--- checks
tartib
--- solution
WITH t AS (
  SELECT ism, maosh, DENSE_RANK() OVER (ORDER BY maosh DESC) AS daraja
  FROM xodimlar
  WHERE lavozim = 'Sotuvchi'
)
SELECT ism, maosh
FROM t
WHERE daraja = 2
ORDER BY ism;
--- expected
| ism | maosh |
| --- | ---: |
| Sevara Tursunova | 4800000 |
--- hints
- Ikki sotuvchi eng katta maoshni oladi, OFFSET 1 ularning ikkinchisini beradi.
- Miqdorlarni raqamlash: DENSE_RANK() OVER (ORDER BY maosh DESC), keyin daraja = 2.
