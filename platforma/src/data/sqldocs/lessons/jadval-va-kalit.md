So'rov yozishdan oldin tajribali odam bitta ish qiladi: jadvallarga **qaraydi**. Ustunlar nima, turi qanaqa, qaysi jadval qaysinisiga bog'langan. Shu besh daqiqa keyingi bir soatni tejaydi.

## Qator va ustun

- **Qator** (*row*) — bitta narsa haqida hamma ma'lumot: bitta mijoz, bitta buyurtma.
- **Ustun** (*column*) — hamma qatorda bor bitta xususiyat: ism, narx, sana.
- Kesishgan joyi — **bitta** qiymat. «Aziza, Bekzod» deb ikki ismni bitta katakka yozish xato: keyin ularni alohida qidirib bo'lmaydi.

Excel'dan muhim farqi: bazada qatorlarning **tartibi yo'q**. «Beshinchi qator» degan tushuncha bo'lmaydi. Tartib kerak bo'lsa, uni so'rovda aytasiz.

## Ustun turi

Har ustunda qanday qiymat turishi oldindan belgilanadi:

| Tur | Nima | Misol |
| --- | --- | --- |
| `INTEGER` | Butun son | `narx`, `soni` |
| `REAL` | Kasr son | og'irlik, harorat |
| `NUMERIC(12, 2)` | Aniq kasr, pul uchun (PostgreSQL) | `1250.50` |
| `TEXT`, `VARCHAR(50)` | Matn | `ism`, `shahar` |
| `DATE`, `TIMESTAMP` | Sana, sana va vaqt | `2026-12-31` |
| `BOOLEAN` | Rost yoki yolg'on | to'langanmi |

Telefon raqami sonmi? **Yo'q**, matn: uni qo'shib-ayirmaysiz, boshidagi `+` va nol esa muhim. Pasport raqami, indeks, INN ham shunday.

SQLite'da alohida sana turi yo'q. Bizning bazada sanalar `'2026-12-31'` ko'rinishidagi matn: yil, oy, kun. Bu ko'rinish tasodifiy emas, [Sana va vaqt](/sql/sana-vaqt) mavzusida ko'rasiz.

## Birlamchi kalit

Ikki mijozning ismi bir xil bo'lsa, ularni qanday ajratamiz? Har qatorga takrorlanmas **raqam** beriladi. Bu — **birlamchi kalit** (*primary key*), odatda `id`:

```sql run rows=1
SELECT * FROM mijozlar WHERE id = 6;
```

Kalit uch shartga bo'ysunadi: takrorlanmaydi, bo'sh bo'lmaydi va **o'zgarmaydi**. Shuning uchun telefon yoki pochta kalit bo'lolmaydi: odam ularni almashtiradi.

Mijoz o'chirilsa, uning raqami boshqaga berilmaydi. `id` larda bo'sh joy qolishi normal: 1, 2, 5, 6.

## Tashqi kalit

`buyurtmalar` jadvalida mijozning ismi yo'q, faqat `mijoz_id` bor:

```sql run rows=1
SELECT id, mijoz_id, sana, summa
FROM buyurtmalar
WHERE id = 14;
```

`mijoz_id = 6` — «`mijozlar` jadvalidagi 6-raqamli odam», ya'ni G'ayrat. Bu — **tashqi kalit** (*foreign key*): boshqa jadvalning birlamchi kalitiga ishora. Baza uni qo'riqlaydi: mavjud bo'lmagan mijozga buyurtma yozib bo'lmaydi.

```text
mijozlar.id           ←  buyurtmalar.mijoz_id
buyurtmalar.id        ←  buyurtma_qatorlari.buyurtma_id
mahsulotlar.id        ←  buyurtma_qatorlari.mahsulot_id
xodimlar.id           ←  xodimlar.boshliq_id
```

Oxirgisi qiziq: jadval **o'ziga** ishora qiladi. Boshliq ham xodim, u ham shu jadvalda.

Strelka «ko'p» tomondan «bitta»ga qaraydi: mijoz bitta, buyurtmasi ko'p. Bitta buyurtmada ko'p qator.

## Ikki ustunli kalit

`buyurtma_qatorlari` da `id` ustuni yo'q. U yerda kalit **ikki** ustun birgalikda: `buyurtma_id` va `mahsulot_id`. 4-buyurtmada 10-mahsulot faqat bir marta yozilishi mumkin, soni esa `soni` ustunida.

```sql run rows=2
SELECT * FROM buyurtma_qatorlari WHERE buyurtma_id = 4;
```

E'tibor bering: narx bu yerda **yana** saqlangan. Bu takror emas: mahsulot ertaga qimmatlashadi, lekin buyurtma eski narxda qoladi. Sotilgan paytdagi narx — alohida fakt.

## Notanish baza bilan tanishish

Yangi ishda sizga 80 jadvalli baza berishadi. Boshlash tartibi:

```sql run rows=5
SELECT name FROM sqlite_master WHERE type = 'table';
```

```sql run rows=6
SELECT name, type FROM pragma_table_info('mahsulotlar');
```

Birinchisi jadvallarni, ikkinchisi ustunlarni ko'rsatadi. PostgreSQL'da xuddi shu ma'lumot `information_schema.tables` va `information_schema.columns` dan olinadi. Keyin har jadvaldan bir necha qator:

```sql run rows=5
SELECT * FROM buyurtmalar LIMIT 5;
```

Endi eng muhim savol: **«bitta qator nimani bildiradi?»** `buyurtmalar` da qator — buyurtma, `buyurtma_qatorlari` da esa buyurtmadagi bitta mahsulot turi. Buni chalkashtirgan odam «nechta buyurtma bor?» degan savolga ikki baravar katta son aytadi.

## Xulosa

- Qator — bitta narsa, ustun — bitta xususiyat, katakda bitta qiymat.
- Birlamchi kalit qatorni aniqlaydi va o'zgarmaydi, tashqi kalit boshqa jadvalga ishora qiladi.
- Telefon va pasport raqami — matn.
- Notanish jadvalda birinchi savol: bitta qator nima?

--- task
Mijoz telefon qildi: «**21-raqamli** buyurtmamda nimalar bor edi?»

Shu buyurtmaning qatorlarini chiqaring: `mahsulot_id`, `soni`, `narx`. Qaysi jadval kerakligini va qaysi ustun buyurtmaga ishora qilishini o'zingiz toping.
--- starter
SELECT *
FROM buyurtmalar
WHERE id = 21;
--- checks
--- solution
SELECT mahsulot_id, soni, narx
FROM buyurtma_qatorlari
WHERE buyurtma_id = 21;
--- expected
| mahsulot_id | soni | narx |
| ---: | ---: | ---: |
| 7 | 1 | 48000 |
| 8 | 3 | 36000 |
--- hints
- buyurtmalar da faqat umumiy summa bor. Ichidagi mahsulotlar buyurtma_qatorlari da.
- U jadvalda buyurtmaning raqami buyurtma_id ustunida turadi.
