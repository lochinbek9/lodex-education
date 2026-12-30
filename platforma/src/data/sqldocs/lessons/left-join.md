«Qaysi mijozlar hali **hech narsa** buyurtma qilmagan?» «Qaysi mahsulot umuman sotilmayapti?» Yo'q narsani `INNER JOIN` topa olmaydi: u jufti yo'q qatorni tashlab yuboradi. `LEFT JOIN` esa chap jadvalning **hamma** qatorini saqlaydi.

## Farqi

```sql run rows=26
SELECT m.ism, b.id AS buyurtma, b.summa
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id
ORDER BY b.id;
```

24 buyurtma va buyurtmasiz 2 mijoz: 26 qator. Laylo va Murodda o'ng jadval ustunlari **NULL** bilan to'ldirildi.

«Chap» — `LEFT JOIN` so'zidan **oldin** yozilgan jadval. Shuning uchun savolni o'ylab yozing: qaysi ro'yxat to'liq chiqishi kerak bo'lsa, o'sha `FROM` da tursin.

| | Chap jufti yo'q | O'ng jufti yo'q |
| --- | --- | --- |
| `INNER JOIN` | Tushadi | Tushadi |
| `LEFT JOIN` | **Qoladi** | Tushadi |
| `RIGHT JOIN` | Tushadi | **Qoladi** |
| `FULL JOIN` | **Qoladi** | **Qoladi** |

`RIGHT JOIN` amalda deyarli yozilmaydi: jadvallar o'rnini almashtirib, `LEFT JOIN` yozish o'qishga osonroq. `FULL JOIN` ikki ro'yxatni solishtirishda kerak: bizning kassa va bank hisoboti, qaysi to'lov faqat bittasida bor.

## Yo'qlarni topish

```sql run rows=2
SELECT m.id, m.ism
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id
WHERE b.id IS NULL;
```

Ikki qadam: hammasini saqla, keyin o'ng tomoni bo'sh qolganlarni ol. Tekshirish uchun o'ng jadvalning hech qachon NULL bo'lmaydigan ustunini oling, eng yaxshisi `id`. `b.yetkazildi IS NULL` deb yozsangiz, yo'ldagi buyurtmalar ham chiqib qoladi.

## Eng ko'p uchraydigan xato: WHERE

«Hamma mijozlar va ularning **dekabrdagi** buyurtmalari»:

```sql run rows=6
SELECT m.ism, b.id, b.sana
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id
WHERE b.sana >= '2026-12-01';
```

12 mijoz kutgandik, 6 qator chiqdi. Jufti yo'q mijozda `b.sana` — NULL, `NULL >= ...` rost emas, `WHERE` uni tashladi. `LEFT JOIN` jimgina `INNER JOIN` ga aylandi.

O'ng jadvalga tegishli shart **`ON` ga** yoziladi:

```sql run rows=12
SELECT m.ism, b.id, b.sana
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b
  ON b.mijoz_id = m.id
 AND b.sana >= '2026-12-01'
ORDER BY m.id;
```

`ON` — «nimani yonga qo'yay», `WHERE` — «tayyor natijadan nimani qoldiray». Chap jadvalga tegishli shart esa `WHERE` da turadi: `WHERE m.shahar = 'Toshkent'`.

## Nol bilan hisobot

```sql run rows=12
SELECT
  m.ism,
  COUNT(b.id)               AS soni,
  COALESCE(SUM(b.summa), 0) AS jami
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b
  ON b.mijoz_id = m.id AND b.holat <> 'bekor'
GROUP BY m.id, m.ism
ORDER BY jami DESC, m.id;
```

Uch joyga e'tibor bering:

