Bu kursda SQLite'da ishladik: u brauzerda ham ochiladi. Ishda esa sizni ko'pincha **PostgreSQL** kutadi. Yaxshi xabar: o'rganganingizning aksariyati o'zgarmaydi. Bu mavzu qolgan qismi haqida: nima boshqacha va qayerda qoqiladi.

Bu sahifadagi oynalar SQLite'da ishlaydi. PostgreSQL yozuvlari o'qish uchun berilgan.

## Qaysi biri qachon

| | SQLite | PostgreSQL |
| --- | --- | --- |
| Qayerda | Dastur ichidagi bitta fayl | Alohida server |
| Bir vaqtda yozish | Bitta yozuvchi | Ko'p yozuvchi |
| Huquqlar | Fayl darajasida | Foydalanuvchi, jadval, hatto qator bo'yicha |
| Mos keladi | Telefon ilovasi, sinov, kichik sayt | Ko'p foydalanuvchili tizim |

SQLite «o'yinchoq» emas: har telefonda o'nlab nusxasi bor. Boshqa vazifa, xolos.

## O'rnatish va ulanish

Rasmiy o'rnatuvchi `postgresql.org/download` da. Yoki Docker bilan:

```text
docker run --name baza -e POSTGRES_PASSWORD=parolingiz -p 5432:5432 -d postgres
docker exec -it baza psql -U postgres
```

`psql` ichida nuqta-vergul bilan SQL, teskari chiziq bilan xizmat buyruqlari yoziladi:

| Buyruq | Vazifasi |
| --- | --- |
| `\l` | Bazalar ro'yxati |
| `\c nom` | Bazaga ulanish |
| `\dt` | Jadvallar |
| `\d mijozlar` | Jadval tuzilishi, indeks va cheklovlari |
| `\i fayl.sql` | Fayldagi buyruqlarni bajarish |
| `\q` | Chiqish |

Oynali dastur yoqsa: DBeaver yoki pgAdmin, ikkalasi ham bepul.

## Turlar qattiq

SQLite kechirgan narsani PostgreSQL kechirmaydi:

```text
SELECT 5 + 'a';
ERROR:  invalid input syntax for type integer: "a"
```

Bizning do'kon jadvali PostgreSQL'da shunday yoziladi:

```sql
CREATE TABLE buyurtmalar (
  id          bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  mijoz_id    bigint NOT NULL REFERENCES mijozlar (id),
  sana        date NOT NULL DEFAULT CURRENT_DATE,
  holat       text NOT NULL CHECK (holat IN ('yangi', 'yo''lda', 'yetkazildi', 'bekor')),
  tolov       text NOT NULL,
  summa       numeric(14, 2) NOT NULL CHECK (summa >= 0),
  yetkazildi  date
);
```

Sana — haqiqiy `date`: `2026-02-31` rad etiladi. Vaqt uchun `timestamptz` oling: `timestamp` vaqt mintaqasini saqlamaydi.

## Sana funksiyalari

Eng ko'p qayta yoziladigan joy shu:

| Vazifa | SQLite | PostgreSQL |
| --- | --- | --- |
| Oy bo'yicha guruh | `strftime('%Y-%m', sana)` | `to_char(sana, 'YYYY-MM')` yoki `date_trunc('month', sana)` |
| Kun qo'shish | `date(sana, '+7 days')` | `sana + 7` yoki `sana + interval '7 days'` |
| Kunlar farqi | `julianday(a) - julianday(b)` | `a - b` |
| Yil | `strftime('%Y', sana)` | `extract(year from sana)` |
| Bugun | `date('now')` | `CURRENT_DATE` |
| Kunlar ro'yxati | `WITH RECURSIVE` | `generate_series(a, b, '1 day')` |

## Qattiqroq qoidalar

**1. GROUP BY.** SQLite guruhda yo'q ustunni ham qabul qiladi va tasodifiy qatordan oladi:

