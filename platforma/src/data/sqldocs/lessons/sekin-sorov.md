«Hisobot juda sekin» degan xabar keldi. Tajribasiz odam darhol indeks qo'sha boshlaydi. Tajribali odam avval **o'lchaydi**: qaysi so'rov, qayerda vaqt ketyapti. Bu mavzu shu tartib haqida.

## Rejani o'qish

```sql run rows=3
EXPLAIN QUERY PLAN
SELECT m.ism, b.sana, b.summa
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
WHERE b.holat = 'yangi'
ORDER BY b.summa DESC;
```

| So'z | Ma'nosi |
| --- | --- |
| `SCAN b` | `b` boshidan oxirigacha o'qiladi |
| `SEARCH m USING INTEGER PRIMARY KEY` | Kalit bo'yicha to'g'ri topiladi |
| `USING INDEX nom` | Indeksdan foydalanildi |
| `USING COVERING INDEX` | Kerakli ustunlarning hammasi indeksda, jadvalga bormaydi ham |
| `USE TEMP B-TREE FOR ORDER BY` | Tartiblash uchun vaqtinchalik ro'yxat tuziladi |
| `AUTOMATIC INDEX` | Indeks yo'q, baza uni shu so'rov uchun o'zi yasaydi: doimiysini qo'yish kerakligiga ishora |
| `CORRELATED SCALAR SUBQUERY` | Ichki so'rov har qator uchun qayta bajariladi |

Birinchi satr — tashqi aylanish, keyingisi uning **har qatori** uchun. Shuning uchun birinchi jadvaldagi `SCAN` chidasa bo'ladi, ikkinchisidagi `SCAN` esa ko'paytma: 10 ming × 10 ming.

## Tekshirish tartibi

1. **Qaysi so'rov?** Dasturdagi hamma so'rovni emas, eng ko'p vaqt oladiganini toping. PostgreSQL'da `pg_stat_statements`, MySQL'da *slow query log*.
2. **Rejasi qanday?** Katta jadvalda `SCAN` bormi, vaqtinchalik tartiblash bormi.
3. **Bitta o'zgarish**: indeks yoki qayta yozish.
4. **Qayta o'lchash.** Tezlashmagan bo'lsa, o'zgarishni qaytaring. «Zarari yo'q» deb qoldirilgan indeks har yozishni sekinlashtiradi.

Kichik sinov bazasidagi reja haqiqiysidan boshqacha bo'lishi mumkin: baza jadval hajmiga qarab tanlaydi. Rejani haqiqiy hajmda ko'ring.

## Eng ko'p uchraydigan sabablar

**1. Tashqi kalitda indeks yo'q.** Yuqorida ko'rdik: `CREATE INDEX`.

**2. Har qator uchun ichki so'rov.**

```sql run rows=3
EXPLAIN QUERY PLAN
SELECT m.ism, (SELECT SUM(b.summa) FROM buyurtmalar AS b WHERE b.mijoz_id = m.id) AS jami
FROM mijozlar AS m;
```

Bir marta guruhlab, keyin ulash bir o'tishda tugaydi:

```sql run rows=12
SELECT m.ism, x.jami
FROM mijozlar AS m
LEFT JOIN (
  SELECT mijoz_id, SUM(summa) AS jami FROM buyurtmalar GROUP BY mijoz_id
) AS x ON x.mijoz_id = m.id;
```

Doim ham yutmaydi: bitta mijoz kerak bo'lsa va indeks bo'lsa, ichki so'rov tezroq. Shuning uchun o'lchanadi.

**3. `SELECT *`.** Kerakmas matn va rasmlar tarmoqdan o'tadi, *covering index* ham ishlamaydi.

```sql run rows=1
CREATE INDEX holat_sana ON buyurtmalar (holat, sana);

EXPLAIN QUERY PLAN
SELECT sana FROM buyurtmalar WHERE holat = 'yangi';
```

**4. Uzoq sahifa.** `LIMIT 20 OFFSET 100000` 100 020 qatorni o'qib, 20 tasini beradi. O'rniga oxirgi ko'rilgan joydan davom etiladi:

```sql run rows=3
SELECT id, sana, summa
FROM buyurtmalar
WHERE id > 12
ORDER BY id
LIMIT 3;
```

Bu **kalit bo'yicha sahifalash**: 1-sahifa ham, 5000-sahifa ham bir xil tez.

