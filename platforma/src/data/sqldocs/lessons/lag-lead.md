«O'tgan oyga nisbatan sotuv necha foiz o'sdi?» Buning uchun bir qatorda **ikki oyning** soni kerak. `LAG` oldingi qatorga, `LEAD` keyingisiga qaraydi.

## LAG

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
  LAG(tushum) OVER (ORDER BY oy) AS oldingi
FROM oylik
ORDER BY oy;
```

Avval oylar yig'iladi, keyin qatorlar solishtiriladi: ikki alohida bosqich. Birinchi qatorda oldingi oy yo'q, NULL.

`OVER (ORDER BY oy)` bu yerda **majburiy** ma'noga ega: «oldingi» so'zi faqat tartib bo'lganda ma'noli.

## O'sish foizi

```sql run rows=5
WITH oylik AS (
  SELECT strftime('%Y-%m', sana) AS oy, SUM(summa) AS tushum
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY oy
),
solishtirma AS (
  SELECT oy, tushum, LAG(tushum) OVER (ORDER BY oy) AS oldingi
  FROM oylik
)
SELECT
  oy,
  tushum,
  tushum - oldingi AS farq,
  ROUND(100.0 * (tushum - oldingi) / oldingi, 1) AS foiz
FROM solishtirma
ORDER BY oy;
```

Formula: (yangi − eski) / **eski**. Yangiga bo'lish — keng tarqalgan xato. Dekabr noyabrdan 138,4% ko'p: ikki barobardan oshgan.

Oldingi qiymat nol bo'lishi mumkin bo'lsa, `NULLIF(oldingi, 0)`: PostgreSQL nolga bo'lganda butun so'rovni to'xtatadi.

Birinchi oyning farqi NULL bo'lib qolsin. `COALESCE(oldingi, 0)` qo'ysangiz, birinchi oy «cheksiz o'sgan» bo'lib chiqadi.

## Yo'qolgan oy

`LAG` oldingi **oyni** emas, oldingi **qatorni** oladi. Oktabrda sotuv bo'lmaganida noyabr sentabr bilan solishtirilardi va hech kim sezmasdi. Bo'sh oylar bo'lishi mumkin bo'lsa, avval [oylar ro'yxatini](/sql/rekursiv) tuzib, unga ulang.

## Har mijozda alohida

«Mijoz necha kunda qaytib keladi?»

```sql run rows=9
SELECT
  mijoz_id,
  sana,
  LAG(sana) OVER (PARTITION BY mijoz_id ORDER BY sana) AS oldingi,
  julianday(sana) - julianday(LAG(sana) OVER (PARTITION BY mijoz_id ORDER BY sana)) AS kun
FROM buyurtmalar
WHERE mijoz_id IN (1, 3)
ORDER BY mijoz_id, sana;
```

`PARTITION BY` bo'lmasa, 3-mijozning birinchi buyurtmasi 1-mijozning oxirgisi bilan solishtirilardi. Bir xil oyna ikki marta yozildi, uni nomlash mumkin:

```sql run rows=9
SELECT
  mijoz_id,
  sana,
  LAG(sana)  OVER w AS oldingi,
  LEAD(sana) OVER w AS keyingi
