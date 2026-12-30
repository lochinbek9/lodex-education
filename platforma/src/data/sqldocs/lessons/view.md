«Sof tushum» degan sonni direktor, buxgalter va dasturchi har xil hisoblaydi: biri bekor qilinganlarni qo'shadi, biri yo'q. `VIEW` — nom berilgan so'rov: qoida bir joyda yoziladi va hamma undan jadvaldek foydalanadi.

## Yaratish

```sql run rows=5
CREATE VIEW sof_buyurtmalar AS
SELECT b.id, b.sana, strftime('%Y-%m', b.sana) AS oy, m.ism, m.shahar, b.tolov, b.summa
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id
WHERE b.holat <> 'bekor';

SELECT oy, COUNT(*) AS soni, SUM(summa) AS tushum
FROM sof_buyurtmalar
GROUP BY oy
ORDER BY oy;
```

Endi `bekor` shartini va `JOIN` ni hech kim qayta yozmaydi. View ma'lumotni **saqlamaydi**: har murojaatda ichidagi so'rov qaytadan bajariladi, natija doim yangi.

```sql run rows=1
CREATE VIEW sof AS SELECT SUM(summa) AS jami FROM buyurtmalar WHERE holat <> 'bekor';

UPDATE buyurtmalar SET holat = 'bekor' WHERE id = 24;
SELECT jami FROM sof;
```

Buyurtma bekor bo'ldi, ko'rinish shu zahoti kamaydi.

## CTE'dan farqi

| | `WITH` | `VIEW` | Jadval |
| --- | --- | --- | --- |
| Qancha yashaydi | Bitta so'rov | O'chirilguncha | O'chirilguncha |
| Kim ishlatadi | Shu so'rov | Hamma | Hamma |
| Ma'lumot saqlaydimi | Yo'q | Yo'q | Ha |

Bir martalik bosqich — `WITH`. Uch joyda takrorlangan qoida — `VIEW`.

## Ruxsatni cheklash

Operatorga xodimlar ro'yxati kerak, maoshi emas:

```sql run rows=8
CREATE VIEW xodimlar_ochiq AS
SELECT id, ism, lavozim FROM xodimlar;

SELECT * FROM xodimlar_ochiq;
```

PostgreSQL'da operatorga jadvalning o'ziga emas, faqat view'ga ruxsat beriladi: `GRANT SELECT ON xodimlar_ochiq TO operator`. Shuning uchun view'da `SELECT *` yozmang: jadvalga ertaga `pasport` ustuni qo'shilsa, u ham ochilib qolishi mumkin.

## Unga yozib bo'lmaydi

```sql run error
CREATE VIEW xodimlar_ochiq AS SELECT id, ism, lavozim FROM xodimlar;

UPDATE xodimlar_ochiq SET ism = 'Boshqa' WHERE id = 3;
```

SQLite'da view faqat o'qish uchun. PostgreSQL va MySQL bitta jadvalli sodda view'ga yozishga ruxsat beradi, lekin chalkashlik ko'p: o'zgarishni asl jadvalda qiling.

## Bog'liqlik

```sql run error
CREATE VIEW telefonlar AS SELECT ism, telefon FROM mijozlar WHERE telefon IS NOT NULL;

ALTER TABLE mijozlar DROP COLUMN telefon;
```

View jadvalga suyanadi va o'zgarishga halaqit beradi. Bir tomondan bu himoya: hisobot jimgina sinmaydi. O'zgartirish uchun avval `DROP VIEW telefonlar`, keyin jadval, keyin view qaytadan. PostgreSQL'da `CREATE OR REPLACE VIEW` ham bor.

View ustiga view, uning ustiga yana view qurish vasvasasidan ehtiyot bo'ling: oxirgisiga oddiy savol berganda baza ostidagi yetti jadvalni bog'lab chiqadi va nega sekinligini topish qiyin.

## Materiallashtirilgan ko'rinish

Hisobot 40 soniya hisoblanadi, uni esa kuniga yuz kishi ochadi. PostgreSQL'da natijaning o'zi saqlanadi:

```sql
CREATE MATERIALIZED VIEW oylik_hisobot AS
SELECT ...;

REFRESH MATERIALIZED VIEW oylik_hisobot;
```

Tez, lekin oxirgi `REFRESH` paytidagi holatni ko'rsatadi. Tungi yangilash ko'p hisobotga yetadi. SQLite va MySQL'da bunday imkoniyat yo'q, oddiy jadval bilan qo'lda qilinadi:

```sql run rows=4
CREATE TABLE turkum_hisoboti AS
SELECT p.turkum, SUM(q.soni * q.narx) AS tushum
FROM buyurtma_qatorlari AS q
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
GROUP BY p.turkum;

SELECT * FROM turkum_hisoboti ORDER BY tushum DESC;
```

`CREATE TABLE ... AS SELECT` natijani jadvalga aylantiradi. Cheklov va kalitlar ko'chmaydi, faqat qiymatlar.

