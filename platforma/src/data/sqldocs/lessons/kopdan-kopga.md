O'quvchi bir necha to'garakka qatnaydi, to'garakda ko'p o'quvchi bor. Kalitni qaysi tomonga qo'yamiz? Hech qaysisiga: **uchinchi** jadval kerak. Do'konda `buyurtma_qatorlari` shu ishni qiladi, endi bunday bog'lanishni noldan quramiz.

## Nega ustun yetmaydi

`oquvchilar` ga `togarak_id` qo'shsak, o'quvchi faqat bitta to'garakka yozila oladi. `togarak1_id`, `togarak2_id`, `togarak3_id` deb ustun ko'paytirsak, to'rtinchisi sig'maydi va «shaxmatda kimlar bor?» uchun uch ustunni tekshirish kerak bo'ladi.

## Bog'lovchi jadval

```sql run rows=4
CREATE TABLE oquvchilar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL);
CREATE TABLE togaraklar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);

CREATE TABLE azolik (
  oquvchi_id  INTEGER NOT NULL REFERENCES oquvchilar (id) ON DELETE CASCADE,
  togarak_id  INTEGER NOT NULL REFERENCES togaraklar (id) ON DELETE CASCADE,
  qachondan   TEXT NOT NULL,
  PRIMARY KEY (oquvchi_id, togarak_id)
);

INSERT INTO oquvchilar VALUES (1, 'Ali'), (2, 'Guli'), (3, 'Nodir');
INSERT INTO togaraklar VALUES (1, 'Shaxmat'), (2, 'Robototexnika'), (3, 'Xor');
INSERT INTO azolik VALUES (1, 1, '2026-09-05'), (1, 2, '2026-09-10'), (2, 2, '2026-09-10'), (2, 3, '2026-10-01');

SELECT o.ism, t.nom AS togarak, a.qachondan
FROM azolik AS a
JOIN oquvchilar AS o ON o.id = a.oquvchi_id
JOIN togaraklar AS t ON t.id = a.togarak_id
ORDER BY o.ism, t.nom;
```

`azolik` ning bitta qatori — bitta **juftlik**: «Ali shaxmatda». Ikkala kalit birga `PRIMARY KEY`: **qo'shma kalit**. Ali shaxmatga ikki marta yozilib qolmaydi.

`qachondan` na o'quvchining, na to'garakning xususiyati, u **bog'lanishniki**. Shu ustunlar paydo bo'lganda bog'lovchi jadval mustaqil ma'no oladi, unga nom topish ham osonlashadi: `azolik`, `buyurtma_qatorlari`, `baholar`. `oquvchi_togarak` degan nom esa faqat «boshqa nom topilmadi» degani.

## So'rovlar

Bo'sh to'garaklar ham chiqsin:

```sql run rows=3
CREATE TABLE togaraklar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL);
CREATE TABLE azolik (oquvchi_id INTEGER, togarak_id INTEGER, PRIMARY KEY (oquvchi_id, togarak_id));
INSERT INTO togaraklar VALUES (1, 'Shaxmat'), (2, 'Robototexnika'), (3, 'Xor');
INSERT INTO azolik VALUES (1, 1), (1, 2), (2, 2);

SELECT t.nom, COUNT(a.oquvchi_id) AS soni
FROM togaraklar AS t
LEFT JOIN azolik AS a ON a.togarak_id = t.id
GROUP BY t.id, t.nom
ORDER BY soni DESC, t.nom;
```

**Ikkalasiga ham** a'zo bo'lganlar — suhbatlarning sevimli savoli. `WHERE nom = 'Shaxmat' AND nom = 'Xor'` hech qachon rost bo'lmaydi. Yechim: mos kelganlarini olib, sanash. Do'kon bazasida «ham `Daftar, 48 varaq` (1), ham `Ruchka, ko'k` (3) bor buyurtmalar»:

