Maktab baholarni Excel'da yuritadi va siz ularga baza qurasiz. Do'kon loyihasida jadvallar tayyor edi, bu yerda esa **hech narsa** yo'q: faqat talab. Yakunda o'zingiz qurgan bazadan ota-onalar majlisi uchun hisobot olasiz.

## Talab

> Maktabda sinflar bor. O'quvchi bitta sinfda o'qiydi. Fanlar hamma sinfga umumiy. O'quvchi fandan ko'p marta baho oladi: 2 dan 5 gacha, sanasi bilan. Bir kunda bitta fandan bitta baho. Sinf ichida bir xil ismli ikki o'quvchi bo'lishi mumkin, shuning uchun guvohnoma raqami ham yoziladi, u takrorlanmaydi.

## Matndan sxemaga

**Otlarni** toping: sinf, o'quvchi, fan, baho. Ular jadval bo'ladi. **Fe'llar** bog'lanishni beradi: o'quvchi sinfda *o'qiydi* (birga-ko'p), o'quvchi fandan baho *oladi* (ko'pga-ko'p, o'z ma'lumoti bilan).

```text
sinflar 1 ─── ∞ oquvchilar 1 ─── ∞ baholar ∞ ─── 1 fanlar
```

`baholar` — bog'lovchi jadval. Bitta qatori: «falon kuni falon o'quvchi falon fandan shuncha oldi».

Talabdagi har gap **cheklovga** aylanadi:

| Gap | Cheklov |
| --- | --- |
| Bitta sinfda o'qiydi | `sinf_id` majburiy, tashqi kalit |
| 2 dan 5 gacha | `CHECK (baho BETWEEN 2 AND 5)` |
| Bir kunda bitta fandan bitta baho | `UNIQUE (oquvchi_id, fan_id, sana)` |
| Guvohnoma takrorlanmaydi | `UNIQUE` |
| Bir xil ism bo'lishi mumkin | `ism` ga `UNIQUE` **qo'yilmaydi** |

Oxirgi satr ham muhim: ortiqcha cheklov kamchilikdan yomon, u haqiqiy o'quvchini kiritishga yo'l qo'ymaydi.

## O'chirish qoidasi

Sinf o'chirilsa, o'quvchilar yo'qolmasin: baza to'xtatsin. O'quvchi hujjatini olib ketsa-chi? Baholari tarix, shuning uchun uni o'chirmaymiz. Demak, `CASCADE` hech qayerda kerak emas. Bu qarorni **siz** emas, maktab beradi: so'rang va javobini yozib qo'ying.

## Sinov ma'lumoti

Sxema to'g'riligini faqat to'g'ri qatorlar bilan tekshirmang. Har cheklovni **buzib** ko'ring: 6 baho, yo'q sinf, takror guvohnoma. Birinchi mashqda tekshiruv aynan shuni qiladi.

Hisobot mashqlarida sxema va ma'lumot boshlang'ich kodda tayyor turadi, siz oxiriga so'rov yozasiz. Ma'lumotda ataylab baho olmagan o'quvchi ham bor.

```sql run rows=6
CREATE TABLE baholar (oquvchi TEXT, fan TEXT, baho INTEGER);
INSERT INTO baholar VALUES ('Ali', 'Algebra', 5), ('Ali', 'Algebra', 4), ('Ali', 'Fizika', 3), ('Guli', 'Algebra', 4), ('Guli', 'Fizika', 5), ('Guli', 'Fizika', 4);

SELECT
  oquvchi, fan, baho,
  ROUND(AVG(baho) OVER (PARTITION BY oquvchi), 2) AS oquvchi_ortachasi,
  ROUND(AVG(baho) OVER (PARTITION BY fan), 2) AS fan_ortachasi
FROM baholar
ORDER BY oquvchi, fan, baho;
```

## Xulosa

- Otlar — jadval, fe'llar — bog'lanish, qoidalar — cheklov.
- Ortiqcha cheklov ham xato.
- Sxemani buzuq ma'lumot bilan sinang.
- O'chirish qoidasini buyurtmachidan so'rang.

--- task
**1-qadam. Sxema.** To'rt jadval yarating:

- `sinflar`: `id`, `nom` (majburiy, noyob)
- `fanlar`: `id`, `nom` (majburiy, noyob)
- `oquvchilar`: `id`, `ism` (majburiy), `guvohnoma` (majburiy, noyob), `sinf_id` (majburiy, tashqi kalit)
- `baholar`: `id`, `oquvchi_id`, `fan_id` (majburiy tashqi kalitlar), `sana` (majburiy), `baho` (majburiy, 2–5), bir kunda bitta fandan bitta baho
--- starter
CREATE TABLE sinflar (
  id INTEGER PRIMARY KEY,
  nom TEXT NOT NULL UNIQUE
);

CREATE TABLE oquvchilar (
  id INTEGER PRIMARY KEY,
  ism TEXT NOT NULL UNIQUE,
  sinf TEXT
);
--- checks
keyin INSERT INTO sinflar VALUES (1, '7-A'), (2, '7-B'); INSERT INTO fanlar VALUES (1, 'Algebra'), (2, 'Fizika'); INSERT INTO oquvchilar (id, ism, guvohnoma, sinf_id) VALUES (1, 'Ali', 'I-01', 1), (2, 'Ali', 'I-02', 1), (3, 'Guli', 'I-03', 2); INSERT INTO baholar (oquvchi_id, fan_id, sana, baho) VALUES (1, 1, '2026-12-01', 5), (1, 2, '2026-12-01', 2), (1, 1, '2026-12-02', 4), (2, 1, '2026-12-01', 3); SELECT o.guvohnoma, o.ism, s.nom AS sinf, f.nom AS fan, b.sana, b.baho FROM baholar AS b JOIN oquvchilar AS o ON o.id = b.oquvchi_id JOIN sinflar AS s ON s.id = o.sinf_id JOIN fanlar AS f ON f.id = b.fan_id ORDER BY b.id
rad INSERT INTO fanlar (nom) VALUES ('A'), ('A') :: Bir xil nomli ikki fan qo'shildi
rad INSERT INTO sinflar (nom) VALUES (NULL) :: Nomsiz sinf qo'shildi
rad INSERT INTO oquvchilar (ism, guvohnoma, sinf_id) VALUES ('Ali', 'I-01', 999) :: Yo'q sinfga o'quvchi yozildi: sinf_id ga REFERENCES kerak
rad INSERT INTO oquvchilar (ism, guvohnoma) VALUES ('Ali', 'I-01') :: Sinfsiz o'quvchi yozildi: sinf_id NOT NULL bo'lsin
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO oquvchilar (ism, guvohnoma, sinf_id) VALUES ('Ali', 'I-01', 1), ('Vali', 'I-01', 1) :: Bir xil guvohnoma ikki o'quvchiga berildi
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO oquvchilar (ism, sinf_id) VALUES ('Ali', 1) :: Guvohnomasiz o'quvchi yozildi
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO fanlar VALUES (1, 'A'); INSERT INTO oquvchilar (id, ism, guvohnoma, sinf_id) VALUES (1, 'Ali', 'I-01', 1); INSERT INTO baholar (oquvchi_id, fan_id, sana, baho) VALUES (1, 1, '2026-12-01', 6) :: 6 baho qabul qilindi: CHECK kerak
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO fanlar VALUES (1, 'A'); INSERT INTO oquvchilar (id, ism, guvohnoma, sinf_id) VALUES (1, 'Ali', 'I-01', 1); INSERT INTO baholar (oquvchi_id, fan_id, sana, baho) VALUES (1, 1, '2026-12-01', 1) :: 1 baho qabul qilindi: pastki chegara 2
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO fanlar VALUES (1, 'A'); INSERT INTO oquvchilar (id, ism, guvohnoma, sinf_id) VALUES (1, 'Ali', 'I-01', 1); INSERT INTO baholar (oquvchi_id, fan_id, sana) VALUES (1, 1, '2026-12-01') :: Bahosiz qator qabul qilindi: CHECK NULL'ni o'tkazadi, NOT NULL ham kerak
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO fanlar VALUES (1, 'A'); INSERT INTO oquvchilar (id, ism, guvohnoma, sinf_id) VALUES (1, 'Ali', 'I-01', 1); INSERT INTO baholar (oquvchi_id, fan_id, baho) VALUES (1, 1, 4) :: Sanasiz baho qabul qilindi: sana NOT NULL bo'lsin
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO fanlar VALUES (1, 'A'); INSERT INTO oquvchilar (id, ism, guvohnoma, sinf_id) VALUES (1, 'Ali', 'I-01', 1); INSERT INTO baholar (oquvchi_id, fan_id, sana, baho) VALUES (1, 1, '2026-12-01', 5), (1, 1, '2026-12-01', 4) :: Bir kunda bitta fandan ikki baho qo'yildi
rad INSERT INTO sinflar VALUES (1, '7-A'); INSERT INTO oquvchilar (id, ism, guvohnoma, sinf_id) VALUES (1, 'Ali', 'I-01', 1); INSERT INTO baholar (oquvchi_id, fan_id, sana, baho) VALUES (1, 999, '2026-12-01', 5) :: Yo'q fandan baho qo'yildi: fan_id ga REFERENCES kerak
rad INSERT INTO fanlar VALUES (1, 'A'); INSERT INTO baholar (oquvchi_id, fan_id, sana, baho) VALUES (999, 1, '2026-12-01', 5) :: Yo'q o'quvchiga baho qo'yildi: oquvchi_id ga REFERENCES kerak
--- solution
CREATE TABLE sinflar (
  id  INTEGER PRIMARY KEY,
  nom TEXT NOT NULL UNIQUE
);

CREATE TABLE fanlar (
  id  INTEGER PRIMARY KEY,
  nom TEXT NOT NULL UNIQUE
);

CREATE TABLE oquvchilar (
  id        INTEGER PRIMARY KEY,
  ism       TEXT NOT NULL,
  guvohnoma TEXT NOT NULL UNIQUE,
  sinf_id   INTEGER NOT NULL REFERENCES sinflar (id)
);

CREATE TABLE baholar (
  id         INTEGER PRIMARY KEY,
  oquvchi_id INTEGER NOT NULL REFERENCES oquvchilar (id),
  fan_id     INTEGER NOT NULL REFERENCES fanlar (id),
  sana       TEXT NOT NULL,
  baho       INTEGER NOT NULL CHECK (baho BETWEEN 2 AND 5),
  UNIQUE (oquvchi_id, fan_id, sana)
);
--- expected
| guvohnoma | ism | sinf | fan | sana | baho |
| --- | --- | --- | --- | --- | ---: |
| I-01 | Ali | 7-A | Algebra | 2026-12-01 | 5 |
| I-01 | Ali | 7-A | Fizika | 2026-12-01 | 2 |
| I-01 | Ali | 7-A | Algebra | 2026-12-02 | 4 |
| I-02 | Ali | 7-A | Algebra | 2026-12-01 | 3 |
--- hints
- ism dan UNIQUE ni olib tashlang, sinf matni o'rniga sinf_id INTEGER NOT NULL REFERENCES sinflar (id).
- baholar oxirida: UNIQUE (oquvchi_id, fan_id, sana). Oraliq: CHECK (baho BETWEEN 2 AND 5).

--- task
**2-qadam. Tabel.** Baza tayyor. Oxiriga so'rov yozing: har o'quvchi uchun `ism`, `sinf`, `baholar_soni`, `ortacha` (ikki xonagacha). Baho olmaganlar ham chiqsin: soni 0, o'rtachasi NULL. Sinf, keyin ism bo'yicha tartiblang.
--- starter
CREATE TABLE sinflar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);
CREATE TABLE fanlar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);
CREATE TABLE oquvchilar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL, sinf_id INTEGER NOT NULL REFERENCES sinflar (id));
CREATE TABLE baholar (oquvchi_id INTEGER NOT NULL, fan_id INTEGER NOT NULL, sana TEXT NOT NULL, baho INTEGER NOT NULL);
INSERT INTO sinflar VALUES (1, '7-A'), (2, '7-B');
INSERT INTO fanlar VALUES (1, 'Algebra'), (2, 'Fizika'), (3, 'Tarix');
INSERT INTO oquvchilar VALUES (1, 'Ali', 1), (2, 'Guli', 1), (3, 'Nodir', 1), (4, 'Zuhra', 2), (5, 'Bobur', 2);
INSERT INTO baholar VALUES
  (1, 1, '2026-12-01', 5), (1, 1, '2026-12-08', 4), (1, 2, '2026-12-02', 3), (2, 1, '2026-12-01', 5), (2, 2, '2026-12-02', 5), (2, 3, '2026-12-03', 4),
  (4, 1, '2026-12-01', 3), (4, 2, '2026-12-02', 2), (4, 3, '2026-12-03', 4), (5, 1, '2026-12-01', 4), (5, 2, '2026-12-02', 4), (5, 2, '2026-12-09', 5);