## Xulosa

- View — nomlangan so'rov, ma'lumoti doim yangi.
- Bitta qoida bir joyda: hamma bir xil son oladi.
- Maxfiy ustunlarni yashiradi, ustunlarni ochiq sanab yozing.
- Og'ir hisobot uchun PostgreSQL'da `MATERIALIZED VIEW`.

--- task
`mijoz_karta` nomli view yarating: har mijoz uchun `id`, `ism`, `buyurtma` (bekor qilinmaganlar soni), `jami` (ularning summasi), `oxirgi` (oxirgisining sanasi). Buyurtmasi yo'qlar ham **0** va **0** bilan chiqsin, `oxirgi` ularda NULL.
--- starter
CREATE VIEW mijoz_karta AS
SELECT m.id, m.ism, COUNT(*) AS buyurtma, SUM(b.summa) AS jami, MAX(b.sana) AS oxirgi
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
GROUP BY m.id, m.ism;
--- checks
nomlar
keyin SELECT * FROM mijoz_karta ORDER BY id
--- solution
CREATE VIEW mijoz_karta AS
SELECT
  m.id,
  m.ism,
  COUNT(b.id) AS buyurtma,
  COALESCE(SUM(b.summa), 0) AS jami,
  MAX(b.sana) AS oxirgi
FROM mijozlar AS m
LEFT JOIN buyurtmalar AS b ON b.mijoz_id = m.id AND b.holat <> 'bekor'
GROUP BY m.id, m.ism;
--- expected
| id | ism | buyurtma | jami | oxirgi |
| ---: | --- | ---: | ---: | --- |
| 1 | Aziza Karimova | 5 | 944500 | 2026-12-27 |
| 2 | Bekzod Aliyev | 3 | 334000 | 2026-12-22 |
| 3 | Dilnoza Rahimova | 3 | 387000 | 2026-12-19 |
| 4 | Eldor Yusupov | 1 | 95000 | 2026-11-03 |
| 5 | Feruza Aliyeva | 1 | 48000 | 2026-09-04 |
| 6 | G'ayrat Toshmatov | 3 | 775000 | 2026-12-08 |
| 7 | Hilola Nazarova | 2 | 246000 | 2026-11-11 |
| 8 | Ibrohim Sodiqov | 2 | 396000 | 2026-12-15 |
| 9 | Jamila Umarova | 0 | 0 | NULL |
| 10 | Kamol Ergashev | 1 | 72500 | 2026-12-01 |
| 11 | Laylo Karimova | 0 | 0 | NULL |
| 12 | Murod Aliyev | 0 | 0 | NULL |
--- hints
- LEFT JOIN, bekor sharti esa ON ichida.
- COUNT(b.id) va COALESCE(SUM(b.summa), 0).

--- task
Yetkazib beruvchiga ombor holatini ochmoqchisiz, lekin unga **narx, chegirma va aniq qoldiq** ko'rinmasin. `ombor_holati` view yarating: `nom`, `turkum`, `holat`: qoldiq 0 bo'lsa `tugagan`, 10 dan kam bo'lsa `kam`, aks holda `yetarli`.
--- starter
CREATE VIEW ombor_holati AS
SELECT *,
  CASE WHEN qoldiq < 10 THEN 'kam' ELSE 'yetarli' END AS holat
FROM mahsulotlar;
--- checks
nomlar
keyin SELECT * FROM ombor_holati ORDER BY nom
--- solution
CREATE VIEW ombor_holati AS
SELECT
  nom,
  turkum,
  CASE
    WHEN qoldiq = 0 THEN 'tugagan'
    WHEN qoldiq < 10 THEN 'kam'
    ELSE 'yetarli'
  END AS holat
FROM mahsulotlar;
--- expected
| nom | turkum | holat |
| --- | --- | --- |
| Chizg'ich, 30 sm | Kanselyariya | tugagan |
| Daftar, 48 varaq | Kanselyariya | yetarli |
| Daftar, 96 varaq | Kanselyariya | yetarli |
| Ingliz tili lug'ati | Kitob | kam |
| Kalkulyator | Texnika | yetarli |
| Kichkina shahzoda | Kitob | yetarli |
| Maktab sumkasi | Sumka | yetarli |
| Noutbuk sumkasi | Sumka | kam |
| O'tkan kunlar | Kitob | yetarli |
| Python darsligi | Kitob | yetarli |
| Quloqchin | Texnika | tugagan |
| Rangli qalam, 12 ta | Kanselyariya | yetarli |
| Ruchka, ko'k | Kanselyariya | yetarli |
| Stol chirog'i | Texnika | kam |
| USB fleshka, 64 GB | Texnika | yetarli |
--- hints
- Yulduzcha o'rniga ustunlarni sanang: nom, turkum va CASE.
- CASE birinchi mos shartda to'xtaydi: avval qoldiq = 0.
