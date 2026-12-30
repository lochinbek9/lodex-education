SQL bo'yicha amaliy suhbat 30–60 daqiqa davom etadi: jadval va savol beriladi, siz ovoz chiqarib o'ylaysiz. Savollar cheksizdek ko'rinadi, aslida sakkiz-o'nta **andoza** takrorlanadi. Ularning ko'pini kursda yechdingiz, bu yerda jamlab, qolgan ikki qiyinini o'rganamiz.

## Andozalar

| Savol | Andoza | Mavzu |
| --- | --- | --- |
| Hech narsa qilmaganlar | `NOT EXISTS` yoki `LEFT JOIN ... IS NULL` | [EXISTS](/sql/exists) |
| Ikkinchi eng katta maosh | `DENSE_RANK` | [Reyting](/sql/reyting) |
| Har guruhdan N tasi | `ROW_NUMBER` + `PARTITION BY` | [Reyting](/sql/reyting) |
| Boshlig'idan ko'p oladiganlar | O'ziga bog'lash | [O'ziga bog'lash](/sql/self-join) |
| Oyma-oy o'sish | `LAG` | [Solishtirish](/sql/lag-lead) |
| Yig'ilib borgan summa | `SUM OVER` | [O'suvchi yig'indi](/sql/osuvchi-yigindi) |
| Ikkalasini ham olganlar | `HAVING COUNT(DISTINCT ...)` | [Ko'pdan-ko'pga](/sql/kopdan-kopga) |
| Takrorlarni topish va o'chirish | `GROUP BY ... HAVING` | quyida |
| Ketma-ket kunlar | sana − tartib raqami | quyida |

## Takrorlar

```sql run rows=2
CREATE TABLE obunalar (id INTEGER PRIMARY KEY, email TEXT);
INSERT INTO obunalar VALUES (1, 'a@misol.uz'), (2, 'b@misol.uz'), (3, 'a@misol.uz'), (4, 'c@misol.uz'), (5, 'b@misol.uz'), (6, 'a@misol.uz');

SELECT email, COUNT(*) AS nusxa
FROM obunalar
GROUP BY email
HAVING COUNT(*) > 1
ORDER BY nusxa DESC;
```

Topish oson. O'chirish esa «har emaildan **bittasi qolsin**» degan savol: qaysi biri? Odatda eng birinchisi, ya'ni `MIN(id)`. O'chirib bo'lgach, takror qaytmasligi uchun `UNIQUE` indeks qo'yishni **o'zingiz** taklif qiling. Suhbatda bu bitta gap ko'p narsani bildiradi.

## Ketma-ket kunlar

«Foydalanuvchi eng ko'pi bilan necha kun **ketma-ket** kirgan?» Ingliz tilida *gaps and islands*. Hiyla bir satrda:

```sql run rows=6
WITH kirish(kun) AS (
  VALUES ('2026-12-01'), ('2026-12-02'), ('2026-12-03'), ('2026-12-07'), ('2026-12-08'), ('2026-12-12')
)
SELECT
  kun,
  ROW_NUMBER() OVER (ORDER BY kun) AS n,
  date(kun, '-' || ROW_NUMBER() OVER (ORDER BY kun) || ' days') AS orol
FROM kirish;
```

Sana har kuni bittaga oshadi, tartib raqami ham. Demak, ketma-ket kunlarda ularning **farqi o'zgarmaydi**. Uzilish bo'lsa, farq sakraydi. `orol` bo'yicha guruhlasangiz, har ketma-ketlik bitta guruh bo'ladi. Bir kunda ikki marta kirilgan bo'lsa, avval `DISTINCT`: aks holda raqam oldinlab ketadi.

## Suhbatda qanday ishlash kerak

1. **Savolni qaytaring** va aniqlashtiring: «Teng bo'lsa ikkalasi ham chiqsinmi? Bekor qilinganlar kiradimi? NULL bo'lishi mumkinmi?»
2. **Natijaning bitta qatori nima** ekanini ayting.
3. **Rejani ovoz chiqarib** ayting: «Avval har mijoz bo'yicha yig'aman, keyin raqamlayman».
4. Sodda variantdan boshlang, ishlagandan keyin yaxshilang.
5. Kichik misolda **qo'lda tekshiring**: bo'sh jadval, teng qiymat, NULL.
6. So'rashsa, tezlik haqida gapiring: qaysi indeks kerak bo'lardi.

Bilmasangiz, jim qolmang. «Oynali funksiya kerak, yozilishini aniq eslolmayapman, mantiqi shunday» degan javob bo'sh ekrandan ancha yaxshi.

## Nazariy savollar

Qisqa javobini ovoz chiqarib ayta oling:

