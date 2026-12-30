Hisobotda sotuv bo'lmagan kunlar umuman ko'rinmaydi: bazada ularning qatori yo'q. Boshqa muammo: direktordan kuryergacha necha pog'ona borligi oldindan ma'lum emas, `JOIN` larni nechta yozish kerak? Ikkalasini ham **rekursiv** so'rov yechadi: u o'z natijasiga tayanib, qadam-baqadam o'sadi.

## Eng sodda misol

```sql run rows=5
WITH RECURSIVE sonlar(n) AS (
  SELECT 1
  UNION ALL
  SELECT n + 1 FROM sonlar WHERE n < 5
)
SELECT n FROM sonlar;
```

Ikki qism bor:

1. **Boshlanish**: `SELECT 1`. Bir marta bajariladi.
2. **Qadam**: `SELECT n + 1 FROM sonlar`. **Oxirgi qo'shilgan** qatorlarni olib, yangilarini yasaydi. Yangi qator chiqmay qolguncha takrorlanadi.

| Aylanish | Kiradi | Chiqadi |
| --- | --- | --- |
| 1 | — | 1 |
| 2 | 1 | 2 |
| 3 | 2 | 3 |
| ... | ... | ... |
| 6 | 5 | hech narsa: `5 < 5` yolg'on, tugadi |

`WHERE n < 5` — to'xtash sharti. U bo'lmasa, so'rov **tugamaydi**. Bu sahifada 5 soniyadan keyin to'xtatiladi, haqiqiy serverda esa xotirani to'ldirishi mumkin. Sinash paytida oxiriga `LIMIT 100` qo'yish yaxshi odat.

## Sanalar ro'yxati

```sql run rows=7
WITH RECURSIVE kunlar(kun) AS (
  SELECT '2026-12-19'
  UNION ALL
  SELECT date(kun, '+1 day') FROM kunlar WHERE kun < '2026-12-25'
)
SELECT kun FROM kunlar;
```

Endi unga sotuvlarni `LEFT JOIN` qilamiz va bo'sh kunlar nol bilan chiqadi:

```sql run rows=7
WITH RECURSIVE kunlar(kun) AS (
  SELECT '2026-12-19'
  UNION ALL
  SELECT date(kun, '+1 day') FROM kunlar WHERE kun < '2026-12-25'
)
SELECT k.kun, COUNT(b.id) AS soni, COALESCE(SUM(b.summa), 0) AS tushum
FROM kunlar AS k
LEFT JOIN buyurtmalar AS b ON b.sana = k.kun
GROUP BY k.kun
ORDER BY k.kun;
```

Bu — grafik uchun ma'lumot tayyorlashning to'g'ri usuli. Bo'sh kunlarsiz chizilgan chiziq «har kuni sotuv bor» degan yolg'on taassurot beradi. PostgreSQL'da ro'yxatni tayyor funksiya beradi: `generate_series('2026-12-19'::date, '2026-12-25', '1 day')`.

## Daraxt: kim kimga bo'ysunadi

```sql run rows=8
WITH RECURSIVE daraxt AS (
  SELECT id, ism, lavozim, 0 AS daraja, ism AS yol
  FROM xodimlar
  WHERE boshliq_id IS NULL

  UNION ALL

  SELECT x.id, x.ism, x.lavozim, d.daraja + 1, d.yol || ' > ' || x.ism
  FROM xodimlar AS x
  JOIN daraxt AS d ON x.boshliq_id = d.id
)
SELECT daraja, ism, lavozim, yol
FROM daraxt
ORDER BY yol;
```

- **Boshlanish**: boshlig'i yo'q odam, direktor.
- **Qadam**: oxirgi topilganlarning qo'l ostidagilari. Avval bo'lim boshliqlari, keyin ularning odamlari.
- `daraja` har qadamda bittaga oshadi, `yol` esa butun zanjirni yig'ib boradi. `yol` bo'yicha tartiblash har kimni o'z boshlig'i ostiga qo'yadi.

Boshlanish shartini o'zgartirib, daraxtning bir shoxini olasiz: `WHERE id = 6` — ombor boshlig'i va uning hamma odamlari.

Teskari yo'nalish ham mumkin: kuryerdan boshlab yuqoriga, `JOIN ... ON x.id = d.boshliq_id`. Ruxsatlarni tekshirishda («bu odam mening bo'ysunuvchimmi?») shu ishlatiladi.

## Qayerda uchraydi

- Bo'lim ichida bo'lim: katalog turkumlari, papkalar.
- Izoh va unga javoblar.
- Mahsulot tarkibi: stol — oyoq, taxta; oyoq — yog'och, vint.
- Taklif qilganlar zanjiri: kim kimni olib kelgan.

