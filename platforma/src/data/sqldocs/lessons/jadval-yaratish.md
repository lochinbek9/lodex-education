Shu paytgacha tayyor bazada ishladik. Endi uni o'zimiz quramiz. Yomon so'rovni bir daqiqada qayta yozasiz, yomon jadval bilan esa butun jamoa yillab yashaydi: unga dastur, hisobot va million qator bog'lanib qoladi.

## Birinchi jadval

```sql run rows=2
CREATE TABLE yetkazuvchilar (
  id       INTEGER PRIMARY KEY,
  nom      TEXT NOT NULL,
  telefon  TEXT,
  shahar   TEXT,
  qoshilgan TEXT NOT NULL
);

INSERT INTO yetkazuvchilar (nom, telefon, shahar, qoshilgan)
VALUES
  ('Qog''oz savdo', '+998 90 000-00-31', 'Toshkent', '2026-03-01'),
  ('Kitob olami', NULL, 'Samarqand', '2026-05-12');

SELECT * FROM yetkazuvchilar;
```

Har satr: ustun nomi, turi, cheklovlari. Oxirgi satrdan keyin vergul **qo'yilmaydi**, bu eng ko'p uchraydigan sintaksis xatosi.

Yaratishdan oldin ikki savolga javob bering:

1. Jadvalning **bitta qatori** nima? «Bitta yetkazuvchi». «Yetkazuvchi va uning mollari» desangiz, bu ikki jadval.
2. Har ustun **o'sha** narsaning xususiyatimi? Yetkazuvchining telefoni — ha. Oxirgi buyurtma summasi — yo'q, u buyurtmaniki.

## Turlar

