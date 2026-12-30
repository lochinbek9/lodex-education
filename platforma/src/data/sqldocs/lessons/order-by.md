«Eng qimmat beshta mahsulot», «oxirgi buyurtmalar», «eng ko'p sotgan xodim» — bularning hammasi ikki bo'lak bilan yechiladi: `ORDER BY` tartiblaydi, `LIMIT` kesib oladi.

## Tartib o'zi kelmaydi

`ORDER BY` siz qatorlar qaysi tartibda chiqishi **va'da qilinmagan**. Bugun `id` bo'yicha chiqsa, ertaga jadval kattalashganda yoki yangi indeks qo'shilganda boshqacha chiqishi mumkin. Tartib muhim bo'lsa, uni yozing.

```sql run rows=15
SELECT nom, narx
FROM mahsulotlar
ORDER BY narx;
```

| Yozuv | Tartib |
| --- | --- |
| `ORDER BY narx` | O'sish: kichikdan kattaga (`ASC`, sukut bo'yicha) |
| `ORDER BY narx DESC` | Kamayish: kattadan kichikka |

Matn alifbo bo'yicha, `2026-12-31` ko'rinishidagi sana esa vaqt bo'yicha tartiblanadi.

## Bir necha ustun

```sql run rows=15
SELECT turkum, nom, narx
FROM mahsulotlar
ORDER BY turkum, narx DESC;
```

Avval `turkum` bo'yicha, turkumi **bir xil** bo'lganlar orasida narx bo'yicha. Telefon daftaridagidek: avval familiya, keyin ism.

`DESC` faqat **o'zidan oldingi** ustunga tegishli. `ORDER BY turkum, narx DESC` da turkum o'sish bo'yicha qoladi. Ikkalasi ham kamayishi kerak bo'lsa: `turkum DESC, narx DESC`.

## Hisob va taxallus bo'yicha

```sql run rows=15
SELECT nom, narx * qoldiq AS qiymat
FROM mahsulotlar
ORDER BY qiymat DESC;
```

`ORDER BY` da taxallus ishlaydi, chunki u `SELECT` dan **keyin** bajariladi. Natijada ko'rinmaydigan ustun bo'yicha ham tartiblash mumkin: `SELECT nom FROM mahsulotlar ORDER BY narx`.

`ORDER BY 2` ham uchraydi: «ikkinchi ustun bo'yicha». Tez sinovda qulay, lekin kimdir ustun qo'shsa, tartib jimgina buziladi. Saqlanadigan so'rovda nom yozing.

## LIMIT

```sql run rows=3
SELECT nom, narx
FROM mahsulotlar
ORDER BY narx DESC
LIMIT 3;
```

«Eng qimmat uchtasi». `LIMIT` doim **oxirida** turadi va tayyor tartibdan kesib oladi. `ORDER BY` siz `LIMIT 3` esa «qaysidir uchta qator» degani: ma'lumot bilan tanishish uchun yaraydi, hisobot uchun yo'q.

## Teng qiymatlar

Uchinchi o'rinda ikki mahsulotning narxi teng bo'lsa-chi? `LIMIT` bittasini oladi, qaysi birini — noma'lum. Natija har safar bir xil bo'lishi uchun oxiriga **noyob** ustun qo'shiladi:

```sql run rows=3
SELECT ism, maosh
FROM xodimlar
ORDER BY maosh DESC, id
LIMIT 3;
```

Bu ayniqsa sahifalashda muhim.

## Sahifalash: OFFSET

Saytda 1-sahifada 5 ta, 2-sahifada keyingi 5 ta:

```sql run rows=5
SELECT id, nom
FROM mahsulotlar
ORDER BY id
LIMIT 5 OFFSET 5;
```

`OFFSET 5` — birinchi beshtasini o'tkazib yubor. *n*-sahifa uchun: `OFFSET (n − 1) * 5`.

Kamchiligi bor: `OFFSET 100000` da baza yuz ming qatorni o'qib, tashlab yuboradi. Katta jadvalda «oxirgi ko'rilgan `id` dan keyingilar» usuli tezroq:

```sql run rows=5
SELECT id, nom
FROM mahsulotlar
WHERE id > 5
ORDER BY id
LIMIT 5;
```

## NULL qayerda turadi

```sql run rows=15
SELECT nom, chegirma
FROM mahsulotlar
ORDER BY chegirma DESC;
```

Bo'sh qiymat SQLite'da eng **kichik** hisoblanadi: o'sishda boshida, kamayishda oxirida. PostgreSQL'da aksincha: eng katta. Aniq aytish ikkalasida ham ishlaydi:

```sql run rows=15
SELECT nom, chegirma
FROM mahsulotlar
ORDER BY chegirma ASC NULLS LAST;
```

## Alifbo tartibi

Baza matnni belgi kodi bo'yicha solishtiradi: katta harflar kichiklardan oldin, `O'` va `G'` alohida harf emas, `O` va `G` bilan tutuq belgisi. O'zbek alifbosida `O'` alifbo oxirida tursa ham, bazada `Otabek` yonida turadi. Katta-kichik harfni teng ko'rish uchun: `ORDER BY nom COLLATE NOCASE`. PostgreSQL'da tartib baza sozlamasidagi tilga bog'liq.

## Xulosa

- `ORDER BY` bo'lmasa, tartib yo'q.
- `DESC` faqat o'zidan oldingi ustunga tegishli.
- `LIMIT` ni `ORDER BY` bilan yozing, oxiriga noyob ustun qo'shing.
- NULL o'rnini `NULLS FIRST` yoki `NULLS LAST` belgilaydi.

--- task
Eng katta **beshta** buyurtma: `id`, `sana`, `summa`. Kattasi birinchi. Summasi teng bo'lsa, **yangisi** (sanasi keyingisi) oldin tursin.
--- starter
SELECT id, sana, summa
FROM buyurtmalar
LIMIT 5;
--- checks
tartib
--- solution
SELECT id, sana, summa
FROM buyurtmalar
ORDER BY summa DESC, sana DESC
LIMIT 5;
--- expected
| id | sana | summa |
| ---: | --- | ---: |
| 4 | 2026-08-24 | 418000 |
| 6 | 2026-08-29 | 320000 |
| 12 | 2026-10-09 | 300000 |
| 14 | 2026-10-28 | 270000 |
| 24 | 2026-12-27 | 240000 |
--- hints
- ORDER BY LIMIT dan oldin yoziladi.
- Ikki ustun: summa DESC, sana DESC. DESC har biriga alohida kerak.

--- task
Saytda mahsulotlar **nomi** bo'yicha alifbo tartibida, har sahifada 4 tadan ko'rsatiladi. **Uchinchi** sahifani chiqaring: `nom`, `narx`.
--- starter
SELECT nom, narx
FROM mahsulotlar
ORDER BY nom
LIMIT 4 OFFSET 3;
--- checks
tartib
--- solution
SELECT nom, narx
FROM mahsulotlar
ORDER BY nom
LIMIT 4 OFFSET 8;
--- expected
| nom | narx |
| --- | ---: |
| O'tkan kunlar | 48000 |
| Python darsligi | 95000 |
| Quloqchin | 150000 |
| Rangli qalam, 12 ta | 24000 |
--- hints
- OFFSET sahifalar emas, qatorlar soni.
- Uchinchi sahifadan oldin ikki sahifa bor: 2 × 4 = 8 qator.
