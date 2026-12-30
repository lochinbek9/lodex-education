Xodimning boshlig'i ham xodim. Ikkalasi bitta jadvalda: `boshliq_id` shu jadvalning o'z `id` siga ishora qiladi. «Xodim va uning boshlig'i» ro'yxatini chiqarish uchun jadval **o'ziga** bog'lanadi.

## Ikki nusxa deb tasavvur qiling

```sql run rows=8
SELECT x.ism AS xodim, x.lavozim, b.ism AS boshliq
FROM xodimlar AS x
LEFT JOIN xodimlar AS b ON b.id = x.boshliq_id
ORDER BY x.id;
```

Bitta jadval, ikki rol: `x` — xodim, `b` — boshliq. Taxallus bu yerda qulaylik emas, **majburiyat**: usiz baza qaysi nusxa haqida gap ketayotganini bilmaydi.

`LEFT JOIN` direktor uchun: uning boshlig'i yo'q. Oddiy `JOIN` da ro'yxatdan aynan direktor tushib qoladi.

`ON` ning yo'nalishini tekshirib oling. `ON x.id = b.boshliq_id` — teskarisi: endi `b` bo'ysunuvchi bo'lib qoladi. Xato chiqmaydi, faqat ma'nosi o'zgaradi.

## Qo'l ostidagilar

```sql run rows=3
SELECT b.ism AS boshliq, COUNT(*) AS odam, AVG(x.maosh) AS ortacha_maosh
FROM xodimlar AS x
JOIN xodimlar AS b ON b.id = x.boshliq_id
GROUP BY b.id, b.ism
ORDER BY odam DESC, b.id;
```

## Qatorni qator bilan solishtirish

Suhbatlarning mashhur savoli: «Boshlig'idan **ko'p** maosh oladigan xodimlarni toping». O'zini o'ziga bog'lagan odam uchun bu bitta shart:

```sql
SELECT x.ism
FROM xodimlar AS x
JOIN xodimlar AS b ON b.id = x.boshliq_id
WHERE x.maosh > b.maosh;
```

Bizning do'konda bunday odam yo'q, natija bo'sh bo'ladi. Shu usul bilan «boshlig'idan oldin ishga kirganlar» yoki «boshlig'i maoshining kamida yarmini oladiganlar» ham topiladi:

```sql run rows=5
SELECT x.ism, x.maosh, b.ism AS boshliq, b.maosh AS boshliq_maoshi
FROM xodimlar AS x
JOIN xodimlar AS b ON b.id = x.boshliq_id
WHERE x.maosh * 2 >= b.maosh AND x.boshliq_id <> 1;
```

## Juftliklar

«Bir shaharda yashaydigan mijozlar jufti» (masalan, birga yetkazib berish uchun):

```sql run rows=8
SELECT a.ism AS birinchi, b.ism AS ikkinchi, a.shahar
FROM mijozlar AS a
JOIN mijozlar AS b
  ON b.shahar = a.shahar
 AND a.id < b.id
ORDER BY a.shahar, a.id, b.id;
```

`a.id < b.id` ikki muammoni birdan yechadi. Uni olib tashlab ko'ring: har kim **o'zi bilan** juftlashadi va har juftlik ikki marta chiqadi (Aziza–Dilnoza va Dilnoza–Aziza). `a.id <> b.id` faqat birinchisini tuzatadi.

Shahri NULL bo'lganlar bir-biri bilan juftlashmadi: `NULL = NULL` rost emas. Bu yerda bu to'g'ri: ikkalasining shahri noma'lum, bir xil degani emas.

Xuddi shu andoza bilan takror yozuvlar ham topiladi: `ON a.telefon = b.telefon AND a.id < b.id`.

## CROSS JOIN: hamma juftliklar

Ba'zan to'liq ko'paytmaning **o'zi** kerak. «Har turkum va har to'lov turi» jadvali:

```sql run rows=8
SELECT t.turkum, v.tolov
FROM (SELECT DISTINCT turkum FROM mahsulotlar) AS t
CROSS JOIN (SELECT DISTINCT tolov FROM buyurtmalar) AS v
ORDER BY t.turkum, v.tolov;
```

