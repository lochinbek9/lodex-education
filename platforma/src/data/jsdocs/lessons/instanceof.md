Obyekt qaysi klassga tegishli? Buni `instanceof` tekshiradi, vorislikni ham hisobga oladi.

## instanceof

```js run
class Hayvon {}
class Quyon extends Hayvon {}
const q = new Quyon();
console.log(q instanceof Quyon, q instanceof Hayvon, q instanceof Object); // true true true
console.log([] instanceof Array, "matn" instanceof String); // true false — primitiv obyekt emas
```

Foydasi — funksiya turli turdagi argumentga moslashishi kerak bo'lganda:

```js run
function matnga(x) {
  if (x instanceof Date) return x.toISOString().slice(0, 10);
  if (Array.isArray(x)) return x.map(matnga).join("; ");
  return String(x);
}
console.log(matnga([new Date(0), 5, "a"])); // 1970-01-01; 5; a
```

## Qanday ishlaydi?

`obj instanceof Klass`:

1. Klassda `static [Symbol.hasInstance]` bo'lsa, o'sha chaqiriladi.
2. Bo'lmasa, `Klass.prototype` obyektning **prototip zanjirida** bormi — shu tekshiriladi.

Demak, konstruktor emas, `prototype` muhim. `prototype` keyin almashtirilsa, eski obyektlar «begona» bo'lib qoladi:

```js run
function Quyon() {}
const q = new Quyon();
Quyon.prototype = {};
console.log(q instanceof Quyon); // false
```

Birinchi qadam bilan «o'rdakka o'xshash» tekshiruv yozish mumkin:

```js run
class Yeydigan {
  static [Symbol.hasInstance](x) { return typeof x?.ye === "function"; }
}
console.log({ ye() {} } instanceof Yeydigan); // true
```

## Object.prototype.toString

Tayyor turlar uchun yana bir aniq vosita — «sof» `toString`:

```js run
const turi = x => Object.prototype.toString.call(x).slice(8, -1);
console.log(turi([]), turi(null), turi(5), turi(new Date()), turi(() => {})); // Array Null Number Date Function
```

O'z klassingizga yorliq berish — `Symbol.toStringTag`:

```js run
class User { get [Symbol.toStringTag]() { return "User"; } }
console.log({}.toString.call(new User())); // [object User]
```

## Qachon aldaydi?

`instanceof` klassning **aynan shu nusxasini** qidiradi. Iframe'ning o'z `Array` i bor, undan kelgan massiv uchun `x instanceof Array` — `false`. Kutubxonaning ikki versiyasi yuklanganda ham shunday. Massiv uchun doim `Array.isArray` yozing.

## Tekshirish kerakmi?

`instanceof` zanjirlari ko'paysa, ko'pincha polimorfizm yaxshiroq: har klass o'z metodini yozadi.

```js run
class Doira { constructor(r) { this.r = r; } yuza() { return 3 * this.r ** 2; } }
class Kvadrat { constructor(a) { this.a = a; } yuza() { return this.a ** 2; } }
const jami = [new Doira(1), new Kvadrat(2)].reduce((s, x) => s + x.yuza(), 0);
console.log(jami); // 7 — tur so'ralmadi
```

Yangi shakl qo'shilganda bu kodga tegish shart emas.

## Xulosa

| Vosita | Nima uchun | Natija |
| --- | --- | --- |
| `typeof` | Primitivlar, funksiya | Satr |
| `{}.toString.call(x)` | Tayyor turlar | `[object ...]` |
| `instanceof` | Klasslar, vorislik bilan | `true` / `false` |
| `Array.isArray` | Massiv | `true` / `false` |

--- task
`qaysiTur(x)` quyidagilardan birini qaytarsin: `"null"`, `"massiv"`, `"sana"`, `"xato"` (`Error` va uning vorislari), `"funksiya"`, `"obyekt"`, qolganlari uchun `typeof` natijasi. Yaroqsiz sana (`new Date("x")`) uchun `"yaroqsiz sana"`.
--- starter
function qaysiTur(x) {
  return typeof x;
}

console.log([null, [], new Date(0), new TypeError("a"), () => {}, {}, 5].map(qaysiTur));
--- checks
class O_xato extends Error {}
teng([null, [], new Date(0), new Date("x")].map(qaysiTur), ["null", "massiv", "sana", "yaroqsiz sana"], "null, [], sana, yaroqsiz sana");
teng([new TypeError("a"), new O_xato()].map(qaysiTur), ["xato", "xato"], "TypeError va o'z xato klassi");
teng([() => {}, class {}, {}, new Map()].map(qaysiTur), ["funksiya", "funksiya", "obyekt", "obyekt"], "Funksiya, klass, {}, Map");
teng([5, "a", undefined, true, 1n].map(qaysiTur), ["number", "string", "undefined", "boolean", "bigint"], "Primitivlar");
--- solution
function qaysiTur(x) {
  if (x === null) return "null";
  if (Array.isArray(x)) return "massiv";
  if (x instanceof Date) return Number.isNaN(x.getTime()) ? "yaroqsiz sana" : "sana";
  if (x instanceof Error) return "xato";
  if (typeof x === "function") return "funksiya";
  return typeof x === "object" ? "obyekt" : typeof x;
}

console.log([null, [], new Date(0), new TypeError("a"), () => {}, {}, 5].map(qaysiTur));
--- expected
[ 'null', 'massiv', 'sana', 'xato', 'funksiya', 'obyekt', 'number' ]
--- hints
- Tartib muhim: null va massiv typeof da "object", ularni avval ajrating.
- Yaroqsiz sananing getTime() qiymati — NaN.
