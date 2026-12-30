Ichki so'rov ichida ichki so'rov, uning ichida yana bittasi. Ishlaydi, lekin uni **ichkaridan tashqariga** o'qish kerak. `WITH` har bosqichga nom beradi va so'rov yuqoridan pastga, oddiy matndek o'qiladi.

## Ko'rinishi

```sql run rows=5
WITH mijoz_jami AS (
  SELECT mijoz_id, COUNT(*) AS soni, SUM(summa) AS jami
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY mijoz_id
)
SELECT m.ism, j.soni, j.jami
FROM mijoz_jami AS j
JOIN mijozlar AS m ON m.id = j.mijoz_id
WHERE j.jami > 300000
ORDER BY j.jami DESC;
```

`mijoz_jami` — vaqtinchalik nomlangan natija. U faqat **shu so'rov** davomida mavjud, bazada saqlanmaydi. Rasmiy nomi — *common table expression*, qisqacha **CTE**.

Diqqat qiling: `WHERE j.jami > 300000` — oddiy `WHERE`, `HAVING` emas. Yig'indi oldingi bosqichda tayyor bo'lgan, endi u oddiy ustun.

## Bir necha bosqich

Bosqichlar vergul bilan ajratiladi, `WITH` bir marta yoziladi. Har biri o'zidan **oldingilarini** ishlata oladi:

```sql run rows=5
WITH toza AS (
  SELECT * FROM buyurtmalar WHERE holat <> 'bekor'
),
oylik AS (
  SELECT strftime('%Y-%m', sana) AS oy, SUM(summa) AS tushum
  FROM toza
  GROUP BY oy
),
ortacha AS (
  SELECT AVG(tushum) AS qiymat FROM oylik
)
SELECT
  o.oy,
  o.tushum,
  CASE WHEN o.tushum > a.qiymat THEN 'yuqori' ELSE 'past' END AS baho
FROM oylik AS o
CROSS JOIN ortacha AS a
ORDER BY o.oy;
```

Uch savol ketma-ket: qaysi qatorlar kiradi, oyma-oy qancha, o'rtachasi qancha. `ortacha` da bitta qator bor, shuning uchun `CROSS JOIN` qatorlarni ko'paytirmaydi, har oyning yoniga shu bitta sonni qo'yadi.

Nomlar gapirsin: `toza`, `oylik`. `t1`, `t2`, `tmp` deb nomlangan bosqichlar ichki so'rovdan yaxshiroq o'qilmaydi.

## Xatoni topish

`WITH` ning kundalik foydasi shu: oxirgi `SELECT` ni vaqtincha `SELECT * FROM oylik` ga almashtirib, istalgan bosqichning natijasini ko'rasiz. Son qayerda buzilganini birpasda topasiz. Yuqoridagi oynada sinab ko'ring: oxirgi `SELECT` o'rniga `SELECT * FROM ortacha` yozing.

## Bir necha marta ishlatish

Ichki so'rovni ikki joyda ishlatish uchun uni ikki marta yozish kerak edi. CTE bir marta yoziladi:

```sql run rows=9
WITH jami AS (
  SELECT mijoz_id, SUM(summa) AS xarid
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY mijoz_id
)
SELECT
  m.ism,
  j.xarid,
  ROUND(100.0 * j.xarid / (SELECT SUM(xarid) FROM jami), 1) AS foiz
FROM jami AS j
JOIN mijozlar AS m ON m.id = j.mijoz_id
ORDER BY j.xarid DESC;
```

Qoida bir joyda (`bekor` hisobga olinmaydi) turadi. Ertaga u o'zgarsa, bitta satrni tuzatasiz. Takrorlangan ichki so'rovda bittasini unutib qo'yish oson.

## Ikki marta sanashdan himoya

