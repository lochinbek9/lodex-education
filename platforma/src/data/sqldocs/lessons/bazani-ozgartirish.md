Baza bir marta chizilib, abadiy qolmaydi. Do'kon email yig'a boshlaydi, `holat` ga yangi qiymat kerak bo'ladi, ustun nomi chalg'ituvchi chiqib qoladi. Farqi shundaki, endi jadvalda **haqiqiy ma'lumot** bor va dastur ishlab turibdi.

## Ustun qo'shish

```sql run rows=12
ALTER TABLE mijozlar ADD COLUMN email TEXT;

SELECT id, ism, email FROM mijozlar;
```

Eski qatorlarda NULL. Majburiy ustun esa shunchaki qo'shilmaydi:

```sql run error
ALTER TABLE mijozlar ADD COLUMN til TEXT NOT NULL;
```

12 ta eski mijozga nima yozilsin? Javobni siz berasiz:

```sql run rows=3
ALTER TABLE mijozlar ADD COLUMN til TEXT NOT NULL DEFAULT 'uz';

SELECT id, ism, til FROM mijozlar LIMIT 3;
```

## Nomini o'zgartirish va o'chirish

```sql run rows=1
ALTER TABLE mahsulotlar RENAME COLUMN qoldiq TO ombordagi_soni;
ALTER TABLE mahsulotlar DROP COLUMN chegirma;
ALTER TABLE xodimlar RENAME TO jamoa;

SELECT m.nom, m.ombordagi_soni, (SELECT COUNT(*) FROM jamoa) AS jamoa
FROM mahsulotlar AS m
WHERE m.id = 1;
```

Bazada bir soniya, dasturda esa halokat bo'lishi mumkin: eski kod `qoldiq` ni so'rab turibdi va endi xato oladi. `DROP COLUMN` esa ma'lumotni qaytarib bo'lmaydigan qilib yo'q qiladi.

## Ishlab turgan tizimda

Baza bilan dastur bir lahzada yangilanmaydi. Shuning uchun xavfli o'zgarish **bosqichlarga** bo'linadi. `qoldiq` ni `ombordagi_soni` ga almashtirish:

1. Yangi ustun qo'shiladi, eskisi turadi.
2. Dastur **ikkalasiga** yozadi, eski qatorlar ko'chiriladi.
3. Dastur yangisidan o'qiy boshlaydi.
4. Bir necha kundan keyin eskisi o'chiriladi.

Har qadamda orqaga qaytish mumkin. Uzunroq, lekin tunda uyg'otmaydi. Bu usul **kengaytir, keyin toraytir** (*expand and contract*) deyiladi.

## Tayyor jadvalga cheklov qo'shish

```sql run error
ALTER TABLE xodimlar ADD CONSTRAINT maosh_musbat CHECK (maosh > 0);

UPDATE xodimlar SET maosh = -1 WHERE id = 3;
```

Cheklov qo'shildi va darhol ishladi. PostgreSQL'da shu yo'l bilan `UNIQUE` va tashqi kalit ham qo'shiladi. SQLite'da `ALTER` orqali faqat `CHECK` va `NOT NULL`, u ham **3.53** versiyadan (2026-yil aprel). Telefon va serverlarda eskiroq SQLite ko'p, shuning uchun keyingi usulni ham bilish kerak.

## Jadvalni qayta qurish

SQLite'da `UNIQUE`, tashqi kalit yoki eski versiyada istalgan cheklov uchun yangi jadval ochiladi, ma'lumot ko'chiriladi va nomi almashtiriladi:

```sql run rows=8
BEGIN;

CREATE TABLE xodimlar_yangi (
  id         INTEGER PRIMARY KEY,
  ism        TEXT NOT NULL,
  lavozim    TEXT NOT NULL,
  maosh      INTEGER NOT NULL CHECK (maosh > 0),
  boshliq_id INTEGER REFERENCES xodimlar_yangi (id)
);

INSERT INTO xodimlar_yangi (id, ism, lavozim, maosh, boshliq_id)
SELECT id, ism, lavozim, maosh, boshliq_id FROM xodimlar ORDER BY id;

DROP TABLE xodimlar;
ALTER TABLE xodimlar_yangi RENAME TO xodimlar;

COMMIT;

SELECT id, ism, maosh FROM xodimlar;
```

Tranzaksiya ichida: yarmida xato chiqsa, eski jadval joyida qoladi. Boshqa jadvallar shu jadvalga ishora qilsa, SQLite'da avval `PRAGMA foreign_keys = OFF` qilinadi, oxirida `PRAGMA foreign_key_check` bilan tekshiriladi.

Cheklov qo'shishdan oldin eski ma'lumot unga **mos kelishini** ko'ring, aks holda `ALTER` ham, ko'chirish ham rad etiladi:

```sql run rows=1
SELECT COUNT(*) AS telefonsiz FROM mijozlar WHERE telefon IS NULL;
```

4 mijozda telefon yo'q. `NOT NULL` qo'yishdan oldin ular bilan nima qilishni hal qilish kerak.

## Migratsiyalar

O'zgarish qo'lda, «men serverda yozib qo'ydim» deb qilinmaydi. Har biri raqamlangan faylga yoziladi va Git'da saqlanadi:

```text
migratsiyalar/
  001_boshlangich.sql
  002_mijozga_email.sql
  003_xodim_maosh_check.sql
```

