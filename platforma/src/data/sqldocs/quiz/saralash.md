## where

Oktabr oyidagi **hamma** buyurtmalarni olish uchun eng ishonchli shart qaysi? Ustunda sana bilan birga vaqt ham bo'lishi mumkin.
+ `sana >= '2026-10-01' AND sana < '2026-11-01'`
- `sana BETWEEN '2026-10-01' AND '2026-10-31'`
- `sana > '2026-10-01' AND sana < '2026-10-31'`
- `sana >= 2026-10-01 AND sana < 2026-11-01`
> `BETWEEN` da `2026-10-31 18:45` tushib qoladi, chunki u `'2026-10-31'` dan katta. Qo'shtirnoqsiz sana esa ayirishga aylanadi.

## where

`WHERE turkum = 'kitob'` hech narsa topmadi, xato ham yo'q. Birinchi navbatda nimani tekshirasiz?
+ Ustundagi haqiqiy yozuvni: `SELECT DISTINCT turkum`
- Internet tezligini va baza serveri ishlayotganini
- `FROM` dan oldin `WHERE` yozilganini
- Jadvalda birlamchi kalit bor-yo'qligini
> Matn aynan mos kelishi kerak. Jadvalda `Kitob` katta harf bilan yozilgan.

## and-or-not

Qaysi mahsulotlar chiqadi?

```sql
SELECT nom, turkum, narx FROM mahsulotlar
WHERE turkum = 'Kitob' OR turkum = 'Sumka' AND narx < 200000;
```
+ Hamma kitoblar va 200 mingdan arzon sumkalar
- 200 mingdan arzon kitoblar va sumkalar
- Hamma kitoblar va hamma sumkalar
- Ham kitob, ham sumka bo'lgan mahsulotlar
> `AND` `OR` dan oldin bajariladi. Narx sharti faqat sumkaga tegishli bo'lib qoldi. Kerakli ma'no uchun qavs qo'ying.

## and-or-not

«Bekor ham, yangi ham **emas**» shartining to'g'ri yozuvi qaysi?
+ `holat <> 'bekor' AND holat <> 'yangi'`
- `holat <> 'bekor' OR holat <> 'yangi'`
- `holat <> 'bekor' OR 'yangi'`
- `NOT holat = 'bekor' OR holat = 'yangi'`
> Inkorda `OR` `AND` ga aylanadi. `OR` bilan yozilsa, shart hamma qator uchun rost bo'ladi. Qisqasi: `NOT IN ('bekor', 'yangi')`.

## like

`LIKE 'Daftar'` nimani topadi?
+ Faqat butun nomi `Daftar` bo'lganlarni
- Nomida `Daftar` so'zi bor hamma mahsulotni
- `Daftar` bilan boshlanadigan hamma nomni
- Hech narsani: foizsiz yozuv xato beradi
> `%` bo'lmasa, butun matn solishtiriladi. Istalgan joyidan qidirish uchun `'%Daftar%'`.

## like

Qaysi andoza `Kitob`, `Kitab` va `Kiteb` ni topadi, lekin `Kitoob` ni topmaydi?
+ `'Kit_b'`
- `'Kit%b'`
- `'Kit%'`
- `'Kitob'`
> `_` aynan bitta belgi o'rnini bosadi. `%` esa istalgancha belgini qabul qiladi, `Kitoob` ham o'tib ketadi.

## null

Mijozlar 12 ta. Shahri `Toshkent` — 4 ta, shahri noma'lum — 2 ta. `WHERE shahar <> 'Toshkent'` nechta qator beradi?
+ 6
- 8
- 10
- 2
> NULL bilan solishtirish «noma'lum» beradi, `WHERE` esa faqat rostni qoldiradi. 12 − 4 − 2 = 6. Noma'lumlar ham kerak bo'lsa: `OR shahar IS NULL`.

## null

Natija nima?

