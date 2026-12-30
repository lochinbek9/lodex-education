«O'rtachadan qimmat mahsulotlar qaysilar?» O'rtachani bilish uchun bitta so'rov, solishtirish uchun ikkinchisi kerak. Birinchisining javobini qo'lda ko'chirib yozsangiz, ertaga narx o'zgarganda u eskiradi. **Ichki so'rov** ikkalasini birlashtiradi.

## Bitta qiymat

```sql run rows=6
SELECT nom, narx
FROM mahsulotlar
WHERE narx > (SELECT AVG(narx) FROM mahsulotlar)
ORDER BY narx DESC;
```

Qavs ichi avval bajariladi va bitta songa aylanadi: 77 566,67. Keyin tashqi so'rov oddiy shart bilan davom etadi. `WHERE narx > AVG(narx)` ishlamasligini eslang: bu uning to'g'ri yozilishi.

Bunday so'rov **bitta qator, bitta ustun** qaytarishi kerak. Bir necha qator qaytarsa, PostgreSQL xato beradi: `more than one row returned by a subquery`. SQLite esa indamay **birinchisini** oladi. Shuning uchun `=` yonida ichki so'rov tursa, uning bitta qator qaytarishiga ishonch hosil qiling: yig'uvchi funksiya, `id` bo'yicha shart yoki `ORDER BY ... LIMIT 1`.

`SELECT` da ham ishlaydi:

```sql run rows=5
SELECT
  nom,
  narx,
  narx - (SELECT MIN(narx) FROM mahsulotlar WHERE turkum = 'Kanselyariya') AS eng_arzondan_farqi
FROM mahsulotlar
WHERE turkum = 'Kanselyariya';
```

## Ro'yxat: IN

```sql run
SELECT ism, telefon
FROM mijozlar
WHERE id IN (
  SELECT mijoz_id
  FROM buyurtmalar
  WHERE summa > 250000 AND holat <> 'bekor'
);
```

Bu yerda ichki so'rov ko'p qator, lekin **bitta ustun** qaytaradi. `JOIN` bilan ham yozsa bo'lardi, farqi muhim: `JOIN` da ikki marta katta xarid qilgan mijoz **ikki marta** chiqadi, `IN` da bir marta. Faqat bor-yo'qligi kerak bo'lib, ikkinchi jadvaldan ustun kerak bo'lmasa, `IN` yoki [EXISTS](/sql/exists) to'g'riroq.

Ustunlar soni noto'g'ri bo'lsa:

```sql run error
SELECT ism FROM mijozlar
WHERE id IN (SELECT mijoz_id, summa FROM buyurtmalar);
```

## Jadval o'rnida

`FROM` da ham ichki so'rov turishi mumkin. «Mijozlar **o'rtacha** qancha xarid qiladi?» Avval har mijoz yig'iladi, keyin yig'indilarning o'rtachasi olinadi:

```sql run rows=1
SELECT COUNT(*) AS mijoz, ROUND(AVG(jami)) AS ortacha_mijoz
FROM (
  SELECT mijoz_id, SUM(summa) AS jami
  FROM buyurtmalar
  WHERE holat <> 'bekor'
  GROUP BY mijoz_id
) AS m;
```

`AVG(SUM(summa))` deb yozib bo'lmaydi: yig'uvchi ichida yig'uvchi. Ikki bosqichli hisob uchun ikki bosqichli so'rov.

`AS m` — ichki jadvalning nomi. SQLite'da shart emas, PostgreSQL'ning 16-versiyasigacha va MySQL'da **majburiy**. Doim yozing.

## Bog'langan ichki so'rov

Shu paytgacha ichki so'rov mustaqil edi: uni ajratib, alohida ishga tushirsa bo'lardi. Endi «**o'z turkumining** o'rtachasidan qimmat mahsulotlar»:

```sql run rows=7
SELECT p.nom, p.turkum, p.narx
FROM mahsulotlar AS p
WHERE p.narx > (
  SELECT AVG(x.narx)
  FROM mahsulotlar AS x
  WHERE x.turkum = p.turkum
)
ORDER BY p.turkum, p.narx DESC;
```

`x.turkum = p.turkum` tashqi qatorga ishora qiladi. Mantiqan ichki so'rov tashqi so'rovning **har qatori uchun qaytadan** bajariladi: kitobga kelganda kitoblarning o'rtachasi, sumkaga kelganda sumkalarniki.

