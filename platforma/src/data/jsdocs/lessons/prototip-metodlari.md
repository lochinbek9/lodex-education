Obyekt prototipi bilan ishlashning zamonaviy vositalari va prototipi **umuman yo'q** obyektlar.

## Zamonaviy vositalar

| Metod | Vazifasi |
| --- | --- |
| `Object.create(proto)` | Shu prototipli yangi obyekt |
| `Object.getPrototypeOf(o)` | Prototipni o'qish |
| `Object.setPrototypeOf(o, proto)` | Almashtirish (sekin, qoching) |
| `{ __proto__: proto, ... }` | Literalda belgilash |

```js run
const hayvon = { tirik: true };
const quyon = Object.create(hayvon);
quyon.nomi = "Oqvoy";
console.log(quyon.tirik, Object.getPrototypeOf(quyon) === hayvon); // true true
```

`o.__proto__` deb o'qish va yozish ishlaydi, lekin eskirgan. U aslida obyektning xossasi emas, `Object.prototype` dagi getter/setter.

`Object.create` ning ikkinchi argumenti deskriptorlar bo'lgani uchun u bilan **aniq nusxa** olinadi: prototip, getterlar va bayroqlar saqlanadi:

```js run
const asl = Object.create({ salom() { return "salom"; } }, {
  x: { get() { return 5; }, enumerable: true },
});
const nusxa = Object.create(Object.getPrototypeOf(asl), Object.getOwnPropertyDescriptors(asl));
console.log(nusxa.salom(), typeof Object.getOwnPropertyDescriptor(nusxa, "x").get); // salom function
```

## Lug'at muammosi

Obyektni foydalanuvchi kiritgan kalitlar uchun lug'at sifatida ishlatsak, ikki tuzoq bor:

```js run
const lugat = {};
console.log("toString" in lugat, typeof lugat["constructor"]); // true function — bo'sh emas
const kalit = "__proto__";
lugat[kalit] = "qiymat";
console.log(Object.keys(lugat), typeof lugat[kalit]); // [] object — qiymat saqlanmadi
```

Ikkinchisi — oddiy noqulaylik emas, xavfsizlik muammosi. JSON'dan kelgan `"__proto__"` kalitini rekursiv birlashtiradigan kod `Object.prototype` ning o'zini o'zgartirib yuborishi mumkin (prototype pollution):

```js run
function birlashtir(a, b) { // himoyasiz variant
  for (const k in b) {
    if (typeof b[k] === "object" && typeof a[k] === "object") birlashtir(a[k], b[k]);
    else a[k] = b[k];
  }
  return a;
}
birlashtir({}, JSON.parse('{"__proto__": {"admin": true}}'));
console.log({}.admin); // true — endi HAR obyekt «admin»!
```

## Prototipsiz obyekt

```js run
const lugat = Object.create(null); // yoki { __proto__: null }
lugat["__proto__"] = "qiymat";
console.log(lugat["__proto__"], "toString" in lugat); // qiymat false
console.log(Object.keys(lugat)); // [ '__proto__' ]
```

Unda hech qanday meros yo'q, demak `toString` ham yo'q: `` `${lugat}` `` xato beradi. `Object.keys(lugat)` kabilar esa ishlaydi, ular obyektdan tashqarida turadi.

## Qaysi birini tanlash?

- Kalitlar **oldindan ma'lum** (`user.ism`) — oddiy obyekt.
- Kalitlar **tashqaridan** keladi — `Map`. Kalit istalgan turda, `size` bor, prototip muammosi yo'q.
- Oddiy obyekt kerak, lekin kalitlar begona — `Object.create(null)`.

Borligini tekshirishda `in` emas, `Object.hasOwn(o, kalit)`.

## Xulosa

- `Object.create`, `getPrototypeOf`; `setPrototypeOf` dan qoching.
- Begona kalitlar uchun `Map` yoki `Object.create(null)`.
- Rekursiv birlashtirishda `__proto__`, `constructor`, `prototype` kalitlarini o'tkazib yuboring.

--- task
`birlashtir(nishon, manba)` ni xavfsiz qiling: oddiy obyektlar ichma-ich birlashadi, boshqa qiymatlar (massiv ham) almashtiriladi, `__proto__`, `constructor`, `prototype` kalitlari o'tkazib yuboriladi. Faqat `manba` ning o'z xossalari olinsin. `nishon` o'zgaradi va qaytariladi.
--- starter
function birlashtir(nishon, manba) {
  for (const k in manba) {
    if (typeof manba[k] === "object" && typeof nishon[k] === "object") birlashtir(nishon[k], manba[k]);
    else nishon[k] = manba[k];
  }
  return nishon;
}

console.log(birlashtir({ a: { x: 1 }, r: [1] }, { a: { y: 2 }, r: [2, 3] }));
--- checks
teng(birlashtir({ a: { x: 1 }, r: [1, 5, 6] }, { a: { y: 2 }, r: [2, 3] }), { a: { x: 1, y: 2 }, r: [2, 3] }, "Oddiy birlashtirish");
teng(birlashtir({ a: null }, { a: { b: 1 } }), { a: { b: 1 } }, "Nishonda null");
teng(birlashtir({ a: { b: 1 } }, { a: null }), { a: null }, "Manbada null");
birlashtir({}, JSON.parse('{"__proto__": {"__buzildi": true}}'));
birlashtir({}, JSON.parse('{"constructor": {"prototype": {"__buzildi": true}}}'));
const iflos = ({}).__buzildi;
delete Object.prototype.__buzildi;
teng(iflos, undefined, "Object.prototype ifloslanishi");
teng(birlashtir({}, Object.create({ meros: 1 }, { ozi: { value: 2, enumerable: true } })), { ozi: 2 }, "Faqat o'z xossalari");
--- solution
const TAQIQ = new Set(["__proto__", "constructor", "prototype"]);
const oddiymi = x => x !== null && typeof x === "object" && !Array.isArray(x);

function birlashtir(nishon, manba) {
  for (const k of Object.keys(manba)) {
    if (TAQIQ.has(k)) continue;
    if (oddiymi(manba[k]) && oddiymi(nishon[k])) birlashtir(nishon[k], manba[k]);
    else nishon[k] = manba[k];
  }
  return nishon;
}

console.log(birlashtir({ a: { x: 1 }, r: [1] }, { a: { y: 2 }, r: [2, 3] }));
--- expected
{ a: { x: 1, y: 2 }, r: [ 2, 3 ] }
--- hints
- for..in o'rniga Object.keys: u meros xossalarni bermaydi.
- typeof null ham, massiv ham "object". Alohida oddiymi(x) funksiyasi yozing.
- Taqiqlangan uch kalitni sikl boshida continue bilan o'tkazib yuboring.
