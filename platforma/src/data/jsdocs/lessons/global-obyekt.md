**Global obyekt** — hamma joydan ko'rinadigan o'zgaruvchi va funksiyalar turadigan obyekt. `Array`, `Math`, `setTimeout` aynan shu yerda.

## Nomi

Muhitga qarab har xil: brauzerda `window`, veb-workerda `self`, Node.js'da `global`. Hammasida ishlaydigan umumiy nom — `globalThis`:

```js run
console.log(globalThis.Array === Array); // true
console.log(typeof globalThis.setTimeout); // function
```

Xossalariga nomini yozmay murojaat qilsa bo'ladi: `alert()` va `window.alert()` bir xil.

Bu darslikda oddiy misollar **worker** ichida ishlaydi, shuning uchun ularda `window` yo'q:

```js run
console.log(typeof globalThis, typeof window); // object undefined
```

## Global o'zgaruvchi qanday paydo bo'ladi?

```js run
var a = 1;                 // eski skriptda — xossaga aylanadi
function f() {}            // bu ham
let b = 2;                 // global ko'rinadi, lekin xossa emas
globalThis.sozlama = { til: "uz" }; // ochiq-oydin yozish
console.log(globalThis.a, typeof globalThis.f, globalThis.b); // 1 function undefined
console.log(sozlama.til); // uz
```

Modullarda (`<script type="module">`) yuqori darajadagi `var` ham global bo'lmaydi, har modulning o'z ko'rinish sohasi bor.

Qat'iy bo'lmagan rejimda yana bir yo'l bor — e'lonni unutish. Bu deyarli har doim xato:

```js run
function hisob() { jami = 10; } // let yozilmadi
hisob();
console.log(globalThis.jami); // 10 — global bo'lib ketdi
```

`"use strict"` bilan bu `ReferenceError` beradi.

## Nega globallardan qochish kerak?

- Istalgan kod o'zgartirishi mumkin, kim o'zgartirganini topish qiyin.
- Ikki kutubxona bir xil nom ishlatsa, to'qnashadi.
- Funksiyaning natijasi argumentlaridan tashqari narsaga bog'liq bo'lib qoladi, sinash qiyinlashadi.

Kerakli narsani argument qilib uzating yoki moduldan import qiling. Butun ilovaga chindan bitta kerak bo'lsa, `globalThis.ilovaNomi = {...}` deb ochiq yozing: kodni o'qigan odam ham, qidiruv ham topadi.

## Imkoniyatni tekshirish va polifil

Brauzerda biror imkoniyat bormi — global obyektdan bilinadi:

```js run
const bormi = nom => typeof globalThis[nom] !== "undefined";
console.log(bormi("Promise"), bormi("KelajakdagiApi")); // true false
```

E'lon qilinmagan nomni to'g'ridan-to'g'ri o'qish xato, `globalThis.nom` esa shunchaki `undefined`:

```js run error
if (KelajakdagiApi) console.log("bor");
```

Yo'q bo'lsa, o'zimiz qo'shamiz (polifil):

```js run
if (!Array.prototype.oxirgisi) {
  // haqiqiy loyihada faqat standartda bor metodlar uchun shunday qilinadi
  Object.defineProperty(Array.prototype, "oxirgisi", {
    value() { return this[this.length - 1]; },
  });
}
console.log([1, 2, 3].oxirgisi()); // 3
```

Polifil doim **tekshiruvdan keyin** yoziladi: brauzerning o'zidagisi tezroq va to'liqroq.

## Xulosa

- `globalThis` — hamma muhitda ishlaydigan nom.
- `var` va `function` skriptda global xossa bo'ladi, `let`/`const` — yo'q.
- Global kamroq bo'lsa, kod ishonchliroq.

--- task
`xavfsizOl(yol)` — global obyektdan nuqtali yo'l bo'yicha qiymat olsin: `xavfsizOl("Intl.NumberFormat")`. Yo'lning istalgan qismi bo'lmasa, xato bermay `undefined` qaytarsin. `eval` va `new Function` ishlatmang.
--- starter
function xavfsizOl(yol) {
  return globalThis[yol];
}

console.log(typeof xavfsizOl("Intl.NumberFormat"));
--- checks
tekshir(xavfsizOl("Intl.NumberFormat") === Intl.NumberFormat, "Intl.NumberFormat topilishi kerak");
tekshir(xavfsizOl("Math") === Math, "Bitta qismli yo'l ham ishlashi kerak");
teng(xavfsizOl("yoq.narsa.umuman"), undefined, "Yo'q yo'l");
teng(xavfsizOl("Math.yoq.PI"), undefined, "O'rtasi yo'q yo'l");
globalThis.__sinov = { a: null, n: { son: 0 } };
teng(xavfsizOl("__sinov.a.b"), undefined, "O'rtasida null");
teng(xavfsizOl("__sinov.n.son"), 0, "Qiymati 0");
tekshir(!/eval|new Function/.test(kod), "eval va new Function ishlatmang");
--- solution
function xavfsizOl(yol) {
  return yol.split(".").reduce((obyekt, qism) => obyekt?.[qism], globalThis);
}

console.log(typeof xavfsizOl("Intl.NumberFormat"));
--- expected
function
--- hints
- Yo'lni split(".") bilan bo'ling va globalThis dan boshlab bir qadamdan ichkariga kiring.
- obyekt?.[qism] — obyekt null yoki undefined bo'lsa, xato bermaydi.
