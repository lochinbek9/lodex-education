`JOIN` ning o'zi yozilsa, bu `INNER JOIN`: ikkala tomonda ham **jufti bor** qatorlargina qoladi. Eng ko'p ishlatiladigan turi shu.

## Taxallus bilan yozish

```sql run rows=24
SELECT b.id, b.sana, m.ism, m.shahar, b.summa
FROM buyurtmalar AS b
JOIN mijozlar    AS m ON m.id = b.mijoz_id
ORDER BY b.sana;
```

Jadvalga qisqa nom beriladi, keyin har ustun oldida o'sha nom turadi. Taxallus berilgandan keyin to'liq nom **ishlamaydi**: `buyurtmalar.id` deb yozsangiz, xato chiqadi. `AS` ni jadvalda ko'pchilik tashlab yozadi: `FROM buyurtmalar b`.

`m` va `b` kabi harflar yetarli, lekin ma'noli bo'lsin. `a`, `b`, `c` deb tartib bilan nomlangan so'rovni bir haftadan keyin o'zingiz ham o'qiy olmaysiz.

## Bir xil nomli ustun

`id` ikkala jadvalda ham bor:

```sql run error
SELECT id, ism, summa
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id;
```

Bir necha jadvalli so'rovda **hamma** ustunning oldiga jadval nomini yozing, noyob bo'lsa ham. Ertaga ikkinchi jadvalga ham `summa` ustuni qo'shilsa, yozmagan so'rovlaringiz bir kunda sinadi.

Natijada ikkala `id` kerak bo'lsa, nomlarini ajrating: `b.id AS buyurtma_id, m.id AS mijoz_id`.

## Saralash va guruhlash

Bog'langandan keyin hammasi avvalgidek ishlaydi. «Shaharlar bo'yicha tushum»:

```sql run rows=5
SELECT m.shahar, COUNT(*) AS soni, SUM(b.summa) AS tushum
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id
WHERE b.holat <> 'bekor'
GROUP BY m.shahar
ORDER BY tushum DESC;
```

Bajarilish tartibida `JOIN` birinchi qadamga, `FROM` ga kiradi. Demak, `WHERE` tayyor bog'langan qatorlarni ko'radi va ikkala jadvalning ustunidan foydalana oladi.

## Mijoz bo'yicha guruhlash

```sql run rows=3
SELECT m.id, m.ism, COUNT(*) AS soni, SUM(b.summa) AS jami
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id
WHERE b.holat <> 'bekor'
GROUP BY m.id, m.ism
ORDER BY jami DESC
LIMIT 3;
```

Faqat `m.ism` bo'yicha guruhlamang: ikki xil «Aziza Karimova» bo'lsa, xaridlari qo'shilib, bitta soxta VIP mijoz chiqadi. `id` guruhda tursin.

## Kim yo'qoldi

Bazada 12 mijoz bor. So'rovda nechtasi chiqadi?

```sql run
SELECT COUNT(DISTINCT m.id) FROM mijozlar AS m JOIN buyurtmalar AS b ON b.mijoz_id = m.id; -- → 10
```

Laylo va Murod hech narsa buyurtma qilmagan: jufti yo'q, natijada ham yo'q. Xato ham, ogohlantirish ham bo'lmaydi. Hisobot «hamma mijozlar» deb atalsa, bu noto'g'ri bo'ladi.

NULL kalitli qatorlar ham tushib qoladi: `NULL = 5` rost emas. Har `INNER JOIN` dan keyin qatorlar sonini boshlang'ich jadval bilan solishtiring. Kamaygan bo'lsa, kim tushib qolganini va bu to'g'rimi, bilib oling. Tushib qolmasin desangiz, keyingi mavzudagi [LEFT JOIN](/sql/left-join) kerak.

## USING

