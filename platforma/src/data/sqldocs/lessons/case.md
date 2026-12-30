Bazada narx bor, «arzon» yoki «qimmat» yo'q. Holat kodi bor, tushunarli nomi yo'q. `CASE` qiymatni **shartga qarab** tanlaydi: SQL'dagi «agar, unda».

## Ko'rinishi

```sql run rows=15
SELECT
  nom,
  narx,
  CASE
    WHEN narx < 20000  THEN 'arzon'
    WHEN narx < 100000 THEN 'o''rtacha'
    ELSE 'qimmat'
  END AS toifa
FROM mahsulotlar;
```

- Shartlar **yuqoridan pastga** tekshiriladi, birinchi rosti olinadi. Shuning uchun ikkinchi qatorda `narx >= 20000` deb yozish shart emas.
- `ELSE` — hech biri mos kelmaganda. Yozilmasa, natija **NULL** bo'ladi.
- `END` majburiy. Uni unutish — eng ko'p uchraydigan xato.

```sql run error
SELECT nom, CASE WHEN qoldiq = 0 THEN 'tugagan' ELSE 'bor' AS holati
FROM mahsulotlar;
```

Tartibni almashtirsangiz (`< 100000` birinchi), «arzon» hech qachon chiqmaydi: 6000 ham yuz mingdan kichik. Torroq shart **birinchi** turadi.

## Qisqa ko'rinishi

Bitta ustunni aniq qiymatlar bilan solishtirganda:

```sql run rows=7
SELECT
  id,
  CASE holat
    WHEN 'yangi'  THEN 'Qabul qilindi'
    WHEN 'yo''lda' THEN 'Kuryerda'
    WHEN 'bekor'  THEN 'Bekor qilingan'
    ELSE holat
  END AS holati
FROM buyurtmalar
WHERE holat <> 'yetkazildi';
```

NULL'ni bu ko'rinish **topmaydi**: `CASE shahar WHEN NULL` ichida `shahar = NULL` tekshiriladi. NULL uchun to'liq ko'rinish: `CASE WHEN shahar IS NULL THEN ...`.

## Toifa bo'yicha guruhlash

`CASE` ning kuchi `GROUP BY` bilan birga ochiladi:

```sql run rows=3
SELECT
  CASE
    WHEN summa < 100000 THEN '1. 100 minggacha'
    WHEN summa < 200000 THEN '2. 100–200 ming'
    ELSE '3. 200 mingdan ko''p'
  END AS chek,
  COUNT(*)   AS soni,
  SUM(summa) AS jami
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY chek
ORDER BY chek;
```

Nom boshidagi raqam bejiz emas: matn alifbo bo'yicha tartiblanadi, raqam toifalarni kerakli tartibda ushlab turadi.

## Shartli hisob

`SUM` ichidagi `CASE` — tahlilchining eng ko'p ishlatadigan usuli:

```sql run rows=5
SELECT
  strftime('%Y-%m', sana) AS oy,
  SUM(CASE WHEN tolov = 'karta' THEN summa ELSE 0 END) AS karta,
  SUM(CASE WHEN tolov = 'naqd'  THEN summa ELSE 0 END) AS naqd,
  SUM(summa) AS jami
FROM buyurtmalar
WHERE holat <> 'bekor'
GROUP BY oy
ORDER BY oy;
```

`GROUP BY oy, tolov` har juftlikni alohida **qatorga** chiqarardi. Bu yerda to'lov turlari **ustunga** aylandi: Excel'dagi *pivot* jadval. Nol ham ko'rinib turibdi: bo'sh oy yo'qolib qolmaydi.

Sanash uchun ikki usul:

```sql run rows=1
SELECT
  SUM(CASE WHEN holat = 'bekor' THEN 1 ELSE 0 END) AS yigindi_bilan,
  COUNT(CASE WHEN holat = 'bekor' THEN 1 END)      AS sanoq_bilan
FROM buyurtmalar;
```

`COUNT` da `ELSE 0` **yozilmaydi**: `COUNT` nolni ham sanaydi, faqat NULL'ni tashlaydi. `COUNT(CASE ... ELSE 0 END)` doim hamma qatorlar sonini beradi, bu yashirin va keng tarqalgan xato.

Xuddi shu ishni `COUNT(*) FILTER (WHERE ...)` ham qiladi, lekin `CASE` **hamma** bazada ishlaydi.

## Foiz

```sql run rows=1
SELECT
  ROUND(100.0 * SUM(CASE WHEN holat = 'bekor' THEN 1 ELSE 0 END) / COUNT(*), 1) AS bekor_foiz
FROM buyurtmalar;
```

Qisqasi: `AVG(CASE WHEN holat = 'bekor' THEN 100.0 ELSE 0 END)`. Nollar va yuzlarning o'rtachasi foizning o'zi.

## O'z tartibi

Holatlar alifbo bo'yicha emas, jarayon bo'yicha tursin:

