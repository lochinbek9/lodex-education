Foydalanuvchi qidiruvga «sumka» deb yozadi, bazada esa «Maktab sumkasi». `=` buni topmaydi. Matnning **bir qismi** bo'yicha qidirish uchun `LIKE` bor.

## Ikki maxsus belgi

| Belgi | Nimaga mos keladi |
| --- | --- |
| `%` | Istalgan uzunlikdagi matn, **bo'sh** ham |
| `_` | Aynan **bitta** belgi |

```sql run rows=2
SELECT nom FROM mahsulotlar WHERE nom LIKE '%sumka%';
```

Foizning joyi ma'noni o'zgartiradi:

| Andoza | Topadi |
| --- | --- |
| `'Daftar%'` | `Daftar` bilan **boshlanadi** |
| `'%darsligi'` | `darsligi` bilan **tugaydi** |
| `'%kitob%'` | Istalgan joyida `kitob` bor |
| `'_a%'` | **Ikkinchi** harfi `a` |

```sql run rows=5
SELECT nom FROM mahsulotlar WHERE nom LIKE '_a%';
```

Foizsiz `LIKE 'Daftar'` oddiy `=` dan farq qilmaydi: butun matn mos kelishi kerak. Yangi boshlovchilarning birinchi xatosi shu.

## Familiya bo'yicha

`ism` ustunida ism va familiya birga turibdi:

```sql run rows=2
SELECT ism FROM mijozlar WHERE ism LIKE '% Karimova';
```

Foizdan keyingi bo'sh joy muhim: usiz ismning ichida `Karimova` bilan tugaydigan boshqa familiya ham chiqishi mumkin edi. Erkak va ayol familiyasi birga kerak bo'lsa, oxiriga ham foiz: `'% Aliyev%'`.

## Katta va kichik harf

SQLite'da `LIKE` lotin harflarining kattasi va kichigini **farqlamaydi**, `=` esa farqlaydi:

```sql run
SELECT 'Kitob' LIKE 'kitob'; -- → 1
SELECT 'Kitob' = 'kitob'; -- → 0
SELECT 'Китоб' LIKE 'китоб'; -- → 0
```

`1` — rost, `0` — yolg'on. Kirillchada farq **bor**: SQLite faqat lotin harflarini biladi.

PostgreSQL'da `LIKE` farqlaydi, farqlamaydigani — `ILIKE`. Hamma bazada bir xil ishlaydigan yo'l — ikkala tomonni kichik harfga o'tkazish:

```sql run rows=2
SELECT nom FROM mahsulotlar WHERE LOWER(nom) LIKE LOWER('%SUMKA%');
```

## O'zbekcha tutuq belgisi

`'` ni ikkilashni unutmang:

```sql run rows=1
SELECT nom FROM mahsulotlar WHERE nom LIKE 'O''tkan%';
```

Haqiqiy bazalarda bundan og'irroq muammo bor: bir joyda `O'tkan`, boshqasida `Oʻtkan`, uchinchisida `O‘tkan`. Ko'zga bir xil, baza uchun **uch xil** belgi. `_` yordam beradi: `'O_tkan%'` uchalasini ham topadi. To'g'ri yechim esa ma'lumot kiritilayotganda belgini bir xil qilish.

## NOT LIKE va bir necha andoza

```sql run rows=3
SELECT nom
FROM mahsulotlar
WHERE turkum = 'Kanselyariya'
  AND nom NOT LIKE 'Daftar%';
```

`IN` bilan andoza ishlamaydi: `nom IN ('Daftar%', 'Ruchka%')` foizni oddiy belgi deb qidiradi. Bir necha `LIKE` ni `OR` bilan, **qavsda** bog'lang.

## Foizning o'zini qidirish

`%` va `_` ning o'zi kerak bo'lsa, oldiga belgi qo'yib, uni `ESCAPE` bilan e'lon qilasiz:

```sql run
SELECT '100% paxta' LIKE '%\%%' ESCAPE '\'; -- → 1
SELECT 'paxta' LIKE '%\%%' ESCAPE '\'; -- → 0
```

Foydalanuvchi yozgan matn andozaga qo'yilganda bu esdan chiqadi: kimdir qidiruvga `%` yozsa, hamma narsa chiqadi.

## Tezlik

`LIKE 'Daftar%'` da baza indeksdan foydalanib, kerakli joyga birdan borishi mumkin: lug'atdan so'zni boshidan qidirgandek. `LIKE '%daftar%'` da esa **har** qatorni o'qiydi. Mingta qatorda sezilmaydi, o'n millionda bir necha soniya. Katta qidiruv uchun alohida vosita — to'liq matnli qidiruv (PostgreSQL'da `tsvector`, SQLite'da `FTS5`).

## Xulosa

- `%` — istalgancha, `_` — bitta belgi. Foizsiz `LIKE` — oddiy tenglik.
- Harf farqi bazaga bog'liq: `LOWER` ikkala tomonda ishonchli.
- Tutuq belgisi ikkilanadi, turli xil tutuqlar uchun `_`.
- Foiz boshida bo'lsa, qidiruv sekin.

--- task
Qidiruvga «**daftar**» yozildi. Nomida shu so'z bor, omborda **qolgan** (0 dan ko'p) mahsulotlarni chiqaring: `nom`, `narx`. Arzoni birinchi.
--- starter
SELECT nom, narx
FROM mahsulotlar
WHERE nom LIKE 'daftar';
--- checks
tartib
kerak \blike\b :: LIKE dan foydalaning
--- solution
SELECT nom, narx
FROM mahsulotlar
WHERE nom LIKE '%daftar%' AND qoldiq > 0
ORDER BY narx;
--- expected
| nom | narx |
| --- | ---: |
| Daftar, 48 varaq | 6000 |
| Daftar, 96 varaq | 11000 |
--- hints
- Foizsiz LIKE butun nomni solishtiradi. Ikki tomonga % qo'ying.
- Omborda borligi: AND qoldiq > 0.

--- task
Familiyasi **Aliyev** bo'lgan mijozlar: `id`, `ism`. Familiya ismdan keyin, bo'sh joy bilan ajratilgan va qatorning oxirida turadi. «Aliyeva» lar chiqmasin.
--- starter
SELECT id, ism
FROM mijozlar
WHERE ism LIKE '%Aliyev%';
--- checks
kerak \blike\b :: LIKE dan foydalaning
mumkinemas \bin\b|= :: id yoki ismni qo'lda yozmang, andoza yozing
--- solution
SELECT id, ism
FROM mijozlar
WHERE ism LIKE '% Aliyev';
--- expected
| id | ism |
| ---: | --- |
| 2 | Bekzod Aliyev |
| 12 | Murod Aliyev |
--- hints
- Oxirida tugashi kerak: andoza oxirida % bo'lmaydi.
- % dan keyin bo'sh joy qo'ying.
