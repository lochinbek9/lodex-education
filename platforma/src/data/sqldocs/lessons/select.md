`SELECT` — SQL'dagi eng ko'p yoziladigan so'z. Uning eng sodda ko'rinishi ikki savolga javob beradi: **nimani** (`SELECT`) va **qayerdan** (`FROM`).

## Ustunlarni tanlash

```sql run rows=15
SELECT nom, narx
FROM mahsulotlar;
```

Ustunlar siz yozgan **tartibda** chiqadi. `narx, nom` deb almashtirib ko'ring.

Hamma ustun uchun yulduzcha bor:

```sql run rows=15
SELECT * FROM mahsulotlar;
```

`*` jadval bilan tanishayotganda qulay. **Dastur kodida** esa yozilmaydi:

- jadvalga ustun qo'shilsa, dastur kutmagan narsa keladi;
- keraksiz ustunlar ham tarmoqdan o'tadi. Orasida rasm yoki uzun matn bo'lsa, bu sezilarli sekinlik;
- so'rovni o'qigan odam nima ishlatilishini bilmaydi.

## Hisoblangan ustun

`SELECT` da jadvalda yo'q ustunni ham yasash mumkin:

```sql run rows=15
SELECT nom, narx, qoldiq, narx * qoldiq
FROM mahsulotlar;
```

Oxirgi ustun — ombordagi molning qiymati. Hisob **har qator uchun alohida** bajariladi va hech qayerga saqlanmaydi: jadval o'zgarmaydi.

## AS: nom berish

Yuqoridagi natijada ustun nomi `narx * qoldiq` bo'lib qoldi. Hisobotda bunday nom yaramaydi:

```sql run rows=15
SELECT
  nom    AS mahsulot,
  narx * qoldiq AS ombor_qiymati
FROM mahsulotlar;
```

`AS` dan keyingi nom **taxallus** (*alias*) deyiladi. `AS` so'zi shart emas, `nom mahsulot` ham ishlaydi, lekin uni yozing. Sababi quyidagi xatoda:

```sql run rows=15
SELECT nom turkum, narx
FROM mahsulotlar;
```

`nom` dan keyin vergul unutildi. Xato **chiqmadi**: SQL buni «`nom` ustunini `turkum` deb ata» deb tushundi. Natijada ustun nomi yolg'on. Doim `AS` yozadigan odam bunday joyni darhol sezadi.

Bo'sh joyli nom kerak bo'lsa, **ikkitalik** qo'shtirnoq: `AS "Ombor qiymati"`.

## Ikki xil qo'shtirnoq

Bu qoida ko'p chalkashtiradi:

| Yozuv | Ma'nosi |
| --- | --- |
| `'Kitob'` | **Matn** qiymati |
| `"turkum"` | Ustun yoki jadval **nomi** |

```sql run rows=15 note
SELECT nom, "Kitob" AS tur
FROM mahsulotlar;
```

SQLite bunday ustunni topmay, indamasdan matn deb oldi. PostgreSQL esa xato beradi: `column "Kitob" does not exist`. Matnga doim **bittalik** qo'shtirnoq ishlating.

Matnning ichida tutuq belgisi bo'lsa, uni **ikki marta** yozasiz. O'zbekchada bu har qadamda kerak:

```sql run rows=1
SELECT nom, narx
FROM mahsulotlar
WHERE nom = 'O''tkan kunlar';
```

## Jadvalsiz SELECT

`FROM` siz yozilgan `SELECT` kichik kalkulyator bo'ladi. Funksiyani sinab ko'rish uchun qulay:

```sql run
SELECT 185000 * 0.85; -- → 157250
SELECT 'Salom' || ', ' || 'dunyo'; -- → Salom, dunyo
```

`||` — matnlarni ulash.

## Yozuv qoidalari

```sql run rows=15
-- bir satrli izoh
select nom, narx  /* bir necha
                     satrli izoh */
from mahsulotlar;
```

