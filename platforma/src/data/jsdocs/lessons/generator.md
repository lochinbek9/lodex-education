Oddiy funksiya bitta qiymat qaytarib tugaydi. **Generator** esa qiymatlarni bittalab, so'ralganda beradi va orada to'xtab turadi.

## function* va yield

```js run
function* sonlar() {
  yield 1;
  yield 2;
  return 3;
}
const g = sonlar();
console.log(g.next()); // { value: 1, done: false }
console.log(g.next()); // { value: 2, done: false }
console.log(g.next()); // { value: 3, done: true }
console.log(g.next()); // { value: undefined, done: true }
```

`sonlar()` chaqirilganda tana **ishlamaydi**, generator obyekti qaytadi. Har `next()` kodni keyingi `yield` gacha yurgizadi va o'sha joyda to'xtatadi. Lokal o'zgaruvchilar saqlanib turadi.

## Generator iterable

`next()` bor, demak `for..of` va `...` ishlaydi:

```js run
function* sonlar() { yield 1; yield 2; return 3; }
console.log([...sonlar()]); // [ 1, 2 ]
```

`3` yo'q: `for..of` `done: true` dagi qiymatni tashlab yuboradi. Hamma qiymat ko'rinishi kerak bo'lsa, `return` emas, `yield` yozing.

Generator bir martalik: tugagach, uni qayta aylanib bo'lmaydi, yangisini yaratasiz.

## Iteratorni qisqa yozish

`Symbol.iterator` ni `next()` bilan qo'lda yozgan edik. Generator bilan:

```js run
const oraliq = {
  dan: 1,
  gacha: 4,
  *[Symbol.iterator]() {
    for (let i = this.dan; i <= this.gacha; i++) yield i;
  },
};
console.log([...oraliq]); // [ 1, 2, 3, 4 ]
```

## Cheksiz ketma-ketlik

Qiymat faqat so'ralganda hisoblanadi, shuning uchun cheksiz generator xavfsiz, faqat sikldan chiqishni unutmang:

```js run
function* idlar(old) {
  for (let i = 1; ; i++) yield `${old}-${i}`;
}
const id = idlar("user");
console.log(id.next().value, id.next().value); // user-1 user-2

function* ol(n, manba) {
  if (n <= 0) return;
  for (const x of manba) { yield x; if (--n === 0) return; }
}
console.log([...ol(3, idlar("x"))]); // [ 'x-1', 'x-2', 'x-3' ]
```

`ol` kabi kichik generatorlardan «quvur» yig'ish mumkin: million elementni xotiraga olmasdan filtrlash va aylantirish. Yangi dvigatellarda iteratorlarning o'zida ham `map`, `filter`, `take` metodlari bor.

## yield* — boshqa generatorga topshirish

```js run
function* oraliq(a, b) { for (let i = a; i <= b; i++) yield i; }
function* belgilar() {
  yield* oraliq(48, 57);  // 0..9
  yield* oraliq(97, 99);  // a..c
}
console.log(String.fromCharCode(...belgilar())); // 0123456789abc
```

`yield*` istalgan iterable bilan ishlaydi va rekursiya uchun juda qulay:

```js run
function* yoy(m) {
  for (const x of m) Array.isArray(x) ? yield* yoy(x) : yield x;
}
console.log([...yoy([1, [2, [3]], 4])]); // [ 1, 2, 3, 4 ]
```

## yield — ikki tomonlama

`next(qiymat)` ga berilgan qiymat to'xtab turgan `yield` ning **natijasi** bo'ladi:

```js run
function* suhbat() {
  const ism = yield "Ismingiz?";
  const yosh = yield `${ism}, yoshingiz?`;
  return `${ism}, ${yosh}`;
}
const s = suhbat();
console.log(s.next().value);         // Ismingiz?
console.log(s.next("Aziza").value);  // Aziza, yoshingiz?
console.log(s.next(30).value);       // Aziza, 30
```

Birinchi `next()` argumenti e'tiborsiz: uni qabul qiladigan `yield` hali yo'q.

Tashqaridan xato ham yuborsa bo'ladi: `g.throw(xato)` xatoni `yield` turgan joyda tashlaydi, generator uni `try..catch` bilan ushlashi mumkin. `g.return(q)` esa generatorni tugatadi, bunda `finally` bloki ishlaydi. `for..of` dan `break` bilan chiqilganda ham aynan `return()` chaqiriladi:

```js run
function* fayl() {
  try { yield "1-qator"; yield "2-qator"; } finally { console.log("fayl yopildi"); } // — break da ham ishlaydi
}
for (const q of fayl()) { console.log(q); break; } // 1-qator
```

`async/await` paydo bo'lguncha asinxron kod shu imkoniyat bilan yozilgan: `yield promise` da to'xtab, natija kelgach `next(natija)`.

## Xulosa

