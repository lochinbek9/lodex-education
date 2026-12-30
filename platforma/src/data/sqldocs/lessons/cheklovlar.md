Dastur narxni tekshiradi, manfiysini o'tkazmaydi. Keyin kimdir ma'lumotni to'g'ridan-to'g'ri yuklaydi, boshqasi ikkinchi dasturni yozadi va tekshiruvni unutadi. Omborda −5 ta daftar paydo bo'ladi. **Cheklov** — bazaning o'zidagi qoida: ma'lumot qaysi yo'ldan kelmasin, buzuq qator kirmaydi.

## To'rt asosiy cheklov

```sql run rows=1
CREATE TABLE xonalar (
  id      INTEGER PRIMARY KEY,
  raqam   TEXT    NOT NULL UNIQUE,
  orin    INTEGER NOT NULL CHECK (orin BETWEEN 1 AND 200),
  turi    TEXT    NOT NULL CHECK (turi IN ('sinf', 'laboratoriya', 'zal'))
);

INSERT INTO xonalar (raqam, orin, turi) VALUES ('204', 30, 'sinf');
SELECT * FROM xonalar;
```

| Cheklov | Nimani kafolatlaydi |
| --- | --- |
| `NOT NULL` | Qiymat bor |
| `UNIQUE` | Takrorlanmaydi |
| `CHECK (shart)` | Qiymat shartga mos |
| `REFERENCES` | Boshqa jadvalda shunday qator bor |
| `PRIMARY KEY` | Noyob va bo'sh emas: qatorning manzili |

Har birini buzib ko'ring:

```sql run error
CREATE TABLE xonalar (raqam TEXT NOT NULL UNIQUE, orin INTEGER CHECK (orin > 0));
INSERT INTO xonalar VALUES ('204', 30);
INSERT INTO xonalar VALUES ('204', 25);
```

```sql run error
CREATE TABLE xonalar (raqam TEXT NOT NULL UNIQUE, orin INTEGER CHECK (orin > 0));
INSERT INTO xonalar VALUES ('204', -30);
```

## NULL cheklovdan o'tib ketadi

```sql run rows=2
CREATE TABLE xonalar (raqam TEXT UNIQUE, orin INTEGER CHECK (orin > 0));
INSERT INTO xonalar VALUES (NULL, NULL), (NULL, NULL);
SELECT * FROM xonalar;
```

`CHECK` faqat **yolg'on** bo'lganda rad etadi. `NULL > 0` esa noma'lum, demak o'tadi. `UNIQUE` da ham NULL'lar bir-biriga teng emas. Qiymat majburiy bo'lsa, `NOT NULL` ni **alohida** yozing.

## Bir necha ustun ustida

Ba'zi qoida bitta ustunga sig'maydi, u jadval oxirida yoziladi:

```sql run error
CREATE TABLE bronlar (
  id     INTEGER PRIMARY KEY,
  xona   TEXT NOT NULL,
  kun    TEXT NOT NULL,
  soat   INTEGER NOT NULL,
  dan    TEXT,
  gacha  TEXT,
  UNIQUE (xona, kun, soat),
  CHECK (gacha > dan)
);

INSERT INTO bronlar (xona, kun, soat) VALUES ('204', '2026-12-30', 9), ('204', '2026-12-30', 10);
INSERT INTO bronlar (xona, kun, soat) VALUES ('204', '2026-12-30', 9);
```

Xona ham, kun ham takrorlanishi mumkin, uchalasi **birga** esa yo'q. «Bir soatga ikki guruh yozilib qolmasin» degan talab shu bir satr bilan hal bo'ladi. Dasturdagi tekshiruv ikki kishi bir vaqtda bossa, o'tkazib yuborishi mumkin, `UNIQUE` hech qachon.

## Tashqi kalit

```sql run error
CREATE TABLE izohlar (
  id          INTEGER PRIMARY KEY,
  mahsulot_id INTEGER NOT NULL REFERENCES mahsulotlar (id),
  matn        TEXT NOT NULL
);

INSERT INTO izohlar (mahsulot_id, matn) VALUES (777, 'Yaxshi');
```

777-mahsulot yo'q. Endi teskarisi: izohi bor mahsulot o'chirilsa-chi? Buni `ON DELETE` belgilaydi:

| Yozuv | Ota qator o'chirilganda |
| --- | --- |
| hech narsa yoki `RESTRICT` | O'chirishga yo'l qo'ymaydi |
| `ON DELETE CASCADE` | Bolalari ham o'chadi |
| `ON DELETE SET NULL` | Bolada kalit NULL bo'ladi |

