## debugging
To'xtash nuqtasi 20-satrga qo'yilgan. Dastur to'xtaganda 20-satr bajarilganmi?
+ Yo'q, u endi bajariladi
- Ha, natijasi ko'rinib turadi
- Faqat xatosiz bo'lsa, bajarilgan
- Yarmi bajarilgan bo'ladi
> Dastur nuqta qo'yilgan satrni bajarishdan oldin to'xtaydi.

## debugging
Satrda `jami = hisobla(x)` turibdi va natijasi shubhali. Funksiya ichiga kirish uchun qaysi tugma?
+ Step into (`F11`)
- Step over (`F10`)
- Step out (`Shift+F11`)
- Resume (`F8`)
> Step over funksiyani bajarib, keyingi satrga o'tadi, ichini ko'rsatmaydi.

## debugging
Siklning faqat 500-qadamida xato chiqadi. Eng qulay usul?
+ Shartli to'xtash nuqtasi
- `F8` ni 500 marta bosish
- Siklni kichik songa qisqartirib qo'yish
- Hamma qadamda `alert` chiqarish
> `i === 500` sharti bilan dastur faqat kerakli qadamda to'xtaydi. Siklni qisqartirsangiz, xato umuman chiqmaydi.

## uslub
Prettier va ESLint vazifasi qanday taqsimlangan?
+ Prettier ko'rinishni, ESLint ehtimoliy xatolarni nazorat qiladi
- Ikkalasi ham faqat chekinishni to'g'rilaydi, farqi tezligida
- Prettier xatolarni, ESLint ko'rinishni nazorat qiladi
- ESLint kodni ishga tushirib, natijasini tekshiradi
> Prettier kodni bir xil shaklga keltiradi. ESLint kodni ishga tushirmay tahlil qiladi: ishlatilmagan nom, `==`, tushib qolgan `break`.

## uslub
Funksiya boshida noto'g'ri holatlarni `return` bilan chiqarib yuborish nima beradi?
+ Ichma-ichlik kamayadi
- Funksiya tezroq ishlaydi
- Xatolar avtomatik ushlanadi
- Testlarga hojat qolmaydi
> Asosiy mantiq bitta darajada qoladi va o'qish osonlashadi. Tezlikka deyarli ta'siri yo'q.

## izohlar
Qaysi izoh eng foydali?
+ `// API soniyada 5 ta so'rovdan ortig'ini rad etadi`
- `// i ni birga oshiramiz va keyingi elementga o'tamiz`
- `// bu yerda funksiya boshlanadi va parametr oladi`
- `// yosh — foydalanuvchining yoshi saqlanadigan joy`
> U kodda ko'rinmaydigan sababni aytadi. Qolganlari kodning o'zini takrorlaydi.

## izohlar
Izoh bilan ajratilgan uzun kod bo'lagini nima bilan almashtirgan ma'qul?
+ Yaxshi nomlangan funksiya bilan
- Yanada batafsil izoh bilan
- Bir satrga siqilgan kod bilan
- Alohida faylga ko'chirilgan izoh bilan
> Funksiya nomi izoh vazifasini bajaradi va u kod bilan birga eskirmaydi.

## yomon-kod
`isValid(form)` funksiyasi tekshirish bilan birga formani serverga yubormoqda. Muammo nimada?
+ Nomi va'da qilmagan ishni bajaryapti
- Nomi inglizcha yozilgan
- Funksiya `true` qaytara olmaydi
- Tekshiruv serverda bajarilishi shart
> `is...` faqat savolga javob berishini bildiradi. Yashirin ta'sir uni qayta ishlatishga xalaqit beradi.

## yomon-kod
Qaysi nom tanlovi eng to'g'ri?
+ `faolMijozlar`
- `data2`
- `arr`
- `fmjz`
> Nom ichida nima borligini aytadi. `arr` faqat turini, `data2` esa hech narsani bildirmaydi.

## testlash
Yangi test yozildi va u birinchi ishga tushirishdayoq o'tdi, kod esa hali yozilmagan. Bu nimani bildiradi?
+ Test, ehtimol, hech narsani tekshirmayapti
- Kod yozish shart emas ekan
- Test kutubxonasi noto'g'ri o'rnatilgan
- Testni o'chirib, kod yozgandan keyin qaytadan yozish kerak
> Shuning uchun avval testning yiqilishini ko'rish kerak. Yiqila olmaydigan test himoya qilmaydi.

## testlash
Foydalanuvchi xato topdi. Test bilan ishlashda birinchi qadam qaysi?
+ Xatoni takrorlaydigan test yozish
- Kodni darhol tuzatish
- Eski testlarni o'chirish
- Funksiyani boshqatdan yozish
> Yiqiladigan test xatoni isbotlaydi. Tuzatishdan keyin u o'tadi va xato qaytib kelsa, darhol bildiradi.

## polifillar
Eski brauzer `a ?? b` da to'xtab qolyapti. Nima yordam beradi?
+ Transpilyator
- Polifil
- `try..catch`
- `"use strict"`
> Bu yangi sintaksis: brauzer faylni o'qiy olmaydi. Skript bilan to'ldirib bo'lmaydi, kodni o'girish kerak.

## polifillar
Polifil nega `if (!Array.prototype.at)` bilan boshlanadi?
+ Tayyor metodni bosib yubormaslik uchun
- Massiv bo'sh emasligini bilish uchun
- Brauzer nomini aniqlash uchun
- Metodni ikki marta chaqirmaslik uchun
> Ichki metod tez va to'liq sinovdan o'tgan. O'zimiznikini faqat u yo'q bo'lsa qo'shamiz.
