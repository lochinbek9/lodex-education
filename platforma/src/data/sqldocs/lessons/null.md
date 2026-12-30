Bekzodning telefoni bazada yo'q. Bu «bo'sh matn» emas, «nol» ham emas, balki **ma'lum emas**. SQL buni `NULL` deb belgilaydi. NULL — SQL'dagi eng ko'p xatoga sabab bo'ladigan narsa va suhbatda deyarli albatta so'raladi.

## NULL nima emas

| Qiymat | Ma'nosi |
| --- | --- |
| `0` | Chegirma bor-yo'qligi ma'lum: **nol** foiz |
| `''` | Matn kiritilgan, lekin bo'sh |
| `NULL` | **Bilmaymiz** yoki hali yo'q |

`mahsulotlar.chegirma` da uchalasidan ikkitasi bor: `0` va `NULL`. Farqi ma'noda: 48 varaqli daftarga «chegirma yo'q» deb qaror qilingan, ruchka haqida esa hech kim qaror qilmagan.

## = ishlamaydi

```sql run rows=0 note
SELECT ism, telefon FROM mijozlar WHERE telefon = NULL;
```

Bo'sh! `NULL` — «noma'lum». «Noma'lum noma'lumga tengmi?» degan savolga javob ham **noma'lum**. `WHERE` esa faqat **rost** qatorlarni qoldiradi. To'g'risi:

```sql run rows=4
SELECT ism, telefon FROM mijozlar WHERE telefon IS NULL;
```

```sql run rows=8
SELECT ism, telefon FROM mijozlar WHERE telefon IS NOT NULL;
```

## Uch xil javob

Shart natijasi rost, yolg'on yoki **noma'lum** bo'ladi:

```sql run note
SELECT 5 > NULL; -- → NULL
SELECT NULL = NULL; -- → NULL
SELECT 1 AND NULL; -- → NULL
SELECT 0 AND NULL; -- → 0
SELECT 1 OR NULL; -- → 1
```

Oxirgi ikkisi mantiqan to'g'ri: `0 AND nimadir` baribir yolg'on, `1 OR nimadir` baribir rost.

## Eng xavfli tuzoq: `<>`

«Toshkentlik **bo'lmagan** mijozlar»:

```sql run rows=6
SELECT ism, shahar FROM mijozlar WHERE shahar <> 'Toshkent';
```

Mijozlar 12 ta, toshkentliklar 4 ta. 8 ta chiqishi kerak edi, 6 ta chiqdi. Shahri **noma'lum** ikki kishi jimgina yo'qoldi: `NULL <> 'Toshkent'` — noma'lum, demak rost emas. Ularni ham olish kerak bo'lsa, aytish kerak:

```sql run rows=8
SELECT ism, shahar
FROM mijozlar
WHERE shahar <> 'Toshkent' OR shahar IS NULL;
```

Tekshirish usuli: shart, uning teskarisi va `IS NULL` — uchalasining qatorlari qo'shilib, jadvaldagi umumiy songa teng bo'lishi kerak.

## NOT IN va NULL

```sql run rows=0
SELECT ism FROM mijozlar WHERE shahar NOT IN ('Toshkent', NULL);
```

Ro'yxatda bitta `NULL` bo'lsa, `NOT IN` **hech narsa** qaytarmaydi. `shahar <> 'Toshkent' AND shahar <> NULL` — ikkinchi qismi hech qachon rost bo'lmaydi. Ro'yxat boshqa so'rovdan kelganda bu xato soatlab qidiriladi.

## Hisobda NULL

NULL qatnashgan har qanday hisob — NULL:

```sql run rows=5
SELECT nom, narx, chegirma, narx * (100 - chegirma) / 100 AS yangi_narx
FROM mahsulotlar
WHERE turkum = 'Kanselyariya';
```

Chegirmasi noma'lum mahsulotning **narxi ham** yo'qoldi. Saytda bunday mahsulot narxsiz chiqadi.

## COALESCE: zaxira qiymat

`COALESCE` ro'yxatdagi birinchi **NULL bo'lmagan** qiymatni qaytaradi:

```sql run rows=5
SELECT nom, narx * (100 - COALESCE(chegirma, 0)) / 100 AS yangi_narx
FROM mahsulotlar
WHERE turkum = 'Kanselyariya';
```

