## generator
Nima chiqadi?
```js
function* g() { yield 1; yield 2; return 3; }
console.log([...g()].join(""));
```
+ `12`
- `123`
- `1`
- `12undefined`
> `return` qiymati `done: true` bilan keladi, `...` va `for..of` uni olmaydi.

## generator
Nima chiqadi?
```js
function* g() { console.log("boshlandi"); yield 1; }
const x = g();
console.log("tayyor");
```
+ `tayyor`
- `boshlandi tayyor`
- `tayyor boshlandi`
- `boshlandi`
> Generator tanasi birinchi `next()` gacha ishlamaydi.

## generator
Nima chiqadi?
```js
function* g() { const a = yield 1; yield a * 2; }
const x = g();
x.next(10);
console.log(x.next(5).value);
```
+ `10`
- `20`
- `NaN`
- `5`
> Birinchi `next` argumenti e'tiborsiz qoladi, `a` ikkinchisidan 5 oladi.

## generator
`yield*` nima qiladi?
+ Boshqa iterable qiymatlarini bittalab beradi
- Qiymatni massivga o'rab beradi
- Generatorni tugatib, oxirgi qiymatni qaytaradi
- Promise tugashini kutib, natijasini beradi
> U rekursiv generatorlarda ayniqsa qulay.

## asinxron-iterator
`for await (const x of m)` `m` dan qaysi metodni qidiradi?
+ `Symbol.asyncIterator`
- `Symbol.awaitable`
- `then`
- `Symbol.asyncGenerator`
> U topilmasa, oddiy `Symbol.iterator` ishlatiladi.

## asinxron-iterator
Sahifalab yuklaydigan asinxron generatordan 3-elementda `break` bilan chiqildi. Nima bo'ladi?
+ `finally` bloki ishlaydi, qolgan sahifalar yuklanmaydi
- Qolgan sahifalar fonda yuklanib bo'ladi
- `break` `for await` da xato beradi
- Generator to'xtaydi, lekin uning `finally` bloki ishlamay qoladi
> Generator dangasa: so'ralmagan qiymat uchun kod bajarilmaydi.
