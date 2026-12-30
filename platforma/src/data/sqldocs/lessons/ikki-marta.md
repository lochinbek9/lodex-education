Hisobot chiqdi, tushum odatdagidan deyarli ikki barobar ko'p. Hamma xursand, faqat kassadagi pul mos kelmayapti. Bu SQL'dagi eng qimmat xato: so'rov ishlaydi, son ishonarli ko'rinadi, lekin **bir narsa bir necha marta sanalgan**.

## Xatoni ko'ramiz

```sql run
SELECT SUM(summa) FROM buyurtmalar; -- → 3818000
SELECT SUM(b.summa) FROM buyurtmalar AS b JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id; -- → 6771000
```

Birgina `JOIN` qo'shildi, tushum 3,8 milliondan 6,8 millionga «o'sdi». Sababi 6-buyurtmada ko'rinadi:

```sql run rows=4
SELECT b.id, b.summa, q.mahsulot_id, q.soni, q.narx
FROM buyurtmalar AS b
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
WHERE b.id = 6;
```

Buyurtmada to'rt xil mahsulot bor, demak buyurtma to'rt qatorga aylandi va 320 000 **to'rt marta** turibdi. `SUM` esa ko'rganini qo'shadi.

Qoida: `SUM` ichidagi ustun qaysi jadvaldan bo'lsa, natijaning bitta qatori **o'sha** jadvalning bitta qatori bo'lishi shart.

## Birinchi yechim: to'g'ri ustun

Dona — buyurtma qatori ekan, qatorning o'z pulini qo'shing:

```sql run
SELECT SUM(q.soni * q.narx) FROM buyurtmalar AS b JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id; -- → 3818000
```

## Ikkinchi yechim: avval yig', keyin bog'la

Ba'zan ikkala jadvaldan ham hisob kerak: buyurtma summasi **va** nechta dona. Shunda «ko'p» tomon oldindan yig'ib olinadi, bitta buyurtmaga bitta qator qoladi:

```sql run rows=24
SELECT b.id, b.summa, q.dona
FROM buyurtmalar AS b
JOIN (
  SELECT buyurtma_id, SUM(soni) AS dona
  FROM buyurtma_qatorlari
  GROUP BY buyurtma_id
) AS q ON q.buyurtma_id = b.id;
```

Qavs ichidagi so'rov kichik jadvaldek ishlaydi. 24 qator: dona o'zgarmadi, `SUM(b.summa)` endi xavfsiz.

## DISTINCT yechim emas

`SUM(DISTINCT b.summa)` yozish vasvasasi bor. Natijasi:

```sql run
SELECT SUM(DISTINCT b.summa) FROM buyurtmalar AS b JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id; -- → 3263000
```

3 818 000 emas. `DISTINCT` bir xil **summalarni** olib tashlaydi, bir xil buyurtmalarni emas: 130 000 so'mlik ikki xil buyurtma bittaga aylandi. Bu yanada yomon xato, chunki son haqiqiysiga yaqinroq va shubha uyg'otmaydi.

`COUNT(DISTINCT b.id)` esa to'g'ri ishlaydi: `id` takrorlanmas. Sanoqda yordam beradi, yig'indida yo'q.

## O'rtacha ham buziladi

```sql run rows=1
SELECT
  (SELECT AVG(summa) FROM buyurtmalar) AS haqiqiy,
  AVG(b.summa)                         AS bogliq_holda
FROM buyurtmalar AS b
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id;
```

Ko'p qatorli buyurtmalar ko'proq «ovoz» oldi. Yig'indidan farqli o'laroq, bunda natija ikki barobar emas, shunchaki biroz boshqa: sezish qiyin.

## Ikki «ko'p» bitta so'rovda

Eng og'ir ko'rinishi: bir jadvalga **ikkita** ko'p tomon ulanadi. Mijozda 5 ta buyurtma va 3 ta qo'ng'iroq bo'lsa, `JOIN` lar 5 × 3 = 15 qator beradi: buyurtmalar uch marta, qo'ng'iroqlar besh marta sanaladi. Har birini **alohida** yig'ib, keyin ulang. Xodimlar misolida:

