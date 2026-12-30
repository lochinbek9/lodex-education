Shu paytgacha bazadan faqat o'qidik. Endi yozamiz. Bu sahifada qo'rqmasdan sinang: baza har ishga tushirishda asl holiga qaytadi.

## Bitta qator

```sql run rows=1
INSERT INTO mijozlar (ism, shahar, telefon, royxat_sana)
VALUES ('Nargiza Saidova', 'Xiva', '+998 90 000-00-20', '2026-12-30');

SELECT * FROM mijozlar WHERE ism = 'Nargiza Saidova';
```

`id` ni yozmadik: baza keyingi raqamni o'zi berdi. PostgreSQL'da buning uchun ustun `GENERATED ALWAYS AS IDENTITY` (eski kodda `SERIAL`), MySQL'da `AUTO_INCREMENT` deb e'lon qilinadi. Raqamni o'zingiz `MAX(id) + 1` deb hisoblamang: ikki kishi bir vaqtda qo'shsa, ikkalasi ham bir xil son oladi.

Matn va sana qo'shtirnoqda, son qo'shtirnoqsiz.

## Ustunlar ro'yxatini doim yozing

Ro'yxatsiz ham bo'ladi, lekin unda **hamma** ustun jadvaldagi tartibda kerak:

```sql run error
INSERT INTO mijozlar VALUES ('Nargiza Saidova', 'Xiva');
```

Ertaga jadvalga ustun qo'shilsa, ro'yxatsiz yozilgan hamma `INSERT` sinadi. Undan ham yomoni: tartibi almashsa, xatosiz ishlab, shaharni telefon ustuniga yozib yuboradi.

Ro'yxatda yo'q ustunga **sukut** qiymati, u belgilanmagan bo'lsa NULL yoziladi.

## Bir necha qator

```sql run rows=2
INSERT INTO mahsulotlar (nom, turkum, narx, qoldiq)
VALUES
  ('Bloknot A5', 'Kanselyariya', 14000, 50),
  ('Marker, qora', 'Kanselyariya', 9000, 80);

SELECT nom, narx, qoldiq, chegirma FROM mahsulotlar WHERE id > 15;
```

Yuz qatorni yuzta alohida `INSERT` bilan emas, bitta buyruqda yuboring: o'nlab barobar tez va **hammasi yoki hech narsa** bo'lib yoziladi. Bitta qatorda xato bo'lsa, qolganlari ham qo'shilmaydi.

## RETURNING

Yangi buyurtma yaratdik, endi uning `id` si kerak, qatorlarini yozish uchun. Alohida so'rov yozish shart emas:

```sql run rows=1
INSERT INTO buyurtmalar (mijoz_id, sana, holat, tolov, summa)
VALUES (11, '2026-12-30', 'yangi', 'karta', 48000)
RETURNING id, sana;
```

PostgreSQL va SQLite'da bor. MySQL'da `LAST_INSERT_ID()`.

## Baza rad etganda

Cheklovlar ma'lumotni qo'riqlaydi. Har xabarni bir marta ko'rib qo'ying:

```sql run error
INSERT INTO mijozlar (ism, shahar) VALUES ('Nargiza Saidova', 'Xiva');
```

```sql run error
INSERT INTO mijozlar (id, ism, royxat_sana) VALUES (1, 'Nargiza Saidova', '2026-12-30');
```

```sql run error
INSERT INTO buyurtmalar (mijoz_id, sana, holat, tolov, summa)
VALUES (99, '2026-12-30', 'yangi', 'karta', 48000);
```

Majburiy ustun bo'sh, kalit band, 99-mijoz yo'q. Bunday xato — yaxshi xabar: noto'g'ri ma'lumot bazaga **kirmadi**. Uchinchisi haqida: SQLite'da tashqi kalit tekshiruvi `PRAGMA foreign_keys = ON` bilan yoqiladi (bu sahifada yoqilgan), PostgreSQL'da doim ishlaydi.

## So'rovdan ko'chirish

`VALUES` o'rniga `SELECT` turishi mumkin. Eski buyurtmalarni arxivga olamiz:

```sql run rows=6
CREATE TABLE arxiv (id INTEGER, mijoz_id INTEGER, sana TEXT, summa INTEGER);

INSERT INTO arxiv (id, mijoz_id, sana, summa)
SELECT id, mijoz_id, sana, summa
FROM buyurtmalar
WHERE sana < '2026-09-01';

SELECT * FROM arxiv;
```

