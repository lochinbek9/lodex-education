## baza-nima

Do'kon saytida mijozlar, kassa va ombor bitta ma'lumotga **bir vaqtda** murojaat qiladi. Nega bu yerda Excel fayli emas, ma'lumotlar bazasi tanlanadi?
+ Baza ko'p foydalanuvchini va qoidalarni ta'minlaydi
- Excel sonlarni qo'sha olmaydi, baza esa qo'sha oladi
- Bazada ma'lumot hech qachon o'chirilmaydi, Excel'da esa o'chadi
- Baza faqat internetda, Excel esa faqat kompyuterda ishlaydi
> Bir vaqtda ishlash, qiymatlarga qoida qo'yish va yozuv yarmida uzilib qolmasligi — bazaning asosiy afzalligi. Hisoblashni ikkalasi ham biladi.

## baza-nima

SQL so'rovida siz nimani yozasiz?
+ Qanday natija kerakligini
- Jadvalni qaysi tartibda aylanib chiqishni
- Diskdagi faylning qaysi joyidan o'qishni
- Natijani ekranda qanday rangda ko'rsatishni
> SQL'da **nima** kerakligi aytiladi. Qanday topishni bazaning o'zi hal qiladi.

## jadval-va-kalit

Nega mijozning telefon raqami birlamchi kalit bo'lishga yaramaydi?
+ U o'zgarishi mumkin va hammada ham bo'lmaydi
- Kalit faqat bir xonali son bo'lishi mumkin
- Telefon raqamini bazada saqlash taqiqlangan
- Baza uzun qiymatlarni solishtira olmaydi
> Birlamchi kalit takrorlanmaydi, bo'sh bo'lmaydi va o'zgarmaydi. Odam raqamini almashtirsa, unga bog'langan hamma qator uzilib qoladi.

## jadval-va-kalit

`buyurtmalar.mijoz_id` ustuni nima?
+ Boshqa jadvaldagi qatorga ishora: tashqi kalit
- Buyurtmaning o'z tartib raqami: birlamchi kalit
- Mijozning ismi qisqartirib yozilgan ko'rinishi
- Buyurtmadagi mahsulotlar soni
> Bu — tashqi kalit. U `mijozlar.id` ga ishora qiladi.

## select

Natijada nechta ustun bo'ladi?

```sql
SELECT nom turkum, narx
FROM mahsulotlar;
```
+ 2 ta: `turkum` va `narx`
- 3 ta: `nom`, `turkum` va `narx`
- 2 ta: `nom` va `turkum`
- Hech qancha: so'rov xato beradi
> `nom` dan keyin vergul yo'q, shuning uchun `turkum` unga berilgan yangi nom bo'lib qoldi. Xato chiqmaydi, natija esa chalg'itadi.

## select

O'zbekcha `O'tkan kunlar` matni so'rovda qanday yoziladi?
+ `'O''tkan kunlar'`
- `"O'tkan kunlar"`
- `'O\'tkan kunlar'`
- `O'tkan kunlar`
> Matn bittalik qo'shtirnoqda turadi, ichidagi tutuq belgisi esa ikki marta yoziladi. Ikkitalik qo'shtirnoq ustun nomi uchun.

## order-by

Qaysi so'rov **eng arzon uchta** mahsulotni beradi?
+ `ORDER BY narx LIMIT 3`
- `ORDER BY narx DESC LIMIT 3`
- `LIMIT 3 ORDER BY narx`
- `LIMIT 3` yetarli, tartib o'zi keladi
> O'sish tartibi sukut bo'yicha, `LIMIT` doim oxirida. `ORDER BY` bo'lmasa, qaysi uchtasi chiqishi va'da qilinmagan.

## order-by

Saytda har sahifada 10 ta mahsulot. **4-sahifa** uchun nima yoziladi?
+ `LIMIT 10 OFFSET 30`
- `LIMIT 10 OFFSET 4`
- `LIMIT 40 OFFSET 10`
- `LIMIT 10 OFFSET 40`
> To'rtinchi sahifadan oldin uchta sahifa bor: 3 × 10 = 30 qator o'tkazib yuboriladi.