Bu «skelet»: unga hisobni `LEFT JOIN` qilsangiz, bo'sh kataklar ham nol bilan chiqadi. O'lcham va rang, xona va soat — hamma variantlar shunday tuziladi.

## Chuqurroq daraja

Bitta o'ziga bog'lash **bitta** pog'ona beradi. Boshliqning boshlig'i uchun yana bir `LEFT JOIN` kerak. Pog'onalar soni noma'lum bo'lsa, [rekursiv so'rov](/sql/rekursiv) yoziladi.

## Xulosa

- O'ziga bog'lash — bitta jadval, ikki taxallus, ikki rol.
- Eng yuqoridagisi tushib qolmasligi uchun `LEFT JOIN`.
- Juftliklarda `a.id < b.id`.
- `CROSS JOIN` hamma variantlar skeletini tuzadi.

--- task
Har xodim uchun `ism`, `boshliq` va `farq` (boshlig'i maoshidan qancha **kam** olishi). Direktor ham chiqsin: unda `boshliq` o'rnida `—`, `farq` esa NULL. Xodim `id` si bo'yicha tartiblang.
--- starter
SELECT x.ism, b.ism AS boshliq, x.maosh - b.maosh AS farq
FROM xodimlar AS x
JOIN xodimlar AS b ON b.id = x.boshliq_id
ORDER BY x.id;
--- checks
tartib
nomlar
--- solution
SELECT
  x.ism,
  COALESCE(b.ism, '—') AS boshliq,
  b.maosh - x.maosh AS farq
FROM xodimlar AS x
LEFT JOIN xodimlar AS b ON b.id = x.boshliq_id
ORDER BY x.id;
--- expected
| ism | boshliq | farq |
| --- | --- | ---: |
| Nodira Saidova | — | NULL |
| Otabek Hamidov | Nodira Saidova | 5500000 |
| Parizod Olimova | Otabek Hamidov | 4300000 |
| Rustam Jalilov | Otabek Hamidov | 4300000 |
| Sevara Tursunova | Otabek Hamidov | 4700000 |
| Temur Zokirov | Nodira Saidova | 7200000 |
| Umida Rasulova | Temur Zokirov | 3300000 |
| Yusuf Nurmatov | Temur Zokirov | 3500000 |
--- hints
- Direktor tushib qolmasligi uchun LEFT JOIN, chiziqcha uchun COALESCE(b.ism, '—').
- Farq musbat bo'lsin: boshliq maoshidan xodimnikini ayiring.

--- task
**Bir turkumdagi**, narxi bir-biridan **10 000 so'mdan kam** farq qiladigan mahsulot juftliklari: `arzon`, `qimmat` (nomlari), `farq`. Har juftlik bir marta, arzoni chapda. Farqi kichigi birinchi, teng bo'lsa `arzon` bo'yicha.
--- starter
SELECT a.nom AS arzon, b.nom AS qimmat, b.narx - a.narx AS farq
FROM mahsulotlar AS a
JOIN mahsulotlar AS b ON b.turkum = a.turkum;
--- checks
tartib
nomlar
--- solution
SELECT a.nom AS arzon, b.nom AS qimmat, b.narx - a.narx AS farq
FROM mahsulotlar AS a
JOIN mahsulotlar AS b
  ON b.turkum = a.turkum
 AND a.narx < b.narx
WHERE b.narx - a.narx < 10000
ORDER BY farq, arzon, qimmat;
--- expected
| arzon | qimmat | farq |
| --- | --- | ---: |
| Chizg'ich, 30 sm | Daftar, 48 varaq | 1000 |
| Ruchka, ko'k | Chizg'ich, 30 sm | 1500 |
| Ruchka, ko'k | Daftar, 48 varaq | 2500 |
| Daftar, 48 varaq | Daftar, 96 varaq | 5000 |
| Chizg'ich, 30 sm | Daftar, 96 varaq | 6000 |
| Ruchka, ko'k | Daftar, 96 varaq | 7500 |
--- hints
- a.narx < b.narx sharti ham takrorni, ham o'zi bilan juftlashishni yo'q qiladi.
- WHERE b.narx - a.narx < 10000, keyin ORDER BY farq, arzon.
