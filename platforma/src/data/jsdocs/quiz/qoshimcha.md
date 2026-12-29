## proxy
Nima chiqadi?
```js
const p = new Proxy({ a: 1 }, { get: (t, x) => (x in t ? t[x] : 0) });
console.log(p.a + p.b);
```
+ `1`
- `NaN`
- `undefined`
- `1undefined`
> Yo'q xossa uchun tutqich 0 qaytaradi.

## proxy
Qat'iy rejimda `set` tutqichi qiymatni yozdi, lekin hech narsa qaytarmadi. Nima bo'ladi?
+ `TypeError` chiqadi
- Hammasi to'g'ri ishlaydi
- Qiymat `undefined` bo'lib qoladi
- Tutqich qayta chaqiriladi
> `set` muvaffaqiyatni `true` bilan bildirishi kerak. `Reflect.set` natijasini qaytarish qulay.

## proxy
Nega `new Proxy(new Map(), {}).get("a")` xato beradi?
+ `Map` ma'lumoti ichki uyada, proksida bunday uya yo'q
- Bo'sh ishlovchi bilan proksi yaratib bo'lmaydi
- `get` metodining nomi ishlovchidagi tutqich nomi bilan to'qnashadi
- `Map` ni proksiga o'rashdan oldin muzlatish kerak
> Metodni nishonga `bind` qilish kerak.

## eval
Nima chiqadi?
```js
function f() {
  const sir = 2;
  return (0, eval)("typeof sir") + " " + eval("sir");
}
console.log(f());
```
+ `undefined 2`
- `number 2`
- `2 undefined`
- `undefined undefined`
> To'g'ridan-to'g'ri `eval` lokal `sir` ni ko'radi, `(0, eval)` esa ko'rmaydi.

## eval
Xossa nomi `nom` o'zgaruvchisida turibdi. Uni qanday o'qish kerak?
+ `obyekt[nom]`
- `eval("obyekt." + nom)`
- `obyekt.nom`
- `new Function("return obyekt." + nom)()`
> `eval` sekin va xavfli, nuqta esa aynan `nom` degan xossani qidiradi.

## karrying
Nima chiqadi?
```js
const f = a => b => c => a + b * c;
console.log(f(1)(2)(3));
```
+ `7`
- `9`
- `6`
- `123`
> `1 + 2 * 3`. Har chaqiruv bittadan argumentni eslab qoladi.

## karrying
Umumiy `karri(f)` nega `(...sonlar) => ...` funksiyasi bilan to'g'ri ishlamaydi?
+ Uning `length` xossasi 0, nechta argument kutishni bilib bo'lmaydi
- Strelkali funksiyada `this` yo'q, shuning uchun uni o'rab bo'lmaydi
- Qolgan parametrlar `apply` bilan uzatilmaydi
- Bunday funksiya faqat massiv qabul qiladi
> Shuning uchun u birinchi chaqiruvdayoq bajarilib ketadi.

## havola-turi
Nima chiqadi?
```js
"use strict";
const u = { n: 1, f() { return this?.n; } };
console.log((u.f)(), (u.f || 0)());
```
+ `1 undefined`
- `1 1`
- `undefined undefined`
- `undefined 1`
> Qavslar havolani saqlaydi, `||` esa undan oddiy funksiyani ajratib oladi.

## bigint
Nima chiqadi?
```js
console.log(7n / 2n, 1n == 1, 1n === 1);
```
+ `3n true false`
- `3.5n true true`
- `4n true false`
- `3n false false`
> Bo'lish kasrni tashlaydi. `===` turlari har xil bo'lgani uchun `false`.

## bigint
`1n + 1` natijasi nima?
+ `TypeError`
- `2n`
- `2`
- `"11"`
> Aralashtirib bo'lmaydi: `1n + BigInt(1)` yoki `Number(1n) + 1`.

## unicode
Nima chiqadi?
```js
console.log("😀".length, [..."😀"].length);
```
+ `2 1`
- `1 1`
- `2 2`
- `4 1`
> `length` UTF-16 birliklarini, `...` esa kod nuqtalarini sanaydi.

## unicode
Ikki `"ö"` satri bir xil ko'rinadi, lekin `===` `false` beradi. Eng ehtimolli yechim?
+ Ikkalasiga `normalize()` qo'llash
- Ikkalasiga `trim()` qo'llash
- `==` bilan solishtirish
- `charAt(0)` larini solishtirish
> Biri tayyor belgi, ikkinchisi harf va alohida diakritik belgi bo'lishi mumkin.

## weakref
`FinalizationRegistry` callback'ida faylni yopish nega xato qaror?
+ Callback qachon ishlashi, umuman ishlashi ham kafolatlanmagan
- Callback ichida fayl bilan ishlaydigan asinxron amalni bajarib bo'lmaydi
- Callback obyektni qayta tiriltirib yuboradi
- U faqat `WeakMap` dagi obyektlar bilan ishlaydi
> Muhim yakunni `try..finally` yoki aniq `yop()` metodi bajaradi.

## weakref
`kuchsiz.deref()` nima qaytaradi?
+ Obyektni yoki u tozalangan bo'lsa `undefined`
- Obyektning nusxasini
- Obyekt hali tirikligini bildiradigan `true` yoki `false`
- Obyekt tozalanguncha kutadigan promise
> Natijani bir marta o'zgaruvchiga olib, keyin tekshiring.
