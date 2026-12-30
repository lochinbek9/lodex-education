Bu paytgacha bir necha «g'alati» qoidani yodladik: taxallus `ORDER BY` da ishlaydi, `WHERE` da yo'q; `COUNT` `HAVING` da mumkin, `WHERE` da mumkin emas. Aslida yodlash shart emas. Hammasi bitta narsadan kelib chiqadi: so'rov **yozilgan** tartibda **bajarilmaydi**.

## Ikki tartib

| Yozamiz | Bajariladi | Nima qiladi |
| --- | --- | --- |
| 5. `SELECT` | 1. `FROM` | Jadvalni oladi |
| 1. `FROM` | 2. `WHERE` | Qatorlarni saralaydi |
| 2. `WHERE` | 3. `GROUP BY` | Uyumlarga ajratadi |
| 3. `GROUP BY` | 4. `HAVING` | Uyumlarni saralaydi |
| 4. `HAVING` | 5. `SELECT` | Ustunlarni hisoblaydi, nom beradi |
| 6. `ORDER BY` | 6. `ORDER BY` | Tartiblaydi |
| 7. `LIMIT` | 7. `LIMIT` | Kesadi |

Chap ustundagi raqam — o'sha bo'lakning bajarilishdagi o'rni. `SELECT` birinchi yoziladi, lekin **beshinchi** bajariladi.

`DISTINCT` `SELECT` bilan birga, `ORDER BY` dan oldin ishlaydi.

## Bitta so'rov, qadam-baqadam

«Bekor qilinmagan buyurtmalar bo'yicha jami 200 mingdan ko'p xarid qilgan mijozlar, eng kattasi birinchi, uchtasi»:

```sql run rows=3
SELECT mijoz_id, COUNT(*) AS soni, SUM(summa) AS jami
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY mijoz_id
HAVING SUM(summa) > 200000
ORDER BY jami DESC
LIMIT 3;
```

| Qadam | Qoladi |
| --- | --- |
| `FROM` | 24 buyurtma |
| `WHERE` | 21 buyurtma: 3 tasi bekor qilingan |
| `GROUP BY` | 9 mijoz |
| `HAVING` | 6 mijoz |
| `SELECT` | O'sha 6 qator, uch ustun bilan |
| `ORDER BY` | 6 qator, tartibda |
| `LIMIT` | 3 qator |

Oxirgi bo'laklarni bittalab o'chirib, sonlarni o'zingiz tekshiring: avval `LIMIT`, keyin `HAVING`.

## Qoidalar endi tushunarli

**Taxallus `WHERE` da yo'q**: `WHERE` ikkinchi qadam, nom esa beshinchi qadamda paydo bo'ladi. `ORDER BY` oltinchi, u nomni ko'radi.

SQLite bu yerda yumshoqroq, taxallusni `WHERE` da ham qabul qiladi:

```sql run rows=2
SELECT nom, narx * qoldiq AS qiymat
FROM mahsulotlar
WHERE qiymat > 1500000;
```

PostgreSQL'da xuddi shu so'rov: `column "qiymat" does not exist`. Bu sahifada o'tgan, ishda o'tmaydi. Hisobni takrorlang.

**Yig'uvchi `WHERE` da yo'q**: guruhlar uchinchi qadamda paydo bo'ladi.

**Bir `SELECT` dagi taxallusdan shu `SELECT` da foydalanib bo'lmaydi**: hamma ustun bir vaqtda hisoblanadi.

```sql run error
SELECT narx * 0.9 AS yangi, yangi * 2 AS ikkita
FROM mahsulotlar;
```

**`LIMIT` hisobga ta'sir qilmaydi**: `SELECT SUM(summa) FROM buyurtmalar LIMIT 5` birinchi beshtasining yig'indisi **emas**. Avval hammasi yig'iladi, keyin bitta qatordan «birinchi beshtasi» olinadi:

```sql run
SELECT SUM(summa) FROM buyurtmalar LIMIT 5; -- → 3818000
SELECT SUM(summa) FROM (SELECT summa FROM buyurtmalar ORDER BY id LIMIT 5); -- → 933500
```

## Baza aslida nima qiladi

