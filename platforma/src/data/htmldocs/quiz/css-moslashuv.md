## viewport
Telefonda sahifa mayda ko'rinyapti va `@media` lar ishlamayapti. Birinchi nimani tekshirasiz?
+ `<meta name="viewport">` bormi
- Rasmlar `webp` formatidami
- `<html lang>` to'g'rimi
- CSS fayl kichraytirilgan va keshlanganmi
> Teg bo'lmasa, telefon enini 980px deb hisoblaydi.

## viewport
`viewport` tegidagi `user-scalable=no` haqida to'g'ri gap?
+ Yozmaslik kerak: matnni kattalashtirishni taqiqlaydi
- Yozish shart: usiz moslashuvchan dizayn umuman ishlamaydi
- Sahifani telefonda tezlashtiradi
- Faqat planshetlarga ta'sir qiladi
> Ko'zi zaif odam sahifani barmoq bilan kattalashtira olmay qoladi.

## media-sorovlar
`@media (min-width: 700px)` ichidagi qoida qachon ishlaydi?
+ Oyna 700px va undan keng bo'lganda
- Oyna 700px dan tor bo'lganda
- Faqat oyna aynan 700px bo'lganda
- Element eni 700px dan oshganda
> `min-width` «kamida shuncha» degani, ya'ni keng ekranlar.

## media-sorovlar
Telefonda `:hover` rangi bosilgandan keyin «yopishib» qolyapti. Toza yechim?
+ Qoidani `@media (hover: hover)` ichiga olish
- Qoidani `@media (max-width: 600px)` ichiga olish
- `:hover` o'rniga `:visited` va `:active` yozish
- Rangga `!important` qo'shish
> Shart sichqonchasi bor qurilmani tanlaydi. Ekran eni qurilma turini aytmaydi.

## mobile-first
Mobile-first usulda media so'rovlar qanday yoziladi?
+ `min-width`, kichigidan kattasiga
- `max-width`, kattasidan kichigiga
- `min-width`, kattasidan kichigiga
- Har telefon modeli uchun alohida
> Tartib muhim: ikkala shart bajarilganda keyin yozilgani yutadi.

## mobile-first
Uzilish nuqtasini nima belgilaydi?
+ Joylashuv buzila boshlagan en
- Eng ko'p sotilgan telefon eni
- Dizayn dasturidagi tayyor sukut qiymati
- CSS standartidagi tayyor ro'yxat
> Oynani sekin kengaytirasiz, xunuk bo'lgan joy — nuqta.

## clamp
`clamp(16px, 4vw, 32px)` 1000px li oynada nechaga teng?
+ 32px
- 40px
- 16px
- 24px
> 4vw = 40px, yuqori chegaradan oshdi, demak 32.

## clamp
Nega shrift uchun yolg'iz `5vw` yozilmaydi?
+ Brauzerda kattalashtirilganda matn o'smaydi
- `vw` ni `font-size` xossasi umuman qabul qilmaydi
- `vw` faqat telefonda ishlaydi
- Matn qidiruv tizimiga ko'rinmaydi
> Shuning uchun o'rtadagi qiymat `1rem + 3vw` kabi, `rem` bilan yoziladi.

## konteyner-sorovlari
`.karta` ga `container-type: inline-size` berildi va `@container` ichida `.karta` ning o'zi o'zgartirildi. Nega ishlamaydi?
+ Element o'zini so'ray olmaydi, idish ota-bobosi bo'lishi kerak
- `container-type` faqat `<body>` ga yoziladi, boshqa joyda e'tiborsiz qoladi
- `@container` faqat `@media` ichida ishlaydi
- `inline-size` balandlikni o'lchaydi, enni emas
> Tashqariga o'rovchi qo'yiladi yoki to'r katagi idish qilinadi.

## konteyner-sorovlari
Bir xil vidjet asosiy ustunda ham, tor yon panelda ham turadi. Nima mos?
+ `@container`
- `@media`
- `@supports`
- `@layer`
> Ekran bitta, joy har xil. Media so'rov farqni ko'rmaydi.