```sql run rows=5
SELECT shahar, ism, COUNT(*) AS soni
FROM mijozlar
WHERE shahar IS NOT NULL
GROUP BY shahar;
```

PostgreSQL: `column "mijozlar.ism" must appear in the GROUP BY clause or be used in an aggregate function`. Bu himoya: `ism` ning ma'nosi yo'q edi. Istisno: guruhda birlamchi kalit bo'lsa, o'sha jadvalning qolgan ustunlari ruxsat etiladi.

**2. Qo'shtirnoq.** `"matn"` — faqat ustun nomi. Matn doim bittalikda.

**3. LIKE katta-kichik harfni farqlaydi.** Farqlamasin desangiz, `ILIKE`.

**4. Taxallus.** `HAVING tushum > 100` SQLite'da ishlaydi, PostgreSQL'da `HAVING SUM(summa) > 100` deb to'liq yoziladi.

**5. NULL'ning o'rni.** O'sish tartibida PostgreSQL NULL'ni **oxiriga**, SQLite boshiga qo'yadi. Ikkalasida bir xil bo'lishi uchun ochiq yozing:

```sql run rows=12
SELECT ism, shahar
FROM mijozlar
ORDER BY shahar NULLS LAST, ism;
```

**6. Butun bo'lish** ikkalasida ham kesadi: `7 / 2` — 3. `100.0 *` odati joyida qoladi. `ROUND(x, 2)` esa PostgreSQL'da faqat `numeric` bilan ishlaydi: `ROUND(x::numeric, 2)`.

`::` — PostgreSQL'ning qisqa `CAST` i: `'2026-12-30'::date`. Boshqa bazalarda yo'q.

## PostgreSQL ortiqcha beradigani

- `FILTER`: `COUNT(*) FILTER (WHERE holat = 'bekor')`. SQLite'da ham bor.
- `DISTINCT ON (mijoz_id)`: har guruhning birinchi qatori, `ROW_NUMBER` siz.
- `jsonb`: tuzilishi o'zgaruvchan ma'lumot, indeks bilan.
- `PERCENTILE_CONT`: mediana.
- Massivlar, to'liq matnli qidiruv, kengaytmalar (PostGIS — xaritalar uchun).

```sql run rows=5
SELECT
  strftime('%Y-%m', sana) AS oy,
  COUNT(*) AS hammasi,
  COUNT(*) FILTER (WHERE holat = 'bekor') AS bekor
FROM buyurtmalar
GROUP BY strftime('%Y-%m', sana)
ORDER BY oy;
```

## Ko'chirish tartibi

1. Sxemani PostgreSQL turlari bilan qaytadan yozing, avtomatik o'girgichga ishonib qolmang.
2. Ma'lumotni ota jadvaldan boshlab yuklang: mijozlar, keyin buyurtmalar. Katta hajm uchun `COPY`. `GENERATED ALWAYS` ustuniga eski `id` ni `INSERT` bilan yozish uchun `OVERRIDING SYSTEM VALUE` kerak.
3. Identifikator sanagichini surib qo'ying, aks holda yangi qator eski raqam bilan to'qnashadi: `SELECT setval(pg_get_serial_sequence('mijozlar', 'id'), MAX(id)) FROM mijozlar;`
4. Har jadvalda qatorlar soni va yig'indini solishtiring.
5. So'rovlarni sinovdan o'tkazing: birinchi bo'lib sana funksiyalari va `GROUP BY` xato beradi.

## Xulosa

- `SELECT`, `JOIN`, `WITH`, oynali funksiyalar bir xil.
- Farq: turlar, sana funksiyalari, `GROUP BY` qoidasi, `LIKE` va NULL tartibi.
- `psql` da `\dt` va `\d jadval` ni biling.
- Hamma joyda ishlaydigan qilib yozish — yaxshi odat.

