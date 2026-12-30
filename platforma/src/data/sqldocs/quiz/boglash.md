## boglanish-turlari

Talaba ko'p kursga yoziladi, kursda ko'p talaba bor. Bu qanday saqlanadi?
+ Uchinchi jadvalda: `talaba_id`, `kurs_id`
- `talabalar` da `kurs_id` ustuni bilan
- `kurslar` da `talaba_id` ustuni bilan
- `talabalar` da vergul bilan yozilgan kurslar ro'yxatida
> Ko'pga-ko'p bog'lanish o'rtadagi jadval bilan saqlanadi. Vergulli ro'yxatni na saralab, na bog'lab bo'ladi.

## boglanish-turlari

20 mijoz va ularning 100 ta buyurtmasi bor. `ON` yozilmay `JOIN` qilinsa, SQLite'da nechta qator chiqadi?
+ 2000
- 100
- 120
- 20
> Shartsiz bog'lash hamma juftliklarni beradi: 20 × 100. PostgreSQL bunday yozuvga xato beradi.

## inner-join

`mijozlar JOIN buyurtmalar` natijasida buyurtma bermagan mijozlar nima bo'ladi?
+ Natijaga tushmaydi
- NULL bilan to'ldirilib chiqadi
- Nol summa bilan chiqadi
- So'rov xato bilan to'xtaydi
> `INNER JOIN` faqat jufti bor qatorlarni qoldiradi va tushib qolganlar haqida xabar bermaydi.

## inner-join

Mijozlar bo'yicha hisobotda nega `GROUP BY m.id, m.ism` yoziladi, faqat `m.ism` emas?
+ Bir xil ismli ikki odam bitta guruhga qo'shilib ketmasin uchun
- `id` bo'lmasa, `SUM` umuman hisoblanmaydi
- Natija mijoz raqami bo'yicha o'sish tartibida chiqishi uchun
- `JOIN` dan keyin ism ustuni yo'qoladi
> Ism takrorlanishi mumkin, `id` esa yo'q.

## left-join

«Hamma mijozlar va dekabrdagi buyurtmalari» kerak. Dekabr sharti qayerga yoziladi?
+ `ON` ga, bog'lash shartining yoniga
- `WHERE` ga, chunki bu saralash
- `HAVING` ga, chunki u oxirida
- Farqi yo'q, ikkala joyda ham natija doim bir xil
> `WHERE` da yozilsa, dekabrda buyurtmasi yo'q mijozning NULL sanasi shartdan o'tmaydi va `LEFT JOIN` `INNER JOIN` ga aylanadi.

## left-join

Buyurtmasi yo'q mijozga ham 0 chiqishi uchun `LEFT JOIN` dan keyin qaysi sanoq to'g'ri?
+ `COUNT(b.id)`
- `COUNT(*)`
- `COUNT(m.id)`
- `COUNT(1)`
> Bunday mijozda bitta qator bor, lekin `b.id` NULL. `COUNT(*)` va `COUNT(m.id)` uni 1 deb sanaydi.

## kop-jadval

Buyurtmalarga avval `mijozlar`, keyin `buyurtma_qatorlari` ulandi. Qatorlar soni qaysi qadamda o'zgarishi kutiladi?
+ Ikkinchisida: buyurtmada bir necha mahsulot bo'ladi
- Birinchisida: mijozda bir necha buyurtma bo'ladi
- Ikkalasida ham teng miqdorda ko'payadi
- Hech qaysisida, `JOIN` faqat yangi ustun qo'shadi, qator emas
> Buyurtmaning mijozi bitta, dona o'zgarmaydi. Qatorlari esa ko'p.

## self-join

Xodimlar va boshliqlari ro'yxatida direktor chiqmadi. Sababi nima?
+ Uning `boshliq_id` si NULL, `INNER JOIN` esa juftsizni tashlaydi
- Jadvalni o'ziga bog'laganda birinchi qator doim tashlab ketiladi
- Direktorning maoshi eng katta bo'lgani uchun
- Taxallus ikkala nusxaga bir xil berilgan
> `LEFT JOIN` direktorni saqlaydi, boshliq ustunida NULL turadi.

## self-join

Mijoz juftliklarida `a.id < b.id` sharti nimani yo'q qiladi?
+ O'zi bilan juftlikni va teskari takrorni
- Faqat har kimning o'zi bilan tuzilgan juftligini
- Faqat teskari tartibdagi takrorni
- Shahri noma'lum bo'lgan mijozlarni
> `a.id <> b.id` faqat birinchisini hal qiladi, Aziza–Dilnoza va Dilnoza–Aziza ikkalasi ham qoladi.

## ikki-marta

Bitta buyurtma bor, summasi 100 000, unda 3 xil mahsulot. So'rov nima beradi?

```sql
WITH b(id, summa) AS (VALUES (1, 100000)),
     q(buyurtma_id, mahsulot_id) AS (VALUES (1, 1), (1, 2), (1, 3))
SELECT SUM(b.summa) FROM b JOIN q ON q.buyurtma_id = b.id;
```
+ 300000
- 100000
- 33333
- 1
> `JOIN` buyurtmani uch qatorga ko'paytirdi, `SUM` uni uch marta qo'shdi.

## ikki-marta

Shu xatoni `SUM(DISTINCT b.summa)` bilan tuzatsa bo'ladimi?
+ Yo'q: summasi teng ikki buyurtma bittaga aylanadi
- Ha, bu eng to'g'ri va eng tez yechim
- Ha, lekin faqat PostgreSQL'da ishlaydi
- Yo'q: `SUM` ichida `DISTINCT` yozib bo'lmaydi
> `DISTINCT` buyurtmalarni emas, bir xil sonlarni olib tashlaydi. To'g'risi: ko'p tomonni oldindan yig'ish.

## union

Ikki kassaning kunlik to'lovlari birlashtirilyapti, bir xil summali to'lovlar bo'lishi mumkin. Qaysi biri kerak?
+ `UNION ALL`
- `UNION`
- `INTERSECT`
- `CROSS JOIN`
> `UNION` bir xil qatorlarni takror deb o'chiradi va haqiqiy to'lov yo'qoladi.

## union

Sentabrda xarid qilgan, oktabrda qilmagan mijozlar qanday topiladi?
+ sentabr `EXCEPT` oktabr
- oktabr `EXCEPT` sentabr
- sentabr `INTERSECT` oktabr
- sentabr `UNION` oktabr
> `EXCEPT` birinchisida bor, ikkinchisida yo'qlarini qoldiradi. Tartib muhim.
