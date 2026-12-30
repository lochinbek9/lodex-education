Bank bir hisobdan 500 ming yechdi, ikkinchisiga qo'shishdan oldin server o'chib qoldi. Pul qayerda? To'g'ri ishlaydigan bazada bunday bo'lmaydi: ikkala amal **bitta tranzaksiya**, yo ikkalasi bajariladi, yo hech biri.

## BEGIN va COMMIT

Yangi buyurtma — kamida uch amal: buyurtma, uning qatori va ombordan ayirish.

```sql run rows=1
BEGIN;

INSERT INTO buyurtmalar (id, mijoz_id, sana, holat, tolov, summa)
VALUES (25, 11, '2026-12-30', 'yangi', 'karta', 130000);

INSERT INTO buyurtma_qatorlari VALUES (25, 13, 1, 130000);

UPDATE mahsulotlar SET qoldiq = qoldiq - 1 WHERE id = 13;

COMMIT;

SELECT nom, qoldiq FROM mahsulotlar WHERE id = 13;
```

`BEGIN` dan `COMMIT` gacha hammasi bitta butun. `COMMIT` gacha boshqa foydalanuvchilar o'zgarishni **ko'rmaydi**. O'rtada elektr o'chsa, baza qayta yonganda hech narsa bo'lmagandek turadi.

## ROLLBACK

```sql run rows=1 note
BEGIN;
DELETE FROM buyurtma_qatorlari;
SELECT COUNT(*) AS ichida FROM buyurtma_qatorlari;
ROLLBACK;

SELECT COUNT(*) AS keyin FROM buyurtma_qatorlari;
```

Ichkarida 0, `ROLLBACK` dan keyin 40. O'ylab turib tasdiqlash imkoni shu. Haqiqiy bazada qo'lda tuzatish kiritayotganda:

```sql
BEGIN;
UPDATE mijozlar SET shahar = 'Toshkent' WHERE shahar = 'Tashkent';
-- 37 ta qator o'zgardi. Kutilgani 37 edimi?
COMMIT;      -- ha
-- ROLLBACK; -- yo'q
```

Diqqat: tranzaksiyani ochib, tushlikka chiqib ketmang. Siz o'zgartirgan qatorlar **qulflangan** turadi va boshqalar kutib qoladi.

## BEGIN yozilmasa

Har buyruq o'zi alohida tranzaksiya: `UPDATE` 1000 qatorning 500-sida xatoga uchrasa, birinchi 499 tasi ham qaytariladi. Ikki buyruqni bog'lash uchun esa `BEGIN` shart. `COMMIT` ni ochilmagan tranzaksiyada yozsangiz:

```sql run error
UPDATE mahsulotlar SET narx = 7000 WHERE id = 1;
COMMIT;
```

## Xato chiqqanda

```sql run error
BEGIN;
UPDATE mahsulotlar SET qoldiq = qoldiq - 1 WHERE id = 13;
INSERT INTO buyurtma_qatorlari VALUES (99, 13, 1, 130000);
COMMIT;
```

99-buyurtma yo'q, `INSERT` rad etildi. Birinchi `UPDATE` esa hali **ochiq** tranzaksiyada turibdi. Endi kim `ROLLBACK` qiladi? Baza turiga qarab farq qiladi:

- PostgreSQL xatodan keyin tranzaksiyani «buzilgan» deb belgilaydi: `ROLLBACK` dan boshqa hamma buyruqni rad etadi.
- SQLite va MySQL'da davom etib, `COMMIT` ham qilish **mumkin**: yarim ish saqlanib qoladi.

Shuning uchun dastur kodida bu doim ochiq yoziladi. Python'da:

```python
try:
    db.execute("BEGIN")
    # ... amallar
    db.execute("COMMIT")
except Exception:
    db.execute("ROLLBACK")
    raise
```

## ACID

Suhbatning klassik savoli. To'rt harf, to'rt va'da:

| Harf | Nomi | Va'da |
| --- | --- | --- |
| **A** | Atomarlik | Yo hammasi, yo hech narsa |
| **C** | Izchillik | Cheklovlar buzilgan holda saqlanmaydi |
| **I** | Ajratilganlik | Bir vaqtdagi tranzaksiyalar bir-biriga xalaqit bermaydi |
| **D** | Mustahkamlik | `COMMIT` dan keyin elektr o'chsa ham yo'qolmaydi |

## Ikki kishi bir vaqtda

Oxirgi bitta quloqchinni ikki mijoz bir soniyada sotib olmoqchi. Dastur avval qoldiqni o'qib, keyin yozsa, ikkalasi ham «1 ta bor» deb ko'radi va qoldiq −1 bo'ladi. Uch himoya:

**1. Shartni buyruqning o'ziga yozish**:

```sql run rows=1
UPDATE mahsulotlar
SET qoldiq = qoldiq - 1
WHERE id = 14 AND qoldiq >= 1;

SELECT nom, qoldiq FROM mahsulotlar WHERE id = 14;
```

«0 ta qator o'zgardi» — quloqchin tugagan ekan, dastur buyurtmani rad etadi. Eng sodda va eng ishonchli yo'l.

**2. Cheklov**: `CHECK (qoldiq >= 0)`. Dastur adashsa ham baza o'tkazmaydi.

**3. Qulflash**: PostgreSQL va MySQL'da `SELECT ... FOR UPDATE` qatorni tranzaksiya oxirigacha band qiladi, boshqalar kutadi.

