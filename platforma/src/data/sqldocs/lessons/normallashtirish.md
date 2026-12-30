Ko'p baza Excel'dan boshlanadi: bitta katta jadval, hammasi bir qatorda. Avval qulay, keyin mijozning telefoni bir joyda yangilanadi, boshqa joyda eski qoladi. **Normallashtirish** — har faktni **bir marta** saqlaydigan qilib jadvallarga bo'lish.

## Kasal jadval

```sql run rows=5
CREATE TABLE savdo (
  buyurtma INTEGER, sana TEXT, mijoz TEXT, telefon TEXT, mahsulot TEXT, turkum TEXT, narx INTEGER, soni INTEGER
);
INSERT INTO savdo VALUES
  (1, '2026-12-01', 'Aziza',  '90-01', 'Daftar', 'Kanselyariya', 6000, 10),
  (1, '2026-12-01', 'Aziza',  '90-01', 'Ruchka', 'Kanselyariya', 3500, 5),
  (2, '2026-12-03', 'Bekzod', '91-02', 'Daftar', 'Kanselyariya', 6000, 3),
  (3, '2026-12-05', 'Aziza',  '90-77', 'Lug''at', 'Kitob', 72000, 1),
  (3, '2026-12-05', 'Aziza',  '90-77', 'Daftar', 'Kanselariya', 6000, 2);

SELECT * FROM savdo;
```

Uch xil kasallik bor:

- **Yangilash**: Azizaning ikki xil telefoni bor. Qaysi biri to'g'ri? «Kanselariya» esa imlo xatosi, u hisobotda alohida turkum bo'lib chiqadi.
- **Qo'shish**: hali sotilmagan yangi mahsulotni yozib bo'lmaydi, buyurtmasiz qator yo'q.
- **O'chirish**: 2-buyurtma o'chirilsa, Bekzodning telefoni ham yo'qoladi.

Uchalasining sababi bitta: bir qatorda **uch xil narsa** haqida gap ketyapti.

## Birinchi normal shakl (1NF)

Bitta katakda bitta qiymat, bir xil ustunlar takrorlanmaydi. Buzilishi:

| id | mahsulotlar | telefon1 | telefon2 |
| --- | --- | --- | --- |
| 1 | Daftar, Ruchka, Lug'at | 90-01 | 90-77 |

«Daftar olganlar» ni topish uchun `LIKE '%Daftar%'` kerak, u «Daftarcha» ni ham ushlaydi. Uchinchi telefonga ustun yo'q. Ro'yxat ko'rindimi — alohida jadval kerak.

## Ikkinchi va uchinchi shakl

Rasmiy ta'riflar uzun, amaliy savol esa bitta: **bu ustun nimaga bog'liq?**

- `soni` — buyurtma va mahsulotga birga. O'z joyida.
- `turkum` — faqat mahsulotga. Kalitning **bir qismiga** bog'liq: 2NF buzilgan.
- `telefon` — mijozga, mijoz esa buyurtmaga. **Boshqa ustun orqali** bog'liq: 3NF buzilgan.

Dasturchilar buni bir gapga sig'diradi: har ustun kalitga, butun kalitga va faqat kalitga bog'liq bo'lsin.

## Davolash

Har narsaga o'z jadvali. Bizning do'kon bazasi aynan shunday bo'lingan:

| Jadval | Nima haqida |
| --- | --- |
| `mijozlar` | Odam: ism, telefon |
| `mahsulotlar` | Mol: nom, turkum, narx |
| `buyurtmalar` | Voqea: kim, qachon |
| `buyurtma_qatorlari` | Nima, nechta, qanchadan |

Bo'lish `SELECT DISTINCT` bilan bajariladi. Avval mustaqil jadval, keyin unga ishora qiladigani:

```sql run rows=4
CREATE TABLE royxat (oquvchi TEXT, sinf TEXT, rahbar TEXT);
INSERT INTO royxat VALUES ('Ali', '7-A', 'Karimova'), ('Vali', '7-A', 'Karimova'), ('Guli', '7-B', 'Sobirov'), ('Nodir', '7-B', 'Sobirov');

CREATE TABLE sinflar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE, rahbar TEXT NOT NULL);
INSERT INTO sinflar (nom, rahbar)
SELECT DISTINCT sinf, rahbar FROM royxat ORDER BY sinf;

CREATE TABLE oquvchilar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL, sinf_id INTEGER NOT NULL REFERENCES sinflar (id));
INSERT INTO oquvchilar (ism, sinf_id)
SELECT r.oquvchi, s.id
FROM royxat AS r
JOIN sinflar AS s ON s.nom = r.sinf;

SELECT o.ism, s.nom AS sinf, s.rahbar FROM oquvchilar AS o JOIN sinflar AS s ON s.id = o.sinf_id ORDER BY o.id;
```

Oxirgi `JOIN` dastlabki ro'yxatni qayta tikladi: hech narsa yo'qolmadi. Bo'lishdan keyin **doim** shunday tekshiring.

