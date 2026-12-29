## prototip-merosi
Nima chiqadi?
```js
const a = { n: 1 };
const b = { __proto__: a };
b.n = 2;
console.log(a.n);
```
+ `1`
- `2`
- `undefined`
- `TypeError`
> Yozuv `b` ning o'ziga tushadi, prototip o'zgarmaydi.

## prototip-merosi
Nima chiqadi?
```js
const ota = { r: [], qosh(x) { this.r.push(x); } };
const a = { __proto__: ota }, b = { __proto__: ota };
a.qosh(1);
console.log(b.r.length);
```
+ `1`
- `0`
- `undefined`
- `TypeError`
> `this.r` prototipdagi umumiy massivni topadi. Har obyektga o'z massivi kerak.

## prototip-merosi
Prototipdan topilgan metod ichida `this` nima?
+ Nuqtadan oldingi obyekt
- Metod yozilgan prototip
- `Object.prototype`
- Global obyekt
> Metod qayerdan topilgani emas, qanday chaqirilgani muhim.

## f-prototype
Nima chiqadi?
```js
function F() {}
F.prototype.x = 1;
const o = new F();
F.prototype = { x: 2 };
console.log(o.x);
```
+ `1`
- `2`
- `undefined`
- `TypeError`
> `o` yaratilganda eski `prototype` ga bog'langan. Almashtirish faqat yangi obyektlarga ta'sir qiladi.

## f-prototype
`F.prototype` nima?
+ `new F()` yaratadigan obyektning prototipi
- `F` funksiyasining o'z prototipi
- `F` yaratgan eng birinchi obyektning nusxasi
- `F` ning tanasi yozilgan satr
> `F` ning o'z prototipi — `Function.prototype`.

## ichki-prototiplar
Nima chiqadi?
```js
console.log(Object.getPrototypeOf([]) === Array.prototype, Object.getPrototypeOf(Object.prototype));
```
+ `true null`
- `true undefined`
- `false null`
- `true {}`
> Zanjir: massiv → `Array.prototype` → `Object.prototype` → `null`.

## ichki-prototiplar
Loyihada `Array.prototype` ga yangi metod qo'shish qachon o'rinli?
+ Standart metodning polifili bo'lsa
- Metod loyihaning juda ko'p joyida ishlatilsa
- Metod nomi o'zbekcha bo'lsa
- Loyihada kutubxona ishlatilmasa
> Boshqa hollarda oddiy funksiya yozing: prototip hamma kod uchun umumiy.

## prototip-metodlari
Nima chiqadi?
```js
const d = Object.create(null);
console.log("toString" in d, "toString" in {});
```
+ `false true`
- `true true`
- `false false`
- `true false`
> Prototipsiz obyektda hech qanday meros yo'q.

## prototip-metodlari
Kalitlari foydalanuvchidan keladigan lug'at uchun nima eng ma'qul?
+ `Map`
- Oddiy `{}` obyekt
- Bo'sh massiv
- `Object.prototype` ning o'zi
> `{}` da `__proto__`, `constructor` kabi nomlar kutilmagan natija beradi.