Ustun nomi ikkala jadvalda bir xil bo'lsa, `ON a.buyurtma_id = b.buyurtma_id` o'rniga `USING (buyurtma_id)` deb yozish mumkin. `NATURAL JOIN` ham bor: u bir xil nomli **hamma** ustunni o'zi bog'laydi. Uni ishlatmang: bizda ikkala jadvalda `id` bor, `NATURAL JOIN` aynan bema'ni `id = id` ni bog'laydi.

## ON da bir necha shart

Shart faqat tenglik bo'lishi shart emas. «Buyurtma mijoz ro'yxatdan o'tgan kundan **keyin** 120 kun ichida berilganmi?»:

```sql run
SELECT m.ism, m.royxat_sana, b.sana
FROM mijozlar AS m
JOIN buyurtmalar AS b
  ON b.mijoz_id = m.id
 AND b.sana <= date(m.royxat_sana, '+120 days');
```

`INNER JOIN` da qo'shimcha shartni `ON` ga ham, `WHERE` ga ham yozish mumkin, natija bir xil. Odat: bog'lash sharti `ON` da, saralash `WHERE` da. `LEFT JOIN` da esa farqi **katta** bo'ladi.

## Xulosa

- `INNER JOIN` faqat jufti bor qatorlarni qoldiradi.
- Taxallus bering va har ustun oldiga yozing.
- Odam bo'yicha guruhlaganda `id` ham guruhda bo'lsin.
- Qatorlar kamaydimi, tekshiring.

--- task
Kuryer uchun ro'yxat: holati `yo'lda` bo'lgan buyurtmalar. Ustunlar: `buyurtma` (raqami), `ism`, `shahar`, `telefon`. Buyurtma raqami bo'yicha tartiblang.
--- starter
SELECT id AS buyurtma, ism, shahar, telefon
FROM buyurtmalar
JOIN mijozlar ON mijoz_id = id
WHERE holat = 'yo''lda';
--- checks
tartib
nomlar
--- solution
SELECT b.id AS buyurtma, m.ism, m.shahar, m.telefon
FROM buyurtmalar AS b
JOIN mijozlar AS m ON m.id = b.mijoz_id
WHERE b.holat = 'yo''lda'
ORDER BY b.id;
--- expected
| buyurtma | ism | shahar | telefon |
| ---: | --- | --- | --- |
| 21 | Ibrohim Sodiqov | Farg'ona | +998 97 000-00-08 |
| 22 | Dilnoza Rahimova | Toshkent | +998 91 000-00-03 |
| 23 | Bekzod Aliyev | Samarqand | NULL |
--- hints
- id ikkala jadvalda bor. Taxallus bering: buyurtmalar AS b, mijozlar AS m.
- ON m.id = b.mijoz_id, SELECT da b.id AS buyurtma.

--- task
Qaysi mahsulot qancha pul keltirgan? `buyurtma_qatorlari` va `mahsulotlar` dan: `nom`, `dona` (jami soni), `tushum` (soni × **sotilgan paytdagi** narx). Tushumi eng katta **beshta** mahsulot.
--- starter
SELECT p.nom, SUM(q.soni) AS dona, SUM(q.soni * p.narx) AS tushum
FROM buyurtma_qatorlari AS q
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
GROUP BY p.id, p.nom;
--- checks
tartib
nomlar
--- solution
SELECT p.nom, SUM(q.soni) AS dona, SUM(q.soni * q.narx) AS tushum
FROM buyurtma_qatorlari AS q
JOIN mahsulotlar AS p ON p.id = q.mahsulot_id
GROUP BY p.id, p.nom
ORDER BY tushum DESC
LIMIT 5;
--- expected
| nom | dona | tushum |
| --- | ---: | ---: |
| Maktab sumkasi | 4 | 740000 |
| Quloqchin | 4 | 600000 |
| USB fleshka, 64 GB | 6 | 540000 |
| Stol chirog'i | 3 | 390000 |
| Python darsligi | 3 | 280000 |
--- hints
- narx ikkala jadvalda bor. p.narx — hozirgi, q.narx — sotilgan paytdagi.
- ORDER BY tushum DESC LIMIT 5.
