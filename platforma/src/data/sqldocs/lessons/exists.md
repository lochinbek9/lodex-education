Ba'zi savollarga «qancha» ham, «qaysi» ham emas, faqat **bormi yoki yo'qmi** kerak. Mijozning kamida bitta bekor qilingan buyurtmasi bormi? Mahsulot biror marta sotilganmi? `EXISTS` shuni tekshiradi va birinchi topilganida to'xtaydi.

## Ko'rinishi

```sql run rows=3
SELECT m.id, m.ism
FROM mijozlar AS m
WHERE EXISTS (
  SELECT 1
  FROM buyurtmalar AS b
  WHERE b.mijoz_id = m.id AND b.holat = 'bekor'
);
```

Ichki so'rov kamida bitta qator qaytarsa — rost. Qaytargan **qiymati** ahamiyatsiz, shuning uchun odatda `SELECT 1` yoziladi.

Asosiy qismi `b.mijoz_id = m.id`: ichki so'rovni tashqi qatorga bog'laydi. Uni unutsangiz, savol «bazada **umuman** bekor buyurtma bormi?» ga aylanadi va hamma mijozlar chiqadi:

```sql run rows=12
SELECT m.ism
FROM mijozlar AS m
WHERE EXISTS (SELECT 1 FROM buyurtmalar AS b WHERE b.holat = 'bekor');
```

## NOT EXISTS

```sql run rows=2
SELECT m.id, m.ism
FROM mijozlar AS m
WHERE NOT EXISTS (
  SELECT 1 FROM buyurtmalar AS b WHERE b.mijoz_id = m.id
);
```

«Hech narsa buyurtma qilmaganlar». Xuddi shu natijani `LEFT JOIN ... IS NULL` ham beradi. Ikkalasi ham to'g'ri, `NOT EXISTS` da niyat ochiqroq ko'rinadi.

## NOT IN tuzog'i

Boshliq **bo'lmagan** xodimlarni topamiz: `id` si hech kimning `boshliq_id` sida uchramaydi.

```sql run rows=0
SELECT ism
FROM xodimlar
WHERE id NOT IN (SELECT boshliq_id FROM xodimlar);
```

Bo'sh! Direktorning `boshliq_id` si NULL, ro'yxatda NULL bor. `5 NOT IN (1, 2, 6, NULL)` — «5 noma'lumga ham teng emasmi?» Javob noma'lum, demak rost emas. Bitta NULL butun natijani yo'q qildi va xato chiqmadi.

`NOT EXISTS` da bu muammo yo'q:

```sql run rows=5
SELECT x.ism
FROM xodimlar AS x
WHERE NOT EXISTS (
  SELECT 1 FROM xodimlar AS y WHERE y.boshliq_id = x.id
);
```

Qoida: inkorda, ichki so'rov bilan, **`NOT EXISTS`** yozing. `NOT IN` faqat qo'lda yozilgan ro'yxat yoki NULL bo'lmasligi kafolatlangan ustun uchun. Bu savol suhbatlarda juda ko'p beriladi.

## EXISTS, IN yoki JOIN

| Savol | Vosita |
| --- | --- |
| Bormi? | `EXISTS` |
| Yo'qmi? | `NOT EXISTS` |
| Qiymat shu ro'yxatdami? | `IN` |
| Ikkinchi jadvaldan **ustun** kerak | `JOIN` |

`EXISTS` ham, `IN` ham qatorlarni **ko'paytirmaydi**: mijoz bir marta chiqadi yoki chiqmaydi. `JOIN` + `DISTINCT` bilan bir xil natija olish mumkin, lekin baza avval ko'paytirib, keyin takrorni yo'qotadi.

Tezlikda farq kam: zamonaviy bazalar `IN` va `EXISTS` ni ko'pincha bir xil bajaradi. Tanlovni ma'nosiga qarab qiling.

## COUNT bilan tekshirmang

```sql
WHERE (SELECT COUNT(*) FROM buyurtmalar AS b WHERE b.mijoz_id = m.id) > 0
```

