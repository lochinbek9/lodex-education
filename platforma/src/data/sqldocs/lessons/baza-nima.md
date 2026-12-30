Do'konda kuniga o'nta buyurtma bo'lsa, daftar yetadi. Yuzta bo'lsa, Excel. Mingta bo'lsa va ularga bir vaqtda sayt, kassa, ombor va buxgalter qarasa, **ma'lumotlar bazasi** kerak. Bank, poliklinika, taksi ilovasi, Telegram — hammasining orqasida baza turadi. SQL — o'sha bazadan savol so'rash tili.

## Baza va Excel

| | Excel fayli | Ma'lumotlar bazasi |
| --- | --- | --- |
| Hajmi | Bir million qatorgacha, amalda ancha oldin sekinlashadi | Yuzlab million qator |
| Bir vaqtda | Bir necha kishi, to'qnashuv bilan | Minglab foydalanuvchi va dastur |
| Qoidalar | Katakka istalgan narsa yoziladi | «Narx — musbat son, bo'sh bo'lmaydi» deb belgilanadi |
| Bog'lanish | Qo'lda, `VLOOKUP` bilan | Jadvallar bir-biriga bog'langan |
| Uzilish | Yarmi saqlanib qolishi mumkin | Yo hammasi yoziladi, yo hech narsa |

Excel yomon emas: kichik hisob va chiroyli grafik uchun u qulayroq. Baza esa ma'lumot **ko'p**, **umumiy** va **ishonchli** bo'lishi kerak joyda ishlatiladi. Ko'pincha ikkalasi birga yuradi: ma'lumot bazadan SQL bilan olinadi, grafigi Excel'da chiziladi.

## Ichida nima bor

Baza **jadvallardan** iborat. Bizning namuna bazamiz — kichik do'kon. Sahifa tepasidagi jadval nomlarini bosib ko'ring:

- `mijozlar` — kim sotib oladi;
- `mahsulotlar` — nima sotiladi;
- `buyurtmalar` — qachon, kim, qancha pulga;
- `buyurtma_qatorlari` — buyurtma ichida nimalar bor;
- `xodimlar` — kim ishlaydi.

Nega bitta katta jadval emas? Aziza besh marta buyurtma bergan. Uning telefoni har buyurtmada yozilsa, raqami o'zgarganda besh joyni tuzatish kerak, bittasi unutilsa, baza yolg'on gapira boshlaydi. Shuning uchun har narsa **bir joyda** saqlanadi, qolganlar unga ishora qiladi.

## SQL qanday til

SQL'da **qanday** qilishni emas, **nima** kerakligini aytasiz:

```sql run rows=4
SELECT ism, telefon
FROM mijozlar
WHERE shahar = 'Toshkent';
```

«Toshkentlik mijozlarning ismi va telefoni». Qatorlarni qanday aylanib chiqish, qaysi tartibda o'qish — bazaning ishi. Kodni o'zgartirib ko'ring: `Toshkent` o'rniga `Buxoro` yozing va **Ishga tushirish** ni bosing.

Buyruqlar uch guruhga bo'linadi:

| Guruh | Buyruqlar | Vazifasi |
| --- | --- | --- |
| O'qish | `SELECT` | Ma'lumot olish. Kundalik ishning katta qismi |
| O'zgartirish | `INSERT`, `UPDATE`, `DELETE` | Qator qo'shish, tuzatish, o'chirish |
| Tuzish | `CREATE`, `ALTER`, `DROP` | Jadvalning o'zini yaratish va o'zgartirish |

Bu bosqichda faqat `SELECT` bilan ishlaymiz: u bazaga hech qanday zarar yetkazmaydi. Qolganlarini ham qo'rqmay sinasangiz bo'ladi, bu sahifada baza **har ishga tushirishda** asl holiga qaytadi.

## Baza dasturlari

SQL — til, uni tushunadigan dasturlar esa ko'p:

| Dastur | Qayerda |
| --- | --- |
| **PostgreSQL** | Yangi loyihalarda eng ko'p tanlanadigani, bepul |
| **MySQL**, MariaDB | Saytlar, WordPress |
| **SQLite** | Har telefonda, brauzerda, kichik dasturlarda. Serversiz, bitta fayl |
| **SQL Server**, Oracle | Bank va yirik korxonalar |

Bu kursda so'rovlar **SQLite** da, brauzeringizning o'zida bajariladi. Asosiy qoidalar hammasida bir xil: ular SQL standartida yozilgan. Farq qiladigan joyda darslarda «PostgreSQL'da» deb alohida aytiladi.

## Kim baza bilan gaplashadi

Saytda «Buyurtmalarim» tugmasini bosganingizda:

1. Brauzer serverga so'rov yuboradi.
2. Serverdagi dastur (Python, PHP, JavaScript) bazaga **SQL** yuboradi.
3. Baza qatorlarni qaytaradi.
4. Dastur ulardan sahifa yasaydi.

Tahlilchi esa orada dastursiz, to'g'ridan-to'g'ri baza oynasida (DBeaver, pgAdmin) SQL yozadi. Til bir xil. Shuning uchun SQL dasturchidan ham, tahlilchidan ham, ko'p joyda menejer va buxgalterdan ham so'raladi.

## Xulosa

- Baza — ko'p kishi birga ishlatadigan, qoidalari bor jadvallar to'plami.
- Har ma'lumot bir joyda turadi, boshqa jadvallar unga ishora qiladi.
- SQL'da nima kerakligi aytiladi, qanday topishni baza hal qiladi.
- Dasturlar har xil, asosiy SQL bitta.

--- task
Do'kon egasi so'radi: «**Samarqandlik** mijozlarning ismi va telefoni kerak».

Tepadagi misolga qarab, so'rovni to'ldiring. Ustunlar: avval `ism`, keyin `telefon`.
--- starter
SELECT ism
FROM mijozlar
WHERE shahar = '...';
--- checks
--- solution
SELECT ism, telefon
FROM mijozlar
WHERE shahar = 'Samarqand';
--- expected
| ism | telefon |
| --- | --- |
| Bekzod Aliyev | NULL |
| Hilola Nazarova | +998 94 000-00-07 |
--- hints
- Ikkinchi ustunni vergul bilan qo'shing: ism, telefon.
- Shahar nomi jadvaldagidek yoziladi: birinchi harfi katta, bittalik qo'shtirnoqda.
