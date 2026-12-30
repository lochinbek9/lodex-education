Do'kon egasi har oyning birinchi kuni bitta hisobot so'raydi. Sizda esa beshta jadval va uning xati bor: «Oylar bo'yicha qanday ketyapmiz? Qaysi to'lov turi ko'payyapti? Nimani buyurtma qilishim kerak?» Bu loyihada shu xatdan tayyor hisobotgacha boramiz.

Bu yerda yangi buyruq yo'q. Yangisi — **savolni aniqlashtirish** va natijani tekshirish.

## Avval savolni aniqlang

«Oylar bo'yicha qanday ketyapmiz?» — hali so'rov emas. Kod yozishdan oldin so'raladigan savollar:

| Savol | Bizning kelishuv |
| --- | --- |
| Tushumga bekor qilinganlar kiradimi? | Yo'q |
| Yo'ldagi va yangi buyurtmalar-chi? | Kiradi: pul va'da qilingan |
| Oy qaysi sana bo'yicha? | Buyurtma berilgan sana |
| Tushum qatorlardanmi, `summa` danmi? | `summa`, ular teng |

Har javob sonni o'zgartiradi. Kelishuvni hisobotning tagiga yozib qo'ying, aks holda uch oydan keyin «nega raqam boshqacha?» degan savol keladi.

## Ma'lumotni ko'zdan kechiring

```sql run rows=1
SELECT
  COUNT(*)                                   AS buyurtma,
  COUNT(*) FILTER (WHERE holat = 'bekor')    AS bekor,
  MIN(sana)                                  AS birinchi,
  MAX(sana)                                  AS oxirgi,
  SUM(summa) FILTER (WHERE holat <> 'bekor') AS tushum
FROM buyurtmalar;
```

3 298 000 — **nazorat soni**. Oylik hisobotning yig'indisi shunga teng chiqishi shart.

## Bosqichlar

Birinchi mashq — oylik jadval. Uni `WITH` bilan ikki bosqichda quring: avval yig'ish, keyin oldingi oy bilan solishtirish.

Ikkinchisi — **pivot**: to'lov turlari qator emas, ustun bo'ladi. Buning uchun shartli yig'indi kerak:

```sql run rows=4
SELECT
  p.turkum,
  SUM(q.soni) FILTER (WHERE b.tolov = 'karta') AS karta_dona,
  SUM(q.soni) FILTER (WHERE b.tolov = 'naqd')  AS naqd_dona
FROM buyurtma_qatorlari AS q
JOIN buyurtmalar AS b ON b.id = q.buyurtma_id
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
GROUP BY p.turkum
ORDER BY p.turkum;
```

`FILTER` SQLite va PostgreSQL'da ishlaydi. MySQL'da `SUM(CASE WHEN ... THEN q.soni END)`.

Uchinchisi — ombor. «Kam qolgan» degan so'z yetarli emas: javonda 7 ta stol chirog'i va 120 ta daftar bor. Daftar ko'p ko'rinadi, lekin chiroqdan **oldin** tugaydi, chunki tezroq sotiladi. Qoldiqni **sotilish tezligi** bilan solishtiramiz.

To'rtinchisi — hammasini `VIEW` ga aylantirish: keyingi oy so'rov yozilmaydi, ko'rinish ochiladi.

## Topshirishdan oldin

- Yig'indi nazorat soniga tengmi?
- Birinchi oyda o'sish NULL'mi, nol emasmi?
- Ustun nomlari hisobotni o'qiydigan odamga tushunarlimi?
- Qoidalar yozib qo'yilganmi?

## Xulosa

- Kod savolni aniqlashtirgandan keyin boshlanadi.
- Nazorat soni oldindan hisoblab qo'yiladi.
- Pivot — `FILTER` yoki `CASE` li yig'indi.
- Takrorlanadigan hisobot `VIEW` bo'ladi.

--- task
**1-qadam. Oylik jadval.** Ustunlar: `oy` (`2026-08`), `buyurtma` (soni), `tushum`, `ortacha_chek` (butun songacha yaxlitlangan), `osish` (oldingi oyga nisbatan foiz, bir xonagacha; birinchi oyda NULL). Bekor qilinganlarsiz, oy bo'yicha tartiblangan.
--- starter
SELECT strftime('%Y-%m', sana) AS oy, COUNT(*) AS buyurtma, SUM(summa) AS tushum
FROM buyurtmalar
GROUP BY oy
ORDER BY oy;
--- checks
tartib
nomlar
--- solution
WITH oylik AS (
  SELECT
    strftime('%Y-%m', sana) AS oy,
    COUNT(*) AS buyurtma,
    SUM(summa) AS tushum,
    ROUND(AVG(summa)) AS ortacha_chek
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY strftime('%Y-%m', sana)
)
SELECT
  oy, buyurtma, tushum, ortacha_chek,
  ROUND(100.0 * (tushum - LAG(tushum) OVER (ORDER BY oy)) / LAG(tushum) OVER (ORDER BY oy), 1) AS osish
FROM oylik
ORDER BY oy;
--- expected
| oy | buyurtma | tushum | ortacha_chek | osish |
| --- | ---: | ---: | ---: | ---: |
| 2026-08 | 5 | 1123500 | 224700 | NULL |
| 2026-09 | 4 | 452000 | 113000 | -59.8 |
| 2026-10 | 3 | 457000 | 152333 | 1.1 |
| 2026-11 | 3 | 374000 | 124667 | -18.2 |
| 2026-12 | 6 | 891500 | 148583 | 138.4 |
--- hints
- Yig'ishni WITH oylik AS (...) ga oling, bekor shartini unutmang.
- osish: 100.0 * (tushum - LAG(tushum) OVER (ORDER BY oy)) / LAG(tushum) OVER (ORDER BY oy).