```sql run rows=3
SELECT b.ism, b.maosh, j.odam, j.jami_maosh
FROM xodimlar AS b
JOIN (
  SELECT boshliq_id, COUNT(*) AS odam, SUM(maosh) AS jami_maosh
  FROM xodimlar
  WHERE boshliq_id IS NOT NULL
  GROUP BY boshliq_id
) AS j ON j.boshliq_id = b.id
ORDER BY b.id;
```

## O'zingizni himoya qiling

1. Har `JOIN` dan oldin va keyin `COUNT(*)` ni solishtiring. O'zgardimi? Kutilganmi?
2. Bitta kalit bo'yicha takror bormi: `GROUP BY b.id HAVING COUNT(*) > 1`.
3. Yakuniy sonni `JOIN` siz hisoblangan son bilan solishtiring.
4. Kodni ko'rayotganda `SUM(bir_tomon.ustun)` va «ko'p» tomonga `JOIN` yonma-yon tursa, to'xtab tekshiring.

## Xulosa

- «Ko'p» tomonga `JOIN` «bir» tomon qatorlarini takrorlaydi.
- `SUM` natija donasiga mos ustunni olsin yoki ko'p tomon oldindan yig'ilsin.
- `SUM(DISTINCT ...)` xatoni yashiradi, tuzatmaydi.
- Yakunni `JOIN` siz son bilan solishtiring.

--- task
Shaharlar hisoboti **xato**: tushum ko'payib ketgan. Tuzating. `shahar`, `tushum` (buyurtmalar summasi), `dona` (jami mahsulot donasi). Hamma holatlar kiradi, shahri NULL ham alohida qatorda. Tushumi kattasi birinchi.
--- starter
SELECT m.shahar, SUM(b.summa) AS tushum, SUM(q.soni) AS dona
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
GROUP BY m.shahar
ORDER BY tushum DESC;
--- checks
tartib
nomlar
--- solution
SELECT m.shahar, SUM(q.soni * q.narx) AS tushum, SUM(q.soni) AS dona
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
GROUP BY m.shahar
ORDER BY tushum DESC;
--- expected
| shahar | tushum | dona |
| --- | ---: | ---: |
| Toshkent | 2196500 | 92 |
| Samarqand | 580000 | 31 |
| Farg'ona | 396000 | 6 |
| NULL | 300000 | 2 |
| Buxoro | 297500 | 12 |
| Namangan | 48000 | 1 |
--- hints
- Natijaning bitta qatori — buyurtma qatori. b.summa esa butun buyurtmaniki.
- Qatorning o'z puli: q.soni * q.narx.

--- task
Har mijoz uchun `ism`, `buyurtma` (buyurtmalar soni), `jami` (**summa** yig'indisi), `tur` (olgan **har xil** mahsulotlari soni). Bekor qilinganlar kirmaydi, buyurtmasi borlar chiqadi. Jami kattasi birinchi.
--- starter
SELECT m.ism, COUNT(*) AS buyurtma, SUM(b.summa) AS jami, COUNT(q.mahsulot_id) AS tur
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
WHERE b.holat <> 'bekor'
GROUP BY m.id, m.ism
ORDER BY jami DESC;
--- checks
tartib
nomlar
--- solution
SELECT
  m.ism,
  COUNT(DISTINCT b.id) AS buyurtma,
  SUM(q.soni * q.narx) AS jami,
  COUNT(DISTINCT q.mahsulot_id) AS tur
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
WHERE b.holat <> 'bekor'
GROUP BY m.id, m.ism
ORDER BY jami DESC;
--- expected
| ism | buyurtma | jami | tur |
| --- | ---: | ---: | ---: |
| Aziza Karimova | 5 | 944500 | 9 |
| G'ayrat Toshmatov | 3 | 775000 | 6 |
| Ibrohim Sodiqov | 2 | 396000 | 4 |
| Dilnoza Rahimova | 3 | 387000 | 3 |
| Bekzod Aliyev | 3 | 334000 | 6 |
| Hilola Nazarova | 2 | 246000 | 3 |
| Eldor Yusupov | 1 | 95000 | 1 |
| Kamol Ergashev | 1 | 72500 | 2 |
| Feruza Aliyeva | 1 | 48000 | 1 |
--- hints
- Buyurtmalar soni: COUNT(DISTINCT b.id). Mahsulot turlari ham xuddi shunday.
- Jami uchun DISTINCT yaramaydi, qatorning puli: q.soni * q.narx.