Natija to'g'ri, lekin baza hamma buyurtmani sanab chiqadi. `EXISTS` esa birinchisida to'xtaydi. Uyda kimdir borligini bilish uchun hammani sanash shart emas.

## «Hammasi» savoli

«**Hamma** buyurtmalari yetkazilgan mijozlar» SQL'da to'g'ridan-to'g'ri yozilmaydi. Savolni teskari aylantiring: «yetkazilma**gan** buyurtmasi **yo'q** mijozlar»:

```sql run rows=4
SELECT m.ism
FROM mijozlar AS m
WHERE EXISTS (SELECT 1 FROM buyurtmalar AS b WHERE b.mijoz_id = m.id)
  AND NOT EXISTS (
    SELECT 1 FROM buyurtmalar AS b
    WHERE b.mijoz_id = m.id AND b.holat <> 'yetkazildi'
  );
```

Birinchi `EXISTS` nega kerak? Buyurtmasi umuman yo'q odamning ham «yetkazilmagani yo'q». Mantiqan rost, amalda kerakmas javob. Uni olib tashlab, kim qo'shilishini ko'ring.

## Xulosa

- `EXISTS` bor-yo'qligini tekshiradi, qatorni ko'paytirmaydi.
- Ichki so'rov tashqi qatorga bog'langan bo'lsin.
- `NOT IN` + NULL = bo'sh natija. Inkorda `NOT EXISTS`.
- «Hammasi» = «aksi yo'q».

--- task
**Sotilmagan** mahsulotlarni `NOT EXISTS` bilan toping: `nom`, `narx`. Bekor qilingan buyurtmadagi mahsulot sotilgan **hisoblanmaydi**. Nomi bo'yicha tartiblang.
--- starter
SELECT p.nom, p.narx
FROM mahsulotlar AS p
WHERE NOT EXISTS (
  SELECT 1 FROM buyurtma_qatorlari AS q
)
ORDER BY p.nom;
--- checks
tartib
kerak not exists :: NOT EXISTS dan foydalaning
--- solution
SELECT p.nom, p.narx
FROM mahsulotlar AS p
WHERE NOT EXISTS (
  SELECT 1
  FROM buyurtma_qatorlari AS q
  JOIN buyurtmalar AS b ON b.id = q.buyurtma_id
  WHERE q.mahsulot_id = p.id AND b.holat <> 'bekor'
)
ORDER BY p.nom;
--- expected
| nom | narx |
| --- | ---: |
| Ingliz tili lug'ati | 72000 |
| Noutbuk sumkasi | 240000 |
--- hints
- Ichki so'rov tashqi qatorga bog'lanmagan: WHERE q.mahsulot_id = p.id.
- Holat buyurtmalar jadvalida: ichkarida JOIN qiling va b.holat <> 'bekor' qo'shing.

--- task
**Naqd** pul bilan kamida bir marta to'lagan, lekin **karta** bilan **hech qachon** to'lamagan mijozlar: `id`, `ism`. Bekor qilinganlar ham hisobga olinadi. `id` bo'yicha tartiblang.
--- starter
SELECT DISTINCT m.id, m.ism
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
WHERE b.tolov = 'naqd' AND b.tolov <> 'karta'
ORDER BY m.id;
--- checks
tartib
--- solution
SELECT m.id, m.ism
FROM mijozlar AS m
WHERE EXISTS (SELECT 1 FROM buyurtmalar AS b WHERE b.mijoz_id = m.id AND b.tolov = 'naqd')
  AND NOT EXISTS (SELECT 1 FROM buyurtmalar AS b WHERE b.mijoz_id = m.id AND b.tolov = 'karta')
ORDER BY m.id;
--- expected
| id | ism |
| ---: | --- |
| 5 | Feruza Aliyeva |
| 9 | Jamila Umarova |
| 10 | Kamol Ergashev |
--- hints
- Boshlang'ich shart bitta qatorni tekshiradi. Kerakligi mijozning hamma qatorlari haqida.
- EXISTS (naqd) AND NOT EXISTS (karta).
