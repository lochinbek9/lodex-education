`JOIN` jadvallarni **yonma-yon** qo'yadi: ustunlar ko'payadi. Ba'zan ularni **ustma-ust** qo'yish kerak: mijozlar va xodimlarning umumiy ro'yxati, bu yilgi va o'tgan yilgi jadval, jami qatori. Buni to'plam amallari bajaradi.

## UNION ALL

```sql run rows=20
SELECT ism, 'mijoz' AS kim FROM mijozlar
UNION ALL
SELECT ism, 'xodim' FROM xodimlar;
```

12 mijoz va 8 xodim. Shartlari:

- ikkala tomonda ustunlar soni **bir xil**;
- ustunlar nomi bo'yicha emas, **o'rni** bo'yicha mos keladi;
- natijadagi nomlar birinchi `SELECT` dan olinadi;
- mos ustunlarning turi bir xil bo'lsin. PostgreSQL buni talab qiladi.

`'mijoz' AS kim` — qaysi jadvaldan kelganini ko'rsatuvchi belgi. Uni deyarli doim qo'shing.

```sql run error
SELECT ism, telefon FROM mijozlar
UNION ALL
SELECT ism FROM xodimlar;
```

Yetishmayotgan ustun o'rniga `NULL` yoziladi: `SELECT ism, NULL FROM xodimlar`.

## UNION va UNION ALL

```sql run
SELECT COUNT(*) FROM (SELECT shahar FROM mijozlar UNION ALL SELECT shahar FROM mijozlar); -- → 24
SELECT COUNT(*) FROM (SELECT shahar FROM mijozlar UNION SELECT shahar FROM mijozlar); -- → 6
```

`UNION` takrorlarni olib tashlaydi, `ALL` esa hammasini qoldiradi. Tushunarsiz tomoni shundaki, `UNION` **bitta** jadvalning o'zidagi takrorlarni ham yo'q qiladi.

To'lovlarni qo'shayotganda bu xavfli: bir kunda 50 000 so'mlik ikkita bir xil to'lov bo'lsa, `UNION` bittasini «takror» deb o'chiradi va pul yo'qoladi. Sukut bo'yicha `UNION ALL` yozing, takrorni yo'qotish **kerak** bo'lsagina `UNION`. `ALL` tezroq ham: solishtirish ishi yo'q.

## Jami qatori

```sql run rows=5
SELECT turkum, SUM(qoldiq) AS dona, 1 AS tartib
FROM mahsulotlar
GROUP BY turkum
UNION ALL
SELECT 'JAMI', SUM(qoldiq), 2
FROM mahsulotlar
ORDER BY tartib, turkum;
```

`ORDER BY` faqat **oxirida**, bir marta yoziladi va butun natijani tartiblaydi. `tartib` ustuni «JAMI» ni pastda ushlab turadi. PostgreSQL'da jami qatori uchun tayyor `GROUP BY ROLLUP (turkum)` ham bor, SQLite'da yo'q.

Har bo'lakdan alohida `LIMIT` kerak bo'lsa, uni ichki so'rovga oling:

```sql run rows=4
SELECT * FROM (SELECT nom, narx FROM mahsulotlar ORDER BY narx DESC LIMIT 2)
UNION ALL
SELECT * FROM (SELECT nom, narx FROM mahsulotlar ORDER BY narx LIMIT 2);
```

## INTERSECT: umumiylar

Avgustda ham, dekabrda ham buyurtma bergan mijozlar:

```sql run rows=4
SELECT mijoz_id FROM buyurtmalar WHERE sana >= '2026-08-01' AND sana < '2026-09-01'
INTERSECT
SELECT mijoz_id FROM buyurtmalar WHERE sana >= '2026-12-01' AND sana < '2027-01-01';
```

Buni oddiy `WHERE` bilan yozib bo'lmaydi: `oy = avgust AND oy = dekabr` bitta qator uchun hech qachon rost bo'lmaydi. Shart ikki **xil qatorga** tegishli.

## EXCEPT: farqi

Avgustda bo'lgan, lekin dekabrda **qaytmagan** mijozlar:

```sql run rows=1
SELECT mijoz_id FROM buyurtmalar WHERE sana >= '2026-08-01' AND sana < '2026-09-01'
EXCEPT
SELECT mijoz_id FROM buyurtmalar WHERE sana >= '2026-12-01' AND sana < '2027-01-01';
```

