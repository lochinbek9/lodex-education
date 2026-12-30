Shu paytgacha har qatordan bitta javob olardik. Rahbar esa boshqacha so'raydi: «**Jami** qancha sotdik? **O'rtacha** chek qancha? **Nechta** mijoz bor?» Ko'p qatorni **bitta songa** aylantiradigan funksiyalar **yig'uvchi** (*aggregate*) deyiladi.

## Beshta asosiy funksiya

```sql run rows=1
SELECT
  COUNT(*)   AS soni,
  SUM(summa) AS jami,
  AVG(summa) AS ortacha,
  MIN(summa) AS eng_kichik,
  MAX(summa) AS eng_katta
FROM buyurtmalar;
```

24 qator bitta qatorga aylandi. `MIN` va `MAX` matn va sana bilan ham ishlaydi: `MIN(sana)` — birinchi buyurtma kuni.

`WHERE` **oldin** bajariladi: avval qatorlar saralanadi, keyin qolgani yig'iladi.

```sql run rows=1
SELECT COUNT(*) AS soni, SUM(summa) AS tushum
FROM buyurtmalar
WHERE holat = 'yetkazildi';
```

Birinchi so'rovdagi «jami» tushum emas edi: unda bekor qilinganlar ham bor. Har qanday yig'indidan oldin so'rang: **qaysi qatorlar kirishi kerak?**

## COUNT ning uch ko'rinishi

```sql run rows=1
SELECT
  COUNT(*)               AS mijozlar,
  COUNT(telefon)         AS telefoni_bor,
  COUNT(DISTINCT shahar) AS shaharlar
FROM mijozlar;
```

| Yozuv | Nimani sanaydi |
| --- | --- |
| `COUNT(*)` | **Qatorlarni** |
| `COUNT(ustun)` | Ustuni **NULL bo'lmagan** qatorlarni |
| `COUNT(DISTINCT ustun)` | **Har xil** qiymatlarni, NULL'siz |

Suhbatda eng ko'p beriladigan savollardan biri: «`COUNT(*)` va `COUNT(ustun)` farqi nima?» Javobi shu jadvalda.

## AVG va NULL

Hamma yig'uvchi funksiyalar NULL'ni **tashlab ketadi**. `AVG` da bu javobni o'zgartiradi:

```sql run rows=1
SELECT
  AVG(chegirma)              AS belgilanganlar_boyicha,
  AVG(COALESCE(chegirma, 0)) AS hamma_boyicha
FROM mahsulotlar;
```

Birinchisi faqat chegirmasi belgilangan 7 ta mahsulotni 7 ga bo'ldi. Ikkinchisi 15 taga. Ikkalasi ham to'g'ri, lekin **har xil savolga** javob beradi:

- «Chegirma belgilangan mahsulotlarda u o'rtacha qancha?»
- «Umuman do'kon bo'yicha o'rtacha chegirma qancha?»

Hisobotda qaysi biri ekanini yozib qo'ying.

## Bo'sh natija

```sql run rows=1
SELECT COUNT(*) AS soni, SUM(summa) AS jami
FROM buyurtmalar
WHERE sana >= '2030-01-01';
```

Mos qator yo'q, lekin natijada **bitta qator bor**: `COUNT` — `0`, `SUM` esa **NULL**. Nol kerak bo'lsa: `COALESCE(SUM(summa), 0)`. Saytdagi savatda «Jami: null» chiqishining sababi odatda shu.

## Hisobni ichiga yozish

```sql run rows=1
SELECT SUM(narx * qoldiq) AS ombor_qiymati
FROM mahsulotlar;
```

Avval har qatorda ko'paytiriladi, keyin yig'iladi. `SUM(narx) * SUM(qoldiq)` — butunlay boshqa va ma'nosiz son.

O'rtacha narxni ham xuddi shunday adashtirish mumkin. «Sotilgan **bitta dona** o'rtacha qancha turgan?»

```sql run rows=1
SELECT
  AVG(narx)                          AS notogri,
  SUM(narx * soni) * 1.0 / SUM(soni) AS togri
FROM buyurtma_qatorlari;
```

Birinchisi har qatorga teng vazn beradi: 20 ta daftar ham, 1 ta sumka ham bitta ovoz. Ikkinchisi — **vaznli o'rtacha**. Farqi ikki barobardan ko'p.

## O'rtacha aldaydi

