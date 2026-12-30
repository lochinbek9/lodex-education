## ichki-sorov

`WHERE narx > (SELECT ...)` dagi ichki so'rov nima qaytarishi kerak?
+ Bitta qator va bitta ustun
- Bitta ustun va istalgancha qator
- Istalgancha ustun va bitta qator
- Tashqi jadvaldagi bilan teng sonli qator
> Solishtirish bitta qiymat bilan bo'ladi. Ro'yxat uchun `IN` ishlatiladi.

## ichki-sorov

Mijozlar **o'rtacha jami** qancha xarid qilganini qanday topasiz?
+ `FROM` dagi ichki so'rovda yig'ib, tashqarida `AVG`
- `SELECT AVG(SUM(summa)) FROM buyurtmalar`
- `SELECT AVG(summa) FROM buyurtmalar`
- `SELECT SUM(summa) / COUNT(*) FROM buyurtmalar`
> Yig'uvchi ichida yig'uvchi yozilmaydi. Oxirgi ikkisi o'rtacha **buyurtmani** beradi, mijozni emas.

## exists

Ro'yxatda NULL bor. So'rov nechta qator topadi?

```sql
WITH t(x) AS (VALUES (1), (2), (3))
SELECT COUNT(*) FROM t WHERE x NOT IN (SELECT 1 UNION ALL SELECT NULL);
```
+ 0
- 1
- 2
- 3
> «Noma'lumga teng emasmi?» degan savolga javob ham noma'lum. Shuning uchun inkorda `NOT EXISTS`.

## exists

`EXISTS` ichidagi so'rovda tashqi jadvalga bog'lash sharti unutildi. Nima bo'ladi?
+ Hamma qator chiqadi yoki hech biri chiqmaydi
- Baza ichki so'rovni topa olmay, sintaksis xatosini beradi
- Faqat birinchi qator chiqadi
- Natija to'g'ri, lekin sekinroq bo'ladi
> Savol har qator uchun bir xil bo'lib qoladi: «bazada umuman bormi?»

## with

`WITH jami AS (...)` dagi `jami` qancha yashaydi?
+ Shu so'rov tugaguncha
- Brauzer yoki dastur yopilguncha
- `DROP TABLE` yozilguncha
- Keyingi `COMMIT` gacha
> CTE bazada saqlanmaydi. Doimiy nom kerak bo'lsa, `VIEW` yaratiladi.

## with

Birinchi bosqichda `SUM(summa) AS jami` hisoblandi. Ikkinchi bosqichda uni qanday saralaysiz?
+ `WHERE jami > 300000`
- `HAVING SUM(jami) > 300000`
- `WHERE SUM(summa) > 300000`
- `GROUP BY jami > 300000`
> Keyingi bosqich uchun `jami` — tayyor, oddiy ustun.

## rekursiv

So'rov nechanchi songacha boradi?

```sql
WITH RECURSIVE s(n) AS (
  SELECT 1 UNION ALL SELECT n * 2 FROM s WHERE n < 10
)
SELECT MAX(n) FROM s;
```
+ 16
- 10
- 8
- 20
> Shart **kiruvchi** qatorga qaraydi: 8 < 10 rost, undan 16 yasaladi. 16 dan esa yangi qator chiqmaydi.

## rekursiv

Kunlik grafikda sotuv bo'lmagan kunlar ham nol bilan chiqishi kerak. Yo'li qaysi?
+ Sanalar ro'yxatini tuzib, unga sotuvni `LEFT JOIN` qilish
- `GROUP BY sana` qilingan so'rovga `COALESCE(SUM(summa), 0)` qo'shish
- `HAVING COUNT(*) >= 0` shartini yozish
- `ORDER BY sana` ni `GROUP BY` dan oldin yozish
> Bazada yo'q kunning qatori ham, guruhi ham yo'q. Avval kunning o'zi paydo bo'lishi kerak.

## reyting

Ballar: 90, 85, 85, 70. `RANK` va `DENSE_RANK` 70 ga nechanchi o'rinni beradi?
+ `RANK` 4, `DENSE_RANK` 3
- `RANK` 3, `DENSE_RANK` 4
- Ikkalasi ham 4
- Ikkalasi ham 3
> `RANK` tenglardan keyin o'rin tashlab ketadi, `DENSE_RANK` tashlamaydi.

## reyting

Har turkumning eng qimmat uchtasi kerak. To'g'ri yo'l qaysi?
+ `PARTITION BY` bilan raqamlab, keyingi bosqichda saralash
- `ORDER BY turkum, narx DESC LIMIT 3`
- `GROUP BY turkum HAVING COUNT(*) <= 3`
- `WHERE ROW_NUMBER() OVER (PARTITION BY turkum) <= 3`
> `LIMIT` butun natijadan kesadi, oynali funksiyani esa `WHERE` da yozib bo'lmaydi.

## lag-lead

Oktabrda 200, noyabrda 250 ming sotildi. O'sish necha foiz?
+ 25%
- 20%
- 50%
- 125%
> (250 − 200) / 200. Eski qiymatga bo'linadi: 250 ga bo'linsa, 20% chiqadi va bu xato.

## lag-lead

Mijozning oldingi buyurtmasi kerak, lekin `LAG(sana) OVER (ORDER BY sana)` begona sanani qaytaryapti. Nima yetishmaydi?
+ `PARTITION BY mijoz_id`
- `GROUP BY mijoz_id`
- `ORDER BY` da `DESC`
- `LAG` ning ikkinchi qiymati
> Bo'linmasa, oyna hamma mijozlarning buyurtmalarini bitta qatorga tizadi.

## osuvchi-yigindi

`SUM(x) OVER ()` va `SUM(x) OVER (ORDER BY sana)` farqi nimada?
+ Birinchisi umumiy yig'indi, ikkinchisi shu yergacha yig'ilgani
- Birinchisi xato beradi, qavs bo'sh bo'lmasligi kerak
- Farqi yo'q, ikkinchisi natijani tartiblab beradi, xolos
- Birinchisi qatorlarni bittaga siqadi, ikkinchisi siqmaydi
> `ORDER BY` oynani joriy qatorda to'xtatadi. Ikkalasi ham qatorlarni siqmaydi.

## osuvchi-yigindi

Bir kunda ikki buyurtma bor va ikkalasida yig'ilgan summa bir xil chiqyapti. Qanday tuzatiladi?
+ `OVER (ORDER BY sana, id)`
- `OVER (PARTITION BY sana)`
- `SUM(DISTINCT summa) OVER (ORDER BY sana)`
- `GROUP BY sana, id`
> Teng qiymatlar bitta qadamda qo'shiladi. Noyob ustun yoki `ROWS` ularni ajratadi.