SELECT o.ism, COUNT(*) AS baholar_soni
FROM oquvchilar AS o
JOIN baholar AS b ON b.oquvchi_id = o.id
GROUP BY o.ism;
--- checks
tartib
nomlar
kerak left join :: Baho olmaganlar tushib qolmasin: LEFT JOIN
--- solution
CREATE TABLE sinflar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);
CREATE TABLE fanlar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);
CREATE TABLE oquvchilar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL, sinf_id INTEGER NOT NULL REFERENCES sinflar (id));
CREATE TABLE baholar (oquvchi_id INTEGER NOT NULL, fan_id INTEGER NOT NULL, sana TEXT NOT NULL, baho INTEGER NOT NULL);
INSERT INTO sinflar VALUES (1, '7-A'), (2, '7-B');
INSERT INTO fanlar VALUES (1, 'Algebra'), (2, 'Fizika'), (3, 'Tarix');
INSERT INTO oquvchilar VALUES (1, 'Ali', 1), (2, 'Guli', 1), (3, 'Nodir', 1), (4, 'Zuhra', 2), (5, 'Bobur', 2);
INSERT INTO baholar VALUES
  (1, 1, '2026-12-01', 5), (1, 1, '2026-12-08', 4), (1, 2, '2026-12-02', 3), (2, 1, '2026-12-01', 5), (2, 2, '2026-12-02', 5), (2, 3, '2026-12-03', 4),
  (4, 1, '2026-12-01', 3), (4, 2, '2026-12-02', 2), (4, 3, '2026-12-03', 4), (5, 1, '2026-12-01', 4), (5, 2, '2026-12-02', 4), (5, 2, '2026-12-09', 5);