- Kalit so'zlarda katta-kichik harf farqi yo'q: `select` va `SELECT` bir xil. Odatda **katta** yoziladi, shunda ustun nomlaridan ajralib turadi.
- Qator tashlash va bo'sh joyning ahamiyati yo'q. Har bo'lakni yangi satrdan boshlang.
- `;` so'rov tugaganini bildiradi. Bir oynada ikki so'rov bo'lsa, oralarida shart.
- **Matn qiymatida** esa harf muhim: `'toshkent'` va `'Toshkent'` boshqa-boshqa.

## Xatoni o'qish

```sql run error
SELECT nom, narxi
FROM mahsulotlar;
```

```sql run error
SELECT nom, narx,
FROM mahsulotlar;
```

Ikkinchisi — eng ko'p uchraydigan xato: oxirgi ustundan keyin ortiqcha vergul. Baza xatoni vergulda emas, **undan keyingi** so'zda ko'rsatadi. Shuning uchun xato ko'rsatilgan joydan bir so'z orqaga qarang.

## Xulosa

- `SELECT ustunlar FROM jadval`. `*` faqat tanishish uchun.
- Hisoblangan ustunga `AS` bilan nom bering, `AS` ni tashlab ketmang.
- `'matn'`, `"nom"`. Matn ichidagi tutuq belgisi ikkilanadi.
- Xato ko'rsatilgan so'zdan **oldingi** joyni tekshiring.

--- task
Narxlar ro'yxatini tayyorlang. `mahsulotlar` dan uch ustun, aynan shu nomlar bilan:

1. `mahsulot` — mahsulot nomi;
2. `narx` — narxi;
3. `ulgurji` — narxning 90 foizi (`narx * 0.9`).
--- starter
SELECT nom narx
FROM mahsulotlar;
--- checks
nomlar
--- solution
SELECT
  nom AS mahsulot,
  narx,
  narx * 0.9 AS ulgurji
FROM mahsulotlar;
--- expected
| mahsulot | narx | ulgurji |
| --- | ---: | ---: |
| Daftar, 48 varaq | 6000 | 5400 |
| Daftar, 96 varaq | 11000 | 9900 |
| Ruchka, ko'k | 3500 | 3150 |
| Rangli qalam, 12 ta | 24000 | 21600 |
| Chizg'ich, 30 sm | 5000 | 4500 |
| Python darsligi | 95000 | 85500 |
| O'tkan kunlar | 48000 | 43200 |
| Kichkina shahzoda | 36000 | 32400 |
| Ingliz tili lug'ati | 72000 | 64800 |
| Maktab sumkasi | 185000 | 166500 |
| Noutbuk sumkasi | 240000 | 216000 |
| Kalkulyator | 68000 | 61200 |
| Stol chirog'i | 130000 | 117000 |
| Quloqchin | 150000 | 135000 |
| USB fleshka, 64 GB | 90000 | 81000 |
--- hints
- Boshlang'ich kodda vergul yo'q: nom ustuni narx deb atalib qolgan.
- Nom berish: nom AS mahsulot.
- Hisob: narx * 0.9 AS ulgurji. Kasr nuqta bilan yoziladi.

--- task
Ombor hisoboti: har mahsulotning `nom` i, `qoldiq` i va agar **hammasi sotilsa** tushadigan pul `tushum` nomi bilan. Turkumi `Kitob` bo'lganlargina.
--- starter
SELECT nom, qoldiq
FROM mahsulotlar
WHERE turkum = "Kitob";
--- checks
nomlar
mumkinemas "Kitob" :: Matnni bittalik qo'shtirnoqqa oling: 'Kitob'
--- solution
SELECT nom, qoldiq, narx * qoldiq AS tushum
FROM mahsulotlar
WHERE turkum = 'Kitob';
--- expected
| nom | qoldiq | tushum |
| --- | ---: | ---: |
| Python darsligi | 14 | 1330000 |
| O'tkan kunlar | 25 | 1200000 |
| Kichkina shahzoda | 30 | 1080000 |
| Ingliz tili lug'ati | 8 | 576000 |
--- hints
- Tushum — narx va qoldiqning ko'paytmasi.
- "Kitob" SQLite'da ishlaydi, lekin boshqa bazada xato beradi. 'Kitob' yozing.
