## quti-modeli
`width: 200px; padding: 20px; border: 5px solid` va `box-sizing: content-box`. Ekrandagi eni qancha?
+ 250px
- 200px
- 240px
- 225px
> 200 + 40 + 10. `border-box` da 200 bo'lardi.

## quti-modeli
Qutining foni qaysi qatlamga **bo'yalmaydi**?
+ `margin`
- `padding`
- `border` osti
- `content`
> `margin` doim shaffof, u orqali otaning foni ko'rinadi.

## margin-birikishi
Yuqoridagi blok `margin-bottom: 30px`, pastdagisi `margin-top: 20px`. Oddiy oqimda orasi qancha?
+ 30px
- 50px
- 20px
- 25px
> Vertikal `margin` lar qo'shilmaydi, kattasi qoladi.

## margin-birikishi
Bolaning ustki `margin` i otadan tashqariga chiqib ketdi. Qo'shimcha ta'siri yo'q yechim qaysi?
+ Otaga `display: flow-root`
- Bolaga `position: absolute`
- Otaga `height: 100%`
- Bolaga `display: inline`
> `overflow: hidden` ham yordam beradi, lekin chetga chiqqanini qirqadi.

## display
`<a>` ga `width: 200px` berildi, eni o'zgarmadi. Sababi?
+ `inline` elementda `width` ishlamaydi
- Havolaga faqat foizda kenglik beriladi
- Avval `position: relative` berish kerak edi
- Brauzer uslubi bizning qoidani yenggan
> `display: inline-block` yoki `block` kerak.

## display
Tugma ko'rinmasin, lekin joyi saqlansin va `Tab` bilan ham borib bo'lmasin. Qaysi biri?
+ `visibility: hidden`
- `opacity: 0`
- `display: none`
- `color: transparent`
> `opacity: 0` li tugma bosilaveradi, `display: none` esa joyni ham oladi.

## ranglar
Kartochka foni yarim shaffof bo'lsin, matni to'q qolsin. Nima yoziladi?
+ `background: rgb(0 0 0 / 50%)`
- `opacity: 0.5`
- `background: black; opacity: 50%`
- `color: rgb(0 0 0 / 50%)`
> `opacity` elementning hamma narsasini, matnini ham xiralashtiradi.

## ranglar
Asosiy rangning to'qroq variantini qo'lda topish qaysi yozuvda oson?
+ `hsl()`, faqat yorug'lik foizini kamaytirib
- Hex, oxirgi ikki belgisini kichraytirib
- Rang nomi, oldiga `dark` so'zini qo'shib
- `rgb()`, faqat birinchi sonini kamaytirib
> HSL va OKLCH da yorug'lik alohida son.

## shriftlar
`font-display: swap` nima qiladi?
+ Shrift kelguncha matnni zaxira shriftda ko'rsatadi
- Shrift kelguncha matnni butunlay yashirib turadi
- Ikki shriftni navbat bilan almashtirib ko'rsatadi
- Shriftni faqat internet tez bo'lgan qurilmalarda yuklaydi
> Odam kutmasdan o'qiy boshlaydi.

## shriftlar
`font-family: "Inter", Arial, sans-serif` da `sans-serif` nega oxirida?
+ Oldingilari topilmasa, qurilmadagi mos shrift olinadi
- U asosiy shrift, brauzer ro'yxatni oxiridan o'qiydi
- U `Arial` ning qalinligi va uslubini belgilaydi
- U bo'lmasa, qoida xato hisoblanib, tashlab yuboriladi
> Ro'yxat chapdan o'ngga o'qiladi, oxirida umumiy oila turadi.

## matn-bezagi
Bir qatorda `…` bilan kesish uchun qaysi uchlik kerak?
+ `white-space: nowrap`, `overflow: hidden`, `text-overflow: ellipsis`
- `white-space: pre`, `overflow: visible`, `text-overflow: ellipsis`
- `text-wrap: balance`, `overflow: hidden`, `max-height: 1em`
- `overflow-wrap: anywhere`, `text-overflow: ellipsis`, `width: auto`
> `text-overflow` yolg'iz o'zi hech narsa qilmaydi.

## matn-bezagi
Uzun maqola matni uchun qaysi sozlama qulay?
+ `line-height: 1.6; max-width: 65ch`
- `line-height: 1; max-width: 65ch`
- `line-height: 1.6; text-align: center`
- `line-height: 24px; text-align: justify`
> Qator oralig'i birliksiz, qator uzunligi 45–75 belgi.

## fon-gradient
Fon rasmi butun joyni to'ldirsin, nisbati buzilmasin. Qaysi biri?
+ `background-size: cover`
- `background-size: contain`
- `background-size: 100% 100%`
- `background-repeat: repeat`
> `contain` rasmni to'liq ko'rsatadi, lekin bo'sh joy qolishi mumkin.

## fon-gradient
`background: linear-gradient(...), url(rasm.jpg)`. Qaysi biri ustida ko'rinadi?
+ Gradient, chunki birinchi yozilgan
- Rasm, chunki oxirgi yozilgan
- Rasm, chunki u fayldan yuklanadi
- Ikkalasi teng aralashib ko'rinadi
> Shu tufayli gradient parda rasm ustidagi matnni o'qiladigan qiladi.

## chegara-soya
`:hover` da `border: 2px` qo'shilganda sahifa sakrayapti. Yaxshi yechim qaysi?
+ Chegarani boshidan `transparent` rangda qo'yib turish
- `:hover` qoidasiga `!important` qo'shish
- Elementga `height` va `overflow: hidden` berish
- Chegara qalinligini pikselda emas, foizda yozib qo'yish
> `outline` yoki `box-shadow` ham joy egallamaydi, ular ham yaraydi.

## chegara-soya
`border: 3px red` ko'rinmayapti. Nega?
+ Chegara uslubi yozilmagan
- Rang qalinlikdan oldin turishi kerak
- Avval `border-radius` berish kerak
- Elementning foni oq bo'lgani uchun
> Uslub sukut bo'yicha `none`. `3px solid red` yoziladi.