FROM buyurtmalar
WHERE mijoz_id IN (1, 3)
WINDOW w AS (PARTITION BY mijoz_id ORDER BY sana)
ORDER BY mijoz_id, sana;
```

## Uzoqroq va zaxira qiymat

`LAG(tushum, 12)` — 12 qator oldin: oylik hisobotda o'tgan **yilning** shu oyi. Uchinchi qiymat NULL o'rniga nima chiqishini belgilaydi: `LAG(summa, 1, 0)`.

## Uzilishlarni topish

`LAG` faqat foiz uchun emas. Ketma-ketlikdagi **teshikni** topadi: 60 kundan ko'p to'xtab qolgan mijozlar, sensordagi uzilish, raqamlari tashlab ketilgan hujjatlar.

```sql run
WITH t AS (
  SELECT mijoz_id, sana, LAG(sana) OVER (PARTITION BY mijoz_id ORDER BY sana) AS oldingi
  FROM buyurtmalar
)
SELECT mijoz_id, oldingi, sana, julianday(sana) - julianday(oldingi) AS tanaffus
FROM t
WHERE julianday(sana) - julianday(oldingi) > 60
ORDER BY tanaffus DESC, mijoz_id;
```

## FIRST_VALUE

Birinchi qiymatga qaytish: mijozning birinchi xaridi bilan solishtirish uchun `FIRST_VALUE(summa) OVER (PARTITION BY mijoz_id ORDER BY sana)`. `LAST_VALUE` esa kutilgandek ishlamaydi: sukut bo'yicha oyna **joriy qatorda** tugaydi va u joriy qiymatning o'zini qaytaradi. Oxirgisi kerak bo'lsa, tartibni teskari qilib `FIRST_VALUE` yozing. Oyna chegarasi haqida [keyingi mavzuda](/sql/osuvchi-yigindi).

## Xulosa

- `LAG` — oldingi qator, `LEAD` — keyingisi. Tartib `OVER` ichida.
- O'sish: (yangi − eski) / eski. Birinchi qatorda NULL to'g'ri.
- Oldingi **qator** oldingi **oy** degani emas.
- Har mijozda alohida: `PARTITION BY`.

--- task
Buyurtmalar **soni** bo'yicha oylik o'zgarish: `oy`, `soni`, `oldingi`, `farq`. Hamma holatlar hisobga olinadi. Oy bo'yicha tartiblang. Birinchi oyda `oldingi` va `farq` NULL.
--- starter
SELECT
  strftime('%Y-%m', sana) AS oy,
  COUNT(*) AS soni,
  LEAD(COUNT(*)) OVER (ORDER BY sana) AS oldingi
FROM buyurtmalar
GROUP BY oy;
--- checks
tartib
nomlar
--- solution
WITH oylik AS (
  SELECT strftime('%Y-%m', sana) AS oy, COUNT(*) AS soni
  FROM buyurtmalar
  GROUP BY oy
)
SELECT
  oy,
  soni,
  LAG(soni) OVER (ORDER BY oy) AS oldingi,
  soni - LAG(soni) OVER (ORDER BY oy) AS farq
FROM oylik
ORDER BY oy;
--- expected
| oy | soni | oldingi | farq |
| --- | ---: | ---: | ---: |
| 2026-08 | 6 | NULL | NULL |
| 2026-09 | 4 | 6 | -2 |
| 2026-10 | 4 | 4 | 0 |
| 2026-11 | 4 | 4 | 0 |
| 2026-12 | 6 | 4 | 2 |
--- hints
- Avval WITH da oylarni sanang, keyin tashqarida LAG(soni) OVER (ORDER BY oy).
- LEAD keyingisini oladi, oldingisi — LAG.

--- task
Mijozlarning **sodiqligi**: buyurtmalari orasidagi o'rtacha kun. `ism`, `ortacha_kun` (bir xonagacha yaxlitlangan). Kamida ikki marta buyurtma berganlar. Hamma holatlar kiradi. Tez qaytadigani birinchi, teng bo'lsa ism bo'yicha.
--- starter
SELECT mijoz_id, sana,
  LAG(sana) OVER (ORDER BY sana) AS oldingi
FROM buyurtmalar;
--- checks
tartib
nomlar
--- solution
WITH t AS (
  SELECT
    mijoz_id,
    julianday(sana) - julianday(LAG(sana) OVER (PARTITION BY mijoz_id ORDER BY sana)) AS kun
  FROM buyurtmalar
)
SELECT m.ism, ROUND(AVG(t.kun), 1) AS ortacha_kun
FROM t
JOIN mijozlar AS m ON m.id = t.mijoz_id
WHERE t.kun IS NOT NULL
GROUP BY m.id, m.ism
ORDER BY ortacha_kun, m.ism;
--- expected
| ism | ortacha_kun |
| --- | ---: |
| Aziza Karimova | 36.5 |
| Dilnoza Rahimova | 43.3 |
| G'ayrat Toshmatov | 50.5 |
| Bekzod Aliyev | 62.5 |
| Eldor Yusupov | 68 |
| Hilola Nazarova | 71 |
| Ibrohim Sodiqov | 94 |
--- hints
- Har mijozda alohida: PARTITION BY mijoz_id. Kunlar farqi: julianday.
- Birinchi buyurtmada kun NULL: WHERE t.kun IS NOT NULL bitta buyurtmalilarni ham chiqarib tashlaydi.
- Oxirida mijozlar ga JOIN, GROUP BY va AVG.
