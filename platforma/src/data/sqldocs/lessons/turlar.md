`'10'` va `10` ko'zga bir xil. Baza uchun biri matn, ikkinchisi son: ular boshqacha tartiblanadi, boshqacha solishtiriladi. Fayldan yuklangan jadvalda sonlar ko'pincha **matn** bo'lib keladi va hisobot jimgina xato chiqadi.

## Tuzoq: matn tartibi

```sql run
SELECT 9 < 10; -- → 1
SELECT '9' < '10'; -- → 0
```

Matn harfma-harf solishtiriladi: `9` belgisi `1` belgisidan katta, qolganiga qaralmaydi. Matn ustunida narxlar shunday tartiblanadi: `1000`, `150`, `20`, `9`. «Eng katta narx» so'ralsa, `9` chiqadi.

Belgisi: sonlar g'alati tartibda yoki `MAX` kichik son qaytardi. Turini tekshirish:

```sql run
SELECT typeof(10), typeof('10'), typeof(10.5), typeof(NULL); -- → integer, text, real, null
```

## CAST: turni o'zgartirish

```sql run
SELECT CAST('10' AS INTEGER) + 5; -- → 15
SELECT CAST(3.9 AS INTEGER); -- → 3
SELECT CAST(2026 AS TEXT) || '-yil'; -- → 2026-yil
SELECT CAST(7 AS REAL) / 2; -- → 3.5
```

`CAST(... AS INTEGER)` kasrni **kesadi**, yaxlitlamaydi. Yaxlitlash kerak bo'lsa: `CAST(ROUND(x) AS INTEGER)`.

PostgreSQL'da qisqa yozuv ham bor: `'10'::INTEGER`. Uni ko'p uchratasiz, lekin `CAST` hamma bazada ishlaydi.

## Noto'g'ri matn

Bu yerda bazalar qattiq farq qiladi:

```sql run
SELECT CAST('12 dona' AS INTEGER); -- → 12
SELECT CAST('dona 12' AS INTEGER); -- → 0
SELECT CAST('1 250 000' AS INTEGER); -- → 1
```

SQLite boshidagi raqamlarni oladi, qolganini indamay tashlaydi. Oxirgisida 1 250 000 so'm **bir so'mga** aylandi. PostgreSQL esa xato berib to'xtaydi va bu yaxshiroq: xato ko'rinib turadi.

Shuning uchun avval tozalang:

```sql run
SELECT CAST(REPLACE('1 250 000', ' ', '') AS INTEGER); -- → 1250000
```

