Har bir dasturchi va tahlilchining xotirasida bitta voqea bor: `WHERE` esdan chiqqan, Enter bosilgan, 40 ming mijozning telefoni bir xil bo'lib qolgan. `UPDATE` va `DELETE` da «bekor qilish» tugmasi yo'q. Shuning uchun bu mavzuda buyruqdan ko'ra **tartib** muhimroq.

## UPDATE

```sql run rows=1
UPDATE mijozlar
SET telefon = '+998 90 000-00-02', shahar = 'Toshkent'
WHERE id = 2;

SELECT * FROM mijozlar WHERE id = 2;
```

Bir necha ustun vergul bilan. `SET telefon = ... AND shahar = ...` deb yozish — ayyor xato: baza buni **mantiqiy ifoda** deb o'qiydi va telefonga `0` yozib qo'yadi, xabar bermaydi.

Eski qiymatga tayanish mumkin:

```sql run rows=4
UPDATE mahsulotlar
SET narx = narx * 110 / 100
WHERE turkum = 'Kitob';

SELECT nom, narx FROM mahsulotlar WHERE turkum = 'Kitob';
```

## WHERE unutilsa

```sql run rows=12 note
UPDATE mijozlar SET shahar = 'Toshkent';

SELECT ism, shahar FROM mijozlar;
```

12 ta qator o'zgardi. Bu sahifada baza tiklanadi. Haqiqiy ishda esa zaxira nusxadan qidirishga to'g'ri keladi.

## Xavfsiz tartib

1. Avval **`SELECT`** yozing, xuddi shu `WHERE` bilan. Qatorlar aynan kerakligimi?
2. Sonini eslab qoling: `COUNT(*)`.
3. `SELECT ... FROM` ni `UPDATE ... SET` ga almashtiring. `WHERE` ga **tegmang**.
4. «N ta qator o'zgardi» xabarini o'sha son bilan solishtiring.
5. Muhim bazada hammasini [tranzaksiya](/sql/tranzaksiya) ichida qiling: son mos kelmasa, `ROLLBACK`.

```sql run rows=2
SELECT id, nom, qoldiq, chegirma
FROM mahsulotlar
WHERE qoldiq = 0;
```

```sql run rows=2
UPDATE mahsulotlar
SET chegirma = NULL
WHERE qoldiq = 0;

SELECT id, nom, qoldiq, chegirma FROM mahsulotlar WHERE qoldiq = 0;
```

Yana bir odat: `WHERE` ni **birinchi** yozing, keyin tepasini to'ldiring. Yarim yozilgan so'rov tasodifan ishga tushib ketsa ham zarar qilmaydi.

## Boshqa jadval bo'yicha

«Dekabrda sotilgan mahsulotlarga 5% chegirma». Qaysi mahsulotligini boshqa jadval biladi, ichki so'rov kerak:

```sql run
UPDATE mahsulotlar
SET chegirma = 5
WHERE id IN (
  SELECT q.mahsulot_id
  FROM buyurtma_qatorlari AS q
  JOIN buyurtmalar AS b ON b.id = q.buyurtma_id
  WHERE b.sana >= '2026-12-01'
);

SELECT nom, chegirma FROM mahsulotlar WHERE chegirma = 5;
```

**Qiymatning o'zi** boshqa jadvaldan kelsa, bog'langan ichki so'rov `SET` ichiga yoziladi:

```sql
UPDATE buyurtmalar
SET summa = (
  SELECT SUM(q.soni * q.narx)
  FROM buyurtma_qatorlari AS q
  WHERE q.buyurtma_id = buyurtmalar.id
);
```

Mos qator topilmasa, NULL yoziladi: `WHERE` bilan chegaralang. PostgreSQL va SQLite'da `UPDATE ... SET ... FROM boshqa_jadval WHERE ...` ko'rinishi ham bor.

## DELETE

```sql run rows=1
DELETE FROM mahsulotlar WHERE id = 11;

SELECT COUNT(*) AS qoldi FROM mahsulotlar;
```

`DELETE` **butun qatorni** o'chiradi. Bitta katakni tozalash uchun `UPDATE ... SET ustun = NULL`.

Boshqa jadval ishora qilayotgan qator o'chmaydi:

```sql run error
DELETE FROM mijozlar WHERE id = 1;
```