**5. N + 1.** So'rovning o'zi tez, lekin dastur uni sikl ichida **yuz marta** yuboradi: avval 100 buyurtma, keyin har biri uchun mijoz alohida. Bazada sekin so'rov ko'rinmaydi, sahifa esa sekin. Yechimi bitta `JOIN` yoki `WHERE id IN (...)`. ORM ishlatadigan loyihalarda bu birinchi raqamli muammo (Django'da `select_related`).

## OR va indeks

```sql run rows=1
CREATE INDEX b_mijoz ON buyurtmalar (mijoz_id);

EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar WHERE mijoz_id = 3 OR summa > 300000;
```

`mijoz_id` da indeks bor, `summa` da yo'q. Ikkinchi shart uchun baribir butun jadval o'qiladi, demak birinchi indeks ham foyda bermadi. Ikkalasiga indeks qo'yilsa, baza ularni birlashtira oladi:

```sql run
CREATE INDEX b_mijoz ON buyurtmalar (mijoz_id);
CREATE INDEX b_summa ON buyurtmalar (summa);

EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar WHERE mijoz_id = 3 OR summa > 300000;
```

## PostgreSQL'da

```sql
EXPLAIN (ANALYZE, BUFFERS)
SELECT * FROM buyurtmalar WHERE mijoz_id = 3;
```

```text
Seq Scan on buyurtmalar  (cost=0.00..1.30 rows=4 width=40) (actual time=0.011..0.013 rows=4 loops=1)
  Filter: (mijoz_id = 3)
  Rows Removed by Filter: 20
```

`Seq Scan` — SQLite'dagi `SCAN`, `Index Scan` — `SEARCH`. `ANALYZE` so'rovni **haqiqatan bajaradi**, `UPDATE` va `DELETE` bilan ehtiyot bo'ling: `BEGIN` va `ROLLBACK` ichida. Eng foydali belgi: taxmin qilingan `rows` haqiqiysidan yuz barobar farq qilsa, statistika eskirgan, `ANALYZE jadval` buyrug'ini bering.

## Xulosa

- Avval o'lchash, keyin bitta o'zgarish, keyin yana o'lchash.
- Rejada katta jadvalning `SCAN` ini va `TEMP B-TREE` ni qidiring.
- Odatdagi aybdorlar: tashqi kalit indekssiz, `SELECT *`, katta `OFFSET`, N + 1.
- PostgreSQL'da `EXPLAIN (ANALYZE, BUFFERS)`.

--- task
Mijoz sahifasi so'rovi: `SELECT id, sana, summa FROM buyurtmalar WHERE mijoz_id = 3 ORDER BY sana`. Rejasida `SCAN` va `USE TEMP B-TREE FOR ORDER BY` bor. **Bitta** indeks bilan ikkalasini ham yo'qoting. Nomi `mijoz_sana`.
--- starter
CREATE INDEX mijoz_sana ON buyurtmalar (mijoz_id);
--- checks
keyin EXPLAIN QUERY PLAN SELECT id, sana, summa FROM buyurtmalar WHERE mijoz_id = 3 ORDER BY sana
--- solution
CREATE INDEX mijoz_sana ON buyurtmalar (mijoz_id, sana);
--- expected
| reja |
| --- |
| SEARCH buyurtmalar USING INDEX mijoz_sana (mijoz_id=?) |
--- hints
- Bitta ustunli indeks qidirishni tezlashtirdi, lekin tartiblash qoldi.
- Indeks ichida har mijozning buyurtmalari sana bo'yicha tursin: (mijoz_id, sana).

--- task
Boshlang'ich so'rov har mahsulot uchun **ikkita** ichki so'rovni alohida bajaradi. Uni bitta guruhlangan so'rovga aylantiring: `nom`, `sotildi` (dona), `tushum` (soni × sotilgan narx). Sotilmaganlar ham **0** bilan chiqsin. Tushumi kattasi birinchi, teng bo'lsa `id` bo'yicha.
--- starter
SELECT
  p.nom,
  (SELECT SUM(q.soni) FROM buyurtma_qatorlari AS q WHERE q.mahsulot_id = p.id) AS sotildi,
  (SELECT SUM(q.soni * q.narx) FROM buyurtma_qatorlari AS q WHERE q.mahsulot_id = p.id) AS tushum
FROM mahsulotlar AS p
ORDER BY tushum DESC, p.id;
--- checks
tartib
nomlar
kerak left join :: Ichki so'rovlar o'rniga LEFT JOIN va GROUP BY yozing
--- solution
SELECT
  p.nom,
  COALESCE(SUM(q.soni), 0) AS sotildi,
  COALESCE(SUM(q.soni * q.narx), 0) AS tushum
FROM mahsulotlar AS p
LEFT JOIN buyurtma_qatorlari AS q ON q.mahsulot_id = p.id
GROUP BY p.id, p.nom
ORDER BY tushum DESC, p.id;
--- expected
| nom | sotildi | tushum |
| --- | ---: | ---: |
| Maktab sumkasi | 4 | 740000 |
| Quloqchin | 4 | 600000 |
| USB fleshka, 64 GB | 6 | 540000 |
| Stol chirog'i | 3 | 390000 |
| Python darsligi | 3 | 280000 |
| Daftar, 48 varaq | 45 | 270000 |
| Kichkina shahzoda | 6 | 216000 |
| Daftar, 96 varaq | 18 | 198000 |
| Rangli qalam, 12 ta | 6 | 144000 |
| O'tkan kunlar | 3 | 144000 |
| Ruchka, ko'k | 40 | 140000 |
| Kalkulyator | 2 | 136000 |
| Chizg'ich, 30 sm | 4 | 20000 |
| Ingliz tili lug'ati | 0 | 0 |
| Noutbuk sumkasi | 0 | 0 |
--- hints
- mahsulotlar LEFT JOIN buyurtma_qatorlari, GROUP BY p.id, p.nom.
- Sotilmaganlarda SUM NULL beradi: COALESCE(SUM(...), 0).
