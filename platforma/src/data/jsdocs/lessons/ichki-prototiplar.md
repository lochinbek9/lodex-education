Tilning o'zi ham prototiplardan foydalanadi. Bo'sh massivda `map` bor, chunki u `Array.prototype` da yashaydi.

## Zanjir

`{}` yozish `new Object()` ga teng, prototipi — `Object.prototype`. `toString`, `hasOwnProperty` shu yerdan:

```js run
const o = {};
console.log(Object.getPrototypeOf(o) === Object.prototype); // true
console.log(Object.getPrototypeOf(Object.prototype));       // null — zanjir tugadi
```

Massiv, funksiya, sana va boshqalarning o'z prototipi bor, ularning ustida esa yana `Object.prototype`:

```js run
const a = [1, 2];
console.log(Object.getPrototypeOf(a) === Array.prototype); // true
console.log(Object.getPrototypeOf(Array.prototype) === Object.prototype); // true
console.log(a.toString(), { }.toString()); // 1,2 [object Object]
```

`toString` ikkalasida ham bor. Zanjirda **yaqinrog'i** g'olib: massivniki elementlarni sanaydi.

## Primitivlar

Satr, son va mantiqiy qiymat obyekt emas, lekin metodi chaqirilganda vaqtinchalik o'ram `String.prototype`, `Number.prototype`, `Boolean.prototype` dan metod oladi. `null` va `undefined` da o'ram ham, prototip ham yo'q.

## Tayyor prototipga metod qo'shish

Texnik jihatdan oson:

```js run
String.prototype.bosHarf = function () {
  return this.charAt(0).toUpperCase() + this.slice(1);
};
console.log("salom".bosHarf()); // Salom
```

**Haqiqiy loyihada bunday qilmang.** Prototip global:

- ikki kutubxona bir xil nomli metod qo'shsa, biri ikkinchisini buzadi;
- tilga keyinchalik shu nomli, lekin boshqacha ishlaydigan metod qo'shilishi mumkin. Shunday voqea bo'lgan: MooTools kutubxonasi `Array.prototype.flatten` ni qo'shgani sababli standart metodga `flat` nomi berilgan;
- oddiy yozuv metodni `for..in` da ko'rinadigan qilib qo'yadi:

```js run
Array.prototype.oxiri = function () { return this.at(-1); };
for (const k in ["a"]) console.log(k); // oxiri — indekslarga aralashdi
```

O'rniga oddiy funksiya yozing: `bosHarf(matn)`.

## Yagona istisno: polifil

Standartda **bor**, lekin eski dvigatelda yo'q metodni qo'shish maqbul. Shartlari: avval tekshirish, standartdagidek ishlash, `enumerable: false`:

```js run
if (!Array.prototype.at) {
  Object.defineProperty(Array.prototype, "at", {
    value(i) {
      const n = Math.trunc(i) || 0;
      return this[n < 0 ? this.length + n : n];
    },
    writable: true,
    configurable: true,
  });
}
console.log([1, 2, 3].at(-1)); // 3
```

## Metodni qarzga olish

Prototipdagi metodni boshqa obyektga qo'llash mumkin, agar unga kerakli xossalar bo'lsa:

```js run
const massivsimon = { 0: "a", 1: "b", length: 2 };
console.log(Array.prototype.join.call(massivsimon, "+")); // a+b
console.log(Object.prototype.toString.call(null)); // [object Null]
```

`join` ga haqiqiy massiv shart emas, unga indekslar va `length` yetadi.

## Xulosa

- `massiv → Array.prototype → Object.prototype → null`.
- Yaqinroqdagi metod uzoqdagisini to'sadi.
- Tayyor prototipga faqat polifil qo'shing.

--- task
`Array.prototype.findLast` ning polifilini yozing: `polifil(proto)` berilgan prototipda metod **yo'q bo'lsagina** qo'shsin. Metod oxiridan boshlab `f(element, indeks, massiv)` rost bo'lgan birinchi elementni qaytarsin (topilmasa `undefined`), `for..in` da ko'rinmasin.
--- starter
function polifil(proto) {
  proto.findLast = function (f) {

  };
}

const sinov = { __proto__: Array.prototype };
polifil(sinov);
console.log(sinov.findLast === Array.prototype.findLast);
--- checks
const p = Object.create(null);
polifil(p);
teng(typeof p.findLast, "function", "Metod turi");
teng(p.findLast.call([1, 4, 6, 7], x => x % 2 === 0), 6, "Oxirgi juft son");
teng(p.findLast.call([1, 3], x => x > 5), undefined, "Topilmasa");
const korilgan = [];
const m = ["a", "b"];
p.findLast.call(m, (x, i, arr) => { korilgan.push([x, i, arr === m]); return false; });
teng(korilgan, [["b", 1, true], ["a", 0, true]], "Callback argumentlari va tartibi");
teng(Object.keys(p), [], "for..in / Object.keys da ko'rinishi");
const bor = { findLast: "asl" };
polifil(bor);
teng(bor.findLast, "asl", "Mavjud metod");
--- solution
function polifil(proto) {
  if (proto.findLast) return;
  Object.defineProperty(proto, "findLast", {
    value(f) {
      for (let i = this.length - 1; i >= 0; i--) {
        if (f(this[i], i, this)) return this[i];
      }
      return undefined;
    },
    writable: true,
    configurable: true,
  });
}

const sinov = { __proto__: Array.prototype };
polifil(sinov);
console.log(sinov.findLast === Array.prototype.findLast);
--- expected
true
--- hints
- Boshida tekshiruv: if (proto.findLast) return;
- Object.defineProperty da enumerable yozilmasa, u false bo'ladi.
- Metod ichida massiv — this. Oxiridan 0 gacha yuring.
