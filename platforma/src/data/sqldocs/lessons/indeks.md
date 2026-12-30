Bazada 24 buyurtma bo'lsa, har so'rov tez. 5 million bo'lganda esa mijoz sahifasi 8 soniyada ochiladi. Ko'pincha buni bitta satr tuzatadi: `CREATE INDEX`. Suhbatlarda «so'rov sekin, nima qilasiz?» savolining birinchi javobi ham shu.

## Kitob oxiridagi ko'rsatkich

600 betli kitobdan «tranzaksiya» so'zini topish kerak. Hamma betni varaqlash mumkin yoki oxiridagi alifboli ko'rsatkichdan bet raqamini olib, to'g'ri o'sha yerni ochish mumkin. Indeks — bazaning ko'rsatkichi: ustun qiymatlari **tartiblangan** holda, har birining yonida qator manzili.

Tartiblangan ro'yxatda qidirish daraxt bo'ylab boradi (**B-tree**). Million qatorda 20 ga yaqin solishtirish yetadi, indekssiz esa million.

## Rejani ko'rish

`EXPLAIN QUERY PLAN` so'rovni bajarmaydi, uni **qanday** bajarishini aytadi:

```sql run rows=1
EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar WHERE mijoz_id = 3;
```

`SCAN` — jadval boshidan oxirigacha o'qiladi. Endi indeks yaratamiz:

```sql run rows=1
CREATE INDEX buyurtma_mijoz ON buyurtmalar (mijoz_id);

EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar WHERE mijoz_id = 3;
```

`SEARCH ... USING INDEX` — to'g'ri o'sha qatorlarga boriladi. So'rovning o'zi **o'zgarmadi**, indeksni baza o'zi tanladi.

## Farqini o'lchaymiz

100 ming qatorli jadval, 12 mijozning har biri uchun alohida sanash:

```sql run rows=2
CREATE TABLE tashriflar (id INTEGER PRIMARY KEY, mijoz_id INTEGER, kun INTEGER);
INSERT INTO tashriflar
WITH RECURSIVE s(n) AS (SELECT 1 UNION ALL SELECT n + 1 FROM s WHERE n < 100000)
SELECT n, n * 7919 % 5000, n % 365 FROM s;

CREATE TABLE soat (qadam TEXT, vaqt REAL);
INSERT INTO soat VALUES ('0 boshlandi', unixepoch('subsec'));
SELECT SUM((SELECT COUNT(*) FROM tashriflar AS t WHERE t.mijoz_id = m.id)) AS indekssiz FROM mijozlar AS m;
INSERT INTO soat VALUES ('1 indekssiz', unixepoch('subsec'));

CREATE INDEX tashrif_mijoz ON tashriflar (mijoz_id);
INSERT INTO soat VALUES ('2 indeks yaratish', unixepoch('subsec'));
SELECT SUM((SELECT COUNT(*) FROM tashriflar AS t WHERE t.mijoz_id = m.id)) AS indeksli FROM mijozlar AS m;
INSERT INTO soat VALUES ('3 indeksli', unixepoch('subsec'));

SELECT qadam, ms
FROM (SELECT qadam, ROUND(1000 * (vaqt - LAG(vaqt) OVER (ORDER BY qadam))) AS ms FROM soat)
WHERE qadam IN ('1 indekssiz', '3 indeksli');
```

Vaqt har safar va har kompyuterda boshqacha, lekin nisbat bir xil: indeksli so'rov deyarli bir zumda tugaydi. Qatorlar 10 barobar ko'paysa, birinchisi 10 barobar sekinlashadi, ikkinchisi deyarli o'zgarmaydi.

## Nimalar avtomatik indekslanadi

`PRIMARY KEY` va `UNIQUE` uchun indeks o'zi yaratiladi. **Tashqi kalit uchun esa yo'q**, na SQLite'da, na PostgreSQL'da. Bu eng ko'p unutiladigan joy: har `JOIN` va ota qatorni har o'chirish shu ustundan qidiradi. Odat: har tashqi kalitga indeks qo'ying. MySQL uni o'zi yaratadi.

## Qo'shma indeks va tartib

```sql run rows=1
CREATE INDEX holat_sana ON buyurtmalar (holat, sana);

EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar
WHERE holat = 'yangi' AND sana >= '2026-12-01'
ORDER BY sana;
```

Bitta indeks ikki shartga ham, tartiblashga ham yetdi. Telefon daftari shunday: avval familiya, keyin ism. Familiyasiz faqat ism bo'yicha qidirsangiz, daftar yordam bermaydi:

```sql run rows=1
CREATE INDEX holat_sana ON buyurtmalar (holat, sana);

EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar WHERE sana >= '2026-12-01';
```

Yana `SCAN`. `(holat, sana)` indeksi `holat` ga va `holat` + `sana` ga ishlaydi, faqat `sana` ga yo'q. Tartib qoidasi: avval **tenglik** (`=`) ustunlari, keyin **oraliq** (`>`, `BETWEEN`) ustuni.

