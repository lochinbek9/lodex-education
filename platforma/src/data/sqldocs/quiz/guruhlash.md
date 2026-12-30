## aggregat

Jadvalda 12 qator, 4 tasida `telefon` NULL. `COUNT(*)` va `COUNT(telefon)` nima beradi?
+ 12 va 8
- 12 va 12
- 8 va 8
- 12 va 4
> `COUNT(*)` qatorlarni, `COUNT(ustun)` esa NULL bo'lmagan qiymatlarni sanaydi.

## aggregat

Shartga mos birorta qator yo'q. `SUM(summa)` nima qaytaradi?
+ `NULL`
- `0`
- Hech qanday qator chiqmaydi
- Xato xabarini
> `COUNT` nol beradi, `SUM` esa NULL. Nol kerak bo'lsa: `COALESCE(SUM(summa), 0)`.

## aggregat

Bahosi bor uch talaba: 5, 4, 3. To'rtinchisining bahosi NULL. `AVG(baho)` nechaga teng?
+ 4
- 3
- NULL
- 12
> `AVG` NULL'ni tashlab ketadi: 12 / 3 = 4. NULL nol deb olinsa, 12 / 4 = 3 bo'lardi: `AVG(COALESCE(baho, 0))`.

## distinct

`SELECT DISTINCT shahar, ism FROM mijozlar` nimani takrorsiz qiladi?
+ `shahar` va `ism` juftligini
- Faqat `shahar` ustunini
- Har bir ustunni alohida-alohida
- Faqat oxirgi yozilgan ustunni
> `DISTINCT` butun qatorga tegishli. Bir shahar har xil ismlar bilan bir necha marta chiqadi.

## distinct

«Nechta **odam** buyurtma bergan?» degan savolga qaysi hisob javob beradi?
+ `COUNT(DISTINCT mijoz_id)`
- `COUNT(mijoz_id)`
- `COUNT(*)`
- `SUM(mijoz_id)`
> Bir mijoz bir necha buyurtma beradi. `COUNT(*)` va `COUNT(mijoz_id)` buyurtmalarni sanaydi.

## group-by

PostgreSQL'da bu so'rov nega xato beradi?

```sql
SELECT turkum, nom, COUNT(*)
FROM mahsulotlar
GROUP BY turkum;
```
+ `nom` guruh ustuni ham emas, yig'uvchi ichida ham emas
- `COUNT(*)` faqat `WHERE` bilan birga ishlaydi
- `GROUP BY` dan keyin `ORDER BY` majburiy
- `turkum` matn, matn bo'yicha guruhlab bo'lmaydi
> Bitta turkumda ko'p nom bor, natijada esa bitta katak. SQLite tasodifiy nomni oladi va indamaydi.

## group-by

`GROUP BY oy, tolov` natijasida bitta qator nimani bildiradi?
+ Bir oydagi bitta to'lov turini
- Bitta buyurtmani
- Butun oyni, to'lov turidan qat'i nazar
- Bitta to'lov turini, oydan qat'i nazar
> Har xil **juftlik** alohida guruh bo'ladi.

## having

«Jami xaridi bir milliondan ko'p mijozlar» sharti qayerga yoziladi?
+ `HAVING SUM(summa) > 1000000`
- `WHERE SUM(summa) > 1000000`
- `WHERE summa > 1000000`
- `ORDER BY SUM(summa) > 1000000`
> Yig'indi guruhlashdan keyin ma'lum bo'ladi. `WHERE summa > 1000000` esa har bir buyurtmani alohida tekshiradi.

## having

Bir xil telefon ikki marta kiritilgan bo'lsa, uni qaysi so'rov topadi?
+ `GROUP BY telefon HAVING COUNT(*) > 1`
- `WHERE telefon = telefon`
- `SELECT DISTINCT telefon`
- `GROUP BY id HAVING COUNT(*) > 1`
> Noyob bo'lishi kerak bo'lgan ustun bo'yicha guruhlab, bittadan ko'plarini qoldirasiz. `id` bo'yicha har guruhda doim bitta qator bo'ladi.

## case

`narx` = 5000. Natija nima?

```sql
SELECT CASE WHEN 5000 < 100000 THEN 'o''rtacha' WHEN 5000 < 20000 THEN 'arzon' ELSE 'qimmat' END;
```
+ `o'rtacha`
- `arzon`
- `qimmat`
- `NULL`
> Birinchi rost shart olinadi, keyingilari tekshirilmaydi. Torroq shart (`< 20000`) birinchi tursin.

## case

`COUNT(CASE WHEN holat = 'bekor' THEN 1 ELSE 0 END)` nega noto'g'ri?
+ `COUNT` nolni ham sanaydi
- `CASE` ni `COUNT` ichiga yozib bo'lmaydi
- `THEN` dan keyin faqat matn turishi mumkin
- `bekor` so'zi ikkitalik qo'shtirnoqda bo'lishi kerak
> `COUNT` faqat NULL'ni tashlaydi. `ELSE` ni olib tashlang yoki `SUM` ishlating.

## bajarilish-tartibi

Bo'laklar qaysi tartibda **bajariladi**?
+ `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`
- `SELECT`, `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`
- `FROM`, `SELECT`, `WHERE`, `GROUP BY`, `HAVING`, `ORDER BY`
- `FROM`, `GROUP BY`, `HAVING`, `WHERE`, `SELECT`, `ORDER BY`
> `SELECT` birinchi yoziladi, lekin guruhlashdan keyin bajariladi. Shuning uchun taxallusni `ORDER BY` ko'radi, `WHERE` ko'rmaydi.

## bajarilish-tartibi

`SELECT SUM(summa) FROM buyurtmalar LIMIT 5` nimani beradi?
+ Hamma buyurtmalar yig'indisini
- Birinchi beshta buyurtma yig'indisini
- Eng katta beshta buyurtma yig'indisini
- Beshta qatorda beshta alohida yig'indini
> `LIMIT` eng oxirida ishlaydi: u paytda natijada bitta qator qolgan. Beshtasini yig'ish uchun avval ichki so'rovda `LIMIT` qo'ying.