```sql
SELECT COALESCE(NULL, 0, 5);
```
+ `0`
- `5`
- `NULL`
- Uch qiymatning yig'indisi
> `COALESCE` birinchi NULL **bo'lmagan** qiymatni qaytaradi. Nol — oddiy qiymat, u NULL emas.

## null

Telefoni yo'q mijozlar qanday topiladi?
+ `WHERE telefon IS NULL`
- `WHERE telefon = NULL`
- `WHERE telefon = ''`
- `WHERE telefon = 'NULL'`
> `= NULL` hech qachon rost bo'lmaydi. `''` esa bo'sh matn, u NULL emas.

## hisoblash

Natija nima?

```sql
SELECT 3 / 4 * 100;
```
+ `0`
- `75`
- `75.0`
- `1`
> Ikki butun son bo'linganda kasr kesiladi: 3 / 4 = 0. Foizni `100.0 * 3 / 4` deb yozing.

## hisoblash

Narx ichida 12% QQS bor. Soliqsiz qismi qanday topiladi?
+ `narx / 1.12`
- `narx * 0.88`
- `narx - 12`
- `narx * 0.12`
> Narx = soliqsiz × 1.12. Shuning uchun bo'lish kerak. `* 0.88` narxning o'zidan 12% ayiradi, bu boshqa son.

## matn-funksiyalari

Natija nima?

```sql
SELECT SUBSTR('Samarqand', 4, 3);
```
+ `arq`
- `rqa`
- `mar`
- `arqa`
> Sanoq 1 dan boshlanadi: 4-belgi — `a`. Undan boshlab 3 ta belgi: `arq`.

## matn-funksiyalari

`ism || ' ' || shahar` ba'zi qatorlarda NULL chiqdi. Sababi nima?
+ O'sha qatorlarda `shahar` NULL
- `||` faqat ikkita matnni ulay oladi
- Ism bilan shahar uzunligi har xil
- Oradagi bo'sh joy matn hisoblanmaydi
> Ulashda bitta NULL butun natijani NULL qiladi. Yechimi: `COALESCE(shahar, '')`.

## sana-vaqt

Nega sanalar bazada `31.12.2026` emas, `2026-12-31` ko'rinishida saqlanadi?
+ Shunda alifbo tartibi vaqt tartibiga mos keladi
- Baza nuqta belgisini matnda saqlay olmaydi
- Bu ko'rinish diskda ikki barobar kam joy oladi
- Kunni oldin yozish xalqaro standartda taqiqlangan
> Eng katta birlik boshida turgani uchun `<`, `>` va `ORDER BY` to'g'ri ishlaydi. `31.12` bilan boshlansa, hamma yillarning 31-dekabri yonma-yon turib qolardi.

## sana-vaqt

Yillik hisobotda oylar `strftime('%m', sana)` bo'yicha guruhlandi. Baza uch yillik bo'lsa, nima noto'g'ri?
+ Uch yilning bir xil oylari qo'shilib ketadi
- Oylar o'rniga daqiqalar chiqadi
- Fevral oyi hisobotga kirmay qoladi
- So'rov xato beradi: `%m` son qaytaradi
> `'%Y-%m'` yozing: yil ham bo'lsa, 2025-yil dekabri va 2026-yil dekabri ajraladi.

## turlar

Narxlar matn turida saqlangan: `'9'`, `'150'`, `'1000'`. `ORDER BY narx DESC` da birinchi qaysi biri chiqadi?
+ `9`
- `1000`
- `150`
- Tartib tasodifiy bo'ladi
> Matn harfma-harf solishtiriladi, `9` belgisi `1` dan katta. `CAST(narx AS INTEGER)` bo'yicha tartiblang.

## turlar

Natija nima?

```sql
SELECT CAST(4.9 AS INTEGER);
```
+ `4`
- `5`
- `4.9`
- `NULL`
> `CAST` kasrni kesadi. Yaxlitlash kerak bo'lsa, `ROUND(4.9)`.