| Nima saqlanadi | SQLite | PostgreSQL |
| --- | --- | --- |
| Raqam, soni | `INTEGER` | `integer`, `bigint` |
| Matn | `TEXT` | `text`, `varchar(100)` |
| Pul | `INTEGER` (so'mda) | `numeric(14, 2)` yoki `bigint` |
| O'lchov, foiz | `REAL` | `double precision` |
| Sana | `TEXT`, `2026-12-30` | `date` |
| Sana va vaqt | `TEXT` | `timestamptz` |
| Ha yoki yo'q | `INTEGER`, 0 va 1 | `boolean` |

Ikki qoida butun kasb davomida kerak bo'ladi.

**Pul uchun `REAL` ishlatilmaydi.** U taxminiy son:

```sql run
SELECT 0.1 + 0.2 = 0.3; -- → 0
```

Bitta amalda farq bilinmaydi, ming to'lov yig'indisida esa hisob-kitob mos kelmay qoladi. So'm butun son, tiyin yoki sent kerak bo'lsa ham eng kichik birlikda saqlang.

**Telefon va pasport raqami — matn.** Ular bilan hisob qilinmaydi, son qilib saqlasangiz `+` va boshidagi nol yo'qoladi:

```sql run
SELECT CAST('0901234567' AS INTEGER); -- → 901234567
```

## SQLite'ning yumshoqligi

```sql run rows=1
CREATE TABLE sinov (yosh INTEGER);
INSERT INTO sinov VALUES ('yigirma');
SELECT yosh, typeof(yosh) AS turi FROM sinov;
```

SQLite turni qat'iy talab qilmaydi. `STRICT` qo'shsangiz, talab qiladi:

```sql run error
CREATE TABLE sinov (yosh INTEGER) STRICT;
INSERT INTO sinov VALUES ('yigirma');
```

PostgreSQL va MySQL'da turlar doim shunday qattiq.

## Sukut qiymati

```sql run rows=2
CREATE TABLE vazifalar (
  id        INTEGER PRIMARY KEY,
  matn      TEXT NOT NULL,
  bajarildi INTEGER NOT NULL DEFAULT 0,
  yaratildi TEXT NOT NULL DEFAULT CURRENT_DATE
);

INSERT INTO vazifalar (matn) VALUES ('Omborni sanash'), ('Hisobot yuborish');

SELECT id, matn, bajarildi, length(yaratildi) AS sana_uzunligi FROM vazifalar;
```

`DEFAULT` — qiymat berilmaganda nima yozilishi. `CURRENT_DATE` bugungi sanani, `CURRENT_TIMESTAMP` sana va vaqtni qo'yadi, SQLite'da ikkalasi ham UTC bo'yicha: Toshkentdan 5 soat orqada.

## Nomlash

- Kichik lotin harfi va pastki chiziq: `buyurtma_qatorlari`. Bo'sh joy va tutuq belgisi bo'lsa, har safar ikkitalik qo'shtirnoq kerak.
- Jadval nomi hamma joyda bir xil shaklda: yo ko'plik (`mijozlar`), yo birlik. Aralashtirmang.
- Tashqi kalit — `jadval_id`: `mijoz_id`.
- Tilning o'z so'zlaridan qoching: `order`, `group`, `user`. `user` PostgreSQL'da band.
- Qisqartma yozmang. `mij_tl_1` ni olti oydan keyin hech kim tushunmaydi.

## Kalit nimadan bo'ladi

Telefon yoki email tabiiy kalitdek ko'rinadi, lekin o'zgaradi. Uni kalit qilsangiz, raqam almashganda hamma bog'langan jadvalni tuzatish kerak. Odatda **ma'nosiz** `id` olinadi, telefonga esa alohida `UNIQUE` qo'yiladi.

## O'chirish

```sql run rows=1
CREATE TABLE eskisi (id INTEGER);
DROP TABLE eskisi;
CREATE TABLE IF NOT EXISTS mijozlar (id INTEGER);

SELECT COUNT(*) AS mijozlar_joyida FROM mijozlar;
```

`DROP TABLE` jadvalni ma'lumoti bilan yo'q qiladi. `IF NOT EXISTS` jadval bor bo'lsa, indamay o'tib ketadi: skriptni qayta ishga tushirish xavfsiz. Lekin u jadvalning **tuzilishini** solishtirmaydi, yuqorida `mijozlar` eskiligicha qoldi.

## Xulosa

- Avval «bitta qator nima» degan savol, keyin ustunlar.
- Pul — butun son yoki `numeric`, telefon — matn, sana — `YYYY-MM-DD`.
- `DEFAULT` bo'sh qolgan ustunni to'ldiradi.
- Kalit ma'nosiz `id`, nomlar bir xil uslubda.

--- task
`izohlar` jadvalini yarating: mahsulotlarga yozilgan sharhlar. Ustunlar: `id` (birlamchi kalit), `mahsulot_id` (butun son, majburiy), `muallif` (matn, majburiy), `matn` (matn, bo'sh qolishi mumkin), `baho` (butun son, majburiy), `korinadi` (butun son, majburiy, sukut bo'yicha **1**).

Tekshiruv jadvalingizga o'zi qator qo'shib ko'radi.
--- starter
CREATE TABLE izohlar (
  id INTEGER,
  mahsulot_id INTEGER,
  muallif TEXT,
  baho TEXT
);
--- checks
keyin INSERT INTO izohlar (mahsulot_id, muallif, baho) VALUES (6, 'Aziza', 5), (8, 'Bekzod', 4); SELECT id, mahsulot_id, muallif, matn, baho, typeof(baho) AS baho_turi, korinadi FROM izohlar
rad INSERT INTO izohlar (mahsulot_id, baho) VALUES (6, 5) :: Muallifsiz izoh qabul qilinib ketdi: muallif NOT NULL bo'lsin
rad INSERT INTO izohlar (muallif, baho) VALUES ('Aziza', 5) :: Mahsuloti yozilmagan izoh qabul qilinib ketdi: mahsulot_id NOT NULL bo'lsin
rad INSERT INTO izohlar (mahsulot_id, muallif) VALUES (6, 'Aziza') :: Bahosiz izoh qabul qilinib ketdi: baho NOT NULL bo'lsin
rad INSERT INTO izohlar (mahsulot_id, muallif, baho, korinadi) VALUES (6, 'Aziza', 5, NULL) :: korinadi NULL bo'lib qoldi: unga ham NOT NULL kerak
--- solution
CREATE TABLE izohlar (
  id          INTEGER PRIMARY KEY,
  mahsulot_id INTEGER NOT NULL,
  muallif     TEXT NOT NULL,
  matn        TEXT,
  baho        INTEGER NOT NULL,
  korinadi    INTEGER NOT NULL DEFAULT 1
);
--- expected
| id | mahsulot_id | muallif | matn | baho | baho_turi | korinadi |
| ---: | ---: | --- | ---: | ---: | --- | ---: |
| 1 | 6 | Aziza | NULL | 5 | integer | 1 |
| 2 | 8 | Bekzod | NULL | 4 | integer | 1 |
--- hints
- id INTEGER PRIMARY KEY bo'lsa, raqamni baza o'zi beradi.
- Majburiy ustun: NOT NULL. Sukut qiymati: DEFAULT 1.

--- task
Boshlang'ich jadvalda **turlar noto'g'ri** tanlangan: telefon boshidagi nol yo'qoladi, narx esa so'mni yaxlitlab emas, taxminiy saqlaydi. Tuzating: `telefon` — matn, `narx` — butun son. `INSERT` ga tegmang.
--- starter
CREATE TABLE usta_xizmati (
  id INTEGER PRIMARY KEY,
  xizmat TEXT NOT NULL,
  telefon INTEGER,
  narx REAL
);

INSERT INTO usta_xizmati (xizmat, telefon, narx)
VALUES ('Printer tuzatish', '0712000031', 150000), ('Kartrij to''ldirish', '0712000032', 60000);
--- checks
keyin SELECT id, xizmat, telefon, typeof(telefon) AS telefon_turi, narx, typeof(narx) AS narx_turi FROM usta_xizmati
--- solution
CREATE TABLE usta_xizmati (
  id INTEGER PRIMARY KEY,
  xizmat TEXT NOT NULL,
  telefon TEXT,
  narx INTEGER
);

INSERT INTO usta_xizmati (xizmat, telefon, narx)
VALUES ('Printer tuzatish', '0712000031', 150000), ('Kartrij to''ldirish', '0712000032', 60000);
--- expected
| id | xizmat | telefon | telefon_turi | narx | narx_turi |
| ---: | --- | --- | --- | ---: | --- |
| 1 | Printer tuzatish | 0712000031 | text | 150000 | integer |
| 2 | Kartrij to'ldirish | 0712000032 | text | 60000 | integer |
--- hints
- Telefon bilan hisob qilinmaydi: TEXT.
- Pul uchun REAL emas, INTEGER.
