## primitiv-metodlari
Nima chiqadi?
```js
const s = "salom";
s.til = "uz";
console.log(s.til);
```
+ `undefined`
- `uz`
- `salom`
- `null`
> Xossa vaqtinchalik o'ram obyektga yozildi va u darhol yo'qoldi. Qat'iy rejimda bu xato beradi.

## primitiv-metodlari
Nima chiqadi?
```js
let ism = " ali ";
ism.trim();
ism.toUpperCase();
console.log(ism.length);
```
+ `5`
- `3`
- `0`
- `4`
> Satr metodlari yangi satr qaytaradi. Natija saqlanmagani uchun `ism` o'zgarmadi.

## sonlar
Nima chiqadi?
```js
console.log(typeof (2.5).toFixed(1));
```
+ `string`
- `number`
- `object`
- `undefined`
> `toFixed` matn qaytaradi. Son kerak bo'lsa, natijani `Number` yoki `+` bilan aylantiring.

## sonlar
Nima chiqadi?
```js
console.log(parseInt("12px"), Number("12px"));
```
+ `12 NaN`
- `12 12`
- `NaN NaN`
- `NaN 12`
> `parseInt` o'qiy olgan joyigacha o'qiydi, `Number` esa butun satr son bo'lishini talab qiladi.

## satrlar
Nima chiqadi?
```js
const f = "rasm.png";
console.log(f.slice(-3), f.indexOf("jpg"));
```
+ `png -1`
- `png 0`
- `.pn -1`
- `rasm undefined`
> Manfiy indeks oxiridan sanaydi. Topilmaganda `indexOf` `-1` beradi.

## satrlar
O'zbekcha ismlarni alifbo tartibida saralash uchun qaysi biri to'g'ri?
+ `a.localeCompare(b)`
- `a > b`, chunki satrlar harflab solishtiriladi
- `a.length - b.length`
- `a - b`
> `>` belgilar kodini solishtiradi: hamma katta harf kichiklardan oldin keladi. `localeCompare` til qoidasiga amal qiladi.

## massivlar
Nima chiqadi?
```js
const a = [1, 2, 3];
a[5] = 6;
console.log(a.length);
```
+ `6`
- `4`
- `5`
- `3`
> `length` — eng katta indeks + 1, elementlar soni emas.

## massivlar
Navbatni katta massivda `shift` bilan yuritish nega sekin?
+ Qolgan hamma elementning indeksi suriladi
- `shift` massivni har safar saralab chiqadi
- `shift` har safar yangi massiv yaratib qaytaradi
- `shift` elementni oxiridan boshlab qidiradi
> `pop` faqat oxirgisini oladi, `shift` esa qolganlarini bir qadam oldinga suradi.

## massiv-metodlari
Nima chiqadi?
```js
console.log([10, 9, 1].sort().join());
```
+ `1,10,9`
- `1,9,10`
- `10,9,1`
- `9,10,1`
> `sort` solishtirish funksiyasisiz elementlarni satr deb biladi: `"10" < "9"`.

## massiv-metodlari
Qaysi metod asl massivni o'zgartiradi?
+ `splice`
- `slice`
- `filter`
- `concat`
> `splice` joyida qirqadi va o'chirilganlarini qaytaradi. Qolganlari yangi massiv beradi.

## massiv-metodlari
Nima chiqadi?
```js
const x = [1, 2, 3].map(n => { n * 2 });
console.log(x[0]);
```
+ `undefined`
- `2`
- `1`
- `NaN`
> Jingalak qavsli strelkada `return` yozilmasa, natija `undefined`.

## iteratorlar
`for..of` ishlashi uchun obyektda nima bo'lishi shart?
+ `Symbol.iterator` metodi
- `length` xossasi va indekslar
- `forEach` metodi
- `Array.prototype` dan meros
> `length` va indekslar obyektni massivsimon qiladi, aylanib chiqiladigan emas.

