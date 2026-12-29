## cookie
`document.cookie = "a=1"` yozuvi oldingi `b=2` cookie'ga nima qiladi?
+ Hech narsa, `b=2` joyida qoladi
- Uni o'chirib, o'rniga `a=1` ni qo'yadi
- Qiymatlarni birlashtirib, `b=2a=1` qilib qo'yadi
- Uni saqlaydi, lekin muddatini sahifa yopilguncha qiladi
> Yozish faqat nomi mos cookie'ni o'zgartiradi.

## cookie
Sessiya cookie'sini JavaScript'dan yashiradigan sozlama qaysi?
+ `HttpOnly`
- `Secure`
- `SameSite=Strict`
- `Path=/yashirin`
> Uni faqat server qo'ya oladi. `Secure` — HTTPS, `SameSite` — begona saytdan kelgan so'rovlar haqida.

## localstorage
`localStorage.setItem("x", false)` dan keyin `if (localStorage.getItem("x"))` ichidagi kod ishlaydimi?
+ Ha, chunki qiymat `"false"` satri
- Yo'q, chunki qiymat `false` bo'lib qaytadi
- Yo'q, chunki `false` saqlanmaydi va `null` qaytadi
- Xato chiqadi, chunki faqat satr saqlash mumkin
> Hamma qiymat satrga aylanadi, bo'sh bo'lmagan satr esa rost.

## localstorage
`storage` hodisasi qayerda chiqadi?
+ Shu saytning boshqa varaqlarida
- O'zgarishni qilgan varaqning o'zida
- Brauzerdagi barcha saytlarning varaqlarida
- Faqat `sessionStorage` o'zgarganda, hamma joyda
> O'zgartirgan varaqning o'zi buni allaqachon biladi.

## indexeddb
Yangi omborxona (object store) qayerda yaratiladi?
+ `upgradeneeded` hodisasida
- `success` hodisasida, baza ochilgach
- `readwrite` tranzaksiyasi ichida istalgan payt
- Alohida `createDatabase` chaqiruvi natijasida
> Tuzilma faqat versiya oshganda o'zgaradi.

## indexeddb
Tranzaksiya o'rtasida `await fetch(...)` qilinsa, nima bo'ladi?
+ Tranzaksiya yopilib qoladi
- Tranzaksiya javob kelguncha kutib turadi
- So'rov javobi avtomatik bazaga yoziladi
- Baza butunlay qulflanib, sahifa javob bermay qo'yadi
> Navbatda so'rov qolmasa, tranzaksiya o'zi tugaydi. Ma'lumotni oldin oling.
