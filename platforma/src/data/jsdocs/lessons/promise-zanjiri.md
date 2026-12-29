Ketma-ket asinxron ishlar uchun promise'lar **zanjirga** ulanadi. Callback'dagi kabi ichma-ich emas, yonma-yon.

## then yangi promise qaytaradi

```js run
new Promise(r => setTimeout(() => r(1), 30))
  .then(x => { console.log(x); return x * 2; }) // 1
  .then(x => { console.log(x); return x * 2; }) // 2
  .then(x => console.log(x)); // 4
```

Har `then` **yangi** promise qaytaradi, ishlovchidan qaytgan qiymat uning natijasi bo'ladi.

Bitta promise'ga bir necha `then` ulash — boshqa narsa. Bu zanjir emas, hammasi bir xil qiymatni oladi:

```js run
const p = Promise.resolve(1);
p.then(x => x * 10);
p.then(x => console.log(x)); // 1 — 10 emas
```

## Ishlovchidan promise qaytarish

Ishlovchi promise qaytarsa, zanjir **uni kutadi** va natijasini uzatadi. Shu bilan qadamlar ketma-ket bajariladi:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
kut(30, "Aziza")
  .then(ism => { console.log("1:", ism); return kut(30, `${ism} buyurtmasi`); }) // 1: Aziza
  .then(b => { console.log("2:", b); return kut(30, `${b}: 3 ta mahsulot`); }) // 2: Aziza buyurtmasi
  .then(t => console.log("3:", t)); // 3: Aziza buyurtmasi: 3 ta mahsulot
```

### Eng ko'p uchraydigan xato

`return` unutilsa, zanjir kutmaydi va keyingisiga `undefined` keladi:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
kut(10, "a")
  .then(x => { kut(50, x + "b"); }) // return yo'q!
  .then(x => console.log(x)); // undefined
```

Qisqa strelka (`x => kut(50, x + "b")`) bu xatodan saqlaydi.

## Ichma-ich qachon kerak?

Ba'zan keyingi qadamga oldingi **ikkala** natija ham kerak. Unda ichkaridagi `then` yopilma orqali ikkalasini ko'radi:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
kut(10, { id: 7 })
  .then(user => kut(10, ["non", "sut"]).then(xarid => ({ user, xarid })))
  .then(({ user, xarid }) => console.log(user.id, xarid.length)); // 7 2
```

`async/await` bunday holatda ancha ravon, u alohida mavzuda.

## Haqiqiy so'rov

Brauzerda `fetch` promise qaytaradi, javob tanasi esa yana bir promise:

```js
fetch("/api/foydalanuvchi/7")
  .then(javob => javob.json())
  .then(user => fetch(`/api/rasm/${user.rasm}`))
  .then(javob => javob.blob())
  .then(rasm => korsat(rasm))
  .catch(xato => xabarBer(xato));
```

Funksiya asinxron ish qilsa, **har doim promise qaytarsin**, hozir kerak bo'lmasa ham. Shunda keyin uning ortidan qadam qo'shish mumkin.

## Thenable

Zanjir haqiqiy `Promise` ni emas, `then` metodi bor istalgan obyektni tan oladi. Shu tufayli turli kutubxonalarning promise'lari bir-biri bilan ishlaydi:

```js run
const thenable = { then(resolve) { setTimeout(() => resolve("begona obyekt"), 10); } };
Promise.resolve(1).then(() => thenable).then(x => console.log(x)); // begona obyekt
```

## Xulosa

- `then` yangi promise qaytaradi; ishlovchi natijasi keyingisiga o'tadi.
- Ishlovchi promise qaytarsa, zanjir kutadi. `return` ni unutmang.
- Bitta promise'dagi bir necha `then` — zanjir emas.

--- task
`ketmaKet(ishlar)` — promise qaytaradigan funksiyalar massivini **birin-ketin** bajarsin: keyingisi oldingisi tugagach boshlanadi va argument sifatida oldingi natijani oladi (birinchisi `undefined`). Oxirgi natija bilan tugaydigan promise qaytsin. `async/await` ishlatmang.
--- starter
function ketmaKet(ishlar) {

}

const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
ketmaKet([
  () => kut(30, 2),
  x => kut(10, x * 5),
  x => `natija: ${x}`,
])?.then(x => console.log(x));
--- checks
const kut1 = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
const iz = [];
const q1 = await ketmaKet([1, 2, 3].map(n => old => { iz.push(`+${n}`); return kut1(40 - n * 10, (old ?? 0) + n).then(v => { iz.push(`-${n}`); return v; }); }));
teng(q1, 6, "Oxirgi natija");
teng(iz, ["+1", "-1", "+2", "-2", "+3", "-3"], "Boshlanish va tugash tartibi");
teng(await ketmaKet([() => 5, x => x + 1]), 6, "Oddiy qiymat qaytargan ishlar");
const bosh = ketmaKet([]);
tekshir(typeof bosh?.then === "function", "Bo'sh massivda ham promise qaytsin");
teng(await bosh, undefined, "Bo'sh massiv natijasi");
let uchinchi = false;
const xato = await ketmaKet([() => 1, () => Promise.reject(new Error("toxtadi")), () => { uchinchi = true; }]).catch(e => e.message);
teng([xato, uchinchi], ["toxtadi", false], "Xatodan keyin davom etmasligi");
tekshir(!/\bawait\b/.test(kod), "async/await ishlatmang");
--- solution
function ketmaKet(ishlar) {
  return ishlar.reduce((zanjir, ish) => zanjir.then(ish), Promise.resolve());
}

const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
ketmaKet([
  () => kut(30, 2),
  x => kut(10, x * 5),
  x => `natija: ${x}`,
])?.then(x => console.log(x));
--- expected
natija: 10
--- hints
- Boshlanishi — tayyor promise: Promise.resolve().
- Har ishni zanjirga ulang: zanjir = zanjir.then(ish). Buni reduce yoki for..of bilan yozish mumkin.
