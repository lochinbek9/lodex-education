«Toshkentlik **va** telefoni bor», «kitob **yoki** daftar», «bekor qilin**magan**». Kundalik savollarda shart kamdan-kam bitta bo'ladi. Ularni birlashtirish oson, lekin bitta qavs unutilsa, hisobot noto'g'ri chiqadi va buni hech kim sezmaydi.

## AND va OR

```sql run rows=2
SELECT nom, turkum, narx
FROM mahsulotlar
WHERE turkum = 'Kitob' AND narx < 50000;
```

```sql run rows=7
SELECT nom, turkum, narx
FROM mahsulotlar
WHERE turkum = 'Kitob' OR narx > 140000;
```

| A | B | `A AND B` | `A OR B` |
| --- | --- | --- | --- |
| rost | rost | rost | rost |
| rost | yolg'on | yolg'on | rost |
| yolg'on | yolg'on | yolg'on | yolg'on |

`AND` natijani **toraytiradi**, `OR` **kengaytiradi**.

Kundalik tildagi «va» aldaydi. «Kitoblar va sumkalarni ko'rsat» — bu `OR`: bitta mahsulot ham kitob, ham sumka bo'la olmaydi.

```sql run
SELECT COUNT(*) FROM mahsulotlar WHERE turkum = 'Kitob' AND turkum = 'Sumka'; -- → 0
SELECT COUNT(*) FROM mahsulotlar WHERE turkum = 'Kitob' OR turkum = 'Sumka'; -- → 6
```

`COUNT(*)` qatorlarni sanaydi, u bilan keyingi bo'limda batafsil ishlaymiz.

## Ustuvorlik: AND oldin

«Arzon (50 mingdan past) kitoblar va texnika»:

```sql run rows=4
SELECT nom, turkum, narx
FROM mahsulotlar
WHERE turkum = 'Kitob' OR turkum = 'Texnika' AND narx < 50000;
```

Natijada 95 000 so'mlik darslik bor. Nega? `AND` `OR` dan **oldin** bajariladi, ko'paytirish qo'shishdan oldin bajarilgani kabi. Baza buni shunday o'qidi: «kitob, **yoki** (texnika va arzon)».

Kerak bo'lgani:

```sql run rows=2
SELECT nom, turkum, narx
FROM mahsulotlar
WHERE (turkum = 'Kitob' OR turkum = 'Texnika') AND narx < 50000;
```

Qoida: bitta shartda `AND` ham, `OR` ham bo'lsa, **doim qavs qo'ying**, kerak bo'lmaganda ham. O'qiydigan odam o'ylab o'tirmaydi.

Bir ustunning bir necha qiymati bo'lsa, `IN` qavsdan ham qulay: `WHERE turkum IN ('Kitob', 'Texnika') AND narx < 50000`.

## OR dagi chala shart

```sql run rows=15
SELECT nom, turkum
FROM mahsulotlar
WHERE turkum = 'Kitob' OR 1;
```

Bu misol `turkum = 'Kitob' OR 'Sumka'` yozuvi qanday tushunilishini ko'rsatadi: `OR` ning o'ng tomoni **alohida** shart. `1` doim rost, shuning uchun hamma qator chiqdi. Har tomonda to'liq solishtirish yozilsin: `turkum = 'Kitob' OR turkum = 'Sumka'`.

## NOT

`NOT` shartni teskarisiga aylantiradi:

```sql run rows=11
SELECT nom, turkum
FROM mahsulotlar
WHERE NOT turkum = 'Kitob';
```

Ko'pincha tayyor ko'rinishi bor va u ravonroq o'qiladi:

| `NOT` bilan | Yaxshirog'i |
| --- | --- |
| `NOT turkum = 'Kitob'` | `turkum <> 'Kitob'` |
| `NOT narx > 50000` | `narx <= 50000` |
| `NOT turkum IN (...)` | `turkum NOT IN (...)` |
| `NOT narx BETWEEN ...` | `narx NOT BETWEEN ...` |

