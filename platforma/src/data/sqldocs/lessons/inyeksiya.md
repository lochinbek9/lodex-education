Saytdagi qidiruv oynasiga kimdir mahsulot nomi o'rniga SQL bo'lagini yozdi va hamma mijozning telefonini ko'rdi. Bu **SQL inyeksiya**: 25 yildan beri ma'lum, tuzatish oson, lekin hali ham eng ko'p uchraydigan zaifliklardan biri. Bu yerda uni o'z kodingizni himoya qilish uchun o'rganamiz. Birovning tizimida ruxsatsiz sinash — jinoyat.

## Qanday sodir bo'ladi

Dastur so'rovni matnlarni **ulab** yasaydi:

```python
sql = "SELECT id, ism FROM mijozlar WHERE telefon = '" + telefon + "'"
```

Odatdagi foydalanuvchi raqam yozadi va hammasi yaxshi. Boshqasi esa `' OR '1'='1` deb yozadi. Bazaga mana bu boradi:

```sql run rows=12
SELECT id, ism FROM mijozlar WHERE telefon = '' OR '1'='1';
```

Qo'shtirnoq matnni yopdi, qolgani **buyruqqa** aylandi. `'1'='1'` doim rost: hamma mijoz chiqdi. Kirish oynasida bu parolsiz kirish degani.

Yomonroq variant boshqa jadvalni qo'shadi:

```sql run
SELECT nom, narx FROM mahsulotlar WHERE nom = '' UNION ALL SELECT ism, maosh FROM xodimlar --';
```

Mahsulot qidiruvidan xodimlar maoshi chiqdi. `--` qolgan qismni izohga aylantirib, sintaksis xatosini yashirdi.

Sabab bitta: **ma'lumot va buyruq bitta matnga aralashgan**. Baza qaysi biri foydalanuvchidan kelganini bilmaydi.

## Yechim: parametr

```python
db.execute("SELECT id, ism FROM mijozlar WHERE telefon = ?", (telefon,))
```

So'rov va qiymat bazaga **alohida** boradi. Baza avval so'rovni tushunib oladi, keyin `?` o'rniga qiymatni qo'yadi. Qiymat ichida nima yozilgan bo'lmasin, u matnligicha qoladi:

```sql run rows=0
SELECT id, ism FROM mijozlar WHERE telefon = ''' OR ''1''=''1';
```

Bunday telefonli mijoz yo'q, natija bo'sh. Hujum oddiy qidiruvga aylandi.

| Til | Yozuv |
| --- | --- |
| Python, sqlite3 | `execute("... = ?", (x,))` |
| Python, psycopg | `execute("... = %s", (x,))` |
| Node.js, pg | `query('... = $1', [x])` |
| PHP, PDO | `prepare('... = :x')`, keyin `execute(['x' => $x])` |
| Java | `PreparedStatement` |

Python'da xavfli va xavfsiz yozuv bir-biriga juda o'xshaydi: `execute(f"... = '{x}'")` — teshik, `execute("... = %s" % x)` ham teshik, `execute("... = %s", (x,))` — xavfsiz. Farqi: qiymat **ikkinchi argument** bo'lib boradi.

Yon foydasi: `O'ktam` degan ismli mijoz ham endi so'rovni sindirmaydi.

## Nega qo'lda tozalash yetmaydi

«Bittalik qo'shtirnoqni ikkilantirib qo'yaman» degan yechim son kutilgan joyda yordam bermaydi: `WHERE id = ` dan keyin `0 OR 1=1` kelsa, unda qo'shtirnoq umuman yo'q. Taqiqlangan so'zlar ro'yxati ham aylanib o'tiladi va halol foydalanuvchini to'sadi. Parametr hammasini bir yo'la yopadi.

## Parametr bo'la olmaydigan joy

Jadval va ustun nomi, `ASC` va `DESC` parametr bilan berilmaydi: ular qiymat emas. Foydalanuvchi tartiblash ustunini tanlasa, matnni so'rovga qo'ymang, **oq ro'yxatdan** o'tkazing:

```python
USTUNLAR = {"narx": "narx", "nom": "nom"}
ustun = USTUNLAR.get(tanlov, "nom")   # ro'yxatda yo'q bo'lsa, sukut
sql = f"SELECT nom, narx FROM mahsulotlar ORDER BY {ustun}"
```

So'rovga faqat **sizning** ro'yxatingizdagi matn tushadi.

## LIKE'dagi maxsus belgilar

Parametr inyeksiyani to'xtatadi, lekin `%` va `_` `LIKE` ichida o'z kuchini saqlaydi. Mijoz `100%` deb qidirsa:

```sql run rows=2
WITH mollar(nom) AS (VALUES ('Sharbat 100%'), ('Sharbat 100 ml'), ('Sut'))
SELECT nom FROM mollar WHERE nom LIKE '%100%%';
```

Ikkalasi ham chiqdi. `ESCAPE` belgini oddiy harfga aylantiradi:

```sql run rows=1
WITH mollar(nom) AS (VALUES ('Sharbat 100%'), ('Sharbat 100 ml'), ('Sut'))
SELECT nom FROM mollar WHERE nom LIKE '%100\%%' ESCAPE '\';
```

## Zararni kamaytirish

Bitta teshik qolib ketsa ham, oqibati kichik bo'lsin:

