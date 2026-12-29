## sichqoncha
Bitta oddiy bosishda hodisalar qaysi tartibda keladi?
- `click`, `mousedown`, `mouseup`
+ `mousedown`, `mouseup`, `click`
- `mousedown`, `click`, `mouseup`
- `mouseup`, `mousedown`, `click`
> `click` bosib, qo'yib yuborilgandan keyingina bo'ladi.

## sichqoncha
«Ctrl bilan bosish» Mac'da ham ishlashi uchun qaysi shart to'g'ri?
- `e.ctrlKey`
- `e.altKey || e.shiftKey`
+ `e.ctrlKey || e.metaKey`
- `e.key === "Control"`
> Mac'da shu vazifani Cmd bajaradi, u `metaKey`.

## sichqoncha-harakati
Ko'rsatkich otadan uning bolasiga o'tdi. Otada qaysi hodisa bo'lmaydi?
+ `mouseleave`
- `mouseout`
- `mouseover`
- `mousemove`
> `mouseleave` faqat elementdan butunlay chiqilganda keladi.

## sichqoncha-harakati
`mouseenter` ni topshirish (delegation) bilan ishlatib bo'lmaydi. Sababi nima?
- Unda `target` yo'q
- U har elementda faqat bir marta ishlaydi
- U telefonda ishlamaydi
+ U ko'tarilmaydi
> Otaga yetib bormaydi. O'rniga `mouseover` va `relatedTarget` tekshiruvi olinadi.

## sudrash
Sudrashda `pointermove` nega elementning o'zida emas, `document` da tinglanadi?
- `document` da bu hodisa ikki barobar tez-tez kelib turadi
+ Ko'rsatkich tez surilib, elementdan chiqib ketadi
- Elementda `pointermove` ishlamaydi
- Shunda matn belgilanmaydi
> Elementda tinglansa, u yo'lda qolib ketadi. Yana bir yo'li — `setPointerCapture`.

## sudrash
Sudralayotgan element ostidagi quti qanday topiladi?
- `e.target` dan
- `e.relatedTarget` dan
+ Elementni yashirib, `elementFromPoint` bilan
- Sudralayotgan elementdan `closest(".quti")` bilan
> `target` har doim sudralayotgan elementning o'zi, chunki u eng ustda.

## pointer
Telefonda sudrash boshlanib, darhol uzilib qolyapti. Eng ehtimolli sabab nima?
- `pointerId` saqlanmagan
- `isPrimary` xossasi tekshirilmagan
- `click` ishlovchisi bor
+ CSS'da `touch-action` berilmagan
> Brauzer harakatni aylantirish deb tushunib, `pointercancel` yuboradi.

## pointer
`e.pointerId` nima uchun kerak?
+ Bir nechta barmoqni ajratish uchun
- Qurilmaning turini bilib olish uchun
- Bosim kuchini bilish uchun
- Sichqoncha tugmasini bilish uchun
> Turini `pointerType`, kuchini `pressure`, tugmani `button` aytadi.

## klaviatura
Ruscha klaviatura yoqilganda ham Ctrl+Z ishlashi uchun nimani tekshirish kerak?
- `e.key === "z"`
+ `e.code === "KeyZ"`
- `e.key === "KeyZ"`
- `e.charCode === 90`
> `key` yozilgan belgi, ruschada u `"я"`. `code` — tugma joyi, tilga bog'liq emas.

## klaviatura
Matn maydoniga kiritilgan har o'zgarishni ishonchli kuzatish uchun qaysi hodisa kerak?
- `keydown`
- `keyup`
+ `input`
- `keypress`
> Matn sichqoncha bilan qo'yilishi yoki ovoz bilan kiritilishi mumkin, unda tugma hodisasi bo'lmaydi.

## aylantirish
Element ekranda ko'ringanini bilishning tejamli yo'li qaysi?
- `scroll` ichida `getBoundingClientRect`
- `setInterval` bilan tekshirish
- `mousemove` ni tinglash
+ `IntersectionObserver`
> Brauzerning o'zi xabar beradi, har aylantirishda hisoblash shart emas.

## aylantirish
`scroll` hodisasida `preventDefault()` chaqirilsa nima bo'ladi?
+ Hech narsa, sahifa surilib bo'lgan
- Aylantirish shu joyda darhol to'xtaydi
- Sahifa tepaga qaytadi
- Xato chiqadi
> Oldini olish uchun `overflow: hidden` yoki `wheel` va `touchmove` ni bekor qilish kerak.
