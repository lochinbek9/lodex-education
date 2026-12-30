## jadval-va-kalit

Birlamchi kalitning ikki asosiy xossasi qaysi?
+ Noyob va bo'sh emas
- Butun son va musbat
- Tartib bilan o'sadi va o'chirilmaydi
- Bir ustunli va avtomatik yaratiladi
> Kalit matn ham, bir necha ustundan ham bo'lishi mumkin. Muhimi, u bitta qatorni aniq ko'rsatadi.

## where

`WHERE shahar <> 'Toshkent'` sharti shahri NULL bo'lgan mijozni nima qiladi?
+ Tashlab ketadi
- Natijaga qo'shadi
- Xato beradi
- Toshkentlik deb hisoblaydi
> NULL bilan har solishtiruv noma'lum. Ular ham kerak bo'lsa, `OR shahar IS NULL` qo'shiladi.

## and-or-not

`WHERE turkum = 'Kitob' OR turkum = 'Sumka' AND narx < 50000` nimani beradi?
+ Hamma kitob va arzon sumkalar
- Arzon kitob va arzon sumkalar
- Faqat 50 000 dan arzon sumkalar
- Hamma kitob va hamma sumkalar
> `AND` avval bajariladi. Kerakli guruhni qavsga oling yoki `IN` yozing.

## null

`COUNT(telefon)` va `COUNT(*)` farqi 4 chiqdi. Bu nimani anglatadi?
+ 4 qatorda telefon NULL
- 4 ta telefon takrorlangan
- 4 qatorda telefon noto'g'ri yozilgan
- 4 ta mijoz ro'yxatdan o'chirilgan
> `COUNT(ustun)` NULL'ni sanamaydi, `COUNT(*)` qatorning o'zini sanaydi.

## hisoblash

`SELECT 7 / 2` SQLite va PostgreSQL'da nima beradi?
+ 3
- 3.5
- 4
- Xato
> Ikki butun sonning bo'linmasi butun. Kasr kerak bo'lsa: `7 / 2.0`.

## sana-vaqt

Dekabr buyurtmalari uchun indeksdan foydalana oladigan shart qaysi?
+ `sana >= '2026-12-01' AND sana < '2027-01-01'`
- `strftime('%Y-%m', sana) = '2026-12'`
- `SUBSTR(sana, 1, 7) = '2026-12'`
- `sana LIKE '%2026-12%'`
> Ustun funksiya ichida bo'lmasa, baza indeksdagi oraliqqa to'g'ri boradi.

## having

«Uchtadan ko'p buyurtma bergan mijozlar» sharti qayerga yoziladi?
+ `HAVING COUNT(*) > 3`
- `WHERE COUNT(*) > 3`
- `ON COUNT(*) > 3`
- `ORDER BY COUNT(*) > 3`
> `WHERE` guruhlashdan oldin ishlaydi, u paytda soni hali ma'lum emas.

## bajarilish-tartibi

`SELECT` da berilgan taxallusni nega `WHERE` da ishlatib bo'lmaydi?
+ `WHERE` undan oldin bajariladi
- Taxallus faqat matnli ustunlarga beriladi
- Taxallusni har safar qo'shtirnoqda yozish kerak
- `WHERE` faqat kalit ustunlar bilan ishlaydi
> Tartib: `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`.

## case

`CASE WHEN ball >= 60 THEN 'o''tdi' WHEN ball >= 90 THEN 'a''lo' END` da 95 ball nima oladi?
+ `o'tdi`
- `a'lo`
- Ikkalasini ham
- NULL
> `CASE` birinchi mos shartda to'xtaydi. Qattiqroq shart yuqorida turishi kerak.

## left-join

`LEFT JOIN buyurtmalar AS b ... WHERE b.holat = 'yangi'` nega buyurtmasiz mijozlarni yo'qotadi?
+ Ularda `b.holat` NULL, shart o'tmaydi
- `LEFT JOIN` dan keyin `WHERE` yozish mumkin emas
- `LEFT JOIN` ularni boshidayoq qo'shmaydi
- `holat` ustuni `SELECT` da ko'rsatilmagan
> O'ng jadvalga tegishli shart `ON` ichiga yoziladi.

## ikki-marta