## Indeks bor, lekin ishlamaydi

```sql run rows=1
CREATE INDEX buyurtma_sana ON buyurtmalar (sana);

EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar WHERE strftime('%Y-%m', sana) = '2026-12';
```

Indeksda `sana` tartiblangan, `strftime(sana)` emas. Shartni ustun **yolg'iz** qoladigan qilib yozing:

```sql run rows=1
CREATE INDEX buyurtma_sana ON buyurtmalar (sana);

EXPLAIN QUERY PLAN
SELECT * FROM buyurtmalar WHERE sana >= '2026-12-01' AND sana < '2027-01-01';
```

| Ishlamaydi | O'rniga |
| --- | --- |
| `narx * 2 > 100000` | `narx > 50000` |
| `strftime('%Y', sana) = '2026'` | Oraliq: `sana >= ... AND sana < ...` |
| `LOWER(email) = 'a@b.uz'` | Ifodaga indeks: `ON mijozlar (LOWER(email))` |
| `nom LIKE '%daftar%'` | To'liq matnli qidiruv: FTS5, PostgreSQL'da `tsvector` yoki `pg_trgm` |

## Narxi bor

Indeks — jadvalning tartiblangan nusxasi. U joy oladi va har `INSERT`, `UPDATE`, `DELETE` da yangilanadi. O'nta indeksli jadvalga yozish bir necha barobar sekin. Shuning uchun:

- har ustunga emas, **haqiqiy so'rovlarga** qarab qo'ying;
- `(mijoz_id, sana)` bor bo'lsa, alohida `(mijoz_id)` ortiqcha;
- kichik jadvalda foydasi yo'q, baza uni o'zi ham ishlatmaydi;
- ikki xil qiymatli ustunda (`ha` yoki `yo'q`) kam yordam beradi: yarim jadvalni baribir o'qiydi. Kam uchraydigan qiymat kerak bo'lsa, qisman indeks: `ON buyurtmalar (sana) WHERE holat = 'yangi'`.

## Xulosa

- Indeks — tartiblangan ko'rsatkich: `SCAN` o'rniga `SEARCH`.
- Tashqi kalitlarga indeksni o'zingiz qo'yasiz.
- Qo'shma indeksda avval tenglik, keyin oraliq ustuni.
- Ustunni funksiyaga o'rasangiz, indeks ishlamaydi.

--- task
Kuryerlar sahifasi doim shu so'rovni yuboradi: `WHERE tolov = 'naqd' AND sana >= '2026-12-01'`. Unga mos **bitta qo'shma** indeks yarating, nomi `tolov_sana`. Ustunlar tartibini to'g'ri tanlang.

Tekshiruv so'rov rejasini ko'radi.
--- starter
CREATE INDEX tolov_sana ON buyurtmalar (sana);
--- checks
keyin EXPLAIN QUERY PLAN SELECT * FROM buyurtmalar WHERE tolov = 'naqd' AND sana >= '2026-12-01'
--- solution
CREATE INDEX tolov_sana ON buyurtmalar (tolov, sana);
--- expected
| reja |
| --- |
| SEARCH buyurtmalar USING INDEX tolov_sana (tolov=? AND sana>?) |
--- hints
- Ikkala ustun ham indeksda bo'lsin: ON buyurtmalar (birinchi, ikkinchi).
- Avval tenglik (tolov = ...), keyin oraliq (sana >= ...).

--- task
`buyurtma_sana` indeksi bor, so'rov esa uni ishlatmaydi: ustun funksiya ichida. So'rovni **qayta yozing**: 2026-yil **oktabr va noyabr** buyurtmalarining `id`, `sana`, `summa` si, sana bo'yicha tartiblangan. Natija o'sha-o'sha, lekin `strftime` siz.
--- starter
SELECT id, sana, summa
FROM buyurtmalar
WHERE strftime('%Y-%m', sana) IN ('2026-10', '2026-11')
ORDER BY sana;
--- checks
tartib
mumkinemas strftime|substr|\blike\b :: Ustun funksiya ichida bo'lmasin: sanani oraliq bilan solishtiring
--- solution
SELECT id, sana, summa
FROM buyurtmalar
WHERE sana >= '2026-10-01' AND sana < '2026-12-01'
ORDER BY sana;
--- expected
| id | sana | summa |
| ---: | --- | ---: |
| 11 | 2026-10-02 | 84000 |
| 12 | 2026-10-09 | 300000 |
| 13 | 2026-10-15 | 103000 |
| 14 | 2026-10-28 | 270000 |
| 15 | 2026-11-03 | 95000 |
| 16 | 2026-11-11 | 154000 |
| 17 | 2026-11-18 | 90000 |
| 18 | 2026-11-25 | 125000 |
--- hints
- Ikki oy ketma-ket, demak bitta oraliq yetadi.
- sana >= '2026-10-01' AND sana < '2026-12-01'.