Ustunlar **o'rni** bo'yicha mos keladi, nomi bo'yicha emas. Avval `SELECT` qismini alohida ishga tushirib ko'ring, keyin tepasiga `INSERT INTO` qo'shing.

Katta fayldan yuklash uchun `INSERT` emas, maxsus buyruq ishlatiladi: PostgreSQL'da `COPY`, MySQL'da `LOAD DATA`. Ular yuz ming qatorni soniyalarda o'qiydi.

## Dasturdan yozganda

Python yoki PHP kodida qiymatni so'rov matniga **ulab yozmang**: `"VALUES ('" + ism + "')"`. Ism `O'tkir` bo'lsa, so'rov buziladi, yovuz foydalanuvchi esa shu teshikdan butun bazani o'chirib yuborishi mumkin. Qiymatlar alohida, **parametr** bilan uzatiladi: `VALUES (?, ?)`. Batafsil: [SQL inyeksiyadan himoya](/sql/inyeksiya).

## Xulosa

- Ustunlar ro'yxatini doim yozing, `id` ni bazaga qoldiring.
- Ko'p qatorni bitta `INSERT` da yuboring.
- `RETURNING` yangi `id` ni darhol beradi.
- `INSERT ... SELECT` ko'chiradi. Cheklov xatosi — himoya.

--- task
Omborga yangi mol keldi. `mahsulotlar` ga **ikki** qator qo'shing: `Qaychi` (Kanselyariya, narxi 12000, qoldig'i 40) va `Atlas` (Kitob, narxi 87000, qoldig'i 6). `chegirma` belgilanmagan, NULL qolsin.

Tekshiruv kodingizdan keyin `mahsulotlar` jadvalini solishtiradi.
--- starter
INSERT INTO mahsulotlar
VALUES ('Qaychi', 12000, 40);
--- checks
keyin SELECT nom, turkum, narx, qoldiq, chegirma FROM mahsulotlar WHERE nom IN ('Qaychi', 'Atlas') OR id > 14 ORDER BY nom
--- solution
INSERT INTO mahsulotlar (nom, turkum, narx, qoldiq)
VALUES
  ('Qaychi', 'Kanselyariya', 12000, 40),
  ('Atlas', 'Kitob', 87000, 6);
--- expected
| nom | turkum | narx | qoldiq | chegirma |
| --- | --- | ---: | ---: | ---: |
| Atlas | Kitob | 87000 | 6 | NULL |
| Qaychi | Kanselyariya | 12000 | 40 | NULL |
| USB fleshka, 64 GB | Texnika | 90000 | 22 | 0 |
--- hints
- Ustunlar ro'yxatini yozing: (nom, turkum, narx, qoldiq).
- Ikki qator vergul bilan: VALUES (...), (...). chegirma ro'yxatda bo'lmasa, NULL yoziladi.

--- task
Kam qolgan mollar uchun `buyurtma_royxati` jadvali yaratilgan. Unga qoldig'i **10 tadan kam** mahsulotlarni **so'rov bilan** ko'chiring. `kerak` ustuni: qoldiqni **20 taga** yetkazish uchun nechta olish kerakligi.
--- starter
CREATE TABLE buyurtma_royxati (mahsulot_id INTEGER, nom TEXT, kerak INTEGER);

INSERT INTO buyurtma_royxati (mahsulot_id, nom, kerak)
VALUES (5, 'Chizg''ich, 30 sm', 20);
--- checks
keyin SELECT mahsulot_id, nom, kerak FROM buyurtma_royxati ORDER BY mahsulot_id
--- solution
CREATE TABLE buyurtma_royxati (mahsulot_id INTEGER, nom TEXT, kerak INTEGER);

INSERT INTO buyurtma_royxati (mahsulot_id, nom, kerak)
SELECT id, nom, 20 - qoldiq
FROM mahsulotlar
WHERE qoldiq < 10;
--- expected
| mahsulot_id | nom | kerak |
| ---: | --- | ---: |
| 5 | Chizg'ich, 30 sm | 20 |
| 9 | Ingliz tili lug'ati | 12 |
| 11 | Noutbuk sumkasi | 15 |
| 13 | Stol chirog'i | 13 |
| 14 | Quloqchin | 20 |
--- hints
- CREATE TABLE satrini qoldiring, VALUES o'rniga SELECT yozing.
- SELECT id, nom, 20 - qoldiq FROM mahsulotlar WHERE qoldiq < 10.