- `WHERE` va `HAVING` farqi?
- `INNER JOIN` va `LEFT JOIN` farqi, shart `ON` da va `WHERE` da bo'lsa-chi?
- `UNION` va `UNION ALL`?
- `COUNT(*)` va `COUNT(ustun)`?
- `NOT IN` va NULL?
- Indeks nima, nega hamma ustunga qo'yilmaydi?
- ACID nima?
- SQL inyeksiyadan qanday himoyalanasiz?

Birortasida to'xtab qolsangiz, o'sha mavzuga qayting. Keyin pastdagi imtihonga o'ting.

## Xulosa

- Savollar andozalarga bo'linadi: tanib olishni mashq qiling.
- Takrorni o'chirish: `MIN(id)` qoladi, keyin `UNIQUE`.
- Ketma-ketlik: sana − `ROW_NUMBER`.
- Avval aniqlashtiring, ovoz chiqarib o'ylang, chekka holatni tekshiring.

--- task
**1-masala. Takrorlarni o'chirish.** `obunalar` da har emaildan faqat **eng kichik `id`** li qator qolsin. Keyin takror qaytmasligi uchun `email` ga **noyob indeks** qo'ying. Boshidagi ikki buyruqqa tegmang.
--- starter
CREATE TABLE obunalar (id INTEGER PRIMARY KEY, email TEXT NOT NULL);
INSERT INTO obunalar VALUES (1, 'a@misol.uz'), (2, 'b@misol.uz'), (3, 'a@misol.uz'), (4, 'c@misol.uz'), (5, 'b@misol.uz'), (6, 'a@misol.uz');

DELETE FROM obunalar
WHERE email IN (SELECT email FROM obunalar GROUP BY email HAVING COUNT(*) > 1);
--- checks
keyin SELECT id, email FROM obunalar ORDER BY id
rad INSERT INTO obunalar (email) VALUES ('z@misol.uz'), ('z@misol.uz') :: Takror yana qo'shildi: email ga UNIQUE indeks kerak
--- solution
CREATE TABLE obunalar (id INTEGER PRIMARY KEY, email TEXT NOT NULL);
INSERT INTO obunalar VALUES (1, 'a@misol.uz'), (2, 'b@misol.uz'), (3, 'a@misol.uz'), (4, 'c@misol.uz'), (5, 'b@misol.uz'), (6, 'a@misol.uz');

DELETE FROM obunalar
WHERE id NOT IN (SELECT MIN(id) FROM obunalar GROUP BY email);

CREATE UNIQUE INDEX obuna_email ON obunalar (email);
--- expected
| id | email |
| ---: | --- |
| 1 | a@misol.uz |
| 2 | b@misol.uz |
| 4 | c@misol.uz |
--- hints
- Qoladiganlari: SELECT MIN(id) FROM obunalar GROUP BY email. Qolgan hammasi o'chadi: NOT IN.
- Oxirida CREATE UNIQUE INDEX nom ON obunalar (email).

--- task
**2-masala. Ketma-ket kunlar.** Har foydalanuvchining eng uzun **ketma-ket** kirgan kunlari: `foydalanuvchi`, `kun_soni`. Bir kunda bir necha marta kirishi mumkin. Uzuni birinchi, teng bo'lsa nomi bo'yicha. Boshidagi ikki buyruqqa tegmang.
--- starter
CREATE TABLE kirishlar (foydalanuvchi TEXT, kun TEXT);
INSERT INTO kirishlar VALUES
  ('ali', '2026-12-01'), ('ali', '2026-12-02'), ('ali', '2026-12-02'), ('ali', '2026-12-03'), ('ali', '2026-12-06'),
  ('guli', '2026-12-30'), ('guli', '2026-12-31'), ('guli', '2027-01-01'), ('guli', '2027-01-02'), ('nodir', '2026-12-05'), ('nodir', '2026-12-07');

SELECT foydalanuvchi, COUNT(*) AS kun_soni
FROM kirishlar
GROUP BY foydalanuvchi
ORDER BY kun_soni DESC, foydalanuvchi;
--- checks
tartib
nomlar
kerak over :: Oynali funksiya bilan yeching: ROW_NUMBER yoki LAG
--- solution
CREATE TABLE kirishlar (foydalanuvchi TEXT, kun TEXT);
INSERT INTO kirishlar VALUES
  ('ali', '2026-12-01'), ('ali', '2026-12-02'), ('ali', '2026-12-02'), ('ali', '2026-12-03'), ('ali', '2026-12-06'),
  ('guli', '2026-12-30'), ('guli', '2026-12-31'), ('guli', '2027-01-01'), ('guli', '2027-01-02'), ('nodir', '2026-12-05'), ('nodir', '2026-12-07');