```sql run rows=4
SELECT holat, COUNT(*) AS soni
FROM buyurtmalar
GROUP BY holat
ORDER BY CASE holat
  WHEN 'yangi'  THEN 1
  WHEN 'yo''lda' THEN 2
  WHEN 'yetkazildi' THEN 3
  ELSE 4
END;
```

## Turlar bir xil bo'lsin

`CASE` ning hamma shoxi bir turdagi qiymat qaytarsin. Birida son, birida matn (`THEN 0 ... ELSE 'yo''q'`) PostgreSQL'da xato, SQLite'da esa aralash ustun: tartiblash buziladi.

## Xulosa

- `CASE WHEN shart THEN qiymat ... ELSE ... END`. Birinchi rost shart olinadi.
- `ELSE` siz — NULL. NULL'ni faqat `IS NULL` bilan tekshiring.
- `SUM(CASE WHEN ... THEN x ELSE 0 END)` qatorlarni ustunga aylantiradi.
- `COUNT(CASE ...)` da `ELSE` yozmang.

--- task
Ombor belgilari: `nom`, `qoldiq`, `belgi`. Belgi: qoldiq 0 bo'lsa — `tugagan`, 10 tadan **kam** bo'lsa — `kam qoldi`, qolganlari — `yetarli`. Qoldig'i kami birinchi, teng bo'lsa nomi bo'yicha.
--- starter
SELECT nom, qoldiq,
  CASE
    WHEN qoldiq < 10 THEN 'kam qoldi'
    WHEN qoldiq = 0 THEN 'tugagan'
  END AS belgi
FROM mahsulotlar;
--- checks
tartib
nomlar
--- solution
SELECT nom, qoldiq,
  CASE
    WHEN qoldiq = 0 THEN 'tugagan'
    WHEN qoldiq < 10 THEN 'kam qoldi'
    ELSE 'yetarli'
  END AS belgi
FROM mahsulotlar
ORDER BY qoldiq, nom;
--- expected
| nom | qoldiq | belgi |
| --- | ---: | --- |
| Chizg'ich, 30 sm | 0 | tugagan |
| Quloqchin | 0 | tugagan |
| Noutbuk sumkasi | 5 | kam qoldi |
| Stol chirog'i | 7 | kam qoldi |
| Ingliz tili lug'ati | 8 | kam qoldi |
| Maktab sumkasi | 12 | yetarli |
| Python darsligi | 14 | yetarli |
| Kalkulyator | 18 | yetarli |
| USB fleshka, 64 GB | 22 | yetarli |
| O'tkan kunlar | 25 | yetarli |
| Kichkina shahzoda | 30 | yetarli |
| Rangli qalam, 12 ta | 45 | yetarli |
| Daftar, 96 varaq | 80 | yetarli |
| Daftar, 48 varaq | 120 | yetarli |
| Ruchka, ko'k | 300 | yetarli |
--- hints
- 0 ham 10 dan kichik: torroq shart birinchi tursin.
- ELSE 'yetarli' yetishmaydi. Tartib: qoldiq, nom.

--- task
Oylar bo'yicha holatlar jadvali: `oy` (`2026-08`), `yetkazildi`, `bekor`, `jami` — hammasi **buyurtmalar soni**. Yana `bekor_foiz` — bekor qilinganlar ulushi, bir xonagacha yaxlitlangan. Oy bo'yicha tartibda.
--- starter
SELECT
  strftime('%Y-%m', sana) AS oy,
  COUNT(CASE WHEN holat = 'yetkazildi' THEN 1 ELSE 0 END) AS yetkazildi,
  COUNT(*) AS jami
FROM buyurtmalar
GROUP BY oy
ORDER BY oy;
--- checks
tartib
nomlar
--- solution
SELECT
  strftime('%Y-%m', sana) AS oy,
  SUM(CASE WHEN holat = 'yetkazildi' THEN 1 ELSE 0 END) AS yetkazildi,
  SUM(CASE WHEN holat = 'bekor' THEN 1 ELSE 0 END) AS bekor,
  COUNT(*) AS jami,
  ROUND(100.0 * SUM(CASE WHEN holat = 'bekor' THEN 1 ELSE 0 END) / COUNT(*), 1) AS bekor_foiz
FROM buyurtmalar
GROUP BY oy
ORDER BY oy;
--- expected
| oy | yetkazildi | bekor | jami | bekor_foiz |
| --- | ---: | ---: | ---: | ---: |
| 2026-08 | 5 | 1 | 6 | 16.7 |
| 2026-09 | 4 | 0 | 4 | 0 |
| 2026-10 | 3 | 1 | 4 | 25 |
| 2026-11 | 3 | 1 | 4 | 25 |
| 2026-12 | 2 | 0 | 6 | 0 |
--- hints
- COUNT nolni ham sanaydi. SUM ishlating yoki ELSE ni olib tashlang.
- Ustunlar tartibi: oy, yetkazildi, bekor, jami, bekor_foiz.
- Foiz: 100.0 * bekorlar soni / COUNT(*).