[Ikki marta sanalgan yig'indi](/sql/ikki-marta) xatosini CTE bilan oldini olish qulay: har «ko'p» tomon o'z bosqichida yig'iladi, oxirida bir donali jadvallar ulanadi.

```sql run rows=12
WITH xarid AS (
  SELECT mijoz_id, COUNT(*) AS buyurtma, SUM(summa) AS jami
  FROM buyurtmalar
  GROUP BY mijoz_id
),
dona AS (
  SELECT b.mijoz_id, SUM(q.soni) AS dona
  FROM buyurtmalar AS b
  JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
  GROUP BY b.mijoz_id
)
SELECT m.ism, x.buyurtma, x.jami, d.dona
FROM mijozlar AS m
LEFT JOIN xarid AS x ON x.mijoz_id = m.id
LEFT JOIN dona  AS d ON d.mijoz_id = m.id
ORDER BY m.id;
```

## Qo'lda ma'lumot

Kichik ro'yxatni jadvalsiz ham bersa bo'ladi. Oylik reja bazada yo'q, so'rovning o'ziga yozamiz:

```sql run rows=3
WITH reja(oy, maqsad) AS (
  VALUES ('2026-10', 500000), ('2026-11', 500000), ('2026-12', 800000)
)
SELECT r.oy, r.maqsad, SUM(b.summa) AS fakt
FROM reja AS r
JOIN buyurtmalar AS b ON strftime('%Y-%m', b.sana) = r.oy
WHERE b.holat <> 'bekor'
GROUP BY r.oy, r.maqsad;
```

Qavsdagi `(oy, maqsad)` — ustun nomlari.

## Tezlik

CTE — avvalo **o'qish** vositasi. PostgreSQL 12 dan boshlab bir marta ishlatilgan CTE oddiy ichki so'rovdek optimallashtiriladi, undan oldingi versiyalarda esa har biri alohida bajarilib, sekinlashtirishi mumkin edi. Bosqichlarda keraksiz qatorlarni **erta** saralang.

## Xulosa

- `WITH nom AS (...)` bosqichga nom beradi, so'rov yuqoridan pastga o'qiladi.
- Bosqichlar vergul bilan, har biri oldingilarini ko'radi.
- Xato qidirishda istalgan bosqichni `SELECT *` bilan ko'ring.
- Qoida bir joyda yoziladi, takrorlanmaydi.

--- task
Boshlang'ich so'rov ishlaydi, lekin ichki so'rovlar tufayli qiyin o'qiladi va sharti ham noto'g'ri. Uni `WITH` bilan qayta yozib, tuzating. Kerakligi: jami xaridi **o'rtacha mijoz xarididan katta** mijozlar. Ustunlar: `ism`, `jami`. Bekor qilinganlar hisobga olinmaydi. Kattasi birinchi.
--- starter
SELECT m.ism, x.jami
FROM (SELECT mijoz_id, SUM(summa) AS jami FROM buyurtmalar GROUP BY mijoz_id) AS x
JOIN mijozlar AS m ON m.id = x.mijoz_id
WHERE x.jami > (SELECT AVG(summa) FROM buyurtmalar)
ORDER BY x.jami DESC;
--- checks
tartib
nomlar
kerak ^\s*with\b :: So'rovni WITH bilan boshlang
--- solution
WITH xarid AS (
  SELECT mijoz_id, SUM(summa) AS jami
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY mijoz_id
)
SELECT m.ism, x.jami
FROM xarid AS x
JOIN mijozlar AS m ON m.id = x.mijoz_id
WHERE x.jami > (SELECT AVG(jami) FROM xarid)
ORDER BY x.jami DESC;
--- expected
| ism | jami |
| --- | ---: |
| Aziza Karimova | 944500 |
| G'ayrat Toshmatov | 775000 |
| Ibrohim Sodiqov | 396000 |
| Dilnoza Rahimova | 387000 |
--- hints
- Birinchi bosqich: har mijozning jamisi, holat <> 'bekor' bilan.
- O'rtacha buyurtmalarniki emas, mijozlarniki: SELECT AVG(jami) FROM xarid.

--- task
Turkumlar ulushi: `turkum`, `tushum` (soni × sotilgan narx), `foiz` (umumiy tushumning necha foizi, bir xonagacha). Faqat `yetkazildi` buyurtmalar. Ikki bosqichda yozing. Tushumi kattasi birinchi.
--- starter
WITH turkumlar AS (
  SELECT p.turkum, SUM(q.soni * q.narx) AS tushum
  FROM buyurtma_qatorlari AS q
  JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
  GROUP BY p.turkum
)
SELECT turkum, tushum
FROM turkumlar;
--- checks
tartib
nomlar
--- solution
WITH turkumlar AS (
  SELECT p.turkum, SUM(q.soni * q.narx) AS tushum
  FROM buyurtma_qatorlari AS q
  JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
  JOIN buyurtmalar AS b ON b.id = q.buyurtma_id
  WHERE b.holat = 'yetkazildi'
  GROUP BY p.turkum
)
SELECT
  turkum,
  tushum,
  ROUND(100.0 * tushum / (SELECT SUM(tushum) FROM turkumlar), 1) AS foiz
FROM turkumlar
ORDER BY tushum DESC;
--- expected
| turkum | tushum | foiz |
| --- | ---: | ---: |
| Texnika | 776000 | 29.1 |
| Sumka | 740000 | 27.8 |
| Kanselyariya | 664000 | 24.9 |
| Kitob | 484000 | 18.2 |
--- hints
- Holat uchun buyurtmalar jadvalini birinchi bosqichga ulang.
- Umumiy tushum: (SELECT SUM(tushum) FROM turkumlar). 100.0 * bilan boshlang.
