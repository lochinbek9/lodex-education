## komponent-kirish
Yaxshi komponent bilan tashqi kod qanday gaplashadi?
+ Xossa, metod va hodisalar orqali
- Ichki elementlarini `querySelector` bilan topib
- Umumiy global o'zgaruvchilarni birga o'zgartirib
- Uning CSS klasslarini almashtirib turish orqali
> Ichki tuzilma yashirin bo'lsa, uni o'zgartirish tashqi kodni buzmaydi.

## komponent-kirish
Veb-komponentlar qaysi holatda eng foydali?
+ Turli freymvorklarda ishlaydigan umumiy qismlarda
- Bitta React ilovasi ichidagi hamma sahifalarda
- Server tomonida ma'lumotlar bazasiga ulanishda
- JavaScript o'chirilgan brauzerlardagi formalarda
> Ular brauzerning o'z imkoniyati, kutubxonaga bog'liq emas.

## maxsus-elementlar
Qaysi nom maxsus element uchun to'g'ri?
+ `lodex-karta`
- `karta`
- `LodexKarta`
- `lodex_karta`
> Kichik harflar va kamida bitta chiziqcha shart.

## maxsus-elementlar
Taymer `connectedCallback` da yoqildi. Uni qayerda o'chirish kerak?
+ `disconnectedCallback` da
- `constructor` ning oxirida
- `attributeChangedCallback` da
- Shart emas, element o'chsa taymer ham to'xtaydi
> Taymer elementga havola ushlab turadi, o'chirilmasa ishlayveradi va xotira oqadi.

## shadow-dom
Sahifadagi `p { color: red }` soya ichidagi `<p>` ga ta'sir qiladimi?
+ Yo'q, selektorlar ichkariga kirmaydi
- Ha, sahifa uslubi doim hamma elementga tegishli
- Faqat `mode: "open"` bo'lganda ta'sir qiladi
- Faqat soya ichida o'z `<style>` tegi bo'lmasa
> Lekin meros xossalar va CSS o'zgaruvchilari o'tadi.

## shadow-dom
`mode: "closed"` bo'lganda `element.shadowRoot` nimaga teng?
+ `null`
- `undefined`
- Bo'sh `DocumentFragment`
- `SecurityError` xatosi chiqadi
> Kirish faqat `attachShadow` qaytargan havola orqali.

## template-elementi
`<template>` ichidagi mazmun qayerda turadi?
+ `template.content` da
- `template.children` da
- `template.shadowRoot` da
- `template.firstChild` da
> Bu — `DocumentFragment`, `children` esa bo'sh.

## template-elementi
Nega `content.cloneNode(true)` qilinadi?
+ Qolip ikkinchi marta ham yarashi uchun
- Mazmundagi skriptlar oldindan bajarilishi uchun
- Nusxa sahifadagi uslublardan himoyalanishi uchun
- `DocumentFragment` ni oddiy `div` ga aylantirish uchun
> Fragment to'g'ridan-to'g'ri qo'shilsa, mazmun ko'chib ketadi va qolip bo'shaydi.

## slotlar
Slotga tushgan element DOM'da qayerda bo'ladi?
+ O'z joyida, komponentning oddiy bolasi
- Soya ichida, `<slot>` tegining bolasi bo'lib
- Ikkala daraxtda, brauzer uning nusxasini oladi
- Hech qayerda, faqat matni slotga ko'chiriladi
> U faqat ekranda slot o'rnida ko'rinadi, shuning uchun uslubi ham tashqaridan.

## slotlar
Nomsiz `<slot>` ga nima tushadi?
+ `slot` atributi yo'q hamma bolalar
- Faqat birinchi bola, qolganlari ko'rinmaydi
- Boshqa slotlarga sig'may qolgan nomli bolalar
- Hech narsa, unga `name` berilmaguncha ishlamaydi
> Matn tugunlari ham shu yerga tushadi.

## shadow-uslub
Soyada `:host { color: blue }`, sahifada `lodex-x { color: red }`. Rang qanday bo'ladi?
+ Qizil
- Ko'k
- Qora
- Yuklanish tartibiga bog'liq
> Tashqi uslub `:host` dan ustun: u faqat sukut qiymat beradi.

## shadow-uslub
Komponent rangini tashqaridan sozlashning eng qulay yo'li qaysi?
+ CSS o'zgaruvchisi va `var(--rang, blue)`
- Sahifadan `lodex-x button { color: red }` yozish
- Soyani `closed` qilib, `!important` bilan bezash
- `::slotted(button)` ni sahifa uslubiga qo'shish
> CSS o'zgaruvchilari soya chegarasidan o'tadi, oddiy selektorlar esa yo'q.

## shadow-hodisa
Soya ichidagi tugma bosildi. `document` dagi ishlovchida `event.target` nima?
+ Komponentning o'zi
- Soya ichidagi tugma
- Soya ildizi (`ShadowRoot`)
- `null`, hodisa u yergacha yetmaydi
> Bu retargeting: ichki tuzilma tashqariga ko'rinmaydi.

## shadow-hodisa
Soya ichidagi `<input>` ning `change` hodisasi komponentdan tashqarida ushlanadimi?
+ Yo'q, u chegaradan o'tmaydi
- Ha, hamma hodisalar tashqariga ko'tariladi
- Faqat `mode: "open"` bo'lgan soyalarda ushlanadi
- Faqat `{ capture: true }` bilan tinglansa ushlanadi
> `change` da `composed` — `false`. Uni komponent nomidan qayta chiqarish kerak.