```sql run rows=1
CREATE TABLE maqolalar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE fikrlar (
  id        INTEGER PRIMARY KEY,
  maqola_id INTEGER NOT NULL REFERENCES maqolalar (id) ON DELETE CASCADE,
  matn      TEXT NOT NULL
);
INSERT INTO maqolalar VALUES (1, 'Kuz'), (2, 'Qish');
INSERT INTO fikrlar (maqola_id, matn) VALUES (1, 'Zo''r'), (1, 'Qisqa ekan'), (2, 'Rahmat');

DELETE FROM maqolalar WHERE id = 1;
SELECT * FROM fikrlar;
```

Tanlash qoidasi: bola otasiz **ma'nosiz** bo'lsa (maqola va fikri, buyurtma va qatorlari), `CASCADE`. Mustaqil qiymati bo'lsa (mijoz va buyurtmalari), to'sib qo'ying: moliyaviy tarix bitta `DELETE` bilan yo'qolmasin.

SQLite'da tashqi kalit har ulanishda `PRAGMA foreign_keys = ON` bilan yoqiladi. Unutilsa, `REFERENCES` shunchaki bezak bo'lib qoladi. PostgreSQL'da doim ishlaydi.

## Cheklovga nom berish

```sql run error
CREATE TABLE tolovlar (
  summa INTEGER NOT NULL,
  CONSTRAINT summa_musbat CHECK (summa > 0)
);
INSERT INTO tolovlar VALUES (0);
```

Xato matnida `summa_musbat` turibdi. Dastur shu nomga qarab foydalanuvchiga tushunarli xabar ko'rsatadi, keyin cheklovni o'zgartirish ham oson bo'ladi.

## Nimani cheklovga yozmaslik kerak

O'zgarib turadigan ish qoidalarini: «chegirma 30% dan oshmasin» yangi yil aksiyasida halaqit beradi. Cheklov **hech qachon** buzilmasligi kerak bo'lgan haqiqat uchun: narx manfiy emas, telefon takrorlanmaydi, buyurtmaning egasi bor. Dastur ham tekshirsin, u odamga chiroyli xabar beradi. Baza esa oxirgi himoya.

## Xulosa

- Har ustun uchun so'rang: bo'sh bo'lishi mumkinmi, takrorlanadimi, qaysi oraliqda.
- `CHECK` va `UNIQUE` NULL'ni o'tkazadi: `NOT NULL` alohida.
- Birgalikdagi noyoblik: `UNIQUE (a, b)`.
- `CASCADE` — faqat otasiz ma'nosiz qatorlar uchun.

--- task
`promokodlar` jadvalini cheklovlar bilan yarating: `id` — birlamchi kalit; `kod` — majburiy va takrorlanmas; `foiz` — majburiy, **1 dan 50 gacha**; `boshlanish` va `tugash` — majburiy sanalar, tugash boshlanishdan **oldin bo'lmasin** (teng bo'lishi mumkin).
--- starter
CREATE TABLE promokodlar (
  id INTEGER PRIMARY KEY,
  kod TEXT,
  foiz INTEGER CHECK (foiz > 0),
  boshlanish TEXT,
  tugash TEXT
);
--- checks
keyin INSERT INTO promokodlar (kod, foiz, boshlanish, tugash) VALUES ('YANGI10', 10, '2026-12-01', '2026-12-31'), ('BIRKUN', 50, '2026-12-30', '2026-12-30'), ('KICHIK', 1, '2026-01-01', '2026-02-01'); SELECT * FROM promokodlar
rad INSERT INTO promokodlar (kod, foiz, boshlanish, tugash) VALUES ('A', 5, '2026-01-01', '2026-01-02'), ('A', 7, '2026-01-01', '2026-01-02') :: Bir xil kod ikki marta qo'shildi: UNIQUE kerak
rad INSERT INTO promokodlar (foiz, boshlanish, tugash) VALUES (5, '2026-01-01', '2026-01-02') :: Kodsiz qator qabul qilindi: NOT NULL kerak
rad INSERT INTO promokodlar (kod, foiz, boshlanish, tugash) VALUES ('A', 51, '2026-01-01', '2026-01-02') :: 51 foiz qabul qilindi: yuqori chegara 50
rad INSERT INTO promokodlar (kod, foiz, boshlanish, tugash) VALUES ('A', 0, '2026-01-01', '2026-01-02') :: 0 foiz qabul qilindi: pastki chegara 1
rad INSERT INTO promokodlar (kod, boshlanish, tugash) VALUES ('A', '2026-01-01', '2026-01-02') :: Foizsiz qator qabul qilindi: CHECK NULL'ni o'tkazadi, NOT NULL ham kerak
rad INSERT INTO promokodlar (kod, foiz, boshlanish, tugash) VALUES ('A', 5, '2026-02-01', '2026-01-01') :: Tugashi boshlanishidan oldin bo'lgan qator qabul qilindi
rad INSERT INTO promokodlar (kod, foiz, boshlanish) VALUES ('A', 5, '2026-01-01') :: Tugash sanasi yo'q qator qabul qilindi: NOT NULL kerak
rad INSERT INTO promokodlar (kod, foiz, tugash) VALUES ('A', 5, '2026-01-01') :: Boshlanish sanasi yo'q qator qabul qilindi: NOT NULL kerak
--- solution
CREATE TABLE promokodlar (
  id         INTEGER PRIMARY KEY,
  kod        TEXT NOT NULL UNIQUE,
  foiz       INTEGER NOT NULL CHECK (foiz BETWEEN 1 AND 50),
  boshlanish TEXT NOT NULL,
  tugash     TEXT NOT NULL,
  CHECK (tugash >= boshlanish)
);
--- expected
| id | kod | foiz | boshlanish | tugash |
| ---: | --- | ---: | --- | --- |
| 1 | YANGI10 | 10 | 2026-12-01 | 2026-12-31 |
| 2 | BIRKUN | 50 | 2026-12-30 | 2026-12-30 |
| 3 | KICHIK | 1 | 2026-01-01 | 2026-02-01 |
--- hints
- Oraliq: CHECK (foiz BETWEEN 1 AND 50), yoniga NOT NULL.
- Ikki ustunga tegishli qoida jadval oxirida: CHECK (tugash >= boshlanish).

