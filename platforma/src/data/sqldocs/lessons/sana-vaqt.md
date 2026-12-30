«O'tgan oyda qancha sotildi?», «Buyurtma necha kunda yetib bordi?», «Kim bir yildan beri ishlaydi?» Hisobotlarning yarmi vaqt haqida. Sana bilan ishlash har bazada biroz boshqacha, lekin fikrlash tartibi bir xil.

## Nega aynan 2026-12-31

`YYYY-MM-DD` — xalqaro ISO 8601 ko'rinishi. Uch afzalligi bor:

- alifbo tartibi vaqt tartibi bilan **bir xil**, demak `<`, `>`, `ORDER BY` to'g'ri ishlaydi;
- `03/04/2026` qaysi oy ekanini bahslashish shart emas;
- hamma baza va dasturlash tili tushunadi.

Oy va kun **ikki xonali**: `2026-9-5` emas, `2026-09-05`. Aks holda tartib buziladi:

```sql run
SELECT '2026-9-5' > '2026-10-01'; -- → 1
SELECT '2026-09-05' > '2026-10-01'; -- → 0
```

`31.12.2026` ko'rinishi faqat **ekranda** yasaladi, bazada saqlanmaydi.

## strftime: bo'lagini olish

SQLite'da `strftime(andoza, sana)`:

```sql run
SELECT strftime('%Y', '2026-12-31'); -- → 2026
SELECT strftime('%Y-%m', '2026-12-31'); -- → 2026-12
SELECT strftime('%d.%m.%Y', '2026-12-31'); -- → 31.12.2026
SELECT strftime('%w', '2026-12-31'); -- → 4
```

| Belgi | Nima |
| --- | --- |
| `%Y` `%m` `%d` | Yil, oy, kun |
| `%H` `%M` | Soat, daqiqa |
| `%w` | Hafta kuni: 0 — yakshanba, 6 — shanba |
| `%j` | Yilning nechanchi kuni |

Natija **matn**: `strftime('%Y', sana) = 2026` ishlamaydi, `= '2026'` kerak.

PostgreSQL'da xuddi shu ishlar: `EXTRACT(YEAR FROM sana)`, `TO_CHAR(sana, 'YYYY-MM')`, `DATE_TRUNC('month', sana)`.

## Oylik hisobot

```sql run rows=5
SELECT strftime('%Y-%m', sana) AS oy, COUNT(*) AS buyurtma, SUM(summa) AS tushum
FROM buyurtmalar
GROUP BY oy
ORDER BY oy;
```