SELECT o.ism, s.nom AS sinf, COUNT(b.baho) AS baholar_soni, ROUND(AVG(b.baho), 2) AS ortacha
FROM oquvchilar AS o
JOIN sinflar AS s ON s.id = o.sinf_id
LEFT JOIN baholar AS b ON b.oquvchi_id = o.id
GROUP BY o.id, o.ism, s.nom
ORDER BY s.nom, o.ism;
--- expected
| ism | sinf | baholar_soni | ortacha |
| --- | --- | ---: | ---: |
| Ali | 7-A | 3 | 4 |
| Guli | 7-A | 3 | 4.67 |
| Nodir | 7-A | 0 | NULL |
| Bobur | 7-B | 3 | 4.33 |
| Zuhra | 7-B | 3 | 3 |
--- hints
- sinflar ga JOIN, baholar ga LEFT JOIN. Guruhda o.id ham bo'lsin.
- COUNT(b.baho) baho olmaganda 0 beradi, COUNT(*) esa 1.

--- task
**3-qadam. Majlis uchun.** Har o'quvchining **eng past** fani: fan bo'yicha o'rtachasi eng kichigi. `ism`, `fan`, `ortacha` (ikki xonagacha). Teng bo'lsa, fan nomi alifboda oldin turgani. Baho olmaganlar kirmaydi. Ism bo'yicha tartiblang.
--- starter
CREATE TABLE fanlar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);
CREATE TABLE oquvchilar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL);
CREATE TABLE baholar (oquvchi_id INTEGER NOT NULL, fan_id INTEGER NOT NULL, sana TEXT NOT NULL, baho INTEGER NOT NULL);
INSERT INTO fanlar VALUES (1, 'Algebra'), (2, 'Fizika'), (3, 'Tarix');
INSERT INTO oquvchilar VALUES (1, 'Ali'), (2, 'Guli'), (3, 'Nodir'), (4, 'Zuhra'), (5, 'Bobur');
INSERT INTO baholar VALUES
  (1, 1, '2026-12-01', 5), (1, 1, '2026-12-08', 4), (1, 2, '2026-12-02', 3), (2, 1, '2026-12-01', 5), (2, 2, '2026-12-02', 5), (2, 3, '2026-12-03', 5),
  (4, 1, '2026-12-01', 3), (4, 2, '2026-12-02', 2), (4, 3, '2026-12-03', 4), (5, 1, '2026-12-01', 4), (5, 2, '2026-12-02', 4), (5, 2, '2026-12-09', 5);

