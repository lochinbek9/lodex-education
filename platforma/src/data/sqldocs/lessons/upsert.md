Yetkazib beruvchi har kuni narxlar ro'yxatini yuboradi. Ba'zi mahsulot bazada bor, narxini yangilash kerak. Ba'zisi yangi, qo'shish kerak. Har birini avval tekshirib, keyin qaror qilish sekin va xavfli. **UPSERT** (*update + insert*) ikkalasini bitta buyruqda qiladi.

## Nega «tekshir, keyin yoz» yomon

Dastur avval `SELECT` bilan bormi deb so'raydi, yo'q bo'lsa `INSERT` qiladi. Ikki kassir bir vaqtda bossa:

| Vaqt | 1-kassir | 2-kassir |
| --- | --- | --- |
| 1 | Bormi? Yo'q | |
| 2 | | Bormi? Yo'q |
| 3 | Qo'shdi | |
| 4 | | Qo'shdi: takror yoki xato |

Tekshirish bilan yozish orasida boshqasi ulgurib qoladi. UPSERT'da bu oraliq yo'q: baza ikkalasini bitta amal deb bajaradi.

## ON CONFLICT DO UPDATE

```sql run rows=3
INSERT INTO mahsulotlar (id, nom, turkum, narx, qoldiq)
VALUES
  (6,  'Python darsligi', 'Kitob', 99000, 30),
  (7,  'O''tkan kunlar',  'Kitob', 52000, 10),
  (16, 'Algoritmlar',     'Kitob', 115000, 5)
ON CONFLICT (id) DO UPDATE
SET narx = excluded.narx,
    qoldiq = excluded.qoldiq;

SELECT id, nom, narx, qoldiq FROM mahsulotlar WHERE id IN (6, 7, 16);
```

O'qilishi: qo'sh; `id` bo'yicha to'qnashuv bo'lsa, narx va qoldiqni yangila.

- **`excluded`** — siz qo'shmoqchi bo'lgan, lekin sig'magan qator. `excluded.narx` — yangi narx.
- `mahsulotlar.narx` — bazada turgan eski narx. Ikkalasini aralashtirsa bo'ladi: `qoldiq = mahsulotlar.qoldiq + excluded.qoldiq` — kelgan molni eskisining ustiga qo'shish.
- `SET` da yo'q ustun (masalan, `chegirma`) o'zgarmaydi.

## To'qnashuv faqat noyob ustunda

`ON CONFLICT (ustun)` dagi ustun birlamchi kalit yoki `UNIQUE` bo'lishi kerak:

```sql run error
INSERT INTO mahsulotlar (nom, turkum, narx, qoldiq)
VALUES ('Kalkulyator', 'Texnika', 70000, 20)
ON CONFLICT (nom) DO UPDATE SET narx = excluded.narx;
```

`nom` noyob deb e'lon qilinmagan, baza takrorni sezmaydi. Avval cheklov qo'yamiz:

```sql run rows=1
CREATE UNIQUE INDEX mahsulot_nomi ON mahsulotlar (nom);

INSERT INTO mahsulotlar (nom, turkum, narx, qoldiq)
VALUES ('Kalkulyator', 'Texnika', 70000, 20)
ON CONFLICT (nom) DO UPDATE SET narx = excluded.narx;

SELECT id, nom, narx, qoldiq FROM mahsulotlar WHERE nom = 'Kalkulyator';
```

Narx yangilandi, qoldiq esa 18 ligicha qoldi: `SET` da yo'q edi.

Kalit ikki ustundan iborat bo'lsa, ikkalasi yoziladi: `ON CONFLICT (buyurtma_id, mahsulot_id)`.

## DO NOTHING

Bor bo'lsa, tegma:

```sql run rows=2
INSERT INTO mijozlar (id, ism, royxat_sana)
VALUES (1, 'Boshqa odam', '2026-12-30'), (13, 'Sabina Orifova', '2026-12-30')
ON CONFLICT (id) DO NOTHING;

SELECT id, ism FROM mijozlar WHERE id IN (1, 13);
```

Aziza o'zgarmadi, Sabina qo'shildi. Bu **qayta yuklash** uchun ayni muddao: internet uzilib, fayl ikkinchi marta yuborilsa ham takror bo'lmaydi. Bir necha marta bajarilsa ham natijasi bir xil amal **idempotent** deyiladi, ma'lumot yuklash dasturlari shunday yoziladi.

Ehtiyot bo'ling: `DO NOTHING` xatoni ham jimgina yutadi. Nechta qator qo'shilganiga qarang.

## Faqat yangiroq bo'lsa

```sql run rows=1
INSERT INTO mahsulotlar (id, nom, turkum, narx, qoldiq)
VALUES (8, 'Kichkina shahzoda', 'Kitob', 30000, 12)
ON CONFLICT (id) DO UPDATE
SET narx = excluded.narx
WHERE excluded.narx > mahsulotlar.narx;

SELECT id, nom, narx FROM mahsulotlar WHERE id = 8;
```

Yangi narx eskisidan past, shart bajarilmadi, qator o'zgarmadi. Kechikib kelgan eski ma'lumot yangisini bosib ketmasligi uchun shu usulda sanani solishtiradilar.

## Sanagich

Kunlik ko'rishlar soni, so'z chastotasi, sahifa tashrifi: birinchi marta 1, keyin har safar bittaga ko'p.

