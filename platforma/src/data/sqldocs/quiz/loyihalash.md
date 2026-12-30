## jadval-yaratish

Narxni saqlash uchun nega `REAL` tanlanmaydi?
+ U taxminiy, yig'indida xato to'planadi
- U manfiy sonlarni saqlay olmaydi
- U faqat millionga qadar bo'lgan sonlarni sig'diradi
- U bilan `SUM` va `AVG` ishlatib bo'lmaydi
> 0.1 + 0.2 ham aniq 0.3 emas. Pul uchun butun son yoki `numeric`.

## jadval-yaratish

`telefon` ustuni qaysi turda bo'lgani ma'qul?
+ `TEXT`
- `INTEGER`, chunki raqamlardan iborat
- `REAL`, chunki raqami ko'p
- Farqi yo'q, baza o'zi tanlaydi
> Telefon bilan hisob qilinmaydi. Son qilib saqlansa, boshidagi `+` va nol yo'qoladi.

## jadval-yaratish

`CREATE TABLE IF NOT EXISTS mijozlar (...)` yozildi, lekin `mijozlar` boshqa ustunlar bilan allaqachon bor. Nima bo'ladi?
+ Hech narsa: eski jadval o'zgarmaydi
- Eski jadval o'chib, yangisi yaratiladi
- Yetishmagan ustunlar qo'shib qo'yiladi
- Ustunlar mos kelmagani haqida xato chiqadi
> Buyruq faqat nomni tekshiradi. Tuzilishni o'zgartirish uchun `ALTER TABLE` kerak.

## cheklovlar

`narx INTEGER CHECK (narx > 0)` ustuniga NULL yozilsa nima bo'ladi?
+ Qabul qilinadi
- `CHECK` xatosi chiqadi
- NULL o'rniga 0 yoziladi
- NULL o'rniga 1 yoziladi
> `NULL > 0` noma'lum, `CHECK` esa faqat yolg'onni rad etadi. Yoniga `NOT NULL` qo'shing.

## cheklovlar

«Bitta xona bir soatga ikki marta band qilinmasin» talabi qanday ta'minlanadi?
+ `UNIQUE (xona, kun, soat)`
- `xona` ustuniga `UNIQUE`
- Uch ustunning har biriga alohida `UNIQUE`
- `CHECK (xona <> soat)`
> Alohida `UNIQUE` xonani umrbod bir marta band qilishga ruxsat berardi. Bu yerda uchalasining birikmasi noyob.

## cheklovlar

Qaysi bog'lanishga `ON DELETE CASCADE` mos keladi?
+ Buyurtma va uning qatorlari
- Mijoz va uning to'lovlari
- Xodim va u rasmiylashtirgan shartnomalar
- Mahsulot va u sotilgan eski buyurtmalar
> Qator buyurtmasiz ma'nosiz. To'lov, shartnoma va savdo tarixi esa mustaqil qiymatga ega.

## normallashtirish

Bitta jadvalda har buyurtma qatorida mijozning telefoni takrorlanadi. Asosiy xavf nima?
+ Bir joyda yangilanib, boshqasida eski qoladi
- Baza bunday jadvalni yaratishga ruxsat bermaydi
- Telefon bo'yicha qidirib bo'lmay qoladi
- `SUM` telefon raqamlarini ham qo'shib yuboradi
> Fakt bir necha joyda saqlansa, nusxalari bir-biridan farq qila boshlaydi.

## normallashtirish

`buyurtma_qatorlari.narx` nega `mahsulotlar.narx` ning keraksiz takrori emas?
+ U sotilgan paytdagi narx
- U boshqa turda saqlanadi
- U bo'lmasa `JOIN` ishlamaydi
- Baza har jadvalda narx ustunini talab qiladi
> Mahsulot narxi ertaga o'zgaradi, sotilgan narx esa hech qachon. Bular ikki xil fakt.

## kopdan-kopga

`azolik` jadvalida `PRIMARY KEY (oquvchi_id, togarak_id)`. Nima mumkin emas?
+ Bitta o'quvchini bitta to'garakka ikki marta yozish
- Bitta o'quvchini ikki xil to'garakka yozish
- Bitta to'garakka ikki xil o'quvchi yozish
- Jadvalga a'zolik sanasi ustunini qo'shish
> Noyob bo'lishi kerak bo'lgani juftlik, har ustun alohida emas.

## kopdan-kopga

Baho sanasi va qiymati qayerda saqlanadi?
+ O'quvchi va fanni bog'lovchi jadvalda
- `oquvchilar` jadvalida, har fanga alohida ustun qilib
- `fanlar` jadvalida, har o'quvchiga ustun qilib
- `sinflar` jadvalida
> Baho na o'quvchining, na fanning xususiyati. U ularning uchrashuviga tegishli.

## bazani-ozgartirish

100 qatorli jadvalga `ADD COLUMN til TEXT NOT NULL` rad etildi. Nega?
+ Eski qatorlarga nima yozish aytilmagan
- `NOT NULL` ni faqat bo'sh jadvalda ishlatib bo'ladi
- `TEXT` ustunini keyin qo'shib bo'lmaydi
- Avval jadvaldagi hamma qatorni o'chirish kerak
> `DEFAULT 'uz'` qo'shilsa, eski qatorlar shu qiymatni oladi va ustun qo'shiladi.

## bazani-ozgartirish

Ishlab turgan tizimda ustun nomini almashtirishning xavfsiz yo'li qaysi?
+ Yangisini qo'shib, dasturni o'tkazib, keyin eskisini o'chirish
- `RENAME COLUMN` ni ish vaqtida darhol bajarish
- Jadvalni o'chirib, yangi nom bilan qaytadan yaratish
- Nomni o'zgartirib, xato chiqqan joylarni bittalab tuzatib borish
> Dastur va baza bir lahzada yangilanmaydi. Oraliqda ikkala ustun ham ishlab turishi kerak.
