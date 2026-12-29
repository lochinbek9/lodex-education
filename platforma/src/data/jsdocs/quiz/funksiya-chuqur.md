## rekursiya
Rekursiv funksiyada tayanch holat bo'lmasa, nima bo'ladi?
+ Stek to'lib, `RangeError` chiqadi
- Funksiya `undefined` qaytarib to'xtaydi
- Dvigatel uni o'zi siklga aylantiradi
- Sintaksis xatosi chiqadi
> Har chaqiruv stekda joy oladi, stek esa cheklangan.

## rekursiya
Nima chiqadi?
```js
const f = n => (n <= 1 ? 1 : n * f(n - 1));
console.log(f(4));
```
+ `24`
- `10`
- `4`
- `12`
> 4 · 3 · 2 · 1 = 24, ya'ni faktorial.

## rest-spread
Nima chiqadi?
```js
function f(a, ...b) { return b.length; }
console.log(f(1, 2, 3));
```
+ `2`
- `3`
- `1`
- `0`
> Birinchi argument `a` ga ketdi, qolgan ikkitasi `b` massivida.

## rest-spread
Nima chiqadi?
```js
const a = { x: 1, y: 2 }, b = { y: 5 };
console.log({ ...b, ...a }.y);
```
+ `2`
- `5`
- `7`
- `undefined`
> Bir xil kalitda keyin yozilgani ustun, bu yerda — `a`.

## yopilma
Nima chiqadi?
```js
function yarat() { let n = 0; return () => ++n; }
const a = yarat(), b = yarat();
a(); a();
console.log(b());
```
+ `1`
- `3`
- `2`
- `0`
> Har `yarat()` chaqiruvi yangi muhit, ya'ni alohida `n` yaratadi.

## yopilma
Nima chiqadi?
```js
let x = 1;
const f = () => x;
x = 2;
console.log(f());
```
+ `2`
- `1`
- `undefined`
- `ReferenceError`
> Yopilma qiymatni emas, o'zgaruvchining o'zini eslaydi, chaqiruv paytidagi qiymat o'qiladi.

## yopilma
Funksiya tashqi o'zgaruvchini qayerdan qidiradi?
+ O'zi yaratilgan joydan
- O'zi chaqirilgan joydan
- Faqat global muhitdan
- `this` ko'rsatgan obyektdan
> Shuning uchun u «leksik» muhit deyiladi: kodda qayerda yozilgani muhim.

## eski-var
Nima chiqadi?
```js
console.log(x);
var x = 5;
```
+ `undefined`
- `5`
- `ReferenceError`
- `null`
> E'lon yuqoriga ko'tariladi, o'zlashtirish esa joyida qoladi. `let` bilan bu xato bo'lardi.

## eski-var
Nima chiqadi?
```js
for (var i = 0; i < 2; i++) setTimeout(() => console.log(i));
```
+ `2 2`
- `0 1`
- `1 1`
- `1 2`
> `var i` bitta, taymerlar ishlaganda sikl tugagan va `i` 2 ga teng.

## global-obyekt
Brauzer, worker va Node.js'da bir xil ishlaydigan nom qaysi?
+ `globalThis`
- `window`
- `global`
- `self`
> `window` faqat sahifada, `global` Node.js'da, `self` brauzer va workerda bor.

## funksiya-obyekti
Nima chiqadi?
```js
console.log(((a, b = 2, ...c) => {}).length);
```
+ `1`
- `3`
- `2`
- `0`
> `length` birinchi standart qiymatli parametrgacha bo'lganlarini sanaydi, `...c` kirmaydi.

## funksiya-obyekti
`const f = function ichki() {...}` da `ichki` nomi qayerda ko'rinadi?
+ Faqat shu funksiyaning ichida
- Butun skriptda, `f` bilan birga
- Hech qayerda, u faqat izoh
- Global obyektning xossasi sifatida
> Shu nom orqali funksiya o'zini ishonchli chaqira oladi, `f` almashtirilsa ham.

## new-function
`new Function` yaratgan funksiya qaysi o'zgaruvchilarni ko'radi?
+ Faqat globallarni
- O'zi yaratilgan funksiyanikini
- O'zini chaqirgan funksiyanikini
- Hech qaysisini, hatto parametrlarini ham
> Kod siqilganda lokal nomlar o'zgaradi, shuning uchun bunday cheklov foydali.

## taymerlar
Nima chiqadi?
```js
setTimeout(() => console.log("a"), 0);
console.log("b");
```
+ `b a`
- `a b`
- `b`
- `a`
> Nol kechikish ham joriy kod tugashini kutadi.

## taymerlar
`setTimeout(salom(), 1000)` dagi xato nimada?
+ `salom` darhol chaqirilib ketadi
- Kechikish soniyada berilishi kerak edi
- Funksiya nomini qo'shtirnoqqa olish kerak
- Uchinchi argument majburiy
> Qavssiz `salom` yoki `() => salom()` berilishi kerak.

## dekoratorlar
Qidiruv maydonida foydalanuvchi yozib bo'lgach, bitta so'rov yuborish kerak. Nima mos?
+ Debounce
- Throttle
- Kesh dekoratori
- `setInterval`
> Debounce chaqiruvlar tinchlanishini kutib, oxirgisini bajaradi.

## dekoratorlar
`f.call(o, 1, 2)` ning `apply` bilan aynan teng yozuvi qaysi?
+ `f.apply(o, [1, 2])`
- `f.apply(o, 1, 2)`
- `f.apply([o, 1, 2])`
- `o.apply(f, [1, 2])`
> `apply` argumentlarni bitta massivda oladi, qolgani bir xil.

## bind
Nima chiqadi?
```js
function kim() { return this.n; }
const f = kim.bind({ n: 1 }).bind({ n: 2 });
console.log(f());
```
+ `1`
- `2`
- `undefined`
- `TypeError`
> Bog'langan funksiyani qayta bog'lab bo'lmaydi.

## bind
Nima chiqadi?
```js
const kop = (a, b) => a * b;
console.log(kop.bind(null, 3)(5));
```
+ `15`
- `NaN`
- `3`
- `8`
> Birinchi argument 3 mahkamlandi, chaqiruvdagi 5 ikkinchisi bo'ldi.

## strelka-chuqur
Strelkali funksiyada qaysi biri **bor**?
+ Parametrlar uchun standart qiymat
- O'zining `this` qiymati
- O'zining `arguments` obyekti
- `new` bilan chaqirish imkoni
> `this` va `arguments` tashqi funksiyadan olinadi, `new` esa xato beradi.

## strelka-chuqur
Nima chiqadi?
```js
const o = { n: 7, f() { return [1].map(() => this.n)[0]; } };
console.log(o.f());
```
+ `7`
- `undefined`
- `1`
- `TypeError`
> Strelka `this` ni `f` metodidan oladi, u yerda `this` — `o`.
