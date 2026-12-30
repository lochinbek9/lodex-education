Bazadagi sonlar ko'pincha xom: narx bor, soliq bilan narx yo'q; summa bor, foizi yo'q. Ularni Excel'ga ko'chirib hisoblash shart emas, so'rovning o'zi hisoblaydi. Faqat bir necha tuzog'i bor.

## Amallar

| Belgi | Amal | Misol |
| --- | --- | --- |
| `+` `-` `*` | Qo'shish, ayirish, ko'paytirish | `narx * soni` |
| `/` | Bo'lish | `summa / soni` |
| `%` | Qoldiq | `id % 2` |

Tartib maktabdagidek: avval ko'paytirish va bo'lish. Ishonchingiz komil bo'lmasa, qavs qo'ying.

```sql run rows=2
SELECT mahsulot_id, soni, narx, soni * narx AS jami
FROM buyurtma_qatorlari
WHERE buyurtma_id = 4;
```

## Butun bo'lish

```sql run
SELECT 7 / 2; -- → 3
SELECT 7 / 2.0; -- → 3.5
SELECT 7 * 1.0 / 2; -- → 3.5
```

Ikki **butun** son bo'linsa, kasr qismi tashlanadi. Yaxlitlanmaydi, **kesiladi**. SQLite, PostgreSQL va SQL Server'da shunday, MySQL'da esa `7 / 2` — `3.5`.

Bu foiz hisobida halokatli:

```sql run
SELECT 18 / 24 * 100; -- → 0
SELECT 18 * 100 / 24; -- → 75
SELECT 18 * 100.0 / 24; -- → 75
SELECT 17 * 100 / 24; -- → 70
SELECT 17 * 100.0 / 24; -- → 70.83333333333333
```

Birinchisida `18 / 24` nolga aylandi va hammasi tamom. Odat qiling: foiz — **`100.0 *` bilan boshlanadi**.

## Yaxlitlash

```sql run
SELECT ROUND(70.8333, 1); -- → 70.8
SELECT ROUND(2.5); -- → 3
SELECT ROUND(-2.5); -- → -3
SELECT CEIL(4.1), FLOOR(4.9); -- → 5, 4
```

| Funksiya | Nima qiladi |
| --- | --- |
| `ROUND(x, n)` | *n* xonagacha yaxlitlaydi |
| `CEIL(x)` | Yuqoriga: qadoqlar soni |
| `FLOOR(x)` | Pastga |
| `ABS(x)` | Ishorasiz: farq kattaligi |

«138 daftarni 12 tadan qutilasak, nechta quti kerak?» — `CEIL(138 / 12.0)`. Nuqtadan keyingi nolni unutsangiz, `138 / 12` oldindan kesilib qoladi va `CEIL` ga ish qolmaydi.

So'mni mingga yaxlitlash: `ROUND(narx / 1000.0) * 1000`. PostgreSQL'da `ROUND(narx, -3)` ham bo'ladi, SQLite manfiy xonani qabul qilmaydi.

**Oxirida** yaxlitlang. Oraliq qiymatlar yaxlitlansa, tiyinlar yig'ilib, jami to'g'ri kelmay qoladi.

## Chegirma va soliq

```sql run rows=5
SELECT
  nom,
  narx,
  chegirma,
  narx * (100 - chegirma) / 100 AS yangi_narx,
  narx * chegirma / 100         AS tejaldi
FROM mahsulotlar
WHERE chegirma > 0;
```

QQS 12% bo'lsa:

- narx **ustiga** qo'shish: `narx * 1.12`;
- narx **ichidan** ajratish: `narx / 1.12` — soliqsiz qismi. `narx * 0.88` **emas**: 112 000 dan 98 560 chiqadi, to'g'risi esa 100 000.

## Kasr va pul

```sql run
SELECT 0.1 + 0.2 = 0.3; -- → 0
SELECT ROUND(0.1 + 0.2, 2) = 0.3; -- → 1
```

`REAL` turi ikkilik kasr, `0.1` ni aniq saqlay olmaydi. Shuning uchun:

- pul **butun** sonda saqlanadi: so'm (tiyinli valyutada — tiyin, sent). Bizning bazada shunday;
- yoki `NUMERIC(12, 2)` turida (PostgreSQL, MySQL): u o'nlik va aniq;
- `REAL` va `FLOAT` pul uchun hech qachon.

## Juft-toq va guruhlab ajratish

`%` qoldiqni beradi: `id % 2 = 0` — juftlar. Har o'ninchi buyurtmani tanlab tekshirish: `WHERE id % 10 = 0`.

```sql run rows=2
SELECT id, sana, summa FROM buyurtmalar WHERE id % 10 = 0;
```

## Xulosa

- Butun / butun = butun, kasri kesiladi. Foizni `100.0 *` bilan boshlang.
- `ROUND`, `CEIL`, `FLOOR`; yaxlitlash eng oxirida.
- Soliq ichidan ajratiladi: `/ 1.12`.
- Pul — butun son yoki `NUMERIC`.

--- task
Har xodim uchun hisob varaqasi: `ism`, `maosh`, `soliq` (maoshning 12 foizi) va `qolga` (soliqdan keyin qo'liga tegadigani). Maoshi kattasi birinchi, teng bo'lsa `id` bo'yicha.
--- starter
SELECT ism, maosh, 12 / 100 * maosh AS soliq
FROM xodimlar;
--- checks
tartib
nomlar
--- solution
SELECT
  ism,
  maosh,
  maosh * 12 / 100 AS soliq,
  maosh - maosh * 12 / 100 AS qolga
FROM xodimlar
ORDER BY maosh DESC, id;
--- expected
| ism | maosh | soliq | qolga |
| --- | ---: | ---: | ---: |
| Nodira Saidova | 15000000 | 1800000 | 13200000 |
| Otabek Hamidov | 9500000 | 1140000 | 8360000 |
| Temur Zokirov | 7800000 | 936000 | 6864000 |
| Parizod Olimova | 5200000 | 624000 | 4576000 |
| Rustam Jalilov | 5200000 | 624000 | 4576000 |
| Sevara Tursunova | 4800000 | 576000 | 4224000 |
| Umida Rasulova | 4500000 | 540000 | 3960000 |
| Yusuf Nurmatov | 4300000 | 516000 | 3784000 |
--- hints
- 12 / 100 butun bo'lishda nol. Avval ko'paytiring: maosh * 12 / 100 yoki maosh * 0.12.
- qolga — maosh dan soliqni ayirish. Bir SELECT ichida soliq taxallusidan foydalanib bo'lmaydi, hisobni takrorlang.

--- task
Ombordagi mahsulotlarni **9 tadan** qutiga joylaymiz. `nom`, `qoldiq`, `quti` (kerak bo'ladigan qutilar soni, chala quti ham **sanaladi**). Faqat omborda bor mahsulotlar.
--- starter
SELECT nom, qoldiq, qoldiq / 9 AS quti
FROM mahsulotlar;
--- checks
nomlar
--- solution
SELECT nom, qoldiq, CEIL(qoldiq / 9.0) AS quti
FROM mahsulotlar
WHERE qoldiq > 0;
--- expected
| nom | qoldiq | quti |
| --- | ---: | ---: |
| Daftar, 48 varaq | 120 | 14 |
| Daftar, 96 varaq | 80 | 9 |
| Ruchka, ko'k | 300 | 34 |
| Rangli qalam, 12 ta | 45 | 5 |
| Python darsligi | 14 | 2 |
| O'tkan kunlar | 25 | 3 |
| Kichkina shahzoda | 30 | 4 |
| Ingliz tili lug'ati | 8 | 1 |
| Maktab sumkasi | 12 | 2 |
| Noutbuk sumkasi | 5 | 1 |
| Kalkulyator | 18 | 2 |
| Stol chirog'i | 7 | 1 |
| USB fleshka, 64 GB | 22 | 3 |
--- hints
- Yuqoriga yaxlitlash: CEIL.
- CEIL ishlashi uchun bo'linma kasr bo'lsin: qoldiq / 9.0.