To'qqiz kishi 5 million, bittasi 100 million oladi. O'rtachasi 14,5 million, lekin bunday maoshli odam **yo'q**. Bir necha katta qiymat o'rtachani tortib ketadi. Shuning uchun tahlilda **mediana** ham qaraladi: tartiblanganda o'rtada turgan qiymat. PostgreSQL'da `PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY summa)`. SQLite'da buni [ROW_NUMBER](/sql/reyting) bilan yozish mumkin.

## Oddiy ustun bilan aralashtirish

```sql run rows=1
SELECT nom, narx FROM mahsulotlar ORDER BY narx DESC LIMIT 1;
```

«Eng qimmat mahsulotning **nomi**» shunday topiladi. `SELECT nom, MAX(narx) FROM mahsulotlar` yozgingiz keladi, lekin bu xavfli: 15 ta nom bor, natijada bitta qator, qaysi nom chiqsin? PostgreSQL xato beradi. SQLite `MAX` va `MIN` uchun mos qatorni beradi, `SUM` yoki `AVG` bilan esa **tasodifiy** nom chiqadi va xato demaydi.

`WHERE` ichida ham yig'uvchi funksiya ishlamaydi:

```sql run error
SELECT nom FROM mahsulotlar WHERE narx > AVG(narx);
```

## FILTER: bir so'rovda bir necha hisob

```sql run rows=1
SELECT
  COUNT(*)                                  AS jami,
  COUNT(*) FILTER (WHERE holat = 'bekor')   AS bekor,
  SUM(summa) FILTER (WHERE tolov = 'karta') AS kartada
FROM buyurtmalar;
```

Har funksiya o'z qatorlarini oladi. PostgreSQL ham tushunadi. MySQL'da yo'q, u yerda [CASE](/sql/case) ishlatiladi.

## Xulosa

- `COUNT(*)` qatorlar, `COUNT(ustun)` to'ldirilganlar, `COUNT(DISTINCT ustun)` har xillari.
- Yig'uvchilar NULL'ni tashlaydi, bo'sh natijada `SUM` — NULL.
- Vaznli o'rtacha: `SUM(narx * soni) / SUM(soni)`.
- Avval `WHERE`, keyin hisob. «Qaysi qatorlar kiradi?» degan savol birinchi.

--- task
2026-yil **avgust** uchun yakuniy hisob, bitta qatorda: `soni` — yetkazilgan buyurtmalar soni, `tushum` — ularning summasi, `ortacha` — o'rtacha chek, **butun songacha** yaxlitlangan. Faqat `sana` si avgustda va holati `yetkazildi` bo'lganlar.
--- starter
SELECT COUNT(*) AS soni, SUM(summa) AS tushum, AVG(summa) AS ortacha
FROM buyurtmalar;
--- checks
nomlar
--- solution
SELECT
  COUNT(*) AS soni,
  SUM(summa) AS tushum,
  ROUND(AVG(summa)) AS ortacha
FROM buyurtmalar
WHERE holat = 'yetkazildi'
  AND sana >= '2026-08-01' AND sana < '2026-09-01';
--- expected
| soni | tushum | ortacha |
| ---: | ---: | ---: |
| 5 | 1123500 | 224700 |
--- hints
- Ikki shart: holat va avgust oralig'i.
- Yaxlitlash: ROUND(AVG(summa)).

--- task
Mijozlar bazasi to'liqligi: `jami` — mijozlar soni, `telefonsiz` — telefoni yo'qlar soni, `telefon_foiz` — telefoni **borlar** foizi, bir xonagacha yaxlitlangan.
--- starter
SELECT
  COUNT(*) AS jami,
  COUNT(telefon) AS telefonsiz,
  COUNT(telefon) / COUNT(*) * 100 AS telefon_foiz
FROM mijozlar;
--- checks
nomlar
--- solution
SELECT
  COUNT(*) AS jami,
  COUNT(*) - COUNT(telefon) AS telefonsiz,
  ROUND(100.0 * COUNT(telefon) / COUNT(*), 1) AS telefon_foiz
FROM mijozlar;
--- expected
| jami | telefonsiz | telefon_foiz |
| ---: | ---: | ---: |
| 12 | 4 | 66.7 |
--- hints
- COUNT(telefon) — telefoni borlar. Yo'qlari: umumiy sondan ayiring.
- Foizda 100.0 * oldin turadi, aks holda butun bo'lish nol beradi.
