## xossa-bayroqlari
Nima chiqadi?
```js
const o = {};
Object.defineProperty(o, "x", { value: 1 });
o.x = 2;
console.log(o.x, Object.keys(o).length);
```
+ `1 0`
- `2 1`
- `1 1`
- `2 0`
> Ko'rsatilmagan bayroqlar `false`: xossa o'zgarmaydi va ro'yxatda ko'rinmaydi.

## xossa-bayroqlari
Nima chiqadi?
```js
const o = Object.freeze({ a: [1] });
o.a.push(2);
console.log(o.a.length);
```
+ `2`
- `1`
- `TypeError`
- `0`
> `freeze` yuzaki: `a` xossasi muzlagan, u ko'rsatgan massiv esa yo'q.

## xossa-bayroqlari
`configurable: false` qilib qo'yilgan xossani keyin nima qilib bo'lmaydi?
+ `delete` bilan o'chirib
- `for..in` siklida ko'rib
- `JSON.stringify` ga berib
- Metod ichida o'qib
> U o'chirishni va bayroqlarni qaytarishni taqiqlaydi. O'zi ham ortga qaytmaydi.

## getter-setter
Nima chiqadi?
```js
const o = { a: 2, get kv() { return this.a ** 2; } };
o.a = 3;
console.log(o.kv);
```
+ `9`
- `4`
- `undefined`
- `[Getter]`
> Getter har o'qilganda qaytadan hisoblanadi.

## getter-setter
`set yosh(q) { this.yosh = q; }` nimaga olib keladi?
+ Setter o'zini cheksiz chaqiradi va stek to'ladi
- Qiymat odatdagidek saqlanadi
- Qiymat jimgina tashlab yuboriladi
- Klass sintaksis xatosi beradi
> Ichkarida boshqa maydonga, masalan `_yosh` yoki `#yosh` ga yozish kerak.

## getter-setter
Faqat getteri bor xossaga qat'iy rejimda yozilsa, nima bo'ladi?
+ `TypeError` chiqadi
- Getter avtomatik o'chiriladi
- Yangi oddiy xossa yaratiladi
- Qiymat prototipga yoziladi
> Qat'iy bo'lmagan rejimda yozuv jimgina e'tiborsiz qoladi.
