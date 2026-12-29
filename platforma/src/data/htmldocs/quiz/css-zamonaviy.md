## ozgaruvchilar
Qaysi yozuv **ishlamaydi**?
+ `@media (min-width: var(--n))`
- `padding: calc(var(--n) * 2)`
- `color: var(--rang, crimson)`
- `:hover { --rang: red; }`
> O'zgaruvchi elementga tegishli, media so'rov shartida esa element yo'q.

## ozgaruvchilar
`--n: 20` bor, `20px` kerak. Qanday yoziladi?
+ `calc(var(--n) * 1px)`
- `var(--n)px`
- `var(--n + px)`
- `px(var(--n))`
> Birlikni yopishtirib bo'lmaydi, ko'paytirish kerak.

## tungi-rejim
Tungi rejimda fon o'zgardi, lekin `<select>` va aylantirish chizig'i oq qoldi. Nima yetishmaydi?
+ `color-scheme: light dark`
- `filter: invert(1)`
- `background: inherit`
- `prefers-contrast: more`
> Bu xossa brauzer o'zi chizadigan qismlarga rejimni bildiradi.

## tungi-rejim
Tungi rejimda kartochka fondan qanday ajratiladi?
+ Fondan biroz ochroq rang bilan
- Kuchliroq qora soya bilan
- Sof oq chegara va sof qora fon bilan
- Kunduzgi rangni o'zgartirmay qoldirib
> Soya qorong'i fonda ko'rinmaydi, balandlikni yorug'lik bildiradi.

## transform
`translate(-50%, 0)` dagi foiz nimadan olinadi?
+ Elementning o'z enidan
- Otasining enidan
- Oyna enidan
- Shrift o'lchamidan
> Shuning uchun o'lchami noma'lum elementni ham o'rtaga qo'yish mumkin.

## transform
`.k { transform: rotate(3deg); }` va `.k:hover { transform: scale(1.1); }`. Ustiga kelganda nima bo'ladi?
+ Kattalashadi, burilishi yo'qoladi
- Kattalashadi, burilishi qoladi
- Faqat burilishi o'zgaradi
- Hech narsa: ikki qoida bir-birini bekor qiladi
> Yangi `transform` eskisini butunlay almashtiradi. Alohida `rotate` va `scale` xossalari saqlaydi.

## otishlar
Tugma rangi kirishda silliq, chiqishda sakrab o'zgaryapti. Sababi?
+ `transition` faqat `:hover` ga yozilgan
- Davomiylik juda qisqa
- `ease-out` faqat kirishga ishlaydi
- Rangga umuman o'tish berib bo'lmaydi
> O'tish boriladigan holatdan olinadi, shuning uchun asosiy qoidaga yoziladi.

## otishlar
Menyuni silliq surish uchun qaysi xossa eng yengil?
+ `translate`
- `left`
- `margin-left`
- `width`
> Qolganlari har kadrda joylashuvni qayta hisoblatadi.

## animatsiya
Element kechikish paytida ko'rinib turib, keyin yo'qolib, qaytadan chiqyapti. Nima kerak?
+ `animation-fill-mode: both`
- `animation-direction: alternate`
- `animation-iteration-count: 1`
- `animation-play-state: paused`
> `both` (yoki `backwards`) kechikish paytida birinchi bosqichni ushlab turadi.

## animatsiya
`prefers-reduced-motion: reduce` nimani bildiradi?
+ Foydalanuvchi harakat kamroq bo'lishini so'ragan
- Qurilma kuchsiz, animatsiya sekin ishlaydi
- Brauzer `@keyframes` ni bilmaydi
- Batareya tugayapti
> Bu tizim sozlamasi: katta harakatdan bosh aylanadigan odamlar yoqadi.

## has-layer
`.karta:has(img)` nimani tanlaydi?
+ Ichida rasm bor kartani
- Karta ichidagi rasmni
- Rasmdan keyin turgan kartani
- Rasmi yo'q kartani
> Uslub `:has()` oldidagi elementga beriladi.

## has-layer
`@layer a, b;` e'lon qilingan. `a` da `#x.t { color: red }`, `b` da `.t { color: blue }`. Rang?
+ Ko'k
- Qizil
- Ikkalasi ham emas
- Yozilish joyiga bog'liq
> Qatlam tartibi selektor kuchidan ustun, keyingi qatlam yutadi.