Bu tartib — **mantiqiy**: natija xuddi shunday bajarilgandek chiqishi kafolatlanadi. Ichkarida baza tezroq yo'lni tanlashi mumkin: indeks tayyor tartibda bo'lsa, qayta tartiblamaydi, `LIMIT 3` da hammasini o'qib o'tirmaydi. Bu ishni **optimizator** qiladi, uning ishini [sekin so'rovni topish](/sql/sekin-sorov) mavzusida ko'ramiz.

## Murakkab so'rovni yozish

Tajribali odam ham uzun so'rovni birdan yozmaydi. Bajarilish tartibida quradi va har qadamda ishga tushiradi:

1. **Natijaning bitta qatori nima?** Mijozmi, oymi, mahsulotmi. Shundan `GROUP BY` kelib chiqadi.
2. `SELECT * FROM jadval LIMIT 10` — ma'lumotni ko'rish.
3. `WHERE` qo'shib, `COUNT(*)` bilan qatorlar sonini tekshirish.
4. `GROUP BY` va hisoblar.
5. `HAVING`, `ORDER BY`, `LIMIT`.
6. Bitta guruhni **qo'lda** tekshirish: shu mijozning buyurtmalarini chiqarib, qo'shib ko'rish.

Oltinchi qadam ko'p tashlab ketiladi, xatolar esa ko'pincha aynan o'sha yerda topiladi:

```sql run rows=4
SELECT id, holat, summa
FROM buyurtmalar
WHERE mijoz_id = 3;
```

## Bitta jadval tugadi

Endi bitta jadvaldan deyarli istalgan savolga javob ola olasiz: saralash, hisoblash, guruhlash. Lekin mijozning raqami bor, **ismi** boshqa jadvalda. Keyingi bo'lim shundan boshlanadi: [jadvallarni bog'lash](/sql/boglanish-turlari).

## Xulosa

- Bajarilish: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT`.
- Taxallus `SELECT` da tug'iladi, undan keyingi bo'laklargina uni ko'radi.
- `LIMIT` eng oxirida, yig'indiga ta'sir qilmaydi.
- So'rovni bosqichma-bosqich quring, bitta guruhni qo'lda tekshiring.

--- task
Quyidagi so'rov **ishlamaydi**: bo'laklari joyida emas. Savol shunday: «Yetkazilgan buyurtmalar bo'yicha qaysi oylarda tushum **300 000 dan ko'p** bo'lgan? Tushumi kattasi birinchi». Ustunlar: `oy`, `tushum`.
--- starter
SELECT strftime('%Y-%m', sana) AS oy, SUM(summa) AS tushum
FROM buyurtmalar
WHERE holat = 'yetkazildi' AND SUM(summa) > 300000
ORDER BY tushum DESC
GROUP BY oy;
--- checks
tartib
nomlar
--- solution
SELECT strftime('%Y-%m', sana) AS oy, SUM(summa) AS tushum
FROM buyurtmalar
WHERE holat = 'yetkazildi'
GROUP BY oy
HAVING SUM(summa) > 300000
ORDER BY tushum DESC;
--- expected
| oy | tushum |
| --- | ---: |
| 2026-08 | 1123500 |
| 2026-10 | 457000 |
| 2026-09 | 452000 |
| 2026-11 | 374000 |
--- hints
- SUM li shart guruhga tegishli: HAVING.
- Yozilish tartibi: WHERE, GROUP BY, HAVING, ORDER BY.

--- task
Yakuniy mashq. Marketing so'radi: har **mijoz** uchun `mijoz_id`, `soni` (buyurtmalar), `oxirgi` (oxirgi buyurtma sanasi), `ortacha` (o'rtacha chek, butun songacha yaxlitlangan) va `toifa`: jami xaridi 500 000 dan ko'p bo'lsa `VIP`, aks holda `oddiy`. Bekor qilinganlar hisobga olinmaydi, faqat **kamida 2 ta** buyurtmasi borlar. Tartib: jami xaridi kattasi birinchi.
--- starter
SELECT mijoz_id, COUNT(*) AS soni
FROM buyurtmalar
GROUP BY mijoz_id;
--- checks
tartib
nomlar
--- solution
SELECT
  mijoz_id,
  COUNT(*) AS soni,
  MAX(sana) AS oxirgi,
  ROUND(AVG(summa)) AS ortacha,
  CASE WHEN SUM(summa) > 500000 THEN 'VIP' ELSE 'oddiy' END AS toifa
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY mijoz_id
HAVING COUNT(*) >= 2
ORDER BY SUM(summa) DESC;
--- expected
| mijoz_id | soni | oxirgi | ortacha | toifa |
| ---: | ---: | --- | ---: | --- |
| 1 | 5 | 2026-12-27 | 188900 | VIP |
| 6 | 3 | 2026-12-08 | 258333 | VIP |
| 8 | 2 | 2026-12-15 | 198000 | oddiy |
| 3 | 3 | 2026-12-19 | 129000 | oddiy |
| 2 | 3 | 2026-12-22 | 111333 | oddiy |
| 7 | 2 | 2026-11-11 | 123000 | oddiy |
--- hints
- Oxirgi sana — MAX(sana).
- CASE ichida ham SUM(summa) ishlaydi: u guruhlashdan keyin bajariladi.
- Natijada ko'rinmaydigan hisob bo'yicha tartiblash mumkin: ORDER BY SUM(summa) DESC.
