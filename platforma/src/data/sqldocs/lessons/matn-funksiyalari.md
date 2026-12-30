Ism katta harfda, telefonda chiziqcha va bo'sh joylar, nom oxirida sezilmaydigan probel. Haqiqiy ma'lumot tartibsiz keladi. Matn funksiyalari uni so'rovning o'zida tozalaydi, kesadi va ulaydi.

## Ulash

```sql run rows=12
SELECT ism || ' (' || COALESCE(shahar, '?') || ')' AS mijoz
FROM mijozlar;
```

`||` ikki matnni ulaydi. Sonni ham ulasa bo'ladi, u matnga aylanadi. Tomonlardan biri **NULL bo'lsa, natija NULL**: `COALESCE` olib tashlansa, shahri noma'lum mijozning ismi ham yo'qoladi. Sinab ko'ring.

MySQL'da `||` «yoki» degani, u yerda `CONCAT(a, b)` yoziladi.

## Asosiy funksiyalar

| Funksiya | Natija |
| --- | --- |
| `LENGTH('Kitob')` | `5` — belgilar soni |
| `UPPER('kitob')`, `LOWER('KITOB')` | `KITOB`, `kitob` |
| `TRIM('  Aziza ')` | Chetdagi bo'sh joylarsiz |
| `REPLACE('90-11', '-', '')` | `9011` — hammasini almashtiradi |
| `SUBSTR('Kitob', 1, 3)` | `Kit` — 1-belgidan 3 ta |
| `INSTR('Kitob', 't')` | `3` — o'rni, topilmasa `0` |

Sanoq **1 dan** boshlanadi, ko'p dasturlash tillaridagidek 0 dan emas.

```sql run
SELECT SUBSTR('2026-12-31', 1, 4); -- → 2026
SELECT SUBSTR('2026-12-31', 6, 2); -- → 12
SELECT SUBSTR('2026-12-31', -2); -- → 31
SELECT LENGTH('G''ayrat'); -- → 7
```

Manfiy o'rin oxiridan sanaydi (SQLite va MySQL'da, PostgreSQL'da `RIGHT(matn, 2)`). Uzunlik berilmasa, oxirigacha oladi. Tutuq belgisi kodda ikki marta yozilgan, matnda esa **bitta**.

SQLite'da `UPPER` va `LOWER` faqat lotin harflarini o'zgartiradi, kirillcha o'zgarmaydi. PostgreSQL ikkalasini ham biladi.

## Ismni ajratish

`ism` ustunida «Aziza Karimova». Faqat ismi kerak: bo'sh joy **qayerda** ekanini topib, ungacha kesamiz:

```sql run rows=12
SELECT
  ism,
  SUBSTR(ism, 1, INSTR(ism, ' ') - 1) AS faqat_ism,
  SUBSTR(ism, INSTR(ism, ' ') + 1)    AS familiya
FROM mijozlar;
```

Ichkaridan o'qing: `INSTR` — 6, demak 1-belgidan 5 ta. Funksiyalar bir-birining ichiga shunday joylanadi.

Bo'sh joy **bo'lmasa**, `INSTR` nol qaytaradi, uzunlik −1 bo'ladi va ism bo'sh chiqadi. Himoya: `INSTR(ism || ' ', ' ')`. Yaxshirog'i — ism va familiyani boshidanoq alohida ustunda saqlash.

## Telefonni tozalash

```sql run rows=8
SELECT
  telefon,
  REPLACE(REPLACE(telefon, ' ', ''), '-', '') AS toza
FROM mijozlar
WHERE telefon IS NOT NULL;
```

`REPLACE` bitta belgini almashtiradi, bir nechtasi uchun ichma-ich yoziladi. Solishtirishda **ikkala tomonni** tozalang: foydalanuvchi raqamni qanday yozishini bilmaysiz.

## Ko'rinmas bo'sh joy

```sql run
SELECT 'Kitob' = 'Kitob '; -- → 0
SELECT 'Kitob' = TRIM('Kitob '); -- → 1
```

