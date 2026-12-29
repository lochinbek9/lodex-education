## bezye
To'rt nuqtali egri qaysi nuqtalardan aniq o'tadi?
+ Birinchi va oxirgisidan
- To'rttalasidan ketma-ket
- O'rtadagi ikki nazorat nuqtasidan
- Faqat birinchisidan, keyin ixtiyoriy
> O'rtadagilar chiziqni o'ziga tortadi, xolos.

## bezye
`cubic-bezier(x1, y1, x2, y2)` da qaysi qiymat 0–1 dan chiqishi mumkin?
+ `y1` va `y2`
- `x1` va `x2`
- Hech qaysisi, to'rttasi ham cheklangan
- Hammasi, brauzer ularni o'zi siqib oladi
> `x` — vaqt, u orqaga ketmaydi. `y` chiqsa, element maqsaddan o'tib qaytadi.

## css-animatsiya
Elementni siljitishda qaysi xossa eng silliq ishlaydi?
+ `transform`
- `left`
- `margin-left`
- `position`
> `transform` joylashuvni qayta hisoblatmaydi, faqat qatlamlar birlashtiriladi.

## css-animatsiya
Nega kod faqat `transitionend` ga tayanmasligi kerak?
+ Animatsiya bo'lmasa, u kelmaydi
- U faqat `@keyframes` animatsiyalarida ishlaydi
- U animatsiya boshlanishi bilan darhol chiqadi
- Brauzerlar uni har kadrda qayta-qayta chaqiradi
> Element yashirin, davomiylik 0 yoki qiymat o'zgarmagan bo'lsa, hodisa bo'lmaydi.

## js-animatsiya
Har kadrda `x += 2` qilishning kamchiligi nima?
+ Tezlik ekran chastotasiga bog'lanib qoladi
- Son vaqt o'tishi bilan kasr xatolarini yig'adi
- Brauzer har kadrda sahifani boshidan yuklaydi
- `requestAnimationFrame` bunday o'zgarishni ko'rsatmaydi
> 120 Hz ekranda harakat ikki barobar tez bo'ladi. O'tgan vaqtdan hisoblash kerak.

## js-animatsiya
Nima chiqadi?
```js
const kv = u => u ** 2;
const teskari = f => u => 1 - f(1 - u);
console.log(teskari(kv)(0.5));
```
+ `0.75`
- `0.25`
- `0.5`
- `-0.25`
> 1 − (1 − 0,5)² = 0,75: boshida tez, oxirida sekin.
