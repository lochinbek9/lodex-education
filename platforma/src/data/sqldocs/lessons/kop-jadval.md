«Toshkentlik mijozlar qaysi turkumdan qancha xarid qilgan?» Shahar — `mijozlar` da, turkum — `mahsulotlar` da, ularning orasida yana ikki jadval. Katta so'rovlar qo'rqinchli ko'rinadi, aslida ular bitta harakatning takrori: yana bitta `JOIN`.

## Zanjir

```sql run rows=40
SELECT b.id, m.ism, p.nom, q.soni, q.narx
FROM buyurtmalar AS b
JOIN mijozlar           AS m ON m.id = b.mijoz_id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
JOIN mahsulotlar        AS p ON p.id = q.mahsulot_id
ORDER BY b.id, p.nom;
```

Har `JOIN` **shu paytgacha yig'ilgan** natijaga yangi jadval qo'shadi. Qadam-baqadam:

| Qadam | Qator | Bitta qator nima |
| --- | --- | --- |
| `buyurtmalar` | 24 | Buyurtma |
| `+ mijozlar` | 24 | Buyurtma, ismi bilan |
| `+ buyurtma_qatorlari` | **40** | Buyurtmadagi mahsulot |
| `+ mahsulotlar` | 40 | O'sha, nomi bilan |

Uchinchi qadamda dona **o'zgardi**. «Bir» tomonga ulansangiz (buyurtmadan mijozga), qatorlar soni o'zgarmaydi. «Ko'p» tomonga ulansangiz, ko'payadi. Shu jadvalni xayolan tuzib borgan odam yig'indida adashmaydi.

## Yozish tartibi

1. Kerakli ustunlar qaysi jadvallarda? Ularni sanang.
2. Oralaridagi yo'lni toping. Shahardan turkumgacha: `mijozlar`, `buyurtmalar`, `buyurtma_qatorlari`, `mahsulotlar`. Yo'ldagi jadvaldan ustun kerak bo'lmasa ham, u **qatnashadi**.
3. Bittalab ulang va har safar ishga tushirib, sonini ko'ring.
4. Oxirida `WHERE`, `GROUP BY`.

```sql run
SELECT p.turkum, SUM(q.soni * q.narx) AS tushum
FROM mijozlar AS m
JOIN buyurtmalar        AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
JOIN mahsulotlar        AS p ON p.id = q.mahsulot_id
WHERE m.shahar = 'Toshkent'
  AND b.holat <> 'bekor'
GROUP BY p.turkum
ORDER BY tushum DESC;
```

`INNER JOIN` larda jadvallar tartibi natijaga ta'sir qilmaydi: baza o'zi qulay tartibni tanlaydi. O'qiydigan odam uchun esa zanjir tartibida yozing.

## Chek

Do'kon cheki — tayyor misol:

```sql run rows=4
SELECT p.nom, q.soni, q.narx, q.soni * q.narx AS jami
FROM buyurtma_qatorlari AS q
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
WHERE q.buyurtma_id = 6
ORDER BY p.nom;
```

Buyurtma raqami `q` ning o'zida bor, shuning uchun `buyurtmalar` ni ulash **shart emas**. Ortiqcha jadval so'rovni sekinlashtiradi va xato ehtimolini oshiradi.

## Bir jadval ikki marta

Do'kon bir shahardan ikkinchisiga mol yuborsa, `yuk` jadvalida `qayerdan_id` va `qayerga_id` bo'ladi, ikkalasi ham `shaharlar` ga ishora qiladi. Bunday holda jadval **ikki xil taxallus** bilan ikki marta ulanadi:

```sql
SELECT y.id, a.nom AS qayerdan, b.nom AS qayerga
FROM yuk AS y
JOIN shaharlar AS a ON a.id = y.qayerdan_id
JOIN shaharlar AS b ON b.id = y.qayerga_id;
```

Bitta `JOIN` va `ON s.id = y.qayerdan_id AND s.id = y.qayerga_id` yozilsa, faqat ikkala shahar bir xil bo'lgan yuklar chiqadi.