```sql run rows=2
SELECT buyurtma_id
FROM buyurtma_qatorlari
WHERE mahsulot_id IN (1, 3)
GROUP BY buyurtma_id
HAVING COUNT(DISTINCT mahsulot_id) = 2;
```

## Birga olinadigan mahsulotlar

Bog'lovchi jadval **o'ziga** bog'lansa, juftliklar chiqadi. «Bu mahsulotni olganlar yana nimani oladi?» tavsiyasi shundan boshlanadi:

```sql run rows=5
SELECT a.nom AS birinchi, b.nom AS ikkinchi, COUNT(*) AS birga
FROM buyurtma_qatorlari AS x
JOIN buyurtma_qatorlari AS y ON y.buyurtma_id = x.buyurtma_id AND x.mahsulot_id < y.mahsulot_id
JOIN mahsulotlar AS a ON a.id = x.mahsulot_id
JOIN mahsulotlar AS b ON b.id = y.mahsulot_id
GROUP BY a.id, a.nom, b.id, b.nom
ORDER BY birga DESC, birinchi, ikkinchi
LIMIT 5;
```

## Tarix kerak bo'lsa

Ali shaxmatdan chiqib, bahorda qaytdi. `PRIMARY KEY (oquvchi_id, togarak_id)` ikkinchi yozuvga yo'l qo'ymaydi. Bu holda bog'lanish — **voqea**: unga o'z `id` si, `boshlandi` va `tugadi` ustunlari beriladi, hozirgi a'zolar `WHERE tugadi IS NULL`. Bir vaqtda ikki **ochiq** a'zolik bo'lmasligi uchun shartli indeks:

```sql run error
CREATE TABLE azolik (
  id INTEGER PRIMARY KEY,
  oquvchi_id INTEGER NOT NULL,
  togarak_id INTEGER NOT NULL,
  boshlandi TEXT NOT NULL,
  tugadi TEXT
);
CREATE UNIQUE INDEX bitta_ochiq ON azolik (oquvchi_id, togarak_id) WHERE tugadi IS NULL;

INSERT INTO azolik (oquvchi_id, togarak_id, boshlandi, tugadi) VALUES (1, 1, '2026-09-05', '2026-12-01');
INSERT INTO azolik (oquvchi_id, togarak_id, boshlandi) VALUES (1, 1, '2027-03-01');
INSERT INTO azolik (oquvchi_id, togarak_id, boshlandi) VALUES (1, 1, '2027-03-02');
```

Birinchi ikki qator qo'shildi, uchinchisi rad etildi. Loyihani boshlashda so'rang: «bu bog'lanish takrorlanishi mumkinmi, tarixi kerakmi?»

## Kalit tartibi

`PRIMARY KEY (oquvchi_id, togarak_id)` «Ali qaysi to'garaklarda» savolini tezlashtiradi, «shaxmatda kimlar bor» ni esa yo'q. Ikkinchisi ham tez-tez so'ralsa, `togarak_id` ga alohida [indeks](/sql/indeks) qo'yiladi.

## Xulosa

- Ko'pdan-ko'pga — uchinchi jadval, bitta qatori bitta juftlik.
- Juftlik qo'shma `PRIMARY KEY` bilan noyob.
- Bog'lanishning o'z ma'lumoti (sana, soni) o'sha jadvalda.
- «Ikkalasi ham bor» — `IN`, `GROUP BY`, `HAVING COUNT(DISTINCT ...)`.

