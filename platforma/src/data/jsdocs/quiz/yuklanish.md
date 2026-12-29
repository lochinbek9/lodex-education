## sahifa-hodisalari
Rasmning haqiqiy o'lchami kerak. Qaysi hodisani kutish lozim?
- `DOMContentLoaded`
+ `load`
- `visibilitychange`
- `pagehide`
> `DOMContentLoaded` da rasm hali yuklanayotgan bo'lishi mumkin.

## sahifa-hodisalari
Kod `DOMContentLoaded` o'tib bo'lgandan keyin tinglay boshladi. Nima bo'ladi?
- Ishlovchi darhol chaqiriladi
- Xato chiqadi
- Sahifa qayta yuklanadi
+ Ishlovchi hech qachon chaqirilmaydi
> O'tgan hodisa takrorlanmaydi, shuning uchun `document.readyState` tekshiriladi.

## sahifa-hodisalari
Telefonda foydalanuvchi ketayotganda ma'lumotni saqlashning eng ishonchli payti qaysi?
- `unload`
- `beforeunload`
+ `visibilitychange`
- `load`
> Telefonda sahifa ko'pincha yopilmaydi, balki yashirilib, keyin jimgina o'chiriladi.

## async-defer
`<head>` da ikki skript bor, ikkinchisi birinchisiga bog'liq. Qaysi atribut mos?
+ `defer`
- `async`
- `hidden`
- `crossorigin`
> `defer` tartibni saqlaydi va DOM'ni kutadi, `async` da esa tezroq yuklangani oldin ishlaydi.

## async-defer
`createElement("script")` bilan qo'shilgan skriptlar yozilgan tartibda bajarilishi uchun nima qilinadi?
- `skript.defer = true`
- `skript.type = "text/javascript"`
+ `skript.async = false`
- Hech narsa, tartib o'zi saqlanadi
> Kod bilan qo'shilgan skript sukut bo'yicha `async` kabi ishlaydi.

## async-defer
Statistika skripti saytning boshqa kodiga bog'liq emas. Uni qanday ulash ma'qul?
- `<body>` boshida oddiy `<script>`
+ `async` bilan
- `innerHTML` bilan
- Sahifaning har tugmasida
> U sahifani to'xtatmaydi va hech kimni kutmaydi.

## resurs-yuklash
`img.onerror` da zaxira rasm qo'yishdan oldin nega `img.onerror = null` yoziladi?
- Xotirani tejash uchun
- Rasm ikki marta chizilmasligi uchun
- Konsolda xato chiqmasligi uchun
+ Zaxira ham yuklanmasa, cheksiz aylanmasligi uchun
> Zaxira rasm yuklanmasa, o'sha ishlovchi yana ishga tushadi.

## resurs-yuklash
Skriptning `onerror` hodisasi nimani bildiradi?
- Skript ichida xato bo'lganini
+ Fayl yuklanmaganini
- Skript juda sekin ishlaganini
- Skript ikki marta ulanganini
> Ichidagi xato `window` dagi `error` hodisasiga boradi.