`UNIQUE (nom)` bu yerda tekshiruvchi ham: bitta sinfda ikki xil rahbar yozilgan bo'lsa, `INSERT` to'xtaydi va xato ma'lumot darhol topiladi.

## Takror ko'ringan, lekin takror emas

`buyurtma_qatorlari.narx` va `mahsulotlar.narx` bir xil narsadek. Aslida birinchisi — **o'sha kungi** narx. Uni olib tashlasangiz, bugun narx oshganda o'tgan yilgi hisobotlar ham o'zgarib ketadi. Vaqtdagi qiymatni nusxalash — xato emas, talab. Yetkazish manzili ham shunday: mijoz ko'chib ketsa ham, eski buyurtma qayerga borgani o'zgarmasin.

## Ataylab buzish

`buyurtmalar.summa` ni qatorlardan hisoblasa bo'ladi, demak u ortiqcha. Lekin har ro'yxatda uni qayta hisoblash sekin, shuning uchun saqlab qo'yilgan. Bu **denormallashtirish**: tezlik uchun ongli kelishuv. Narxi bor: qator o'zgarganda summani ham yangilash kerak, bitta tranzaksiyada.

```sql run rows=0
SELECT b.id, b.summa, SUM(q.soni * q.narx) AS hisoblangan
FROM buyurtmalar AS b
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
GROUP BY b.id, b.summa
HAVING b.summa <> SUM(q.soni * q.narx);
```

Bo'sh natija: hammasi mos. Denormallashtirilgan ustun bo'lsa, bunday nazorat so'rovini muntazam yuritadilar.

Tartib shunday: avval normallashtiring, keyin **o'lchangan** sekinlik bo'lsa, ongli ravishda buzing.

## Xulosa

- Har fakt bir marta va o'z jadvalida.
- Savol: bu ustun aynan nimaga bog'liq?
- Bo'lish: `SELECT DISTINCT`, keyin `JOIN` bilan ulash va qayta tiklab tekshirish.
- Vaqtdagi qiymat (sotilgan narx) — takror emas.

--- task
`kurslar_royxati` jadvali kasal. Undan ikki jadval yasang: `ustozlar` (`id`, `ism`, `telefon`) va `kurslar` (`id`, `nom`, `ustoz_id`). Har ustoz bir marta, ism alifbosi bo'yicha `id` olsin. Kurslar nomi alifbosi bo'yicha. Boshidagi ikki buyruqqa tegmang.
--- starter
CREATE TABLE kurslar_royxati (kurs TEXT, ustoz TEXT, ustoz_telefoni TEXT);
INSERT INTO kurslar_royxati VALUES
  ('SQL', 'Nodira', '90-11'), ('Python', 'Jasur', '93-22'), ('Excel', 'Nodira', '90-11'), ('Statistika', 'Kamola', '97-33');

CREATE TABLE ustozlar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL, telefon TEXT);
INSERT INTO ustozlar (ism, telefon)
SELECT ustoz, ustoz_telefoni FROM kurslar_royxati;
--- checks
keyin SELECT k.id, k.nom, k.ustoz_id, u.ism, u.telefon, (SELECT COUNT(*) FROM ustozlar) AS ustozlar_soni FROM kurslar AS k JOIN ustozlar AS u ON u.id = k.ustoz_id ORDER BY k.id
rad INSERT INTO kurslar (nom, ustoz_id) VALUES ('Yangi', 999) :: Yo'q ustozga kurs biriktirildi: ustoz_id ga REFERENCES kerak
--- solution
CREATE TABLE kurslar_royxati (kurs TEXT, ustoz TEXT, ustoz_telefoni TEXT);
INSERT INTO kurslar_royxati VALUES
  ('SQL', 'Nodira', '90-11'), ('Python', 'Jasur', '93-22'), ('Excel', 'Nodira', '90-11'), ('Statistika', 'Kamola', '97-33');

CREATE TABLE ustozlar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL, telefon TEXT);
INSERT INTO ustozlar (ism, telefon)
SELECT DISTINCT ustoz, ustoz_telefoni FROM kurslar_royxati ORDER BY ustoz;

CREATE TABLE kurslar (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL,
  ustoz_id INTEGER NOT NULL REFERENCES ustozlar (id)
);
INSERT INTO kurslar (nom, ustoz_id)
SELECT r.kurs, u.id
FROM kurslar_royxati AS r
JOIN ustozlar AS u ON u.ism = r.ustoz
ORDER BY r.kurs;
--- expected
| id | nom | ustoz_id | ism | telefon | ustozlar_soni |
| ---: | --- | ---: | --- | --- | ---: |
| 1 | Excel | 3 | Nodira | 90-11 | 3 |
| 2 | Python | 1 | Jasur | 93-22 | 3 |
| 3 | SQL | 3 | Nodira | 90-11 | 3 |
| 4 | Statistika | 2 | Kamola | 97-33 | 3 |
--- hints
- Ustozlar takrorlanmasin: SELECT DISTINCT ... ORDER BY ustoz.
- kurslar jadvalida ustoz_id REFERENCES ustozlar (id). To'ldirishda ustoz nomi bo'yicha JOIN qiling.