SELECT o.ism, f.nom AS fan, MIN(b.baho) AS ortacha
FROM baholar AS b
JOIN oquvchilar AS o ON o.id = b.oquvchi_id
JOIN fanlar AS f ON f.id = b.fan_id
GROUP BY o.id, o.ism, f.nom
ORDER BY o.ism;
--- checks
tartib
nomlar
kerak row_number|rank|\bmin\b.*over|min\( :: Har o'quvchi uchun fanlarni raqamlang
--- solution
CREATE TABLE fanlar (id INTEGER PRIMARY KEY, nom TEXT NOT NULL UNIQUE);
CREATE TABLE oquvchilar (id INTEGER PRIMARY KEY, ism TEXT NOT NULL);
CREATE TABLE baholar (oquvchi_id INTEGER NOT NULL, fan_id INTEGER NOT NULL, sana TEXT NOT NULL, baho INTEGER NOT NULL);
INSERT INTO fanlar VALUES (1, 'Algebra'), (2, 'Fizika'), (3, 'Tarix');
INSERT INTO oquvchilar VALUES (1, 'Ali'), (2, 'Guli'), (3, 'Nodir'), (4, 'Zuhra'), (5, 'Bobur');
INSERT INTO baholar VALUES
  (1, 1, '2026-12-01', 5), (1, 1, '2026-12-08', 4), (1, 2, '2026-12-02', 3), (2, 1, '2026-12-01', 5), (2, 2, '2026-12-02', 5), (2, 3, '2026-12-03', 5),
  (4, 1, '2026-12-01', 3), (4, 2, '2026-12-02', 2), (4, 3, '2026-12-03', 4), (5, 1, '2026-12-01', 4), (5, 2, '2026-12-02', 4), (5, 2, '2026-12-09', 5);

WITH fanlar_boyicha AS (
  SELECT o.ism, f.nom AS fan, AVG(b.baho) AS ortacha,
    ROW_NUMBER() OVER (PARTITION BY o.id ORDER BY AVG(b.baho), f.nom) AS orin
  FROM baholar AS b
  JOIN oquvchilar AS o ON o.id = b.oquvchi_id
  JOIN fanlar AS f ON f.id = b.fan_id
  GROUP BY o.id, o.ism, f.id, f.nom
)
SELECT ism, fan, ROUND(ortacha, 2) AS ortacha
FROM fanlar_boyicha
WHERE orin = 1
ORDER BY ism;
--- expected
| ism | fan | ortacha |
| --- | --- | ---: |
| Ali | Fizika | 3 |
| Bobur | Algebra | 4 |
| Guli | Algebra | 5 |
| Zuhra | Fizika | 2 |
--- hints
- Avval o'quvchi va fan bo'yicha AVG(baho) ni toping, WITH ichida.
- ROW_NUMBER() OVER (PARTITION BY o.id ORDER BY AVG(b.baho), f.nom), keyin orin = 1.