Buyurtma qatorlariga ulangach, `SUM(b.summa)` haqiqiysidan katta chiqdi. Sababi?
+ Buyurtma har qatori uchun takrorlandi
- `SUM` NULL qiymatlarni ham qo'shib yubordi
- Bekor qilingan buyurtmalar ikki marta yozilgan
- `JOIN` narxlarni bir-biriga ko'paytirdi
> Birga-ko'p bog'lanishda «bir» tomon ko'payadi. Avval guruhlab, keyin ulang.

## self-join

Xodim va uning boshlig'i ismini bitta qatorda chiqarish uchun nima kerak?
+ Jadvalni o'ziga ikki taxallus bilan bog'lash
- Boshliqlar uchun alohida jadval yaratish
- Xodimlarni `UNION` bilan ikki marta olish
- `boshliq_id` bo'yicha `GROUP BY` qilish
> `xodimlar AS x JOIN xodimlar AS b ON b.id = x.boshliq_id`.

## union

Ikki ro'yxatda takror yo'qligi aniq. Qaysi biri to'g'riroq?
+ `UNION ALL`
- `UNION`
- `INTERSECT`
- `EXCEPT`
> `UNION` takrorlarni qidirib, ortiqcha ish qiladi.

## exists

Ichki so'rov NULL qaytarishi mumkin. Buyurtmasi yo'q mijozlarni qanday topgan ma'qul?
+ `NOT EXISTS` bilan
- `NOT IN` bilan
- `<> ANY` bilan
- `INNER JOIN` bilan
> Ro'yxatda bitta NULL bo'lsa, `NOT IN` hech qachon rost bo'lmaydi va natija bo'sh chiqadi.

## with

`WITH` ning asosiy foydasi nima?
+ So'rov nomlangan bosqichlarga bo'linadi
- Natija bazada doimiy saqlanib qoladi
- So'rov har doim indeksdan foydalanadi
- Ma'lumotni parolsiz ko'rish mumkin bo'ladi
> Bosqichlar faqat shu so'rov davomida yashaydi. Doimiy nom kerak bo'lsa, `VIEW`.

## reyting

Maoshlar 9, 7, 7, 5. `DENSE_RANK` 5 ga nechanchi o'rin beradi?
+ 3
- 4
- 2
- 5
> `DENSE_RANK` o'rin tashlab ketmaydi. `RANK` 4 bergan bo'lardi.

## reyting

Har turkumdan eng qimmat **uchta** mahsulot qanday olinadi?
+ `ROW_NUMBER` ni `PARTITION BY turkum` bilan qo'yib, `<= 3`
- `GROUP BY turkum` dan keyin `LIMIT 3`
- `ORDER BY turkum, narx DESC LIMIT 3`
- `MAX(narx)` ni uch marta yozib
> `LIMIT` butun natijani kesadi, har guruhni alohida emas.

## lag-lead

Tushumning oldingi oyga nisbatan o'sishi uchun qaysi funksiya kerak?
+ `LAG`
- `LEAD`
- `FIRST_VALUE`
- `NTILE`
> `LAG` oldingi qatorni, `LEAD` keyingisini beradi. Birinchi oyda natija NULL.

## osuvchi-yigindi

`SUM(summa) OVER (ORDER BY sana, id)` nima beradi?
+ Shu qatorgacha yig'ilgan summani
- Hamma qatorda bir xil umumiy summani
- Har sana uchun bittadan qatorni
- Faqat oxirgi ikki qator yig'indisini
> `ORDER BY` oynani boshidan joriy qatorgacha cheklaydi.

## update-delete

`DELETE` ni haqiqiy bazada bajarishdan oldingi eng yaxshi odat?
+ O'sha `WHERE` bilan `SELECT` qilib ko'rish
- `DELETE` ni ikki marta bajarib ko'rish
- Jadvalning nomini vaqtincha o'zgartirish
- `WHERE` siz bajarib, natijani tekshirish
> Qaysi qatorlar ketishini avval ko'rasiz, keyin tranzaksiya ichida o'chirasiz.

## upsert

`ON CONFLICT (kod) DO UPDATE` ishlashi uchun `kod` da nima bo'lishi shart?
+ `UNIQUE` yoki birlamchi kalit
- `NOT NULL` va sukut qiymati
- `TEXT` turi
- Boshqa jadvalga tashqi kalit
> To'qnashuv noyoblik buzilganda yuz beradi. Noyoblik yo'q joyda to'qnashuv ham yo'q.

