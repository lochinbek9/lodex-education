## indeks

Rejada `SCAN buyurtmalar` yozilgan. Bu nimani bildiradi?
+ Jadval boshidan oxirigacha o'qiladi
- Jadvalda buzilgan qatorlar qidirilyapti
- So'rov indeks orqali bajarilyapti
- Natija avvalgi so'rovdan olinyapti
> Indeks ishlatilsa, `SEARCH ... USING INDEX` deb yoziladi.

## indeks

`(holat, sana)` indeksi qaysi shartga yordam **bermaydi**?
+ `sana > '2026-12-01'`
- `holat = 'yangi'`
- `holat = 'yangi' AND sana > '2026-12-01'`
- `holat = 'yangi'`, natija `sana` bo'yicha tartiblangan
> Indeks avval `holat` bo'yicha tartiblangan. Birinchi ustunsiz ikkinchisidan foydalanib bo'lmaydi.

## indeks

Nega hamma ustunga indeks qo'yilmaydi?
+ Har yozish sekinlashadi va joy ketadi
- Bitta jadvalda ko'pi bilan uchta indeks bo'ladi
- Indeksli ustunni `UPDATE` qilib bo'lmaydi
- Indekslar ko'p bo'lsa, natija noto'g'ri chiqadi
> Indeks har `INSERT`, `UPDATE` va `DELETE` da yangilanadi.

## sekin-sorov

Sekin so'rov ustida ish nimadan boshlanadi?
+ O'lchash va rejani ko'rishdan
- Hamma ustunga indeks qo'yishdan
- Serverga ko'proq xotira olishdan
- So'rovni bir necha kichik so'rovga bo'lishdan
> Sababi noma'lum bo'lsa, davosi ham taxmin bo'ladi. O'zgarishdan keyin yana o'lchanadi.

## sekin-sorov

Dastur 100 ta buyurtmani oldi, keyin har birining mijozi uchun alohida so'rov yubordi. Yechim?
+ Bitta `JOIN` bilan olish
- Har so'rovga `LIMIT 1` qo'shish
- `buyurtmalar` jadvalini ikkiga bo'lish
- So'rovlarni tranzaksiya ichiga olish
> Bu N + 1 muammosi: har so'rov tez, lekin ular 101 ta.

## sekin-sorov

Nega `OFFSET 100000` li sahifa sekin?
+ Baza shuncha qatorni o'qib, tashlab yuboradi
- `OFFSET` indeks bor jadvalda ishlamaydi
- `OFFSET` natijani diskka yozib qo'yadi
- Baza 100 000 ta alohida so'rov bajaradi
> `WHERE id > oxirgi_id` bilan davom etilsa, baza to'g'ri kerakli joyga boradi.

## view

Oddiy `VIEW` ma'lumotni qayerda saqlaydi?
+ Saqlamaydi, har safar so'rovni bajaradi
- Alohida jadvalda, tuniga bir marta yangilaydi
- Kompyuter xotirasida, server o'chguncha
- Asl jadvalning yashirin ustunlarida
> Shu sabab natijasi doim yangi. Saqlaydigan turi — PostgreSQL'dagi `MATERIALIZED VIEW`.

## view

Operator xodimlar ro'yxatini ko'rsin, maoshini esa yo'q. Eng to'g'ri yo'l?
+ Maoshsiz `VIEW` va faqat unga ruxsat
- Operatordan `maosh` ustunini so'ramaslikni iltimos qilish
- `maosh` ustunini jadvaldan o'chirib tashlash
- `SELECT *` li `VIEW` yaratib, unga ruxsat berish
> Ruxsat jadvalga emas, ko'rinishga beriladi. `SELECT *` esa maoshni ham ochib qo'yadi.

## inyeksiya

SQL inyeksiyaga qarshi asosiy himoya qaysi?
+ Parametrli so'rov
- Kirish oynasida belgilar sonini cheklash
- `DROP` va `DELETE` so'zlarini matndan olib tashlash
- Qo'shtirnoqlarni qo'lda ikkilantirish
> Parametr bilan qiymat buyruqqa aylana olmaydi. Qolganlari aylanib o'tiladi.

## inyeksiya

Python'dagi qaysi qator xavfsiz?
+ `execute("... WHERE id = %s", (x,))`
- `execute("... WHERE id = %s" % x)`
- `execute(f"... WHERE id = {x}")`
- `execute("... WHERE id = " + str(x))`
> Birinchisida qiymat ikkinchi argument bo'lib, so'rovdan alohida boradi. Qolganlarida u so'rov matniga ulanadi.

## inyeksiya

Foydalanuvchi tartiblash ustunini tanlaydi. Uni so'rovga qanday qo'yamiz?
+ Ruxsat etilgan nomlar ro'yxatidan tanlab
- `ORDER BY ?` ga parametr qilib
- Bittalik qo'shtirnoqqa olib
- Kichik harflarga o'tkazib
> Ustun nomi parametr bo'la olmaydi. Oq ro'yxat so'rovga faqat o'zingiz yozgan nomni o'tkazadi.

## postgresql

SQLite'dagi `strftime('%Y-%m', sana)` o'rniga PostgreSQL'da nima yoziladi?
+ `to_char(sana, 'YYYY-MM')`
- `strftime(sana, 'YYYY-MM')`
- `month(sana) || year(sana)`
- Xuddi shuning o'zi ishlaydi
> Sana funksiyalari bazalar orasida eng ko'p farq qiladigan joy.

## postgresql

`SELECT shahar, ism, COUNT(*) FROM mijozlar GROUP BY shahar` PostgreSQL'da nima beradi?
+ Xato: `ism` guruhda yo'q
- Har shahardan birinchi ismni
- Har shahardan tasodifiy ismni
- `ism` o'rnida NULL
> SQLite tasodifiy qatordan oladi. PostgreSQL ma'nosiz ustunni qabul qilmaydi.