--- task
**2-qadam. To'lov turlari.** Har oy uchun `oy`, `karta`, `naqd` (tushumlar, yo'q bo'lsa **0**) va `karta_foiz` (kartaning ulushi, bir xonagacha). Bekor qilinganlarsiz, oy bo'yicha.
--- starter
SELECT strftime('%Y-%m', sana) AS oy, tolov, SUM(summa) AS tushum
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY oy, tolov
ORDER BY oy;
--- checks
tartib
nomlar
--- solution
SELECT
  strftime('%Y-%m', sana) AS oy,
  COALESCE(SUM(summa) FILTER (WHERE tolov = 'karta'), 0) AS karta,
  COALESCE(SUM(summa) FILTER (WHERE tolov = 'naqd'), 0) AS naqd,
  ROUND(100.0 * COALESCE(SUM(summa) FILTER (WHERE tolov = 'karta'), 0) / SUM(summa), 1) AS karta_foiz
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY strftime('%Y-%m', sana)
ORDER BY oy;
--- expected
| oy | karta | naqd | karta_foiz |
| --- | ---: | ---: | ---: |
| 2026-08 | 618500 | 505000 | 55.1 |
| 2026-09 | 404000 | 48000 | 89.4 |
| 2026-10 | 373000 | 84000 | 81.6 |
| 2026-11 | 279000 | 95000 | 74.6 |
| 2026-12 | 689000 | 202500 | 77.3 |
--- hints
- Bitta oy — bitta qator: faqat oy bo'yicha guruhlang.
- SUM(summa) FILTER (WHERE tolov = 'karta') yoki SUM(CASE WHEN tolov = 'karta' THEN summa END), ustidan COALESCE.

--- task
**3-qadam. Ombor.** Har mahsulot necha **oyga** yetadi? `oylik` — bekor qilinmagan buyurtmalardagi jami dona, **5** ga bo'lingan (besh oylik ma'lumot), `yetadi` — qoldiqni shunga bo'lgandagi oylar soni (bir xonagacha). `yetadi` **18 dan kichik** bo'lganlar: `nom`, `qoldiq`, `yetadi`. Kam yetadigani birinchi, teng bo'lsa nomi bo'yicha. Sotilmaganlar kirmaydi.
--- starter
SELECT nom, qoldiq, qoldiq / 5 AS yetadi
FROM mahsulotlar
WHERE qoldiq < 10
ORDER BY yetadi, nom;
--- checks
tartib
nomlar
--- solution
WITH sotuv AS (
  SELECT q.mahsulot_id, SUM(q.soni) / 5.0 AS oylik
  FROM buyurtma_qatorlari AS q
  JOIN buyurtmalar AS b ON b.id = q.buyurtma_id
  WHERE b.holat <> 'bekor'
  GROUP BY q.mahsulot_id
)
SELECT p.nom, p.qoldiq, ROUND(p.qoldiq / s.oylik, 1) AS yetadi
FROM mahsulotlar AS p
JOIN sotuv AS s ON s.mahsulot_id = p.id
WHERE p.qoldiq / s.oylik < 18
ORDER BY yetadi, p.nom;
--- expected
| nom | qoldiq | yetadi |
| --- | ---: | ---: |
| Chizg'ich, 30 sm | 0 | 0 |
| Quloqchin | 0 | 0 |
| Daftar, 48 varaq | 120 | 13.3 |
| Maktab sumkasi | 12 | 15 |
| Stol chirog'i | 7 | 17.5 |
--- hints
- Birinchi bosqich: mahsulot_id bo'yicha SUM(soni) / 5.0. 5 emas, 5.0: butun bo'lish kasrni kesadi.
- Ikkinchisi: qoldiq / oylik, sharti < 18.

--- task
**4-qadam. Tayyor ko'rinish.** `turkum_hisoboti` view yarating: `turkum`, `dona`, `tushum` (soni × sotilgan narx), `ulush` (umumiy tushumning foizi, bir xonagacha). Bekor qilinganlarsiz.
--- starter
CREATE VIEW turkum_hisoboti AS
SELECT p.turkum, SUM(q.soni) AS dona, SUM(q.soni * p.narx) AS tushum
FROM buyurtma_qatorlari AS q
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
GROUP BY p.turkum;
--- checks
nomlar
keyin SELECT * FROM turkum_hisoboti ORDER BY turkum
--- solution
CREATE VIEW turkum_hisoboti AS
SELECT
  p.turkum,
  SUM(q.soni) AS dona,
  SUM(q.soni * q.narx) AS tushum,
  ROUND(100.0 * SUM(q.soni * q.narx) / SUM(SUM(q.soni * q.narx)) OVER (), 1) AS ulush
FROM buyurtma_qatorlari AS q
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
JOIN buyurtmalar AS b ON b.id = q.buyurtma_id
WHERE b.holat <> 'bekor'
GROUP BY p.turkum;
--- expected
| turkum | dona | tushum | ulush |
| --- | ---: | ---: | ---: |
| Kanselyariya | 113 | 772000 | 23.4 |
| Kitob | 12 | 640000 | 19.4 |
| Sumka | 4 | 740000 | 22.4 |
| Texnika | 11 | 1146000 | 34.7 |
--- hints
- Sotilgan narx q.narx da. Holat uchun buyurtmalar ni ulang.
- Umumiy tushum: SUM(SUM(q.soni * q.narx)) OVER () yoki WITH bilan ikki bosqich.