--- task
`sevimlilar` jadvali: qaysi mijoz qaysi mahsulotni yoqtirgan. `mijoz_id` va `mahsulot_id` — majburiy tashqi kalitlar, `qoshilgan` — majburiy sana. Bitta mijoz bitta mahsulotni **bir marta** qo'sha oladi. Mijoz yoki mahsulot o'chirilsa, sevimlilari ham **o'chib ketsin**.
--- starter
CREATE TABLE sevimlilar (
  mijoz_id INTEGER NOT NULL,
  mahsulot_id INTEGER NOT NULL,
  qoshilgan TEXT NOT NULL
);
--- checks
keyin INSERT INTO sevimlilar (mijoz_id, mahsulot_id, qoshilgan) VALUES (11, 9, '2026-12-01'), (11, 6, '2026-12-02'), (12, 9, '2026-12-03'), (1, 11, '2026-12-04'), (3, 6, '2026-12-05'); DELETE FROM mijozlar WHERE id = 12; DELETE FROM mahsulotlar WHERE id = 11; SELECT mijoz_id, mahsulot_id, qoshilgan FROM sevimlilar ORDER BY qoshilgan
rad INSERT INTO sevimlilar (mijoz_id, mahsulot_id, qoshilgan) VALUES (1, 6, '2026-12-01'), (1, 6, '2026-12-02') :: Bir xil juftlik ikki marta qo'shildi
rad INSERT INTO sevimlilar (mijoz_id, mahsulot_id, qoshilgan) VALUES (999, 6, '2026-12-01') :: Yo'q mijoz qabul qilindi: mijoz_id ga REFERENCES kerak
rad INSERT INTO sevimlilar (mijoz_id, mahsulot_id, qoshilgan) VALUES (1, 999, '2026-12-01') :: Yo'q mahsulot qabul qilindi: mahsulot_id ga REFERENCES kerak
rad INSERT INTO sevimlilar (mijoz_id, mahsulot_id) VALUES (1, 6) :: Sanasiz qator qabul qilindi
--- solution
CREATE TABLE sevimlilar (
  mijoz_id    INTEGER NOT NULL REFERENCES mijozlar (id) ON DELETE CASCADE,
  mahsulot_id INTEGER NOT NULL REFERENCES mahsulotlar (id) ON DELETE CASCADE,
  qoshilgan   TEXT NOT NULL,
  PRIMARY KEY (mijoz_id, mahsulot_id)
);
--- expected
| mijoz_id | mahsulot_id | qoshilgan |
| ---: | ---: | --- |
| 11 | 9 | 2026-12-01 |
| 11 | 6 | 2026-12-02 |
| 3 | 6 | 2026-12-05 |
--- hints
- REFERENCES mijozlar (id) ON DELETE CASCADE, mahsulotda ham shunday.
- Juftlik noyob: jadval oxirida PRIMARY KEY (mijoz_id, mahsulot_id) yoki UNIQUE.