## tranzaksiya

Puldan yechish bajarildi, o'tkazishda xato chiqdi. Pul yo'qolmasligi uchun nima qilinadi?
+ Ikkalasi bitta tranzaksiyada, xatoda `ROLLBACK`
- Ikkalasi alohida, xatoda ikkinchisi takrorlanadi
- Avval o'tkazish, keyin yechish bajariladi
- Ikkala buyruqdan keyin `COMMIT` yoziladi
> Tranzaksiya hammasini bajaradi yoki hech birini.

## cheklovlar

Dastur ma'lumotni tekshiradi. Nega bazada ham cheklov kerak?
+ Ma'lumot boshqa yo'ldan ham kirishi mumkin
- Dasturdagi tekshiruv bazani sekinlashtiradi
- Cheklovsiz jadvaldan `SELECT` qilib bo'lmaydi
- Cheklov foydalanuvchiga chiroyli xabar beradi
> Import, ikkinchi dastur, qo'lda yozilgan buyruq: baza hammasi uchun oxirgi himoya.

## normallashtirish

`mahsulotlar` ustunida «Daftar, Ruchka, Lug'at» yozilgan. Qaysi qoida buzilgan?
+ Bitta katakda bitta qiymat
- Har jadvalda tashqi kalit
- Matn 20 belgidan oshmasin
- Ustun nomi birlikda bo'lsin
> Bu birinchi normal shakl. Ro'yxat alohida jadvalga ko'chiriladi.

## indeks

PostgreSQL'da qaysi ustunga indeksni o'zingiz qo'yishingiz kerak?
+ Tashqi kalitga
- Birlamchi kalitga
- `UNIQUE` ustunga
- Hech biriga, hammasi avtomatik
> Birlamchi kalit va `UNIQUE` indeksni o'zi yaratadi, tashqi kalit esa yo'q.

## inyeksiya

Kirish oynasiga `' OR '1'='1` yozildi va hamma mijoz chiqdi. Dasturda nima xato?
+ Qiymat so'rov matniga ulangan
- So'rovda `LIMIT` qo'yilmagan
- `telefon` ustunida indeks yo'q
- Baza eski versiyada ishlayapti
> Matn ulanganda foydalanuvchi yozgani buyruqqa aylanadi. Parametr buni to'xtatadi.

## loyiha-dokon

Oylik hisobot tayyor. Uning to'g'riligini tez tekshirish yo'li?
+ Oylar yig'indisini umumiy tushumga solishtirish
- So'rovni boshqa kompyuterda qayta ishga tushirish
- Natijani kamayish tartibida qayta saralash
- Eng katta oyni hisobotdan olib tashlash
> Nazorat soni `JOIN` da ko'paygan yoki tushib qolgan qatorlarni darhol ko'rsatadi.

## loyiha-maktab

Talab: «bir sinfda ismdosh o'quvchilar bo'lishi mumkin». Sxemada nima qilinadi?
+ `ism` ga `UNIQUE` qo'yilmaydi
- `ism` birlamchi kalit qilinadi
- `UNIQUE (ism, sinf_id)` qo'yiladi
- Ikkinchi ismdosh boshqa sinfga yoziladi
> Ortiqcha cheklov haqiqiy ma'lumotni kiritmaydi. Farqlash uchun guvohnoma raqami noyob.

## loyiha-mijozlar

Kogorta tahlili mijozlarni nimaga qarab guruhlaydi?
+ Birinchi xaridi bo'lgan davrga
- Eng qimmat xaridining summasiga
- Yashaydigan shahriga
- Oxirgi xaridi qilingan oyga
> Bir vaqtda boshlaganlar birga kuzatiladi, shunda guruhlarni solishtirish adolatli bo'ladi.

## loyiha-suhbat

Ketma-ket kunlarni guruhlash hiylasi nimaga tayanadi?
+ Sana minus tartib raqami o'zgarmaydi
- Har kunning yig'indisi oldingisidan katta
- Ketma-ket kunlarning oyi bir xil bo'ladi
- `RANK` uzilishdan keyin noldan boshlanadi
> Uzilish bo'lganda sana sakraydi, tartib raqami esa yo'q. Farq o'zgaradi va yangi guruh boshlanadi.
