Uch nuqta (`...`) ikki xil ish qiladi. Qaysi biri ekanini turgan joyi bildiradi:

- funksiya **parametrlari** oxirida — qolgan argumentlarni massivga **yig'adi** (rest);
- chaqiruvda yoki `[...]`, `{...}` ichida — tarkibini alohida qismlarga **yoyadi** (spread).

## Yig'ish

JavaScriptda funksiyani istalgancha argument bilan chaqirish mumkin, ortiqchasi jimgina tashlanadi. Ularni ham olish uchun:

```js run
function yigindi(...sonlar) {
  return sonlar.reduce((a, b) => a + b, 0);
}
console.log(yigindi(1, 2, 3), yigindi()); // 6 0

function elon(sarlavha, ...qatnashchilar) {
  return `${sarlavha}: ${qatnashchilar.join(", ")}`;
}
console.log(elon("Yig'ilish", "Ali", "Laylo")); // Yig'ilish: Ali, Laylo
```

Qolgan parametr doim **oxirida** turadi va haqiqiy massiv bo'ladi:

```js run error
function f(a, ...qolgan, b) {}
```

## arguments

Eski kodda hamma argument `arguments` nomli obyektda uchraydi:

```js run
function eski() {
  return `${arguments.length} ta, birinchisi ${arguments[0]}`;
}
console.log(eski("a", "b")); // 2 ta, birinchisi a
```

U massivsimon va iterable, lekin `map`, `filter` kabi metodlari yo'q. Strelkali funksiyada esa umuman yo'q: tashqi funksiyaniki ko'rinadi. Yangi kodda `...` yozing.

## Yoyish: chaqiruvda

`Math.max` alohida sonlarni kutadi, massivni emas:

```js run
const ballar = [70, 95, 82];
console.log(Math.max(ballar));        // NaN
console.log(Math.max(...ballar));     // 95
console.log(Math.max(100, ...ballar, 5)); // 100
```

Istalgan iterable yoyiladi, satr ham: `[..."salom"]`.

**Chegara.** Argumentlar soni cheklangan. Yuz minglab elementli massivni `Math.max(...massiv)` yoki `a.push(...massiv)` ga bersangiz, `RangeError` chiqishi mumkin. Katta ma'lumotda sikl yoki `reduce` ishlating.

## Yoyish: massiv va obyektda

```js run
const a = [1, 2], b = [3, 4];
console.log([0, ...a, ...b]); // [ 0, 1, 2, 3, 4 ]

const standart = { til: "uz", mavzu: "kun" };
const tanlov = { mavzu: "tun" };
console.log({ ...standart, ...tanlov }); // { til: 'uz', mavzu: 'tun' }
console.log({ ...tanlov, ...standart }); // { mavzu: 'kun', til: 'uz' }
```

Bir xil kalitda **keyingisi** g'olib, shuning uchun standart qiymatlar oldinda turadi.

Yangilangan nusxa olish React va shunga o'xshash kutubxonalarda doim uchraydi:

```js run
const royxat = [{ id: 1, tayyor: false }, { id: 2, tayyor: false }];
const yangi = royxat.map(x => (x.id === 2 ? { ...x, tayyor: true } : x));
console.log(yangi[1].tayyor, royxat[1].tayyor); // true false
```

## Nusxa yuzaki

Yoyish faqat birinchi darajani ko'chiradi, ichki obyektlar umumiy qoladi:

```js run
const asl = { nomi: "A", olcham: { eni: 10 } };
const nusxa = { ...asl };
nusxa.olcham.eni = 99;
console.log(asl.olcham.eni); // 99
const chuqur = structuredClone(asl);
chuqur.olcham.eni = 1;
console.log(asl.olcham.eni); // 99 — endi asliga tegmadi
```

Yoyish obyektning prototipini va getterlarini ham olib o'tmaydi: getter hisoblanib, oddiy qiymatga aylanadi.

## Xulosa