Bazada kichik jadval qaysi fayllar bajarilganini eslab turadi. Shunda sizning kompyuteringiz, sinov serveri va haqiqiy baza **bir xil** bo'ladi. Tayyor vositalar: Python'da Alembic va Django migrations, JavaScript'da Prisma va Knex, alohida Flyway. Qoida: chiqarilgan migratsiya tahrirlanmaydi, xatosi **yangi** migratsiya bilan tuzatiladi.

## Chiqarishdan oldin

- Zaxira nusxa olingan va undan tiklash **sinalgan**.
- Migratsiya haqiqiy hajmdagi nusxada yuritib ko'rilgan. Kichik bazada bir lahzalik ish katta jadvalni daqiqalab qulflashi mumkin.
- Orqaga qaytish yo'li yozilgan.
- `DROP` alohida, keyingi chiqarishda.

## Xulosa

- Majburiy ustunga `DEFAULT` kerak.
- Nom o'zgartirish va o'chirish dasturni sindiradi: bosqichma-bosqich.
- Yangi cheklov: `ADD CONSTRAINT`, SQLite'da ko'pincha jadvalni qayta qurish, tranzaksiya ichida.
- Har o'zgarish raqamlangan migratsiya faylida, Git'da.

--- task
`mijozlar` ga **`daraja`** ustunini qo'shing: matn, majburiy, sukut bo'yicha `oddiy`. Keyin bekor qilinmagan xaridlari jami **500 000 dan oshgan** mijozlarda uni `vip` ga o'zgartiring.
--- starter
ALTER TABLE mijozlar ADD COLUMN daraja TEXT;

UPDATE mijozlar SET daraja = 'vip';
--- checks
keyin SELECT id, ism, daraja FROM mijozlar ORDER BY id
rad UPDATE mijozlar SET daraja = NULL WHERE id = 1 :: daraja NULL bo'la oldi: ustun NOT NULL bo'lsin
--- solution
ALTER TABLE mijozlar ADD COLUMN daraja TEXT NOT NULL DEFAULT 'oddiy';

UPDATE mijozlar
SET daraja = 'vip'
WHERE id IN (
  SELECT mijoz_id
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY mijoz_id
  HAVING SUM(summa) > 500000
);
--- expected
| id | ism | daraja |
| ---: | --- | --- |
| 1 | Aziza Karimova | vip |
| 2 | Bekzod Aliyev | oddiy |
| 3 | Dilnoza Rahimova | oddiy |
| 4 | Eldor Yusupov | oddiy |
| 5 | Feruza Aliyeva | oddiy |
| 6 | G'ayrat Toshmatov | vip |
| 7 | Hilola Nazarova | oddiy |
| 8 | Ibrohim Sodiqov | oddiy |
| 9 | Jamila Umarova | oddiy |
| 10 | Kamol Ergashev | oddiy |
| 11 | Laylo Karimova | oddiy |
| 12 | Murod Aliyev | oddiy |
--- hints
- ADD COLUMN daraja TEXT NOT NULL DEFAULT 'oddiy'.
- Mijozlar ro'yxati: buyurtmalar dan GROUP BY mijoz_id HAVING SUM(summa) > 500000, UPDATE da WHERE id IN (...).

--- task
`ombor` jadvaliga `CHECK (soni >= 0)` kerak, lekin unda **buzuq** qator bor. Jadvalni qayta quring: manfiy sonlar **0** bo'lib ko'chsin, qolgani o'zgarmasin, oxirida jadval nomi yana `ombor` bo'lsin. Boshidagi ikki buyruqqa tegmang.
--- starter
CREATE TABLE ombor (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, soni INTEGER NOT NULL);
INSERT INTO ombor VALUES (1, 'Qog''oz', 40), (2, 'Papka', -3), (3, 'Skrepka', 0), (4, 'Yelim', 12);

CREATE TABLE ombor_yangi (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, soni INTEGER NOT NULL CHECK (soni >= 0));
INSERT INTO ombor_yangi SELECT * FROM ombor;
--- checks
keyin SELECT id, nom, soni FROM ombor ORDER BY id
rad INSERT INTO ombor (nom, soni) VALUES ('Ruchka', -1) :: Manfiy son qabul qilindi: ombor da CHECK (soni >= 0) yo'q
rad INSERT INTO ombor (nom, soni) VALUES (NULL, 1) :: Nomsiz qator qabul qilindi: eski NOT NULL ham saqlansin
--- solution
CREATE TABLE ombor (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, soni INTEGER NOT NULL);
INSERT INTO ombor VALUES (1, 'Qog''oz', 40), (2, 'Papka', -3), (3, 'Skrepka', 0), (4, 'Yelim', 12);

BEGIN;
CREATE TABLE ombor_yangi (id INTEGER PRIMARY KEY, nom TEXT NOT NULL, soni INTEGER NOT NULL CHECK (soni >= 0));
INSERT INTO ombor_yangi (id, nom, soni)
SELECT id, nom, CASE WHEN soni < 0 THEN 0 ELSE soni END FROM ombor;
DROP TABLE ombor;
ALTER TABLE ombor_yangi RENAME TO ombor;
COMMIT;
--- expected
| id | nom | soni |
| ---: | --- | ---: |
| 1 | Qog'oz | 40 |
| 2 | Papka | 0 |
| 3 | Skrepka | 0 |
| 4 | Yelim | 12 |
--- hints
- Ko'chirishda: CASE WHEN soni < 0 THEN 0 ELSE soni END.
- Keyin DROP TABLE ombor va ALTER TABLE ombor_yangi RENAME TO ombor.