Qulay, lekin 100 ming qatorda 100 ming marta hisoblash degani. Baza ba'zilarini o'zi tezlashtiradi, hammasini emas. Sekin bo'lsa, oldindan guruhlab `JOIN` qiling yoki [oynali funksiya](/sql/reyting) yozing.

Mashhur «har mijozning **oxirgi** buyurtmasi»:

```sql run rows=10
SELECT b.mijoz_id, b.id, b.sana, b.summa
FROM buyurtmalar AS b
WHERE b.sana = (
  SELECT MAX(x.sana) FROM buyurtmalar AS x WHERE x.mijoz_id = b.mijoz_id
)
ORDER BY b.mijoz_id;
```

Bir kunda ikki buyurtma bo'lsa, ikkalasi ham chiqadi. Aynan bittasi kerak bo'lsa, `ROW_NUMBER` ishlatiladi.

## Yashirin tuzoq: nom adashganda

```sql run rows=12
SELECT ism
FROM mijozlar
WHERE id IN (SELECT id FROM buyurtmalar WHERE mijozlar.id = id);
```

Bu so'rov xatosiz ishlaydi va hamma mijozni qaytaradi, holbuki ikki kishi hech narsa olmagan. `mijoz_id` o'rniga `id` yozilgan: buyurtma raqami mijoz raqami bilan solishtirildi. Undan ham ayyori: ichki jadvalda **yo'q** ustunni yozsangiz, baza uni tashqi jadvaldan topib oladi va xato bermaydi. Ichki so'rovda ham taxallus yozing.

## Xulosa

- `=`, `>` yonida ichki so'rov bitta qiymat qaytarsin, `IN` yonida bitta ustun.
- `IN` qatorlarni ko'paytirmaydi, `JOIN` ko'paytirishi mumkin.
- Yig'indining o'rtachasi — ikki bosqich, `FROM` dagi ichki so'rov.
- Bog'langan ichki so'rov har qator uchun hisoblanadi. Taxallusni unutmang.

--- task
O'rtacha chekdan **katta** buyurtmalar. O'rtacha faqat `yetkazildi` holatidagilar bo'yicha hisoblanadi, chiqadigan buyurtmalar ham faqat `yetkazildi`. Ustunlar: `id`, `summa`, `farq` (o'rtachadan qancha ko'p, butun songacha yaxlitlangan). Kattasi birinchi.
--- starter
SELECT id, summa
FROM buyurtmalar
WHERE holat = 'yetkazildi' AND summa > AVG(summa);
--- checks
tartib
nomlar
--- solution
SELECT
  id,
  summa,
  ROUND(summa - (SELECT AVG(summa) FROM buyurtmalar WHERE holat = 'yetkazildi')) AS farq
FROM buyurtmalar
WHERE holat = 'yetkazildi'
  AND summa > (SELECT AVG(summa) FROM buyurtmalar WHERE holat = 'yetkazildi')
ORDER BY summa DESC;
--- expected
| id | summa | farq |
| ---: | ---: | ---: |
| 4 | 418000 | 261294 |
| 6 | 320000 | 163294 |
| 14 | 270000 | 113294 |
| 9 | 240000 | 83294 |
| 2 | 185000 | 28294 |
| 20 | 185000 | 28294 |
--- hints
- AVG(summa) ni qavs ichidagi SELECT ga oling, holat sharti u yerda ham kerak.
- O'sha ichki so'rov farq ustunida ham takrorlanadi.

--- task
**Har turkumning eng qimmat** mahsuloti: `turkum`, `nom`, `narx`. Turkum bo'yicha tartiblang.
--- starter
SELECT turkum, nom, narx
FROM mahsulotlar
WHERE narx = (SELECT MAX(narx) FROM mahsulotlar)
ORDER BY turkum;
--- checks
tartib
--- solution
SELECT p.turkum, p.nom, p.narx
FROM mahsulotlar AS p
WHERE p.narx = (
  SELECT MAX(x.narx) FROM mahsulotlar AS x WHERE x.turkum = p.turkum
)
ORDER BY p.turkum;
--- expected
| turkum | nom | narx |
| --- | --- | ---: |
| Kanselyariya | Rangli qalam, 12 ta | 24000 |
| Kitob | Python darsligi | 95000 |
| Sumka | Noutbuk sumkasi | 240000 |
| Texnika | Quloqchin | 150000 |
--- hints
- Boshlang'ich kod butun do'kon bo'yicha eng qimmatini oladi.
- Ichki so'rovni tashqi qatorga bog'lang: WHERE x.turkum = p.turkum.