- Parametrda `...x` — yig'adi, oxirida turadi, haqiqiy massiv beradi.
- Chaqiruv va literal ichida `...x` — yoyadi.
- `{ ...a, ...b }` da keyingisi ustun. Nusxa yuzaki.

--- task
`log(daraja, ...qismlar)` satr qaytarsin: `[DARAJA] qism1 qism2 ...`. Qismlar soni istalgancha, obyektlar JSON ko'rinishida yozilsin. Hech qanday qism berilmasa, `[DARAJA] (bo'sh)`.
--- starter
function log(daraja, qismlar) {
  return `[${daraja}] ${qismlar}`;
}

console.log(log("info", "Kirdi:", { id: 7 }, 12));
--- checks
teng(log("info", "Kirdi:", { id: 7 }, 12), '[INFO] Kirdi: {"id":7} 12', "To'rtta argument");
teng(log("xato"), "[XATO] (bo'sh)", "Qismlarsiz");
teng(log("a", null, undefined), "[A] null undefined", "null va undefined");
teng(log("a", [1, 2]), "[A] [1,2]", "Massiv");
--- solution
function log(daraja, ...qismlar) {
  const matn = qismlar
    .map(q => (typeof q === "object" ? JSON.stringify(q) : String(q)))
    .join(" ");
  return `[${daraja.toUpperCase()}] ${qismlar.length ? matn : "(bo'sh)"}`;
}

console.log(log("info", "Kirdi:", { id: 7 }, 12));
--- expected
[INFO] Kirdi: {"id":7} 12
--- hints
- ...qismlar argumentlarni massivga yig'adi, keyin map va join.
- typeof null ham "object", JSON.stringify(null) esa "null" beradi, demak alohida tekshirish shart emas.

--- task
`yangila(holat, id, ozgarish)` — `holat.vazifalar` ichida `id` si mos vazifaga `ozgarish` xossalarini qo'shib, **yangi holat** qaytarsin. Asl holat va uning ichidagi hech narsa o'zgarmasin, tegilmagan vazifalar o'sha obyektligicha qolsin.
--- starter
function yangila(holat, id, ozgarish) {
  const v = holat.vazifalar.find(x => x.id === id);
  Object.assign(v, ozgarish);
  return holat;
}

const h = { filtr: "hammasi", vazifalar: [{ id: 1, tayyor: false }, { id: 2, tayyor: false }] };
console.log(yangila(h, 2, { tayyor: true }));
--- checks
const a = { filtr: "x", vazifalar: [{ id: 1, tayyor: false }, { id: 2, tayyor: false }] };
const nusxa = structuredClone(a);
const y = yangila(a, 2, { tayyor: true });
teng(y, { filtr: "x", vazifalar: [{ id: 1, tayyor: false }, { id: 2, tayyor: true }] }, "Yangi holat");
teng(a, nusxa, "Asl holat");
tekshir(y !== a && y.vazifalar !== a.vazifalar, "Holat va massiv yangi bo'lishi kerak");
tekshir(y.vazifalar[0] === a.vazifalar[0], "Tegilmagan vazifadan nusxa olmang");
teng(yangila(a, 99, { tayyor: true }), nusxa, "Yo'q id");
--- solution
function yangila(holat, id, ozgarish) {
  return {
    ...holat,
    vazifalar: holat.vazifalar.map(v => (v.id === id ? { ...v, ...ozgarish } : v)),
  };
}

const h = { filtr: "hammasi", vazifalar: [{ id: 1, tayyor: false }, { id: 2, tayyor: false }] };
console.log(yangila(h, 2, { tayyor: true }));
--- expected
{
  filtr: 'hammasi',
  vazifalar: [ { id: 1, tayyor: false }, { id: 2, tayyor: true } ]
}
--- hints
- Tashqi obyekt: { ...holat, vazifalar: ... }.
- map mos vazifa o'rniga { ...v, ...ozgarish }, qolganlariga v ning o'zini qaytarsin.