Ikki tranzaksiya bir-birining qulfini kutib qolsa, bu **deadlock**. Baza buni sezib, bittasini bekor qiladi, dastur uni qaytadan bajarishi kerak. Oldini olish: qatorlarni doim bir xil tartibda (masalan, `id` bo'yicha) o'zgartirish.

## Ajratish darajalari

`READ COMMITTED` (PostgreSQL'da sukut) — har buyruq o'sha paytda tasdiqlangan ma'lumotni ko'radi. `REPEATABLE READ` — butun tranzaksiya davomida bir xil manzara: uzun hisobotlar uchun. `SERIALIZABLE` — xuddi navbat bilan bajarilgandek, eng qattiq va eng sekin. Hozircha nomlarini bilish yetarli.

## Xulosa

- Bog'liq amallar `BEGIN ... COMMIT` ichida, shubha bo'lsa `ROLLBACK`.
- `COMMIT` gacha boshqalar ko'rmaydi, keyin yo'qolmaydi.
- «O'qib, keyin yozish» o'rniga shartni `UPDATE` ning o'ziga yozing.
- Tranzaksiya qisqa bo'lsin.

--- task
**24-buyurtma bekor qilindi.** Bitta tranzaksiyada: buyurtmaning `holat` ini `bekor` qiling va undagi mahsulotlarni omborga **qaytaring** (14-mahsulotdan 1 ta, 15-mahsulotdan 1 ta).
--- starter
BEGIN;

UPDATE buyurtmalar SET holat = 'bekor';

ROLLBACK;
--- checks
keyin SELECT 'buyurtma ' || id AS nima, holat AS qiymat FROM buyurtmalar WHERE id >= 22 UNION ALL SELECT nom, CAST(qoldiq AS TEXT) FROM mahsulotlar WHERE id IN (13, 14, 15)
kerak \bbegin\b[\s\S]*\bcommit\b :: Amallarni BEGIN va COMMIT orasiga oling
--- solution
BEGIN;

UPDATE buyurtmalar SET holat = 'bekor' WHERE id = 24;
UPDATE mahsulotlar SET qoldiq = qoldiq + 1 WHERE id IN (14, 15);

COMMIT;
--- expected
| nima | qiymat |
| --- | --- |
| buyurtma 22 | yo'lda |
| buyurtma 23 | yo'lda |
| buyurtma 24 | bekor |
| Stol chirog'i | 7 |
| Quloqchin | 1 |
| USB fleshka, 64 GB | 23 |
--- hints
- WHERE id = 24 unutilgan: hamma buyurtma bekor bo'lib qoladi.
- Omborga qaytarish: qoldiq = qoldiq + 1. Oxirida ROLLBACK emas, COMMIT.

--- task
Laylo (`mijoz_id` = 11) **2 ta** `Kichkina shahzoda` (`id` = 8) olmoqda, hozirgi narxda, chegirmasiz. Bitta tranzaksiyada: `buyurtmalar` ga qator (`id` 50, sana `2026-12-31`, holat `yangi`, to'lov `naqd`, summasi to'g'ri hisoblangan), `buyurtma_qatorlari` ga qator va ombordan ayirish. Narxni qo'lda yozmang, `mahsulotlar` dan **so'rov bilan** oling: u o'zgargan bo'lishi mumkin.
--- starter
BEGIN;

INSERT INTO buyurtmalar (id, mijoz_id, sana, holat, tolov, summa)
VALUES (50, 11, '2026-12-31', 'yangi', 'naqd', 36000);

COMMIT;
--- checks
keyin SELECT b.id, b.mijoz_id, b.sana, b.holat, b.tolov, b.summa, q.mahsulot_id, q.soni, q.narx, p.qoldiq FROM buyurtmalar AS b LEFT JOIN buyurtma_qatorlari AS q ON q.buyurtma_id = b.id LEFT JOIN mahsulotlar AS p ON p.id = q.mahsulot_id WHERE b.mijoz_id = 11
kerak \bbegin\b[\s\S]*\bcommit\b :: Amallarni BEGIN va COMMIT orasiga oling
--- solution
BEGIN;

INSERT INTO buyurtmalar (id, mijoz_id, sana, holat, tolov, summa)
SELECT 50, 11, '2026-12-31', 'yangi', 'naqd', narx * 2
FROM mahsulotlar
WHERE id = 8;

INSERT INTO buyurtma_qatorlari (buyurtma_id, mahsulot_id, soni, narx)
SELECT 50, id, 2, narx
FROM mahsulotlar
WHERE id = 8;

UPDATE mahsulotlar SET qoldiq = qoldiq - 2 WHERE id = 8;

COMMIT;
--- expected
| id | mijoz_id | sana | holat | tolov | summa | mahsulot_id | soni | narx | qoldiq |
| ---: | ---: | --- | --- | --- | ---: | ---: | ---: | ---: | ---: |
| 50 | 11 | 2026-12-31 | yangi | naqd | 72000 | 8 | 2 | 36000 | 28 |
--- hints
- INSERT ... SELECT: SELECT 50, 11, '2026-12-31', 'yangi', 'naqd', narx * 2 FROM mahsulotlar WHERE id = 8.
- Qator ham shunday: SELECT 50, id, 2, narx FROM mahsulotlar WHERE id = 8.
- Tashqi kalit tufayli avval buyurtma, keyin uning qatori yoziladi. Oxirida qoldiq - 2.
