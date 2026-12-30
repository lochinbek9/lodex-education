Buyurtmalar jadvalida `mijoz_id = 6` turibdi, rahbar esa «bu kim?» deb so'raydi. Ism boshqa jadvalda. Haqiqiy ishda deyarli har savol **bir necha** jadvalga tegadi, shuning uchun suhbatda birinchi beriladigan amaliy topshiriq ham odatda bog'lash haqida bo'ladi.

## Uch xil bog'lanish

| Turi | Misol | Bazada qanday saqlanadi |
| --- | --- | --- |
| **Birga-ko'p** | Bir mijoz, ko'p buyurtma | «Ko'p» tomonda tashqi kalit: `buyurtmalar.mijoz_id` |
| **Ko'pga-ko'p** | Buyurtmada ko'p mahsulot, mahsulot ko'p buyurtmada | O'rtada **uchinchi** jadval: `buyurtma_qatorlari` |
| **Birga-bir** | Xodim va uning shaxsiy ma'lumoti | Ikkinchi jadvalda tashqi kalit, u takrorlanmas |

Eng ko'p uchraydigani birinchisi. Kalit doim **ko'p** tomonda turadi: buyurtmada bitta `mijoz_id` yetadi, mijozda esa hamma buyurtmalarining ro'yxatini saqlab bo'lmaydi.

Ko'pga-ko'p aslida ikkita birga-ko'pdan iborat:

```text
buyurtmalar  1 ──── ∞  buyurtma_qatorlari  ∞ ──── 1  mahsulotlar
```

O'rtadagi jadval shunchaki ko'prik emas. Unda bog'lanishning **o'ziga** tegishli ma'lumot ham bor: nechta olingan va qaysi narxda.

## Bog'lash aslida nima

Ikki jadvalni yonma-yon qo'ysak, har mijoz har buyurtma bilan juftlashadi:

```sql run rows=1
SELECT COUNT(*) AS juftliklar
FROM mijozlar CROSS JOIN buyurtmalar;
```

12 × 24 = 288. Ularning ko'pi ma'nosiz: Aziza yonida Bekzodning buyurtmasi. Kerakligi — kalitlari **mos** kelganlari:

```sql run rows=24
SELECT mijozlar.ism, buyurtmalar.id, buyurtmalar.sana, buyurtmalar.summa
FROM mijozlar
JOIN buyurtmalar ON buyurtmalar.mijoz_id = mijozlar.id;
```

`JOIN` ni shunday tasavvur qiling: hamma juftliklarni tuz, `ON` sharti rost bo'lganlarini qoldir. Baza ichkarida 288 juftlikni aylanib chiqmaydi, indeks yordamida tezroq topadi, lekin **natija** xuddi shunday.

## Natijaning bitta qatori

Eng muhim savol yana o'sha: natijada bitta qator nima? Mijoz bilan buyurtma bog'landi, 24 qator chiqdi. Demak, qator — **buyurtma**. Azizaning 5 ta buyurtmasi bor, uning ismi 5 marta takrorlandi. Bu xato emas, «bir» tomon «ko'p» tomonga cho'ziladi.

```sql run rows=5
SELECT m.ism, b.id, b.summa
FROM mijozlar AS m
JOIN buyurtmalar AS b ON b.mijoz_id = m.id
WHERE m.id = 1;
```

Qoida: natija donasi **ko'p tomonning** donasi bo'ladi. Buni oldindan aytib olsangiz, qatorlar soni kutilganidan chiqmaganda darhol sezasiz.

## ON ni unutsangiz

```sql run rows=60
SELECT m.ism, p.nom
FROM mijozlar AS m
JOIN mahsulotlar AS p
WHERE m.shahar = 'Toshkent';
```

4 mijoz × 15 mahsulot = 60. `ON` yo'q, SQLite va MySQL buni to'liq ko'paytma deb qabul qiladi, PostgreSQL esa xato beradi. Kichik bazada 60 qator, haqiqiy bazada million × million: so'rov serverni band qilib qo'yadi. Qatorlar soni to'satdan juda ko'paysa, birinchi navbatda `ON` ni tekshiring.

Eski kodda jadvallar vergul bilan yoziladi: `FROM mijozlar m, buyurtmalar b WHERE b.mijoz_id = m.id`. Ishlaydi, lekin bog'lash sharti saralash shartlari orasida yo'qolib ketadi. Yangi kodda `JOIN ... ON` yozing.

## Qaysi ustunlar bog'lanadi

Odatda **tashqi kalit — birlamchi kalit** jufti. Nomi bo'yicha bog'lash (`ON b.mijoz_ismi = m.ism`) ham texnik jihatdan mumkin, lekin ikki Aziza bo'lsa, buyurtmalar aralashib ketadi.

Bir xil turdagi ustunlarni tasodifan bog'lab qo'yish oson: `ON b.id = m.id`. Xato chiqmaydi, chunki ikkalasi ham son. Natija esa butunlay bema'ni: 5-buyurtma 5-mijozga «tegishli» bo'lib qoladi. Bunday xatoni faqat natijaga **ko'z tashlab** topasiz.

## Xulosa

- Kalit «ko'p» tomonda, ko'pga-ko'p uchun o'rtada alohida jadval.
- `JOIN` — juftliklar, `ON` — qaysilari qolishi.
- Natijaning bitta qatori «ko'p» tomonning bitta qatori.
- `ON` siz qatorlar ko'payib ketadi.

--- task
Har buyurtmaning yonida **mijoz ismi** chiqsin: `id` (buyurtma), `ism`, `sana`. Faqat `yangi` va `yo'lda` holatidagilar. Boshlang'ich kodda bog'lash sharti **noto'g'ri**, uni toping.
--- starter
SELECT buyurtmalar.id, mijozlar.ism, buyurtmalar.sana
FROM buyurtmalar
JOIN mijozlar ON mijozlar.id = buyurtmalar.id
WHERE buyurtmalar.holat = 'yangi';
--- checks
nomlar
--- solution
SELECT buyurtmalar.id, mijozlar.ism, buyurtmalar.sana
FROM buyurtmalar
JOIN mijozlar ON mijozlar.id = buyurtmalar.mijoz_id
WHERE buyurtmalar.holat IN ('yangi', 'yo''lda');
--- expected
| id | ism | sana |
| ---: | --- | --- |
| 21 | Ibrohim Sodiqov | 2026-12-15 |
| 22 | Dilnoza Rahimova | 2026-12-19 |
| 23 | Bekzod Aliyev | 2026-12-22 |
| 24 | Aziza Karimova | 2026-12-27 |
--- hints
- Buyurtmadagi qaysi ustun mijozga ishora qiladi? id — buyurtmaning o'z raqami.
- Ikki holat: IN ('yangi', 'yo''lda').