## iteratorlar
Nima chiqadi?
```js
const o = { 0: "a", 1: "b", length: 2 };
console.log(Array.from(o).length);
```
+ `2`
- `0`
- `3`
- `1`
> `Array.from` massivsimon obyektni ham qabul qiladi. `[...o]` esa bu yerda xato berardi.

## map-set
Nima chiqadi?
```js
const m = new Map([[1, "a"], ["1", "b"]]);
console.log(m.size);
```
+ `2`
- `1`
- `4`
- `undefined`
> `Map` kalitni satrga aylantirmaydi: `1` va `"1"` — ikki xil kalit.

## map-set
Nima chiqadi?
```js
console.log(new Set([[1], [1], 2, 2]).size);
```
+ `3`
- `2`
- `4`
- `1`
> Ikki massiv — ikki xil havola, ikkalasi ham qoladi. `2` esa bir marta.

## weakmap-weakset
`WeakMap` da nega `size` yo'q?
+ Yozuvlar qachon tozalanishi oldindan noma'lum
- Unda ko'pi bilan bitta yozuv saqlanadi
- `size` o'rniga `length` ishlatiladi
- U faqat qat'iy rejimda ko'rinadi
> Tozalashni dvigatel o'zi hal qiladi, demak aniq son berib bo'lmaydi.

## weakmap-weakset
`new WeakMap().set("kalit", 1)` nima beradi?
+ `TypeError`
- `1`
- Yangi `WeakMap`
- `undefined`
> Kalit obyekt (yoki ro'yxatdan o'tmagan symbol) bo'lishi kerak.

## keys-values-entries
Nima chiqadi?
```js
const n = { a: 1, b: 2 };
const r = Object.fromEntries(Object.entries(n).map(([k, v]) => [v, k]));
console.log(r[2]);
```
+ `b`
- `a`
- `2`
- `undefined`
> Kalit va qiymat o'rni almashdi: `{ 1: "a", 2: "b" }`.

## destrukturizatsiya
Nima chiqadi?
```js
const { a: x = 5, b = 7 } = { a: null };
console.log(x, b);
```
+ `null 7`
- `5 7`
- `null undefined`
- `5 undefined`
> Standart qiymat faqat `undefined` da ishlaydi, `null` da emas.

## destrukturizatsiya
`function f({ x = 1 } = {})` dagi `= {}` nima uchun?
+ `f()` argumentsiz chaqirilganda xato chiqmasligi uchun
- `x` ning qiymatini har safar nolga tushirish uchun
- Funksiya yangi obyekt qaytarishi uchun
- `x` ni majburiy parametr qilish uchun
> `undefined` ni yoyib bo'lmaydi, shuning uchun bo'sh obyekt beriladi.

## sana-vaqt
Nima chiqadi?
```js
console.log(new Date(2026, 0, 31).getMonth());
```
+ `0`
- `1`
- `31`
- `12`
> Oylar 0 dan sanaladi, 0 — yanvar.

## sana-vaqt
`new Date(2026, 3, 0)` qaysi sana?
+ 31-mart
- 30-aprel
- 1-aprel
- 28-fevral
> Oy raqami 3 — aprel, uning «0-kuni» esa oldingi oyning oxirgi kuni.

## json
Nima chiqadi?
```js
console.log(JSON.stringify({ a: undefined, b: null, c: () => 1 }));
```
+ `{"b":null}`
- `{"a":undefined,"b":null}`
- `{"a":null,"b":null,"c":null}`
- `{}`
> `undefined` va funksiyalar tashlab yuboriladi, `null` esa JSON'da bor.

## json
Obyektda `new Date()` bor. `JSON.parse(JSON.stringify(o))` dan keyin u nima bo'ladi?
+ Satr
- `Date` obyekti
- Millisekundlar soni
- `null`
> Sana ISO satriga aylanadi. Qaytarish uchun `JSON.parse` ning ikkinchi argumenti kerak.