Tomonlar o'rnini almashtirsangiz, javob o'zgaradi: «dekabrda kelgan, avgustda bo'lmagan». `EXCEPT` va `INTERSECT` ham takrorlarni olib tashlaydi. Oracle'da `EXCEPT` ning o'rniga `MINUS`.

Bu amallar NULL'ni oddiy qiymat deb solishtiradi: NULL NULL'ga **teng**. Shu jihatdan ular `NOT IN` dan ishonchliroq.

Ikki jadval bir xilmi, tekshirish: `A EXCEPT B` ham, `B EXCEPT A` ham bo'sh bo'lsa, qatorlari bir xil.

## JOIN yoki UNION

| Kerak | Vosita |
| --- | --- |
| Buyurtma yonida mijoz ismi | `JOIN` |
| Ikki ro'yxat bitta ro'yxatda | `UNION ALL` |
| Ikkalasida ham borlar | `INTERSECT` |
| Birida bor, ikkinchisida yo'q | `EXCEPT` yoki `LEFT JOIN ... IS NULL` |

## Xulosa

- Ustunlar soni va o'rni mos bo'lsin, nomlar birinchi so'rovdan.
- Sukut bo'yicha `UNION ALL`: `UNION` haqiqiy takrorlarni ham o'chiradi.
- `ORDER BY` bitta va oxirida.
- `INTERSECT` va `EXCEPT` — «ikkalasida» va «faqat birida».

--- task
SMS uchun umumiy ro'yxat: hamma **telefoni bor** mijozlar va hamma xodimlar. Ustunlar: `ism`, `kim` (`mijoz` yoki `xodim`), `telefon`. Xodimlarning telefoni bazada yo'q: ularda NULL. `kim`, keyin `ism` bo'yicha tartiblang.
--- starter
SELECT ism, telefon FROM mijozlar
UNION
SELECT ism FROM xodimlar;
--- checks
tartib
nomlar
--- solution
SELECT ism, 'mijoz' AS kim, telefon FROM mijozlar WHERE telefon IS NOT NULL
UNION ALL
SELECT ism, 'xodim', NULL FROM xodimlar
ORDER BY kim, ism;
--- expected
| ism | kim | telefon |
| --- | --- | --- |
| Aziza Karimova | mijoz | +998 90 000-00-01 |
| Dilnoza Rahimova | mijoz | +998 91 000-00-03 |
| Eldor Yusupov | mijoz | +998 93 000-00-04 |
| G'ayrat Toshmatov | mijoz | +998 90 000-00-06 |
| Hilola Nazarova | mijoz | +998 94 000-00-07 |
| Ibrohim Sodiqov | mijoz | +998 97 000-00-08 |
| Jamila Umarova | mijoz | +998 90 000-00-09 |
| Laylo Karimova | mijoz | +998 99 000-00-11 |
| Nodira Saidova | xodim | NULL |
| Otabek Hamidov | xodim | NULL |
| Parizod Olimova | xodim | NULL |
| Rustam Jalilov | xodim | NULL |
| Sevara Tursunova | xodim | NULL |
| Temur Zokirov | xodim | NULL |
| Umida Rasulova | xodim | NULL |
| Yusuf Nurmatov | xodim | NULL |
--- hints
- Ikkala tomonda uchta ustun: ism, kim, telefon. Xodimlarda telefon o'rniga NULL.
- ORDER BY butun so'rovning oxirida bir marta.

--- task
Marketing uchun: **karta** bilan ham, **naqd** ham to'lagan mijozlarning `mijoz_id` si. O'sish tartibida. `bekor` qilinganlar hisobga olinmaydi.
--- starter
SELECT mijoz_id FROM buyurtmalar
WHERE tolov = 'karta' AND tolov = 'naqd';
--- checks
tartib
--- solution
SELECT mijoz_id FROM buyurtmalar WHERE tolov = 'karta' AND holat <> 'bekor'
INTERSECT
SELECT mijoz_id FROM buyurtmalar WHERE tolov = 'naqd' AND holat <> 'bekor'
ORDER BY mijoz_id;
--- expected
| mijoz_id |
| ---: |
| 1 |
| 3 |
| 6 |
--- hints
- Bitta qatorda ikki to'lov bo'lmaydi. Ikki so'rov yozing va umumiysini oling.
- INTERSECT. Bekor sharti ikkala tomonda ham kerak.