- **Kam huquq.** Sayt bazaga admin bo'lib ulanmasin. Unga kerakli jadvallarda `SELECT`, `INSERT`, `UPDATE` yetadi, `DROP` kerak emas.
- **Xatoni ko'rsatmang.** Foydalanuvchiga «Xatolik yuz berdi», to'liq matn jurnalga. SQL xatosi hujumchiga jadval nomlarini aytib beradi.
- **Parol xeshlangan** bo'lsin: Argon2 yoki bcrypt. Jadval o'g'irlansa ham parollar ochilmaydi.
- **ORM** (SQLAlchemy, Django, Prisma) parametrni o'zi qo'yadi. Lekin `raw()` va `text()` ichida matn ulasangiz, teshik qaytadi.

Kod ko'rib chiqayotganda bitta belgi yetadi: SQL yozilgan qatorda `+`, `f"` yoki `${}` bo'lsa, to'xtab tekshiring.

## Xulosa

- Inyeksiya — ma'lumotning buyruqqa aylanishi.
- Har qiymat parametr bilan, istisnosiz.
- Ustun nomi va tartib — oq ro'yxatdan.
- Kam huquq va yashirin xato matni zararni kamaytiradi.

--- task
Qidiruv oynasi. Foydalanuvchi yozgan matn `kirish` da turibdi (haqiqiy dasturda bu parametr bo'lardi). Boshlang'ich so'rov undagi `%` va `_` ni maxsus belgi deb tushunadi. Mahsulot nomida shu matn **aynan** uchraydiganlarini chiqaring: `nom`. Alifbo tartibida.
--- starter
WITH kirish(matn) AS (VALUES ('70%')),
mollar(nom) AS (VALUES ('Shokolad 70%'), ('Shokolad 700 g'), ('Sovun 70 g'), ('Kakao 70%, 200 g'), ('Choy'))
SELECT m.nom
FROM mollar AS m, kirish AS k
WHERE m.nom LIKE '%' || k.matn || '%'
ORDER BY m.nom;
--- checks
tartib
kerak instr|escape|replace :: Matnni INSTR bilan qidiring yoki LIKE ga ESCAPE qo'shing
--- solution
WITH kirish(matn) AS (VALUES ('70%')),
mollar(nom) AS (VALUES ('Shokolad 70%'), ('Shokolad 700 g'), ('Sovun 70 g'), ('Kakao 70%, 200 g'), ('Choy'))
SELECT m.nom
FROM mollar AS m, kirish AS k
WHERE INSTR(m.nom, k.matn) > 0
ORDER BY m.nom;
--- expected
| nom |
| --- |
| Kakao 70%, 200 g |
| Shokolad 70% |
--- hints
- INSTR(matn, qism) qism necha-belgidan boshlanishini aytadi, topilmasa 0. Unda % oddiy belgi.
- WHERE INSTR(m.nom, k.matn) > 0.

--- task
Tartiblash ustunini foydalanuvchi tanlaydi: `tanlov` da `narx`, `qoldiq` yoki boshqa narsa. So'rovga matn ulamasdan, **oq ro'yxat** bilan yeching: `narx` bo'lsa narx bo'yicha, `qoldiq` bo'lsa qoldiq bo'yicha, boshqa har qanday matnda `id` bo'yicha tartiblansin. Ustunlar: `id`, `nom`, `narx`, `qoldiq`. Hozir tanlov — `qoldiq`. Teng bo'lsa `id` bo'yicha.
--- starter
WITH tanlov(ustun) AS (VALUES ('qoldiq'))
SELECT p.id, p.nom, p.narx, p.qoldiq
FROM mahsulotlar AS p, tanlov AS t
ORDER BY t.ustun;
--- checks
tartib
kerak order by.*\bcase\b :: ORDER BY da CASE bilan oq ro'yxat tuzing
--- solution
WITH tanlov(ustun) AS (VALUES ('qoldiq'))
SELECT p.id, p.nom, p.narx, p.qoldiq
FROM mahsulotlar AS p, tanlov AS t
ORDER BY
  CASE t.ustun
    WHEN 'narx' THEN p.narx
    WHEN 'qoldiq' THEN p.qoldiq
  END,
  p.id;
--- expected
| id | nom | narx | qoldiq |
| ---: | --- | ---: | ---: |
| 5 | Chizg'ich, 30 sm | 5000 | 0 |
| 14 | Quloqchin | 150000 | 0 |
| 11 | Noutbuk sumkasi | 240000 | 5 |
| 13 | Stol chirog'i | 130000 | 7 |
| 9 | Ingliz tili lug'ati | 72000 | 8 |
| 10 | Maktab sumkasi | 185000 | 12 |
| 6 | Python darsligi | 95000 | 14 |
| 12 | Kalkulyator | 68000 | 18 |
| 15 | USB fleshka, 64 GB | 90000 | 22 |
| 7 | O'tkan kunlar | 48000 | 25 |
| 8 | Kichkina shahzoda | 36000 | 30 |
| 4 | Rangli qalam, 12 ta | 24000 | 45 |
| 2 | Daftar, 96 varaq | 11000 | 80 |
| 1 | Daftar, 48 varaq | 6000 | 120 |
| 3 | Ruchka, ko'k | 3500 | 300 |
--- hints
- ORDER BY t.ustun hamma qatorda bir xil matn bo'yicha tartiblaydi, ya'ni hech narsa qilmaydi.
- ORDER BY CASE t.ustun WHEN 'narx' THEN p.narx WHEN 'qoldiq' THEN p.qoldiq END, p.id.