`GROUP BY` bilan [keyingi bo'limda](/sql/group-by) ishlaysiz. Hozir muhimi: `'%Y-%m'` yilni ham o'z ichiga oladi. Faqat `'%m'` yozilsa, ikki yilning dekabri **bitta** qatorga qo'shilib ketadi.

## Sana qo'shish

```sql run
SELECT date('2026-12-27', '+7 days'); -- → 2027-01-03
SELECT date('2026-12-27', '-1 month'); -- → 2026-11-27
SELECT date('2026-12-27', 'start of month'); -- → 2026-12-01
SELECT date('2026-12-27', 'start of month', '+1 month', '-1 day'); -- → 2026-12-31
```

O'zgartirishlar ketma-ket bajariladi. Oxirgisi — oyning **oxirgi kuni**: boshiga o'tamiz, bir oy qo'shamiz, bir kun ayiramiz.

Oy qo'shishda ehtiyot bo'ling:

```sql run
SELECT date('2026-01-31', '+1 month'); -- → 2026-03-03
```

31-fevral yo'q, SQLite ortiqcha kunlarni martga o'tkazdi. PostgreSQL'da `DATE '2026-01-31' + INTERVAL '1 month'` 28-fevralni beradi.

## Kunlar farqi

`'2026-08-05' - '2026-08-03'` ishlamaydi: matnni ayirib bo'lmaydi. SQLite'da avval kun raqamiga aylantiriladi:

```sql run rows=5
SELECT
  id, sana, yetkazildi,
  julianday(yetkazildi) - julianday(sana) AS kun
FROM buyurtmalar
WHERE yetkazildi IS NOT NULL
ORDER BY kun DESC, id
LIMIT 5;
```

PostgreSQL'da ikkala ustun `DATE` turida bo'lsa, oddiy ayirish yetadi.

Yoshni yoki ish stajini `kun / 365` bilan hisoblamang: kabisa yillari yig'ilib, tug'ilgan kunda bir kunga adashadi. To'g'ri yo'l — yillarni ayirib, bu yil sana hali kelmagan bo'lsa, bittani kamaytirish. PostgreSQL'da tayyor `AGE()` bor.

## Bugun

`date('now')` — bugungi sana, `datetime('now')` — hozirgi vaqt. Ikkalasi ham **UTC** da: Toshkentdan 5 soat orqada. Tungi soat 3 da `date('now')` **kechagi** kunni beradi:

```sql run rows=1
SELECT datetime('now') AS utc, datetime('now', '+5 hours') AS toshkent;
```

Serverda vaqt UTC'da saqlanadi, ko'rsatishda esa mahalliy vaqtga o'tkaziladi. PostgreSQL'da buning uchun `TIMESTAMPTZ` turi va `AT TIME ZONE 'Asia/Tashkent'` bor.

«Oxirgi 30 kun»: `WHERE sana >= date('now', '-30 days')`. Mashqlarda aniq sana ishlatamiz, aks holda natija har kuni o'zgarib turardi.

## Shartda ustunni o'ramang

```sql
WHERE strftime('%Y-%m', sana) = '2026-11'
WHERE sana >= '2026-11-01' AND sana < '2026-12-01'
```

Natija bir xil. Ikkinchisi yaxshiroq: birinchisida baza **har** qatorning sanasini hisoblab chiqadi, ikkinchisida indeks bilan kerakli joyga birdan boradi.

## Xulosa

- Sana bazada `YYYY-MM-DD`, chiroyli ko'rinish faqat natijada.
- `strftime` matn qaytaradi. Oy bo'yicha guruhlashda yil ham bo'lsin.
- `date(sana, '+7 days')`, farq uchun `julianday`.
- Davrni oraliq bilan yozing, «hozir» UTC'da ekanini unutmang.

--- task
**Sekin** yetkazilgan buyurtmalar: 4 kundan **ko'p** ketgan. Ustunlar: `id`, `sana`, `kun` (necha kunda yetkazilgani). Eng sekini birinchi, teng bo'lsa `id` bo'yicha.
--- starter
SELECT id, sana, yetkazildi - sana AS kun
FROM buyurtmalar
WHERE kun > 4;
--- checks
tartib
nomlar
--- solution
SELECT
  id,
  sana,
  julianday(yetkazildi) - julianday(sana) AS kun
FROM buyurtmalar
WHERE julianday(yetkazildi) - julianday(sana) > 4
ORDER BY kun DESC, id;
--- expected
| id | sana | kun |
| ---: | --- | ---: |
| 8 | 2026-09-04 | 6 |
| 15 | 2026-11-03 | 6 |
| 19 | 2026-12-01 | 6 |
| 3 | 2026-08-19 | 5 |
| 9 | 2026-09-12 | 5 |
--- hints
- Matnni ayirib bo'lmaydi: julianday(yetkazildi) - julianday(sana).
- WHERE da hisobni takrorlang. Yetkazilmaganlar NULL bo'lib, o'zi tushib qoladi.

--- task
To'lov eslatmasi: holati `yo'lda` bo'lgan buyurtmalar uchun `id`, `sana` va `muddat`. Muddat — buyurtmadan **10 kun** keyin, `kk.oo.yyyy` ko'rinishida (masalan `25.12.2026`).
--- starter
SELECT id, sana, date(sana, '+10 days') AS muddat
FROM buyurtmalar;
--- checks
nomlar
--- solution
SELECT
  id,
  sana,
  strftime('%d.%m.%Y', sana, '+10 days') AS muddat
FROM buyurtmalar
WHERE holat = 'yo''lda';
--- expected
| id | sana | muddat |
| ---: | --- | --- |
| 21 | 2026-12-15 | 25.12.2026 |
| 22 | 2026-12-19 | 29.12.2026 |
| 23 | 2026-12-22 | 01.01.2027 |
--- hints
- strftime ham qo'shishni tushunadi: strftime(andoza, sana, '+10 days').
- Andoza: '%d.%m.%Y'. Holat: 'yo''lda'.