--- task
So'rov SQLite'da ishlaydi, PostgreSQL'da esa **to'rt joyida** qoqiladi: matn ikkitalik qo'shtirnoqda, `IFNULL`, `HAVING` da taxallus va guruhda yo'q ustun. Uni ikkalasida ham ishlaydigan qiling. Ustunlar: `shahar` (NULL o'rniga `noma'lum`), `soni`, `tushum`. Faqat tushumi 300 000 dan katta shaharlar, `bekor` siz. Tushumi kattasi birinchi.
--- starter
SELECT IFNULL(m.shahar, "noma'lum") AS shahar, m.ism, COUNT(*) AS soni, SUM(b.summa) AS tushum
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id
WHERE b.holat <> "bekor"
GROUP BY m.shahar
HAVING tushum > 300000
ORDER BY tushum DESC;
--- checks
tartib
nomlar
mumkinemas " :: Ikkitalik qo'shtirnoq qolib ketdi: matn bittalikda yoziladi
mumkinemas ifnull :: IFNULL PostgreSQL'da yo'q: COALESCE yozing
mumkinemas having tushum :: PostgreSQL HAVING da taxallusni tanimaydi: SUM(b.summa) ni takrorlang
--- solution
SELECT COALESCE(m.shahar, 'noma''lum') AS shahar, COUNT(*) AS soni, SUM(b.summa) AS tushum
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id
WHERE b.holat <> 'bekor'
GROUP BY m.shahar
HAVING SUM(b.summa) > 300000
ORDER BY tushum DESC;
--- expected
| shahar | soni | tushum |
| --- | ---: | ---: |
| Toshkent | 11 | 2106500 |
| Samarqand | 5 | 580000 |
| Farg'ona | 2 | 396000 |
--- hints
- m.ism guruhda yo'q va so'ralmagan ham: olib tashlang.
- COALESCE(m.shahar, 'noma''lum'), HAVING SUM(b.summa) > 300000.

--- task
SQLite'ga xos hiyla: `MAX(sana)` yonidagi `summa` aynan o'sha eng oxirgi qatordan olinadi. PostgreSQL buni rad etadi. Har mijozning **oxirgi buyurtmasini** hamma bazada ishlaydigan usulda chiqaring: `mijoz_id`, `sana`, `summa`. Bir kunda ikkitasi bo'lsa, `id` si kattasi. `mijoz_id` bo'yicha tartiblang.
--- starter
SELECT mijoz_id, MAX(sana) AS sana, summa
FROM buyurtmalar
GROUP BY mijoz_id
ORDER BY mijoz_id;
--- checks
tartib
kerak row_number|rank\s*\( :: ROW_NUMBER bilan yozing: GROUP BY da summa qaysi qatordan kelishi kafolatlanmagan
--- solution
WITH t AS (
  SELECT mijoz_id, sana, summa,
    ROW_NUMBER() OVER (PARTITION BY mijoz_id ORDER BY sana DESC, id DESC) AS orin
  FROM buyurtmalar
)
SELECT mijoz_id, sana, summa
FROM t
WHERE orin = 1
ORDER BY mijoz_id;
--- expected
| mijoz_id | sana | summa |
| ---: | --- | ---: |
| 1 | 2026-12-27 | 240000 |
| 2 | 2026-12-22 | 108000 |
| 3 | 2026-12-19 | 130000 |
| 4 | 2026-11-03 | 95000 |
| 5 | 2026-09-04 | 48000 |
| 6 | 2026-12-08 | 185000 |
| 7 | 2026-11-11 | 154000 |
| 8 | 2026-12-15 | 156000 |
| 9 | 2026-10-09 | 300000 |
| 10 | 2026-12-01 | 72500 |
--- hints
- Har mijozda alohida raqamlang: PARTITION BY mijoz_id ORDER BY sana DESC, id DESC.
- Keyingi bosqichda WHERE orin = 1.