## Aylanma zanjir

Ma'lumotda xato bo'lsa — A ning boshlig'i B, B niki A — so'rov cheksiz aylanadi. Himoya ikki xil:

```sql
SELECT x.id, d.daraja + 1
FROM xodimlar AS x
JOIN daraxt AS d ON x.boshliq_id = d.id
WHERE d.daraja < 20
```

yoki `UNION ALL` o'rniga `UNION`: u ilgari chiqqan qatorni qayta qo'shmaydi. Lekin `daraja` ustuni bo'lsa, qatorlar har safar boshqacha bo'ladi va `UNION` yordam bermaydi. PostgreSQL 14 dan boshlab maxsus `CYCLE` bo'lagi ham bor.

## Xulosa

- Boshlanish + `UNION ALL` + qadam. To'xtash sharti majburiy.
- Bo'sh kunlar: sanalar ro'yxati va unga `LEFT JOIN`.
- Daraxt: ildizdan boshlab, har qadamda bolalari ulanadi.
- Aylanma ma'lumotdan chegara bilan himoyalaning.

--- task
Oylik hisobot, **2026-yil iyul–dekabr**: `oy` (`2026-07`), `soni`, `tushum`. Buyurtma bo'lmagan oylar ham **nol** bilan chiqsin, bekor qilinganlar hisobga olinmasin. Oylar ro'yxatini rekursiya bilan tuzing. Oy bo'yicha tartiblang.
--- starter
WITH RECURSIVE oylar(boshi) AS (
  SELECT '2026-07-01'
  UNION ALL
  SELECT date(boshi, '+1 month') FROM oylar WHERE boshi < '2026-10-01'
)
SELECT boshi FROM oylar;
--- checks
tartib
nomlar
--- solution
WITH RECURSIVE oylar(boshi) AS (
  SELECT '2026-07-01'
  UNION ALL
  SELECT date(boshi, '+1 month') FROM oylar WHERE boshi < '2026-12-01'
)
SELECT
  strftime('%Y-%m', o.boshi) AS oy,
  COUNT(b.id) AS soni,
  COALESCE(SUM(b.summa), 0) AS tushum
FROM oylar AS o
LEFT JOIN buyurtmalar AS b
  ON strftime('%Y-%m', b.sana) = strftime('%Y-%m', o.boshi)
 AND b.holat <> 'bekor'
GROUP BY o.boshi
ORDER BY oy;
--- expected
| oy | soni | tushum |
| --- | ---: | ---: |
| 2026-07 | 0 | 0 |
| 2026-08 | 5 | 1123500 |
| 2026-09 | 4 | 452000 |
| 2026-10 | 3 | 457000 |
| 2026-11 | 3 | 374000 |
| 2026-12 | 6 | 891500 |
--- hints
- To'xtash sharti dekabrgacha: WHERE boshi < '2026-12-01'.
- LEFT JOIN da oylar mosligi va holat sharti ikkalasi ham ON da.
- COUNT(b.id) va COALESCE(SUM(b.summa), 0).

--- task
**Otabek Hamidov** (`id` = 2) va unga bevosita yoki bilvosita bo'ysunadigan hamma xodimlar: `ism`, `daraja` (Otabekda 0). Daraja, keyin ism bo'yicha tartiblang.
--- starter
WITH RECURSIVE jamoa AS (
  SELECT id, ism, 0 AS daraja
  FROM xodimlar
  WHERE boshliq_id IS NULL
)
SELECT ism, daraja FROM jamoa;
--- checks
tartib
nomlar
kerak recursive[\s\S]*union :: Boshlanishga UNION ALL bilan qadam qo'shing
--- solution
WITH RECURSIVE jamoa AS (
  SELECT id, ism, 0 AS daraja
  FROM xodimlar
  WHERE id = 2
  UNION ALL
  SELECT x.id, x.ism, j.daraja + 1
  FROM xodimlar AS x
  JOIN jamoa AS j ON x.boshliq_id = j.id
)
SELECT ism, daraja
FROM jamoa
ORDER BY daraja, ism;
--- expected
| ism | daraja |
| --- | ---: |
| Otabek Hamidov | 0 |
| Parizod Olimova | 1 |
| Rustam Jalilov | 1 |
| Sevara Tursunova | 1 |
--- hints
- Boshlanish: WHERE id = 2.
- Qadam: xodimlar AS x JOIN jamoa AS j ON x.boshliq_id = j.id, daraja + 1.