```sql run rows=2
CREATE TABLE tashrif (sahifa TEXT PRIMARY KEY, soni INTEGER NOT NULL);

INSERT INTO tashrif VALUES ('/sql', 1) ON CONFLICT (sahifa) DO UPDATE SET soni = soni + 1;
INSERT INTO tashrif VALUES ('/sql', 1) ON CONFLICT (sahifa) DO UPDATE SET soni = soni + 1;
INSERT INTO tashrif VALUES ('/python', 1) ON CONFLICT (sahifa) DO UPDATE SET soni = soni + 1;

SELECT * FROM tashrif;
```

PostgreSQL'da `soni` o'rniga `tashrif.soni` deb to'liq yozish kerak, aks holda «ambiguous» xatosi chiqadi.

## Boshqa bazalarda

| Baza | Yozuv |
| --- | --- |
| PostgreSQL, SQLite | `ON CONFLICT (...) DO UPDATE` |
| MySQL | `ON DUPLICATE KEY UPDATE` |
| SQL Server, Oracle | `MERGE` |

SQLite'da `INSERT OR REPLACE` ham bor. U **boshqacha** ishlaydi: eski qatorni o'chirib, yangisini qo'shadi. Siz yozmagan ustunlar NULL bo'lib qoladi. Yangilash uchun ishlatmang.

## Xulosa

- UPSERT tekshirish va yozishni bitta amalga birlashtiradi.
- `excluded` — yangi qiymat, `jadval.ustun` — eskisi.
- To'qnashuv ustuni kalit yoki `UNIQUE` bo'lsin.
- `DO NOTHING` qayta yuklashni xavfsiz qiladi.

--- task
Omborga mol keldi: 1-mahsulotdan **30** dona, 5-mahsulotdan **100** dona va yangi mahsulot — `id` 40, `Yelim`, `Kanselyariya`, narxi 8000, **60** dona. Bitta `INSERT` yozing: bor mahsulotning **qoldig'iga qo'shilsin**, narxi va nomi o'zgarmasin. Bor mahsulotlar uchun nom, turkum va narxga istalgan qiymat yozsangiz bo'ladi.
--- starter
INSERT INTO mahsulotlar (id, nom, turkum, narx, qoldiq)
VALUES
  (1, 'Daftar', 'Kanselyariya', 0, 30),
  (5, 'Chizg''ich', 'Kanselyariya', 0, 100),
  (40, 'Yelim', 'Kanselyariya', 8000, 60);
--- checks
keyin SELECT id, nom, turkum, narx, qoldiq FROM mahsulotlar WHERE id IN (1, 2, 5, 40) ORDER BY id
kerak on conflict :: ON CONFLICT dan foydalaning
--- solution
INSERT INTO mahsulotlar (id, nom, turkum, narx, qoldiq)
VALUES
  (1, 'Daftar', 'Kanselyariya', 0, 30),
  (5, 'Chizg''ich', 'Kanselyariya', 0, 100),
  (40, 'Yelim', 'Kanselyariya', 8000, 60)
ON CONFLICT (id) DO UPDATE
SET qoldiq = mahsulotlar.qoldiq + excluded.qoldiq;
--- expected
| id | nom | turkum | narx | qoldiq |
| ---: | --- | --- | ---: | ---: |
| 1 | Daftar, 48 varaq | Kanselyariya | 6000 | 150 |
| 2 | Daftar, 96 varaq | Kanselyariya | 11000 | 80 |
| 5 | Chizg'ich, 30 sm | Kanselyariya | 5000 | 100 |
| 40 | Yelim | Kanselyariya | 8000 | 60 |
--- hints
- ON CONFLICT (id) DO UPDATE SET ... Faqat qoldiq o'zgaradi.
- Eskisiga qo'shish: mahsulotlar.qoldiq + excluded.qoldiq.

--- task
Har mijozning **jami xaridi** saqlanadigan `mijoz_jami` jadvali bor, unda eski ma'lumot turibdi. Uni so'rov bilan yangilang: `buyurtmalar` dan (bekor qilinganlarsiz) hisoblab, bor mijozning `jami` si yangilansin, yo'g'i qo'shilsin.
--- starter
CREATE TABLE mijoz_jami (mijoz_id INTEGER PRIMARY KEY, jami INTEGER NOT NULL);
INSERT INTO mijoz_jami VALUES (1, 77500), (2, 0);

INSERT INTO mijoz_jami (mijoz_id, jami)
SELECT mijoz_id, SUM(summa)
FROM buyurtmalar
GROUP BY mijoz_id;
--- checks
keyin SELECT mijoz_id, jami FROM mijoz_jami ORDER BY mijoz_id
kerak on conflict :: ON CONFLICT dan foydalaning
--- solution
CREATE TABLE mijoz_jami (mijoz_id INTEGER PRIMARY KEY, jami INTEGER NOT NULL);
INSERT INTO mijoz_jami VALUES (1, 77500), (2, 0);

INSERT INTO mijoz_jami (mijoz_id, jami)
SELECT mijoz_id, SUM(summa)
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY mijoz_id
ON CONFLICT (mijoz_id) DO UPDATE
SET jami = excluded.jami;
--- expected
| mijoz_id | jami |
| ---: | ---: |
| 1 | 944500 |
| 2 | 334000 |
| 3 | 387000 |
| 4 | 95000 |
| 5 | 48000 |
| 6 | 775000 |
| 7 | 246000 |
| 8 | 396000 |
| 10 | 72500 |
--- hints
- Birinchi ikki buyruqni o'zgartirmang. SELECT ga WHERE holat <> 'bekor' qo'shing.
- GROUP BY dan keyin: ON CONFLICT (mijoz_id) DO UPDATE SET jami = excluded.jami.
