Reklama puli cheklangan. Kimga chegirma yuboramiz: doim kelib turganga, ketib qolayotganga yoki bir marta kelib yo'qolganga? Bu loyihada mijozlarni xarid tarixiga qarab guruhlaymiz. Bank, do'kon va ilovalardagi tahlilchilarning kundalik ishi shu.

Hisob kuni: **2026-12-31**. Haqiqiy hisobotda `CURRENT_DATE` bo'lardi, mashqda natija o'zgarmasligi uchun aniq sana yoziladi.

## RFM

Mijozni uch son bilan tasvirlaydi:

| Harf | Savol | Hisob |
| --- | --- | --- |
| **R** — recency | Qachon kelgan edi? | Oxirgi xariddan necha kun o'tdi |
| **F** — frequency | Necha marta keladi? | Buyurtmalar soni |
| **M** — monetary | Qancha qoldiradi? | Jami summa |

```sql run rows=9
SELECT
  m.ism,
  CAST(julianday('2026-12-31') - julianday(MAX(b.sana)) AS INTEGER) AS kun,
  COUNT(*) AS soni,
  SUM(b.summa) AS jami
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id
WHERE b.holat <> 'bekor'
GROUP BY m.id, m.ism
ORDER BY jami DESC;
```

Uch sonning har biri yolg'iz chalg'itadi. Feruza bir marta kelgan va 118 kundan beri yo'q. G'ayrat esa uch marta kelib, 775 000 qoldirgan va yaqinda ko'ringan. Ularga bir xil xabar yuborish — pulni isrof qilish.

## Qaytish darajasi

Yangi mijoz topish eskisini qaytarishdan qimmatroq. Shuning uchun birinchi so'raladigan son: **necha foiz mijoz ikkinchi marta keldi?**

```sql run rows=1
WITH soni AS (
  SELECT mijoz_id, COUNT(*) AS n
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY mijoz_id
)
SELECT
  COUNT(*) AS mijoz,
  COUNT(*) FILTER (WHERE n >= 2) AS qaytgan,
  ROUND(100.0 * COUNT(*) FILTER (WHERE n >= 2) / COUNT(*), 1) AS foiz
FROM soni;
```

## Kogorta

66,7% yaxshimi? Avgustda kelganlarning qaytishga besh oyi bor edi, dekabrda kelganniki bir necha kun. Ularni aralashtirsa, son yangi mijozlar oqimiga qarab sakraydi. **Kogorta** — bir davrda boshlaganlar guruhi: har guruh alohida kuzatiladi.

Yo'li: har mijozning **birinchi** oyini toping, keyin har buyurtmani o'sha oydan necha oy keyin bo'lganiga qarab joylang.

```sql run rows=9
SELECT mijoz_id, MIN(strftime('%Y-%m', sana)) AS kogorta
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY mijoz_id
ORDER BY kogorta, mijoz_id;
```

Oylar farqi: `(yil2 - yil1) * 12 + (oy2 - oy1)`.

## Raqamdan xulosaga

Hisobot jadval bilan tugamaydi. Har guruhga bitta **harakat** yozing, aks holda uni hech kim ishlatmaydi. Va kichik sonlardan katta xulosa chiqarmang: 9 mijozda bitta odam 11% degani. Haqiqiy qaror uchun yuzlab mijoz kerak.

Shaxsiy ma'lumotga ehtiyot bo'ling: guruh hisoboti uchun ism va telefon kerak emas, `id` yetadi. Ro'yxat faqat xabar yuboradigan odamga beriladi.

## Xulosa

- RFM: qachon, necha marta, qancha.
- Qaytish darajasi — kamida ikki marta kelganlar ulushi.
- Kogorta bir vaqtda boshlaganlarni birga kuzatadi.
- Har guruhning yonida qiladigan ish yozilsin.

--- task
**1-qadam. Guruhlash.** Har mijozga `guruh` bering, hisob kuni `2026-12-31`, bekor qilinganlarsiz:

- xaridi yo'q: `yangi`
- oxirgi xaridi **60 kundan ko'p** oldin: `uxlab qolgan`
- 60 kun ichida kelgan, kamida **3** buyurtma: `doimiy`
- qolganlari: `faol`

Ustunlar: `id`, `ism`, `guruh`. `id` bo'yicha.
--- starter
SELECT m.id, m.ism,
  CASE WHEN COUNT(*) >= 3 THEN 'doimiy' ELSE 'faol' END AS guruh
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
GROUP BY m.id, m.ism
ORDER BY m.id;
--- checks
tartib
nomlar
--- solution
SELECT
  m.id,
  m.ism,
  CASE
    WHEN COUNT(b.id) = 0 THEN 'yangi'
    WHEN julianday('2026-12-31') - julianday(MAX(b.sana)) > 60 THEN 'uxlab qolgan'
    WHEN COUNT(b.id) >= 3 THEN 'doimiy'
    ELSE 'faol'
  END AS guruh
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id AND b.holat <> 'bekor'
GROUP BY m.id, m.ism
ORDER BY m.id;
--- expected
| id | ism | guruh |
| ---: | --- | --- |
| 1 | Aziza Karimova | doimiy |
| 2 | Bekzod Aliyev | doimiy |
| 3 | Dilnoza Rahimova | doimiy |
| 4 | Eldor Yusupov | faol |
| 5 | Feruza Aliyeva | uxlab qolgan |
| 6 | G'ayrat Toshmatov | doimiy |
| 7 | Hilola Nazarova | faol |
| 8 | Ibrohim Sodiqov | faol |
| 9 | Jamila Umarova | yangi |
| 10 | Kamol Ergashev | faol |
| 11 | Laylo Karimova | yangi |
| 12 | Murod Aliyev | yangi |
--- hints
- Xaridi yo'qlar ham kerak: LEFT JOIN, bekor sharti ON da.
- CASE tartibi topshiriqdagidek: avval COUNT(b.id) = 0, keyin kunlar, keyin soni.