## Natijani tekshirish

Yangi so'rovni ma'lum son bilan solishtiring. Hamma qatorlar yig'indisi buyurtmalar summasiga teng bo'lishi kerak:

```sql run rows=1
SELECT
  (SELECT SUM(soni * narx) FROM buyurtma_qatorlari) AS qatorlardan,
  (SELECT SUM(summa) FROM buyurtmalar)              AS buyurtmalardan;
```

Teng chiqdi: 3 818 000. Endi `q.soni * q.narx` bo'yicha hisobotga ishonsa bo'ladi. Ammo 40 qatorli natijada `SUM(b.summa)` yozilsa, javob **noto'g'ri** bo'ladi. Nega — [alohida mavzuda](/sql/ikki-marta).

## Xulosa

- Har `JOIN` yig'ilgan natijaga bitta jadval qo'shadi.
- «Ko'p» tomonga ulanganda natija donasi o'zgaradi.
- Bittalab ulang, qatorlar sonini kuzating.
- Ortiqcha jadvalni ulamang.

--- task
Bitta mijozning tarixi: **G'ayrat Toshmatov** (`id` = 6) olgan mahsulotlar. Ustunlar: `sana`, `nom`, `soni`, `jami` (soni × sotilgan narx). Bekor qilinganlar kirmasin. Sana, keyin nom bo'yicha tartiblang.
--- starter
SELECT b.sana, q.soni
FROM buyurtmalar AS b
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
WHERE b.mijoz_id = 6;
--- checks
tartib
nomlar
--- solution
SELECT b.sana, p.nom, q.soni, q.soni * q.narx AS jami
FROM buyurtmalar AS b
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
WHERE b.mijoz_id = 6 AND b.holat <> 'bekor'
ORDER BY b.sana, p.nom;
--- expected
| sana | nom | soni | jami |
| --- | --- | ---: | ---: |
| 2026-08-29 | Chizg'ich, 30 sm | 4 | 20000 |
| 2026-08-29 | Daftar, 48 varaq | 20 | 120000 |
| 2026-08-29 | Daftar, 96 varaq | 10 | 110000 |
| 2026-08-29 | Ruchka, ko'k | 20 | 70000 |
| 2026-10-28 | USB fleshka, 64 GB | 3 | 270000 |
| 2026-12-08 | Maktab sumkasi | 1 | 185000 |
--- hints
- Nom mahsulotlar da: JOIN mahsulotlar AS p ON p.id = q.mahsulot_id.
- Narx ikki jadvalda bor, sotilgani q.narx.

--- task
**Kitob** turkumidan xarid qilgan mijozlar: `ism`, `shahar`, `kitob_soni` (jami nechta kitob olgani). Faqat `yetkazildi` holatidagi buyurtmalar. Ko'p olgan birinchi, teng bo'lsa ism bo'yicha.
--- starter
SELECT m.ism, m.shahar
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
WHERE b.holat = 'yetkazildi';
--- checks
tartib
nomlar
--- solution
SELECT m.ism, m.shahar, SUM(q.soni) AS kitob_soni
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
WHERE b.holat = 'yetkazildi' AND p.turkum = 'Kitob'
GROUP BY m.id, m.ism, m.shahar
ORDER BY kitob_soni DESC, m.ism;
--- expected
| ism | shahar | kitob_soni |
| --- | --- | ---: |
| Aziza Karimova | Toshkent | 3 |
| Dilnoza Rahimova | Toshkent | 2 |
| Bekzod Aliyev | Samarqand | 1 |
| Eldor Yusupov | Buxoro | 1 |
| Feruza Aliyeva | Namangan | 1 |
--- hints
- Yo'l: mijozlar → buyurtmalar → buyurtma_qatorlari → mahsulotlar.
- Mijoz bo'yicha guruhlang: GROUP BY m.id, m.ism, m.shahar va SUM(q.soni).