- `function*` generator obyektini qaytaradi, `yield` da to'xtaydi.
- `for..of` `return` qiymatini ko'rmaydi.
- `yield*` — ichki generator, `next(x)` — ichkariga qiymat.

--- task
Uchta generator yozing: `filtrla(manba, f)`, `aylantir(manba, f)` va `ol(manba, n)`. Ular istalgan iterable bilan ishlasin va **dangasa** bo'lsin: ortiqcha element so'ralmasin (`ol(manba, 2)` manbadan aynan 2 ta element olsin).
--- starter
function* filtrla(manba, f) {
  yield* [...manba].filter(f);
}

function* aylantir(manba, f) {
  yield* [...manba].map(f);
}

function* ol(manba, n) {
  yield* [...manba].slice(0, n);
}

console.log([...ol(aylantir(filtrla([1, 2, 3, 4, 5, 6], x => x % 2 === 0), x => x * 10), 2)]);
--- checks
let soralgan = 0;
function* cheksiz() { for (let i = 1; i < 100000; i++) { soralgan++; yield i; } }
teng([...ol(cheksiz(), 2)], [1, 2], "ol(manba, 2)");
teng(soralgan, 2, "ol(manba, 2) manbadan so'ragan elementlar soni");
soralgan = 0;
teng([...ol(aylantir(filtrla(cheksiz(), x => x % 2 === 0), x => x * 10), 3)], [20, 40, 60], "Quvur");
teng(soralgan, 6, "Quvur so'ragan elementlar soni");
teng([...ol([1, 2], 5)], [1, 2], "Manba qisqa bo'lsa");
soralgan = 0;
teng([[...ol(cheksiz(), 0)], soralgan], [[], 0], "ol(manba, 0)");
teng([...aylantir("ab", x => x + x)], ["aa", "bb"], "Satr manba");
--- solution
function* filtrla(manba, f) {
  for (const x of manba) if (f(x)) yield x;
}

function* aylantir(manba, f) {
  for (const x of manba) yield f(x);
}

function* ol(manba, n) {
  if (n <= 0) return;
  for (const x of manba) {
    yield x;
    if (--n === 0) return;
  }
}

console.log([...ol(aylantir(filtrla([1, 2, 3, 4, 5, 6], x => x % 2 === 0), x => x * 10), 2)]);
--- expected
[ 20, 40 ]
--- hints
- [...manba] hamma elementni birdan oladi. for..of ichida bittadan yield qiling.
- ol da sanoqni yield dan keyin tekshiring: aks holda ortiqcha bitta element so'raladi.

--- task
`bajar(genFunksiya)` ni yozing: generator `yield` qilgan promise'larni kutib, natijasini `next` orqali qaytarib tursin (async/await ning ichki ishi). Rad etilgan promise xatosi generator ichida `throw` bo'lsin. `bajar` generatorning `return` qiymati bilan tugaydigan promise qaytarsin. `async` va `await` ishlatmang.
--- starter
function bajar(genFunksiya) {
  const g = genFunksiya();

}

const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
bajar(function* () {
  const a = yield kut(10, 2);
  const b = yield kut(10, 3);
  return a * b;
})?.then(x => console.log(x));
--- checks
const k = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
teng(await bajar(function* () { const a = yield k(5, 2); const b = yield 3; return a * b; }), 6, "Promise va oddiy qiymat");
teng(await bajar(function* () { try { yield Promise.reject(new Error("x")); } catch (e) { return `ushlandi ${e.message}`; } }), "ushlandi x", "Generator ichida ushlangan xato");
teng(await bajar(function* () { yield Promise.reject(new Error("y")); })?.catch(e => e.message), "y", "Ushlanmagan xato");
teng(await bajar(function* () { yield 1; throw new Error("z"); })?.catch(e => e.message), "z", "Generatorning o'z xatosi");
tekshir(!/\basync\b|\bawait\b/.test(kod), "async va await ishlatmang");
--- solution
function bajar(genFunksiya) {
  const g = genFunksiya();

  return new Promise((resolve, reject) => {
    function qadam(metod, qiymat) {
      let r;
      try {
        r = g[metod](qiymat);
      } catch (e) {
        return reject(e);
      }
      if (r.done) return resolve(r.value);
      Promise.resolve(r.value).then(
        q => qadam("next", q),
        e => qadam("throw", e),
      );
    }
    qadam("next");
  });
}

const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
bajar(function* () {
  const a = yield kut(10, 2);
  const b = yield kut(10, 3);
  return a * b;
})?.then(x => console.log(x));
--- expected
6
--- hints
- Bitta yordamchi: qadam(metod, qiymat) — g.next(q) yoki g.throw(e) ni chaqiradi.
- done bo'lsa resolve, bo'lmasa Promise.resolve(r.value).then(davom, xato).
- g.next va g.throw ning o'zi ham xato tashlashi mumkin: try..catch va reject.