--- task
Mahsulotlarga **teglar** qo'shamiz (`yangi`, `sovg'a` kabi). Bitta mahsulotda ko'p teg, bitta teg ko'p mahsulotda. Ikki jadval yarating: `teglar` (`id`, `nom` majburiy va noyob) va `mahsulot_teglari` (`mahsulot_id`, `teg_id`). Juftlik takrorlanmasin. Teg yoki mahsulot o'chsa, bog'lanish ham o'chsin.
--- starter
CREATE TABLE teglar (
  id INTEGER PRIMARY KEY,
  nom TEXT,
  mahsulot_id INTEGER
);
--- checks
keyin INSERT INTO teglar (id, nom) VALUES (1, 'yangi'), (2, 'sovg''a'), (3, 'maktab'); INSERT INTO mahsulot_teglari (mahsulot_id, teg_id) VALUES (1, 3), (6, 1), (6, 2), (8, 2), (11, 1); DELETE FROM teglar WHERE id = 3; DELETE FROM mahsulotlar WHERE id = 11; SELECT t.nom AS teg, m.id AS mahsulot FROM mahsulot_teglari AS b JOIN teglar AS t ON t.id = b.teg_id JOIN mahsulotlar AS m ON m.id = b.mahsulot_id ORDER BY t.nom, m.id
rad INSERT INTO teglar (nom) VALUES ('a'), ('a') :: Bir xil teg ikki marta yaratildi: nom UNIQUE bo'lsin
rad INSERT INTO teglar (nom) VALUES (NULL) :: Nomsiz teg yaratildi: NOT NULL kerak
rad INSERT INTO teglar (id, nom) VALUES (1, 'a'); INSERT INTO mahsulot_teglari (mahsulot_id, teg_id) VALUES (6, 1), (6, 1) :: Bitta teg mahsulotga ikki marta qo'shildi: juftlik noyob bo'lsin
rad INSERT INTO mahsulot_teglari (mahsulot_id, teg_id) VALUES (6, 999) :: Yo'q teg biriktirildi: teg_id ga REFERENCES kerak
rad INSERT INTO teglar (id, nom) VALUES (1, 'a'); INSERT INTO mahsulot_teglari (mahsulot_id, teg_id) VALUES (999, 1) :: Yo'q mahsulotga teg biriktirildi: mahsulot_id ga REFERENCES kerak
--- solution
CREATE TABLE teglar (
  id  INTEGER PRIMARY KEY,
  nom TEXT NOT NULL UNIQUE
);

CREATE TABLE mahsulot_teglari (
  mahsulot_id INTEGER NOT NULL REFERENCES mahsulotlar (id) ON DELETE CASCADE,
  teg_id      INTEGER NOT NULL REFERENCES teglar (id) ON DELETE CASCADE,
  PRIMARY KEY (mahsulot_id, teg_id)
);
--- expected
| teg | mahsulot |
| --- | ---: |
| sovg'a | 6 |
| sovg'a | 8 |
| yangi | 6 |
--- hints
- teglar da mahsulot_id bo'lmasin: aks holda teg faqat bitta mahsulotga tegishli bo'ladi.
- Bog'lovchi jadvalda ikki REFERENCES ... ON DELETE CASCADE va PRIMARY KEY (mahsulot_id, teg_id).

--- task
**Ham** kitob, **ham** kanselyariya olgan mijozlar (bitta buyurtmada bo'lishi shart emas): `id`, `ism`. Bekor qilingan buyurtmalar hisobga olinmaydi. `id` bo'yicha tartiblang.
--- starter
SELECT DISTINCT m.id, m.ism
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
WHERE p.turkum IN ('Kitob', 'Kanselyariya')
ORDER BY m.id;
--- checks
tartib
--- solution
SELECT m.id, m.ism
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
WHERE b.holat <> 'bekor' AND p.turkum IN ('Kitob', 'Kanselyariya')
GROUP BY m.id, m.ism
HAVING COUNT(DISTINCT p.turkum) = 2
ORDER BY m.id;
--- expected
| id | ism |
| ---: | --- |
| 1 | Aziza Karimova |
| 2 | Bekzod Aliyev |
--- hints
- IN «yoki» degani. Mijoz bo'yicha guruhlab, nechta har xil turkum borligini sanang.
- HAVING COUNT(DISTINCT p.turkum) = 2.
