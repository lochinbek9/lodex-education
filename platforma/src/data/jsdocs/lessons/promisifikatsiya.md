Callback uslubidagi funksiyani promise qaytaradigan funksiyaga aylantirish **promisifikatsiya** deyiladi. Eski kutubxona bilan `async/await` ishlatmoqchi bo'lsangiz, kerak bo'ladi.

## Qo'lda

```js run
function yukla(nomi, callback) { // eski, error-first uslub
  setTimeout(() => (nomi ? callback(null, `${nomi} ok`) : callback(new Error("nom yo'q"))), 20);
}
const yuklaP = nomi => new Promise((resolve, reject) => {
  yukla(nomi, (xato, natija) => (xato ? reject(xato) : resolve(natija)));
});
yuklaP("a.txt").then(x => console.log(x)); // a.txt ok
yuklaP("").catch(e => console.log(e.message)); // nom yo'q
```

O'ramning ishi: oxirgi argument sifatida **o'z** callback'ini berish va undagi natijani `resolve` yoki `reject` ga o'tkazish.

## Umumiy funksiya

Har funksiya uchun qayta yozmaslik uchun dekorator:

```js run
function promisify(f) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      f.call(this, ...args, (xato, natija) => (xato ? reject(xato) : resolve(natija)));
    });
  };
}
const bol = (a, b, cb) => setTimeout(() => (b ? cb(null, a / b) : cb(new Error("nolga bo'lish"))), 10);
const bolP = promisify(bol);
bolP(10, 4).then(x => console.log(x)); // 2.5
```

`f.call(this, ...)` metodlar uchun kerak: `ombor.oqi = promisify(ombor.oqi)` dan keyin ham `this` joyida qoladi.

## Bir nechta natija

Ba'zi callback'lar `cb(null, natija1, natija2)` deb chaqiradi. Promise esa bitta qiymat beradi. Unda natijalar massiv qilib qaytariladi:

```js run
const olcham = cb => setTimeout(() => cb(null, 800, 600), 10);
const olchamP = () => new Promise((ok, rad) => olcham((x, ...n) => (x ? rad(x) : ok(n))));
olchamP().then(([eni, boyi]) => console.log(eni, boyi)); // 800 600
```

## Hodisani promise'ga o'rash

Uslub error-first bo'lmasa, moslab yoziladi. Masalan, brauzerda rasm yuklash:

```js
const rasmYukla = src => new Promise((resolve, reject) => {
  const rasm = new Image();
  rasm.onload = () => resolve(rasm);
  rasm.onerror = () => reject(new Error(`Rasm yuklanmadi: ${src}`));
  rasm.src = src;
});
```

## Tayyor vositalar

Node.js'da `util.promisify(f)` bor, ko'p modullarning esa tayyor promise varianti: `node:fs/promises`, `node:timers/promises`. Avval ularni tekshiring.

## Chegarasi

Promise **bir marta** tugaydi. Callback ko'p marta chaqirilsa (hodisa, `setInterval`, yuklanish foizi), promise mos emas: faqat birinchi chaqiruv hisobga olinadi. Bunday oqim uchun hodisalar yoki asinxron iteratorlar bor.

## Xulosa

- Oxirgi argumentga o'z callback'ingizni berib, natijani `resolve`/`reject` ga o'tkazasiz.
- `this` ni `call` bilan uzating.
- Ko'p marta chaqiriladigan callback promise'ga aylanmaydi.

--- task
`promisify(f, kopNatija = false)` ni yozing. `kopNatija` rost bo'lsa, xatodan keyingi hamma natija massiv bo'lib qaytsin. `this` uzatilsin. `f` callback'ni chaqirmay **sinxron** xato tashlasa, promise rad etilsin.
--- starter
function promisify(f, kopNatija = false) {
  return f;
}

const olcham = (birlik, cb) => setTimeout(() => cb(null, 800, 600, birlik), 10);
promisify(olcham, true)("px")?.then(r => console.log(r));
--- checks
const holat = p => Promise.resolve(p).then(x => ["natija", x], e => ["xato", e.message]);
const qosh = (a, b, cb) => setTimeout(() => cb(null, a + b, "ortiqcha"), 5);
teng(await holat(promisify(qosh)(2, 3)), ["natija", 5], "Oddiy holat");
teng(await holat(promisify(qosh, true)(2, 3)), ["natija", [5, "ortiqcha"]], "kopNatija = true");
teng(await holat(promisify(cb => cb(new Error("yo'q")))()), ["xato", "yo'q"], "Callback xatosi");
const o = { k: 10, f(x, cb) { cb(null, x * this.k); } };
o.f = promisify(o.f);
teng(await holat(o.f(4)), ["natija", 40], "Metod (this)");
let r; try { r = await holat(promisify(() => { throw new Error("sinxron"); })()); } catch { r = "tashqariga chiqdi"; }
teng(r, ["xato", "sinxron"], "Sinxron xato");
--- solution
function promisify(f, kopNatija = false) {
  return function (...args) {
    return new Promise((resolve, reject) => {
      f.call(this, ...args, (xato, ...natijalar) => {
        if (xato) reject(xato);
        else resolve(kopNatija ? natijalar : natijalar[0]);
      });
    });
  };
}

const olcham = (birlik, cb) => setTimeout(() => cb(null, 800, 600, birlik), 10);
promisify(olcham, true)("px")?.then(r => console.log(r));
--- expected
[ 800, 600, 'px' ]
--- hints
- Callback parametrlari: (xato, ...natijalar).
- this kerak, shuning uchun o'ram oddiy function, Promise ichidagi ijrochi esa strelka bo'lsin.
- Ijrochi ichidagi sinxron throw o'zi reject ga aylanadi.
