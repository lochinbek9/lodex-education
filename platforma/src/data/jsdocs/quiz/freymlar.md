## popup-oyna
Sahifa yuklanishi bilan `window.open(...)` chaqirildi. Odatda nima bo'ladi?
+ Oyna to'siladi va `null` qaytadi
- Oyna ochiladi, lekin orqa fonda qoladi
- `SecurityError` xatosi chiqib, skript to'xtaydi
- Brauzer foydalanuvchidan ruxsat so'rab oyna ko'rsatadi
> Oyna faqat foydalanuvchi harakatiga javoban ochiladi, natijani `null` ga tekshirish kerak.

## popup-oyna
`noopener` nima uchun kerak?
+ Ochilgan sahifa bizning oynamizga murojaat qila olmasligi uchun
- Oyna brauzer to'sig'idan o'tib, bosishsiz ham ochilishi uchun
- Oyna foydalanuvchi tomonidan yopilganda bizga xabar kelishi uchun
- Yangi oyna doim alohida varaqda emas, o'sha joyda ochilishi uchun
> Aks holda begona sahifa `opener.location` ni o'zgartirib, soxta sahifa ochib qo'yishi mumkin.

## oynalararo-aloqa
`https://lodex.uz` bilan qaysi manzil bir xil manbada?
+ `https://lodex.uz/kurs?id=5`
- `http://lodex.uz/`
- `https://www.lodex.uz/`
- `https://lodex.uz:8443/`
> Manba — protokol, domen va port. Yo'l va parametrlar ahamiyatsiz.

## oynalararo-aloqa
`message` hodisasida yuboruvchini qanday tekshirish to'g'ri?
+ `event.origin === "https://tolov.uz"`
- `event.origin.includes("tolov.uz")`
- `event.data.manba === "https://tolov.uz"`
- `event.origin.startsWith("https://tolov.uz")`
> Qisman solishtirish `https://tolov.uz.yovuz.com` ni ham o'tkazadi, `data` ni esa yuboruvchi o'zi yozadi.

## clickjacking
Clickjacking'dan asosiy himoya qaysi?
+ Server yuboradigan `frame-ancestors` qoidasi
- Sahifadagi `if (top !== window)` tekshiruvi
- `<meta>` tegiga yozilgan `X-Frame-Options` sarlavhasi
- Tugmalarni `z-index` bilan eng ustki qatlamga chiqarish
> JavaScript tekshiruvi `sandbox` bilan aylanib o'tiladi, `X-Frame-Options` esa `<meta>` da ishlamaydi.

## clickjacking
Nega `SameSite` cookie bu hujumda ham yordam beradi?
+ Begona iframe'da foydalanuvchi tizimga kirmagan bo'ladi
- Brauzer bunday cookie bor sahifani iframe'da ochmaydi
- Cookie shifrlanadi va hujumchi uni o'qiy olmay qoladi
- Iframe ichidagi tugmalar bosishga javob bermaydigan bo'ladi
> Cookie begona sayt ichidagi iframe so'roviga qo'shilmaydi, bosilgan tugma zarar keltirmaydi.