Qavsni teskari qilganda `AND` va `OR` ham **almashadi**. «Kitob yoki sumka emas» — «kitob emas **va** sumka emas»:

```sql
NOT (turkum = 'Kitob' OR turkum = 'Sumka')
turkum <> 'Kitob' AND turkum <> 'Sumka'
```

Bu xato juda ko'p uchraydi: `turkum <> 'Kitob' OR turkum <> 'Sumka'` **hamma** qatorni qoldiradi, chunki har mahsulot ikkalasidan kamida biriga teng emas.

## Uzun shartni yozish

```sql run rows=6
SELECT id, sana, holat, tolov, summa
FROM buyurtmalar
WHERE holat <> 'bekor'
  AND tolov = 'karta'
  AND summa >= 100000
  AND (sana < '2026-09-01' OR sana >= '2026-12-01')
ORDER BY sana;
```

Har shart yangi satrda, `AND` boshida. Bittasini vaqtincha o'chirish uchun satr oldiga `--` qo'yiladi. Natija kutilganidan ko'p yoki kam chiqsa, shartlarni bittalab o'chirib, qatorlar soni qayerda o'zgarishiga qarang.

## Xulosa

- `AND` toraytiradi, `OR` kengaytiradi. «Va» so'zi ko'pincha `OR` bo'ladi.
- `AND` oldin bajariladi: aralash shartda doim qavs.
- `OR` ning ikki tomonida ham to'liq shart.
- Inkorda `AND` va `OR` almashadi.

--- task
Aksiya uchun mahsulotlar kerak: turkumi **Kanselyariya yoki Kitob**, omborda **20 tadan ko'p** qolgan va narxi **10 000 dan qimmat**. Ustunlar: `nom`, `turkum`, `narx`, `qoldiq`.
--- starter
SELECT nom, turkum, narx, qoldiq
FROM mahsulotlar
WHERE turkum = 'Kanselyariya' OR turkum = 'Kitob'
  AND qoldiq > 20
  AND narx > 10000;
--- checks
--- solution
SELECT nom, turkum, narx, qoldiq
FROM mahsulotlar
WHERE turkum IN ('Kanselyariya', 'Kitob')
  AND qoldiq > 20
  AND narx > 10000;
--- expected
| nom | turkum | narx | qoldiq |
| --- | --- | ---: | ---: |
| Daftar, 96 varaq | Kanselyariya | 11000 | 80 |
| Rangli qalam, 12 ta | Kanselyariya | 24000 | 45 |
| O'tkan kunlar | Kitob | 48000 | 25 |
| Kichkina shahzoda | Kitob | 36000 | 30 |
--- hints
- Boshlang'ich kod: "kanselyariya, yoki (kitob va ko'p va qimmat)". Qavs yetishmaydi.
- (turkum = '...' OR turkum = '...') yoki turkum IN (...).

--- task
Diqqat talab buyurtmalar: holati **yetkazildi ham, bekor ham emas**, va (summasi 150 000 dan **katta** yoki to'lovi **naqd**). Ustunlar: `id`, `holat`, `tolov`, `summa`.
--- starter
SELECT id, holat, tolov, summa
FROM buyurtmalar
WHERE holat <> 'yetkazildi' OR holat <> 'bekor';
--- checks
--- solution
SELECT id, holat, tolov, summa
FROM buyurtmalar
WHERE holat NOT IN ('yetkazildi', 'bekor')
  AND (summa > 150000 OR tolov = 'naqd');
--- expected
| id | holat | tolov | summa |
| ---: | --- | --- | ---: |
| 21 | yo'lda | karta | 156000 |
| 22 | yo'lda | naqd | 130000 |
| 24 | yangi | karta | 240000 |
--- hints
- "Unisi ham, bunisi ham emas" — ikki <> orasida AND yoki NOT IN.
- Ikkinchi shart qavsda: (summa > 150000 OR tolov = 'naqd').