```sql run rows=12
SELECT ism, COALESCE(telefon, 'raqami yo''q') AS aloqa
FROM mijozlar;
```

Zaxira qiymatlar bir nechta bo'lishi mumkin: `COALESCE(mobil, uy, ish, 'yo''q')`.

Zaxirani o'ylab tanlang: noma'lum maoshni `0` deb olsangiz, o'rtacha maosh **pasayadi**. Ba'zan to'g'ri javob — NULL'ni NULL holida qoldirish.

Teskarisi — `NULLIF(a, b)`: ikkalasi teng bo'lsa, NULL qaytaradi. Nolga bo'lishdan himoya uchun ishlatiladi:

```sql run
SELECT 100 / NULLIF(0, 0); -- → NULL
SELECT 100 / NULLIF(4, 0); -- → 25
```

SQLite nolga bo'lganda o'zi NULL qaytaradi, PostgreSQL esa butun so'rovni xato bilan to'xtatadi. `NULLIF` ikkalasida ham ishlaydi.

## NULL ni hisobga oladigan tenglik

Ikki ustun «bir xilmi, ikkalasi NULL bo'lsa ham» deb so'rash uchun SQLite'da `a IS b`, PostgreSQL'da `a IS NOT DISTINCT FROM b` yoziladi. SQLite'ning yangi versiyalari ikkinchisini ham tushunadi.

## Xulosa

- NULL — «noma'lum». Tekshirish faqat `IS NULL`, `IS NOT NULL`.
- `<>` va `NOT IN` NULL qatorlarni jimgina tashlaydi.
- NULL bilan hisob — NULL. Zaxira: `COALESCE`.
- Har filtrda so'rang: «noma'lumlar qayerga tushdi?»

--- task
SMS yuborish uchun ro'yxat: `ism` va `shahar`. Faqat **telefoni bor** mijozlar. Shahri noma'lum bo'lsa, `shahar` ustunida `noma'lum` so'zi chiqsin.
--- starter
SELECT ism, shahar
FROM mijozlar
WHERE telefon <> NULL;
--- checks
nomlar
--- solution
SELECT ism, COALESCE(shahar, 'noma''lum') AS shahar
FROM mijozlar
WHERE telefon IS NOT NULL;
--- expected
| ism | shahar |
| --- | --- |
| Aziza Karimova | Toshkent |
| Dilnoza Rahimova | Toshkent |
| Eldor Yusupov | Buxoro |
| G'ayrat Toshmatov | Toshkent |
| Hilola Nazarova | Samarqand |
| Ibrohim Sodiqov | Farg'ona |
| Jamila Umarova | noma'lum |
| Laylo Karimova | Toshkent |
--- hints
- NULL bilan <> hech qachon rost bo'lmaydi: IS NOT NULL.
- COALESCE(shahar, 'noma''lum') AS shahar. Tutuq belgisi ikkilanadi.

--- task
Chegirmasi **20 foizdan kam** bo'lgan mahsulotlar kerak: `nom`, `chegirma`. Chegirmasi belgilanmaganlar ham **kiradi**: ular uchun chegirma yo'q deb hisoblanadi, lekin natijada NULL ko'rinib tursin.
--- starter
SELECT nom, chegirma
FROM mahsulotlar
WHERE chegirma < 20;
--- checks
--- solution
SELECT nom, chegirma
FROM mahsulotlar
WHERE chegirma < 20 OR chegirma IS NULL;
--- expected
| nom | chegirma |
| --- | ---: |
| Daftar, 48 varaq | 0 |
| Daftar, 96 varaq | 10 |
| Ruchka, ko'k | NULL |
| Rangli qalam, 12 ta | NULL |
| Chizg'ich, 30 sm | NULL |
| O'tkan kunlar | NULL |
| Kichkina shahzoda | 10 |
| Ingliz tili lug'ati | NULL |
| Maktab sumkasi | 15 |
| Noutbuk sumkasi | NULL |
| Kalkulyator | NULL |
| Stol chirog'i | NULL |
| USB fleshka, 64 GB | 0 |
--- hints
- NULL < 20 — noma'lum, shuning uchun bunday qatorlar tushib qoladi.
- OR chegirma IS NULL qo'shing yoki shartda COALESCE(chegirma, 0) < 20 yozing.
