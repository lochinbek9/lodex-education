## callback
Nima chiqadi?
```js
function ol() {
  let x = 1;
  setTimeout(() => { x = 2; }, 0);
  return x;
}
console.log(ol());
```
+ `1`
- `2`
- `undefined`
- `Promise`
> Taymer 0 ms bo'lsa ham, joriy kod tugagandan keyin ishlaydi.

## callback
«Error-first callback» uslubida muvaffaqiyatli natija qanday uzatiladi?
+ `cb(null, natija)`
- `cb(natija)`
- `cb(natija, null)`
- `cb(false, null, natija)`
> Birinchi o'rin xatoga ajratilgan, xato bo'lmasa u yerda `null` turadi.

## promise
Nima chiqadi?
```js
new Promise((ok, rad) => { ok("a"); rad(new Error("b")); ok("c"); })
  .then(x => console.log(x), e => console.log(e.message));
```
+ `a`
- `b`
- `c`
- `a b c`
> Promise holati bir marta belgilanadi, keyingi chaqiruvlar e'tiborsiz qoladi.

## promise
`new Promise(ijrochi)` dagi ijrochi funksiya qachon ishga tushadi?
+ Darhol, promise yaratilayotganda
- Birinchi `then` chaqirilganda
- Joriy kod tugaganda, mikrovazifa bo'lib
- Promise'ni `await` qilganda
> Shuning uchun promise yaratilgan zahoti ish boshlangan bo'ladi.

## promise-zanjiri
Nima chiqadi?
```js
Promise.resolve(1)
  .then(x => { x + 1; })
  .then(x => console.log(x));
```
+ `undefined`
- `1`
- `2`
- `NaN`
> Jingalak qavsli strelkada `return` yo'q, keyingisiga `undefined` o'tadi.

## promise-zanjiri
`then` ishlovchisi promise qaytarsa, nima bo'ladi?
+ Zanjir uni kutadi va natijasini keyingi `then` ga beradi
- Keyingi `then` promise obyektining o'zini oladi
- Zanjir shu joyda to'xtaydi
- Ikkala promise parallel davom etadi
> Ketma-ket asinxron qadamlar shunga tayanadi.

## promise-xatolari
Nima chiqadi?
```js
Promise.reject(new Error("x"))
  .catch(() => "zaxira")
  .then(x => console.log(x));
```
+ `zaxira`
- `undefined`
- `x`
- Hech narsa
> `catch` xatosiz tugadi, zanjir uning qiymati bilan odatdagidek davom etadi.

## promise-xatolari
Qaysi xato zanjir oxiridagi `catch` ga **tushmaydi**?
+ Ijrochidagi `setTimeout` ichida qilingan `throw`
- `then` ishlovchisi ichidagi `throw`
- Ijrochida `reject(xato)` chaqiruvi
- `then` ichida yo'q funksiyani chaqirish
> Taymer ijrochi tugagandan keyin ishlaydi, uning atrofida yashirin `try..catch` yo'q.

## promise-api
10 ta mustaqil vidjet yuklanmoqda. Biri buzilsa ham qolganlarini ko'rsatish kerak. Qaysi metod?
+ `Promise.allSettled`
- `Promise.all`
- `Promise.race`
- `Promise.any`
> U hammasini kutadi va har birining holatini beradi.

## promise-api
Nima chiqadi?
```js
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
Promise.all([kut(30, "a"), kut(10, "b")]).then(r => console.log(r.join("")));
```
+ `ab`
- `ba`
- `b`
- `a`
> Natijalar tartibi tugash vaqtiga emas, massivdagi o'ringa bog'liq.

## promisifikatsiya
Nega `setInterval` callback'ini promise'ga aylantirib bo'lmaydi?
+ Promise faqat bir marta tugaydi, callback esa ko'p marta chaqiriladi
- `setInterval` xatoni birinchi argumentda bermaydi
- Taymer promise ichida ishlamaydi
- `setInterval` ID qaytargani uchun `resolve` chaqirilmaydi
> Takrorlanadigan oqim uchun hodisalar yoki asinxron iterator mos.

## mikrovazifalar
Qaysi tartibda chiqadi?
```js
setTimeout(() => console.log(1));
Promise.resolve().then(() => console.log(2));
console.log(3);
```
+ `3 2 1`
- `3 1 2`
- `1 2 3`
- `2 3 1`
> Sinxron kod, keyin mikrovazifalar, keyin taymer.

## mikrovazifalar
Mikrovazifa o'zidan keyin to'xtovsiz yangi mikrovazifa qo'shaversa, nima bo'ladi?
+ Taymerlar ishlamaydi va ekran yangilanmaydi
- Ular taymerlar bilan navbatma-navbat bajariladi
- Dvigatel 1000 tadan keyin xato beradi
- Har biri ekran chizilgandan keyin bajariladi
> Navbat to'liq bo'shamaguncha keyingi makrovazifa boshlanmaydi.

## async-await
Nima chiqadi?
```js
async function f() { return 5; }
console.log(f() instanceof Promise, typeof f());
```
+ `true object`
- `false number`
- `true number`
- `true promise`
> `async` funksiya doim promise qaytaradi, qiymat uning ichida.

## async-await
Ikki so'rov bir-biriga bog'liq emas. Qaysi yozuv tezroq?
+ `await Promise.all([a(), b()])`
- `await a(); await b();`
- `(await a()) + (await b())`
- `for (const f of [a, b]) await f();`
> Faqat birinchisida ikkala ish birga boshlanadi.

## async-await
Nima chiqadi?
```js
const g = async () => { throw new Error("x"); };
async function f() {
  try { return g(); } catch { return "ushlandi"; }
}
f().then(x => console.log(x), () => console.log("tashqarida"));
```
+ `tashqarida`
- `ushlandi`
- `x`
- `undefined`
> `return g()` promise'ni kutmaydi. `return await g()` yozilsa, `catch` ishlaydi.