Azizaning buyurtmalari bor. Baza «yetim» buyurtma qolishiga yo'l qo'ymadi. Avval bog'langan qatorlar o'chiriladi yoki jadval `ON DELETE CASCADE` bilan yaratiladi: unda bolalari ham **o'zi** o'chadi. Qulay va xavfli.

## O'chirmasdan o'chirish

Haqiqiy tizimlarda mijoz yoki buyurtma ko'pincha umuman o'chirilmaydi, **belgilanadi**: `ochirilgan_sana` ustuni to'ldiriladi va so'rovlar `WHERE ochirilgan_sana IS NULL` bilan ishlaydi. Tarix saqlanadi, xatoni qaytarish oson. Buyurtmalarimizdagi `bekor` holati ham shuning bir ko'rinishi.

Shaxsiy ma'lumotda esa aksincha: odam o'chirishni so'rasa, qonun haqiqatan o'chirishni talab qilishi mumkin.

`TRUNCATE jadval` hamma qatorni bir zumda tozalaydi (PostgreSQL, MySQL). `DROP TABLE` esa jadvalning **o'zini** yo'q qiladi.

## Xulosa

- Avval `SELECT`, keyin o'sha `WHERE` bilan `UPDATE` yoki `DELETE`.
- `SET` da ustunlar **vergul** bilan, `AND` bilan emas.
- O'zgargan qatorlar sonini kutilgan son bilan solishtiring.
- Tarix kerak bo'lsa, o'chirmang, belgilang.

--- task
`Texnika` turkumidagi, omborda **bor** mahsulotlarning narxini **10 000 so'mga** oshiring. Boshqa mahsulotlarga tegmang.
--- starter
UPDATE mahsulotlar
SET narx = 10000
WHERE turkum = 'Texnika';
--- checks
keyin SELECT id, nom, narx, qoldiq FROM mahsulotlar WHERE turkum = 'Texnika' OR narx >= 185000 ORDER BY id
--- solution
UPDATE mahsulotlar
SET narx = narx + 10000
WHERE turkum = 'Texnika' AND qoldiq > 0;
--- expected
| id | nom | narx | qoldiq |
| ---: | --- | ---: | ---: |
| 10 | Maktab sumkasi | 185000 | 12 |
| 11 | Noutbuk sumkasi | 240000 | 5 |
| 12 | Kalkulyator | 78000 | 18 |
| 13 | Stol chirog'i | 140000 | 7 |
| 14 | Quloqchin | 150000 | 0 |
| 15 | USB fleshka, 64 GB | 100000 | 22 |
--- hints
- SET narx = 10000 hammasini bir xil qiladi. Eski qiymatga qo'shing: narx + 10000.
- Omborda borligi: AND qoldiq > 0.

--- task
**Hech qachon buyurtma bermagan** va **telefoni yo'q** mijozlarni o'chiring. Ular bilan bog'lanib bo'lmaydi. Avval `SELECT` bilan kim ekanini ko'rib oling.
--- starter
DELETE FROM mijozlar
WHERE telefon IS NULL;
--- checks
keyin SELECT id, ism, telefon FROM mijozlar ORDER BY id
--- solution
DELETE FROM mijozlar
WHERE telefon IS NULL
  AND NOT EXISTS (
    SELECT 1 FROM buyurtmalar WHERE buyurtmalar.mijoz_id = mijozlar.id
  );
--- expected
| id | ism | telefon |
| ---: | --- | --- |
| 1 | Aziza Karimova | +998 90 000-00-01 |
| 2 | Bekzod Aliyev | NULL |
| 3 | Dilnoza Rahimova | +998 91 000-00-03 |
| 4 | Eldor Yusupov | +998 93 000-00-04 |
| 5 | Feruza Aliyeva | NULL |
| 6 | G'ayrat Toshmatov | +998 90 000-00-06 |
| 7 | Hilola Nazarova | +998 94 000-00-07 |
| 8 | Ibrohim Sodiqov | +998 97 000-00-08 |
| 9 | Jamila Umarova | +998 90 000-00-09 |
| 10 | Kamol Ergashev | NULL |
| 11 | Laylo Karimova | +998 99 000-00-11 |
--- hints
- Faqat telefon bo'yicha o'chirsangiz, buyurtmasi borlar ham tushadi va tashqi kalit xatosi chiqadi.
- AND NOT EXISTS (SELECT 1 FROM buyurtmalar WHERE buyurtmalar.mijoz_id = mijozlar.id).