Fayldan kelgan ustunda yaroqsiz qiymat bormi? Raqamdan boshqa belgisi borlarni qidiring (`GLOB` — SQLite'ning andozasi, `[^0-9]` — raqam emas):

```sql run
SELECT '12500' GLOB '*[^0-9]*'; -- → 0
SELECT '12 500' GLOB '*[^0-9]*'; -- → 1
```

## Yashirin o'zgartirish

SQLite ko'pincha turni o'zi to'g'irlaydi:

```sql run
SELECT '5' + 3; -- → 8
SELECT '5' * '4'; -- → 20
SELECT 'besh' + 3; -- → 3
```

Qulay ko'rinadi, lekin oxirgisi xavfli: xato o'rniga noto'g'ri son. Bunga tayanmang. PostgreSQL'da `'besh' + 3` darhol xato.

SQLite'ning yana bir odati: ustun turi **maslahat**, majburiyat emas, `INTEGER` ustunga matn ham yozib yuborish mumkin. Buni taqiqlash uchun jadval `STRICT` bilan yaratiladi. PostgreSQL va MySQL'da tur doim qat'iy.

## Chiroyli ko'rinish: printf

Hisobotda `1253500` emas, `1 253 500` kerak. SQLite'da `printf` (yangi nomi `format`):

```sql run
SELECT printf('%.2f', 3.14159); -- → 3.14
SELECT printf('%05d', 42); -- → 00042
SELECT printf('%,d', 1253500); -- → 1,253,500
SELECT REPLACE(printf('%,d', 1253500), ',', ' '); -- → 1 253 500
```

PostgreSQL'da bu `TO_CHAR(1253500, 'FM999 999 999')`.

Natija endi **matn**: u bo'yicha tartiblash yoki hisoblash mumkin emas. Ko'rinish — eng oxirgi qadam. Tartiblashda asl ustunni yozing:

```sql run rows=5
SELECT nom, REPLACE(printf('%,d', narx), ',', ' ') || ' so''m' AS narxi
FROM mahsulotlar
ORDER BY narx DESC
LIMIT 5;
```

`ORDER BY narxi` yozib ko'ring: birinchi o'ringa 95 000 chiqib oladi.

## Rost va yolg'on

SQLite'da alohida `BOOLEAN` yo'q: `1` — rost, `0` — yolg'on. `TRUE` va `FALSE` so'zlari shu sonlarning boshqa nomi. PostgreSQL'da haqiqiy `BOOLEAN` bor va `WHERE faol` deb yozish kifoya.

## Xulosa

- Matn ko'rinishidagi son noto'g'ri tartiblanadi. `typeof` bilan tekshiring.
- `CAST` kasrni kesadi, SQLite'da xato matnni jimgina qabul qiladi: avval tozalang.
- Yashirin o'zgartirishga tayanmang.
- Bezatish oxirida, tartiblash asl son bo'yicha.

--- task
Mijozlarga telefonining **oxirgi ikki raqami** bo'yicha sovg'a beriladi. `ism` va `raqam` ustunlarini chiqaring: `raqam` — oxirgi ikki belgi, **butun son** ko'rinishida (`07` emas, `7`). Telefoni yo'qlar chiqmasin. Kattasi birinchi.
--- starter
SELECT ism, SUBSTR(telefon, -2) AS raqam
FROM mijozlar;
--- checks
tartib
nomlar
--- solution
SELECT ism, CAST(SUBSTR(telefon, -2) AS INTEGER) AS raqam
FROM mijozlar
WHERE telefon IS NOT NULL
ORDER BY raqam DESC;
--- expected
| ism | raqam |
| --- | ---: |
| Laylo Karimova | 11 |
| Jamila Umarova | 9 |
| Ibrohim Sodiqov | 8 |
| Hilola Nazarova | 7 |
| G'ayrat Toshmatov | 6 |
| Eldor Yusupov | 4 |
| Dilnoza Rahimova | 3 |
| Aziza Karimova | 1 |
--- hints
- Oxirgi ikki belgi — matn. CAST(... AS INTEGER) uni songa aylantiradi.
- WHERE telefon IS NOT NULL, oxirida ORDER BY raqam DESC.

--- task
Rahbarga hisobot: eng katta **beshta** buyurtmaning `id` si va `summa` si `418 000 so'm` ko'rinishida (ustun nomi `summa`). Kattasi birinchi, teng bo'lsa `id` si kichigi.
--- starter
SELECT id, printf('%,d', summa) AS summa
FROM buyurtmalar
ORDER BY summa DESC
LIMIT 5;
--- checks
tartib
nomlar
--- solution
SELECT
  id,
  REPLACE(printf('%,d', summa), ',', ' ') || ' so''m' AS summa
FROM buyurtmalar
ORDER BY buyurtmalar.summa DESC, id
LIMIT 5;
--- expected
| id | summa |
| ---: | --- |
| 4 | 418 000 so'm |
| 6 | 320 000 so'm |
| 12 | 300 000 so'm |
| 14 | 270 000 so'm |
| 9 | 240 000 so'm |
--- hints
- Vergulni bo'sh joyga almashtiring: REPLACE(printf('%,d', summa), ',', ' ').
- Taxallus ham summa, ustun ham summa: ORDER BY taxallusni, ya'ni matnni oladi. Asl ustunni buyurtmalar.summa deb yozing.