«Ko'zim bilan ko'ryapman, lekin topmayapti» — ko'pincha sabab shu: ma'lumot Excel'dan ko'chirilganda oxiriga probel ilashgan. Tekshirish: `WHERE nom <> TRIM(nom)` yoki `LENGTH(nom)`.

Bo'sh matnni NULL ga aylantirish ham tozalashning bir qismi: `NULLIF(TRIM(telefon), '')`.

## Saralashda ishlatish

```sql run rows=3
SELECT ism FROM mijozlar
WHERE telefon LIKE '+998 90%'
ORDER BY SUBSTR(ism, INSTR(ism, ' ') + 1);
```

Familiya bo'yicha tartiblandi. Funksiya `WHERE` da ham, `ORDER BY` da ham ishlaydi. Lekin `WHERE LOWER(nom) = 'kitob'` da baza oddiy indeksdan foydalana olmaydi: katta jadvalda sekinlashadi.

## Bir necha qatorni ulash

Bir ustundagi hamma qiymatni bitta matnga yig'ish:

```sql run rows=1
SELECT GROUP_CONCAT(nom, '; ') AS kitoblar
FROM mahsulotlar
WHERE turkum = 'Kitob';
```

PostgreSQL'da bu `STRING_AGG(nom, '; ')`, SQLite'ning yangi versiyalari ham shu nomni tushunadi.

## Xulosa

- `||` ulaydi, NULL qo'shilsa natija NULL.
- `SUBSTR` va `INSTR` birga: belgi o'rnini topib, kesish. Sanoq 1 dan.
- Solishtirishdan oldin tozalang: `TRIM`, `REPLACE`, `LOWER`.
- `nom <> TRIM(nom)` yashirin bo'sh joyni topadi.

--- task
Yorliq uchun matn: `yorliq` nomli bitta ustun, ko'rinishi `RUCHKA, KO'K: 3500 so'm`. Nom **katta harfda**, keyin ikki nuqta, bo'sh joy, narx va ` so'm`. Faqat `Kanselyariya`.
--- starter
SELECT nom || narx AS yorliq
FROM mahsulotlar
WHERE turkum = 'Kanselyariya';
--- checks
nomlar
--- solution
SELECT UPPER(nom) || ': ' || narx || ' so''m' AS yorliq
FROM mahsulotlar
WHERE turkum = 'Kanselyariya';
--- expected
| yorliq |
| --- |
| DAFTAR, 48 VARAQ: 6000 so'm |
| DAFTAR, 96 VARAQ: 11000 so'm |
| RUCHKA, KO'K: 3500 so'm |
| RANGLI QALAM, 12 TA: 24000 so'm |
| CHIZG'ICH, 30 SM: 5000 so'm |
--- hints
- UPPER(nom) || ': ' || narx || ...
- Tutuq belgisi ikkilanadi: ' so''m'. Boshida bo'sh joy bor.

--- task
Xodimlar uchun login yasang: ismning **birinchi harfi**, nuqta va familiya, hammasi kichik harfda. Nodira Saidova → `n.saidova`. Ustunlar: `ism`, `login`. Login bo'yicha alifbo tartibida.
--- starter
SELECT ism, LOWER(ism) AS login
FROM xodimlar;
--- checks
tartib
nomlar
--- solution
SELECT
  ism,
  LOWER(SUBSTR(ism, 1, 1) || '.' || SUBSTR(ism, INSTR(ism, ' ') + 1)) AS login
FROM xodimlar
ORDER BY login;
--- expected
| ism | login |
| --- | --- |
| Nodira Saidova | n.saidova |
| Otabek Hamidov | o.hamidov |
| Parizod Olimova | p.olimova |
| Rustam Jalilov | r.jalilov |
| Sevara Tursunova | s.tursunova |
| Temur Zokirov | t.zokirov |
| Umida Rasulova | u.rasulova |
| Yusuf Nurmatov | y.nurmatov |
--- hints
- Birinchi harf: SUBSTR(ism, 1, 1). Familiya: bo'sh joydan keyingisi, SUBSTR(ism, INSTR(ism, ' ') + 1).
- Avval ulang, keyin hammasini LOWER ichiga oling.