WITH kunlar AS (
  SELECT DISTINCT foydalanuvchi, kun FROM kirishlar
),
orollar AS (
  SELECT
    foydalanuvchi,
    julianday(kun) - ROW_NUMBER() OVER (PARTITION BY foydalanuvchi ORDER BY kun) AS orol
  FROM kunlar
),
uzunlik AS (
  SELECT foydalanuvchi, COUNT(*) AS n
  FROM orollar
  GROUP BY foydalanuvchi, orol
)
SELECT foydalanuvchi, MAX(n) AS kun_soni
FROM uzunlik
GROUP BY foydalanuvchi
ORDER BY kun_soni DESC, foydalanuvchi;
--- expected
| foydalanuvchi | kun_soni |
| --- | ---: |
| guli | 4 |
| ali | 3 |
| nodir | 1 |
--- hints
- Avval SELECT DISTINCT foydalanuvchi, kun: ali 2-dekabrda ikki marta kirgan.
- orol: julianday(kun) - ROW_NUMBER() OVER (PARTITION BY foydalanuvchi ORDER BY kun).
- Keyin foydalanuvchi va orol bo'yicha COUNT(*), oxirida MAX.

--- task
**3-masala. Bo'limning eng yuqori maoshi.** Bo'lim — bitta boshliqqa bo'ysunadiganlar. Har bo'limda **eng ko'p** oladigan xodim(lar): `boshliq` (ismi), `xodim`, `maosh`. Teng bo'lsa, **hammasi** chiqsin. Direktorning boshlig'i yo'q, u chiqmaydi. Boshliq, keyin xodim ismi bo'yicha.
--- starter
SELECT b.ism AS boshliq, x.ism AS xodim, MAX(x.maosh) AS maosh
FROM xodimlar AS x
JOIN xodimlar AS b ON b.id = x.boshliq_id
GROUP BY b.id, b.ism
ORDER BY boshliq;
--- checks
tartib
nomlar
--- solution
WITH t AS (
  SELECT
    b.ism AS boshliq, x.ism AS xodim, x.maosh,
    RANK() OVER (PARTITION BY x.boshliq_id ORDER BY x.maosh DESC) AS orin
  FROM xodimlar AS x
  JOIN xodimlar AS b ON b.id = x.boshliq_id
)
SELECT boshliq, xodim, maosh
FROM t
WHERE orin = 1
ORDER BY boshliq, xodim;
--- expected
| boshliq | xodim | maosh |
| --- | --- | ---: |
| Nodira Saidova | Otabek Hamidov | 9500000 |
| Otabek Hamidov | Parizod Olimova | 5200000 |
| Otabek Hamidov | Rustam Jalilov | 5200000 |
| Temur Zokirov | Umida Rasulova | 4500000 |
--- hints
- Boshlang'ich so'rov tenglardan faqat bittasini beradi. Parizod va Rustamning maoshi bir xil.
- RANK() OVER (PARTITION BY x.boshliq_id ORDER BY x.maosh DESC), keyin orin = 1. ROW_NUMBER bittasini tashlab yuborardi.

--- task
**4-masala. Mediana.** Har to'lov turi uchun bekor qilinmagan buyurtmalar summasining **medianasi**: tartiblanganda o'rtada turgan qiymat. Soni juft bo'lsa, o'rtadagi ikkitasining o'rtachasi. Ustunlar: `tolov`, `mediana`, `ortacha` (`AVG`, butun songacha). `tolov` bo'yicha tartiblang.

Natijada ikki ustunni solishtiring: bir necha katta buyurtma o'rtachani yuqoriga tortadi, medianaga esa ta'sir qilmaydi.
--- starter
SELECT tolov, AVG(summa) AS mediana, ROUND(AVG(summa)) AS ortacha
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY tolov
ORDER BY tolov;
--- checks
tartib
nomlar
--- solution
WITH t AS (
  SELECT
    tolov,
    summa,
    ROW_NUMBER() OVER (PARTITION BY tolov ORDER BY summa, id) AS n,
    COUNT(*) OVER (PARTITION BY tolov) AS jami
  FROM buyurtmalar
  WHERE holat <> 'bekor'
)
SELECT
  tolov,
  AVG(summa) FILTER (WHERE n IN ((jami + 1) / 2, (jami + 2) / 2)) AS mediana,
  ROUND(AVG(summa)) AS ortacha
FROM t
GROUP BY tolov
ORDER BY tolov;
--- expected
| tolov | mediana | ortacha |
| --- | ---: | ---: |
| karta | 139500 | 168821 |
| naqd | 95000 | 133500 |
--- hints
- Har qatorga o'z turi ichida tartib raqami va jami sonini qo'ying: ROW_NUMBER() va COUNT(*), ikkalasi ham OVER (PARTITION BY tolov ...).
- O'rtadagilar: n IN ((jami + 1) / 2, (jami + 2) / 2). Butun bo'lish toq sonda bitta, juftda ikkita raqam beradi.
- Ularning o'rtachasi: AVG(summa) FILTER (WHERE n IN (...)).
