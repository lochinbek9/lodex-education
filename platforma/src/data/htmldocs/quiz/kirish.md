## veb-qanday-ishlaydi
Sahifa ochildi, lekin bitta rasm o'rni bo'sh. Eng ehtimolli sabab nima?
+ Rasm uchun yuborilgan alohida so'rov muvaffaqiyatsiz tugagan
- Server HTML faylni yarmigacha yuborib, ulanishni uzib qo'ygan
- Brauzer rasmlarni umuman ko'rsata olmaydigan rejimda
- DNS bu sayt uchun ishlamay qolgan
> HTML, har bir rasm, uslub va skript alohida so'rov bilan keladi. HTML kelgan bo'lsa, DNS ham, server ham ishlayapti.

## veb-qanday-ishlaydi
Javobda `404` keldi. Birinchi navbatda nimani tekshirasiz?
+ So'ralgan manzil va fayl nomini
- Serverdagi dastur xatolarini
- Internet tezligini va routerning sozlamalarini
- Brauzer versiyasini
> `4xx` — so'rovda xato. `404` — bunday manzilda hech narsa yo'q. Serverdagi dastur xatosi `5xx` bo'lardi.

## veb-qanday-ishlaydi
`https://misol.uz/kurslar?til=uz#narx` manzilining qaysi qismi serverga yuborilmaydi?
+ `#narx`
- `?til=uz`
- `/kurslar`
- Hammasi yuboriladi
> Langar faqat brauzer uchun: u sahifaning kerakli joyiga suradi.

## birinchi-sahifa
`<input disabled="false">` maydoniga yozib bo'ladimi?
+ Yo'q, atributning borligi yetarli
- Ha, qiymati `false`
- Faqat brauzerda JavaScript yoqilgan bo'lsa
- Ha, lekin serverga yuborilmaydi
> Mantiqiy atributda qiymat hisobga olinmaydi. Yoqish uchun atributni butunlay olib tashlash kerak.

## birinchi-sahifa
Qaysi qatorda teglar to'g'ri joylashgan?
+ `<p><strong>Bugun</strong> <em>dars</em></p>`
- `<p><strong>Bugun <em>dars</strong></em></p>`
- `<p><strong>Bugun</p></strong>`
- `<strong><p>Bugun</strong></p>`
> Oxirgi ochilgan element birinchi yopiladi.

## birinchi-sahifa
Kompyuteringizda ishlagan rasm serverda `404` berdi. Fayl `Tog.jpg`, kodda `src="tog.jpg"`. Sabab nima?
+ Serverda katta va kichik harf farqlanadi
- Serverlar `.jpg` formatini tushunmaydi
- Rasmga `alt` yozilmagan
- `src` qiymatida `https://` bo'lishi shart
> Windows va Mac odatda farqlamaydi, ko'p serverlar esa farqlaydi. Fayl nomlarini doim kichik harfda yozing.

## hujjat-tuzilishi
Telefonda sahifa mayda, kompyuterdagi ko'rinishining kichraytirilgani bo'lib chiqyapti. Nima yetishmaydi?
+ `viewport` meta tegi
- `charset` meta tegi
- `lang` atributi
- `<title>` elementi
> Usiz telefon brauzeri sahifani taxminan 980 piksel kenglikda chizib, keyin kichraytiradi.

## hujjat-tuzilishi
`<!DOCTYPE html>` yozilmasa, nima bo'ladi?
+ Brauzer eski rejimga o'tib, o'lchamlarni boshqacha hisoblashi mumkin
- Sahifa umuman ochilmaydi va xato chiqadi
- Matn boshqa kodirovkada o'qiladi
- Qidiruv tizimi sahifani butunlay ko'rmaydi
> U teg emas, zamonaviy rejimni yoqadigan belgi.

## hujjat-tuzilishi
`oʻzbek` o'rniga `oÊ»zbek` chiqyapti. Qaysi satr shuning uchun javob beradi?
+ `<meta charset="utf-8">`
- `<html lang="uz">`
- `<title>oʻzbek</title>`
- `<!DOCTYPE html>`
> Kodirovka raqamlarni harfga aylantirish qoidasi. `lang` faqat matn tilini bildiradi.

## dasturchi-asboblari
`Ctrl+U` bilan ochilgan kodda uchinchi band yo'q, **Elements** oynasida esa bor. Nega?
+ Uni sahifa ochilgandan keyin JavaScript qo'shgan
- Server uni ikki marta yuborgan
- Elements oynasi eski nusxani keshdan ko'rsatyapti
- Bandda yopiluvchi teg bor, shuning uchun u manba kodida yashiringan
> `Ctrl+U` — server yuborgan matn, Elements — hozirgi DOM.

## dasturchi-asboblari
DevTools'da narxni o'zgartirdingiz. Boshqa foydalanuvchi nimani ko'radi?
+ Eski narxni
- Yangi narxni, sahifani yangilagandan keyin
- Yangi narxni, darhol
- Xato xabarini
> O'zgarish faqat sizning ekraningizda va sahifa yangilanguncha yashaydi.

## dasturchi-asboblari
`<p>` ichiga `<div>` yozilsa, brauzer nima qiladi?
+ Paragrafni `<div>` dan oldin yopadi
- `<div>` ni o'chirib tashlaydi
- Xato chiqarib, sahifani to'xtatadi
- `<div>` ni `<span>` ga aylantiradi
> Paragraf ichida blok element turolmaydi. Natijani Elements oynasida ko'rish mumkin.