- **`COUNT(b.id)`**, `COUNT(*)` emas. Laylo uchun ham bitta qator bor (NULL'li), `COUNT(*)` unga **1** buyurtma yozib qo'yadi.
- `SUM` bo'sh guruhda NULL beradi: `COALESCE`.
- Jamila ro'yxatda nol bilan turibdi: uning yagona buyurtmasi bekor qilingan. Shart `WHERE` da bo'lganda u butunlay yo'qolardi.

## Zanjirda

```sql run rows=4
SELECT p.turkum, COUNT(DISTINCT p.id) AS mahsulot, COALESCE(SUM(q.soni), 0) AS sotildi
FROM mahsulotlar AS p
LEFT JOIN buyurtma_qatorlari AS q ON q.mahsulot_id = p.id
GROUP BY p.turkum;
```

`LEFT JOIN` dan keyin yana jadval ulansa, u ham `LEFT` bo'lishi kerak. Orada bitta oddiy `JOIN` bo'lsa, NULL kalitli qatorlar o'sha yerda tushib qoladi.

## Xulosa

- To'liq chiqishi kerak bo'lgan jadval chapda.
- Yo'qlarni topish: `LEFT JOIN ... WHERE ong.id IS NULL`.
- O'ng jadval sharti `ON` da, `WHERE` da emas.
- Sanoq `COUNT(ong.id)`, yig'indi `COALESCE` bilan.

--- task
**Hech qachon sotilmagan** mahsulotlar: `nom`, `turkum`, `qoldiq`. Omborda bekor turgan mollar shular.
--- starter
SELECT p.nom, p.turkum, p.qoldiq
FROM mahsulotlar AS p
JOIN buyurtma_qatorlari AS q ON q.mahsulot_id = p.id
WHERE q.mahsulot_id IS NULL;
--- checks
kerak \bjoin\b :: Bu mashqni LEFT JOIN bilan yeching
--- solution
SELECT p.nom, p.turkum, p.qoldiq
FROM mahsulotlar AS p
LEFT JOIN buyurtma_qatorlari AS q ON q.mahsulot_id = p.id
WHERE q.mahsulot_id IS NULL;
--- expected
| nom | turkum | qoldiq |
| --- | --- | ---: |
| Ingliz tili lug'ati | Kitob | 8 |
| Noutbuk sumkasi | Sumka | 5 |
--- hints
- INNER JOIN jufti yo'qlarni allaqachon tashlab yuborgan.
- LEFT JOIN qo'ying, WHERE sharti o'sha holda qoladi.

--- task
Har **mijoz** uchun **naqd** to'lovlar hisobi: `ism`, `naqd_soni`, `naqd_jami`. Naqd to'lamaganlar ham **nol** bilan chiqsin. Hamma holatlar hisobga olinadi. Jami kattasi birinchi, teng bo'lsa mijoz `id` si bo'yicha.
--- starter
SELECT m.ism, COUNT(*) AS naqd_soni, SUM(b.summa) AS naqd_jami
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id
WHERE b.tolov = 'naqd'
GROUP BY m.id, m.ism;
--- checks
tartib
nomlar
--- solution
SELECT
  m.ism,
  COUNT(b.id) AS naqd_soni,
  COALESCE(SUM(b.summa), 0) AS naqd_jami
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b
  ON b.mijoz_id = m.id AND b.tolov = 'naqd'
GROUP BY m.id, m.ism
ORDER BY naqd_jami DESC, m.id;
--- expected
| ism | naqd_soni | naqd_jami |
| --- | ---: | ---: |
| G'ayrat Toshmatov | 1 | 320000 |
| Dilnoza Rahimova | 2 | 315000 |
| Jamila Umarova | 1 | 300000 |
| Eldor Yusupov | 1 | 95000 |
| Aziza Karimova | 1 | 84000 |
| Kamol Ergashev | 1 | 72500 |
| Feruza Aliyeva | 1 | 48000 |
| Bekzod Aliyev | 0 | 0 |
| Hilola Nazarova | 0 | 0 |
| Ibrohim Sodiqov | 0 | 0 |
| Laylo Karimova | 0 | 0 |
| Murod Aliyev | 0 | 0 |
--- hints
- b.tolov = 'naqd' shartini WHERE dan ON ga o'tkazing.
- COUNT(b.id) nolni to'g'ri beradi, SUM ga COALESCE kerak.
