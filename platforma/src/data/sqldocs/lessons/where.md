Jadvalda million qator bo'lsa, sizga ulardan o'ntasi kerak. `WHERE` har qatorni bittalab tekshiradi: shart **rost** bo'lsa, qator qoladi, aks holda tushib qoladi.

## Solishtirish

```sql run rows=4
SELECT nom, narx
FROM mahsulotlar
WHERE narx > 100000;
```

| Belgi | Ma'nosi |
| --- | --- |
| `=` | Teng. SQL'da **bitta** belgi |
| `<>` | Teng emas. `!=` ham ishlaydi |
| `>` `<` | Katta, kichik |
| `>=` `<=` | Katta yoki teng, kichik yoki teng |

Son qo'shtirnoqsiz va **bo'sh joysiz** yoziladi: `100000`. `100 000` yoki `100,000` xato.

```sql run error
SELECT nom, narx
FROM mahsulotlar
WHERE narx > 100 000;
```

## Matn sharti

```sql run rows=4
SELECT nom, narx
FROM mahsulotlar
WHERE turkum = 'Kitob';
```

Matn **aynan** mos kelishi kerak: `'kitob'` hech narsa topmaydi. Bu eng ko'p uchraydigan «bo'sh natija» sababi. Avval ustunda qanday qiymatlar borligini ko'ring:

```sql run rows=4
SELECT DISTINCT holat FROM buyurtmalar;
```

Endi `yo'lda` ni to'g'ri yozish mumkin: `WHERE holat = 'yo''lda'`. Tutuq belgisi ikkilanganiga e'tibor bering.

## BETWEEN: oraliq

```sql run rows=4
SELECT nom, narx
FROM mahsulotlar
WHERE narx BETWEEN 24000 AND 68000;
```

`BETWEEN` **ikkala chetini ham** oladi. `narx >= 24000 AND narx <= 68000` bilan bir xil. Kichik qiymat birinchi turadi: `BETWEEN 68000 AND 24000` hech qachon rost bo'lmaydi, xato ham bermaydi.

## Sana sharti

`'2026-12-31'` ko'rinishidagi sanalar matn bo'lsa ham to'g'ri solishtiriladi, chunki eng katta birlik (yil) boshida:

```sql run rows=4
SELECT id, sana, summa
FROM buyurtmalar
WHERE sana >= '2026-09-01' AND sana < '2026-10-01';
```

Oylik davr aynan shunday yoziladi: boshi **kiradi**, keyingi oyning birinchi kuni **kirmaydi**. `BETWEEN '2026-09-01' AND '2026-09-30'` bu yerda ham ishlaydi, lekin ustunda vaqt ham bo'lsa (`2026-09-30 18:45`), oxirgi kunning buyurtmalari yo'qoladi: `'2026-09-30 18:45'` matni `'2026-09-30'` dan **katta**. Yarim ochiq oraliqda bu xato bo'lmaydi va oyda necha kun borligini eslash ham shart emas.

Sanani qo'shtirnoqsiz yozish — jim xato:

```sql run
SELECT 2026-09-01; -- → 2016
```

Baza buni ayirish deb tushundi.

## IN: ro'yxatdan biri

```sql run rows=5
SELECT ism, shahar
FROM mijozlar
WHERE shahar IN ('Samarqand', 'Buxoro', 'Namangan');
```

`shahar = 'Samarqand' OR shahar = 'Buxoro' OR ...` ning qisqasi. Ro'yxat bir necha ming qiymatgacha bo'lishi mumkin, keyinroq uning o'rniga butun so'rov qo'yishni o'rganasiz.

## Hisob ustida shart

```sql run rows=2
SELECT nom, narx * qoldiq AS qiymat
FROM mahsulotlar
WHERE narx * qoldiq > 1500000;
```

`WHERE qiymat > 1500000` deb **yozilmaydi**: `WHERE` `SELECT` dan oldin bajariladi, u paytda taxallus hali yo'q. SQLite bunga ruxsat beradi, PostgreSQL va boshqalar xato chiqaradi. Hisobni takrorlang.

Ustunni emas, **o'zgarmas** tomonni o'zgartirgan yaxshi: `narx > 100000 / 1.12`, `narx * 1.12 > 100000` emas. Birinchisida baza indeksdan foydalana oladi, ikkinchisida har qatorni hisoblab chiqadi.

## Joyi

```sql run rows=3
SELECT nom, narx
FROM mahsulotlar
WHERE turkum = 'Texnika'
ORDER BY narx DESC
LIMIT 3;
```

Tartib qat'iy: `SELECT`, `FROM`, `WHERE`, `ORDER BY`, `LIMIT`. `WHERE` ni `ORDER BY` dan keyin yozsangiz:

```sql run error
SELECT nom, narx
FROM mahsulotlar
ORDER BY narx
WHERE turkum = 'Texnika';
```

## Xulosa

- `WHERE` qatorni qoldiradi yoki tashlaydi, `FROM` dan keyin turadi.
- Natija bo'sh bo'lsa, avval ustundagi haqiqiy qiymatlarni ko'ring.
- `BETWEEN` ikkala chetni oladi. Oy uchun: `>= boshi AND < keyingi oy boshi`.
- Ro'yxat uchun `IN`, sana doim qo'shtirnoqda.

--- task
Narxi 20 000 dan 100 000 so'mgacha (ikkala chet ham kiradi) bo'lgan mahsulotlar: `nom`, `narx`. **Arzoni** birinchi.
--- starter
SELECT nom, narx
FROM mahsulotlar
WHERE narx BETWEEN 100000 AND 20000;
--- checks
tartib
--- solution
SELECT nom, narx
FROM mahsulotlar
WHERE narx BETWEEN 20000 AND 100000
ORDER BY narx;
--- expected
| nom | narx |
| --- | ---: |
| Rangli qalam, 12 ta | 24000 |
| Kichkina shahzoda | 36000 |
| O'tkan kunlar | 48000 |
| Kalkulyator | 68000 |
| Ingliz tili lug'ati | 72000 |
| USB fleshka, 64 GB | 90000 |
| Python darsligi | 95000 |
--- hints
- BETWEEN da kichik qiymat birinchi yoziladi.
- Arzoni birinchi: ORDER BY narx. U WHERE dan keyin turadi.

--- task
Buxgalter **2026-yil noyabr** oyidagi buyurtmalarni so'radi: `id`, `sana`, `summa`. Yarim ochiq oraliqdan foydalaning.
--- starter
SELECT id, sana, summa
FROM buyurtmalar
WHERE sana >= 2026-11-01;
--- checks
kerak < ?'' :: Oxirgi chegarani < bilan yozing: sana < '2026-12-01'
--- solution
SELECT id, sana, summa
FROM buyurtmalar
WHERE sana >= '2026-11-01' AND sana < '2026-12-01';
--- expected
| id | sana | summa |
| ---: | --- | ---: |
| 15 | 2026-11-03 | 95000 |
| 16 | 2026-11-11 | 154000 |
| 17 | 2026-11-18 | 90000 |
| 18 | 2026-11-25 | 125000 |
--- hints
- Sana bittalik qo'shtirnoqda bo'lishi kerak, aks holda u ayirish bo'lib qoladi.
- Noyabr: '2026-11-01' dan boshlab, '2026-12-01' kirmaydi.