--- task
**2-qadam. Guruhlar hisoboti.** Birinchi qadamdagi guruhlar bo'yicha: `guruh`, `mijoz` (soni), `jami` (xaridlari yig'indisi, yo'q bo'lsa 0), `ulush` (umumiy tushumning foizi, bir xonagacha). Jami kattasi birinchi, teng bo'lsa guruh nomi bo'yicha.
--- starter
WITH karta AS (
  SELECT m.id, COUNT(b.id) AS soni, MAX(b.sana) AS oxirgi, SUM(b.summa) AS jami
  FROM mijozlar AS m
  LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id AND b.holat <> 'bekor'
  GROUP BY m.id
)
SELECT * FROM karta;
--- checks
tartib
nomlar
--- solution
WITH karta AS (
  SELECT m.id, COUNT(b.id) AS soni, MAX(b.sana) AS oxirgi, COALESCE(SUM(b.summa), 0) AS jami
  FROM mijozlar AS m
  LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id AND b.holat <> 'bekor'
  GROUP BY m.id
),
guruhlar AS (
  SELECT
    jami,
    CASE
      WHEN soni = 0 THEN 'yangi'
      WHEN julianday('2026-12-31') - julianday(oxirgi) > 60 THEN 'uxlab qolgan'
      WHEN soni >= 3 THEN 'doimiy'
      ELSE 'faol'
    END AS guruh
  FROM karta
)
SELECT
  guruh,
  COUNT(*) AS mijoz,
  SUM(jami) AS jami,
  ROUND(100.0 * SUM(jami) / (SELECT SUM(jami) FROM karta), 1) AS ulush
FROM guruhlar
GROUP BY guruh
ORDER BY SUM(jami) DESC, guruh;
--- expected
| guruh | mijoz | jami | ulush |
| --- | ---: | ---: | ---: |
| doimiy | 4 | 2440500 | 74 |
| faol | 4 | 809500 | 24.5 |
| uxlab qolgan | 1 | 48000 | 1.5 |
| yangi | 3 | 0 | 0 |
--- hints
- Ikkinchi bosqich qo'shing: guruhlar AS (SELECT jami, CASE ... END AS guruh FROM karta).
- Ulush: 100.0 * SUM(jami) / (SELECT SUM(jami) FROM karta).

--- task
**3-qadam. Kogorta.** Bekor qilinganlarsiz: `kogorta` (mijozning birinchi xaridi oyi), `oy` (o'sha oydan necha oy keyin: 0, 1, 2…), `faol` (shu oyda xarid qilgan **har xil** mijozlar soni). Kogorta, keyin oy bo'yicha. Xarid bo'lmagan oylar chiqmasin.
--- starter
SELECT strftime('%Y-%m', sana) AS kogorta, COUNT(DISTINCT mijoz_id) AS faol
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY kogorta;
--- checks
tartib
nomlar
--- solution
WITH xarid AS (
  SELECT
    mijoz_id,
    strftime('%Y-%m', sana) AS xarid_oyi,
    MIN(strftime('%Y-%m', sana)) OVER (PARTITION BY mijoz_id) AS kogorta
  FROM buyurtmalar
  WHERE holat <> 'bekor'
)
SELECT
  kogorta,
  (SUBSTR(xarid_oyi, 1, 4) - SUBSTR(kogorta, 1, 4)) * 12 + SUBSTR(xarid_oyi, 6, 2) - SUBSTR(kogorta, 6, 2) AS oy,
  COUNT(DISTINCT mijoz_id) AS faol
FROM xarid
GROUP BY kogorta, oy
ORDER BY kogorta, oy;
--- expected
| kogorta | oy | faol |
| --- | ---: | ---: |
| 2026-08 | 0 | 4 |
| 2026-08 | 1 | 1 |
| 2026-08 | 2 | 3 |
| 2026-08 | 3 | 1 |
| 2026-08 | 4 | 4 |
| 2026-09 | 0 | 3 |
| 2026-09 | 2 | 1 |
| 2026-09 | 3 | 1 |
| 2026-11 | 0 | 1 |
| 2026-12 | 0 | 1 |
--- hints
- Birinchi oy har mijoz uchun: MIN(strftime('%Y-%m', sana)) OVER (PARTITION BY mijoz_id).
- Oylar farqi: (yil2 - yil1) * 12 + oy2 - oy1. Yil: SUBSTR(x, 1, 4), oy: SUBSTR(x, 6, 2).
- COUNT(DISTINCT mijoz_id), GROUP BY kogorta, oy.
