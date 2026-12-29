Obyekt xossasi shunchaki «kalit: qiymat» emas. Har birining uchta yashirin **bayrog'i** bor, ular orqali xossani himoyalash yoki yashirish mumkin.

## Uch bayroq

| Bayroq | `true` bo'lsa |
| --- | --- |
| `writable` | Qiymatni o'zgartirish mumkin |
| `enumerable` | Siklda va `Object.keys` da ko'rinadi |
| `configurable` | O'chirish va bayroqlarini o'zgartirish mumkin |

Odatdagi yozuvda uchalasi ham `true`. Ko'rish uchun — xossa **deskriptori**:

```js run
const user = { ism: "Aziza" };
console.log(Object.getOwnPropertyDescriptor(user, "ism").writable); // true
```

O'zgartirish yoki yaratish uchun — `Object.defineProperty`. Bu yerda ko'rsatilmagan bayroqlar **`false`** bo'ladi:

```js run
const user = {};
Object.defineProperty(user, "id", { value: 7 });
const d = Object.getOwnPropertyDescriptor(user, "id");
console.log(d.writable, d.enumerable, d.configurable); // false false false
```

## writable: false

```js run error
"use strict";
const user = {};
Object.defineProperty(user, "id", { value: 7, enumerable: true });
user.id = 8;
```

Qat'iy rejimsiz bu yozuv jimgina e'tiborsiz qoladi, xatoni topish qiyinlashadi.

## enumerable: false

Xossa bor, ammo ro'yxatlarda ko'rinmaydi:

```js run
const user = { ism: "Aziza" };
Object.defineProperty(user, "ichki", { value: 42, enumerable: false });
console.log(Object.keys(user), user.ichki); // [ 'ism' ] 42
console.log(JSON.stringify(user), { ...user }); // {"ism":"Aziza"} { ism: 'Aziza' }
```

Tayyor metodlar (`toString`, `map`) shu sababli `for..in` da chiqmaydi.

## configurable: false

Xossani o'chirib ham, bayroqlarini qaytarib ham bo'lmaydi. Bu — bir tomonlama yo'l:

```js run error
const user = {};
Object.defineProperty(user, "id", { value: 7 });
Object.defineProperty(user, "id", { writable: true });
```

Bitta istisno: `writable: true` ni `false` ga tushirish mumkin. Tilning o'zida `Math.PI` shunday himoyalangan.

E'tibor bering: `configurable: false` va `writable: true` birga bo'lsa, qiymat o'zgaradi, faqat xossani o'chirib bo'lmaydi.

## Bir nechta xossa

`Object.defineProperties(o, { a: {...}, b: {...} })` birdaniga bir nechtasini belgilaydi. `Object.getOwnPropertyDescriptors(o)` esa hammasini qaytaradi. Ikkalasi birga **aniq nusxa** beradi: bayroqlar, getterlar va symbol kalitlar ham saqlanadi:

```js run
const asl = Object.defineProperty({ a: 1 }, "yashirin", { value: 2 });
const nusxa = Object.defineProperties({}, Object.getOwnPropertyDescriptors(asl));
console.log({ ...asl }.yashirin, nusxa.yashirin); // undefined 2
```

## Butun obyektni himoyalash

| Metod | Qo'shish | O'chirish | O'zgartirish |
| --- | --- | --- | --- |
| `Object.preventExtensions(o)` | yo'q | ha | ha |
| `Object.seal(o)` | yo'q | yo'q | ha |
| `Object.freeze(o)` | yo'q | yo'q | yo'q |

Tekshirish: `Object.isExtensible`, `isSealed`, `isFrozen`.

```js run
const sozlama = Object.freeze({ til: "uz", ranglar: ["oq"] });
sozlama.til = "ru";             // e'tiborsiz
sozlama.ranglar.push("qora");   // ichkarisi muzlamagan!
console.log(sozlama.til, sozlama.ranglar); // uz [ 'oq', 'qora' ]
```

`freeze` — **yuzaki**. Chuqur muzlatish uchun ichki obyektlarni ham aylanib chiqish kerak.

`const` bilan adashtirmang: u o'zgaruvchini qayta o'zlashtirishdan, `freeze` esa obyektning o'zini saqlaydi.

## Xulosa

- `writable`, `enumerable`, `configurable`. `defineProperty` da standart qiymati `false`.
- `configurable: false` ni ortga qaytarib bo'lmaydi.
- `Object.freeze` faqat birinchi darajani muzlatadi.

--- task
`chuqurMuzlat(o)` obyektni va uning ichidagi hamma obyekt va massivlarni muzlatib, o'sha obyektni qaytarsin. O'ziga ishora qiladigan (halqali) obyektda ham to'xtab qolmasin.
--- starter
function chuqurMuzlat(o) {
  return Object.freeze(o);
}

const s = chuqurMuzlat({ til: "uz", ranglar: ["oq"], ichki: { a: { b: 1 } } });
console.log(Object.isFrozen(s.ranglar), Object.isFrozen(s.ichki.a));
--- checks
const s1 = { ranglar: ["oq"], ichki: { a: { b: 1 } }, bosh: null, f() {} };
const q = chuqurMuzlat(s1);
tekshir(q === s1, "O'sha obyekt qaytishi kerak");
teng([q, q.ranglar, q.ichki, q.ichki.a].map(Object.isFrozen), [true, true, true, true], "Hamma daraja muzlagani");
const h = { nomi: "halqa" }; h.ozi = h; h.ichki = { ota: h };
chuqurMuzlat(h);
tekshir(Object.isFrozen(h.ichki), "Halqali obyekt ham muzlashi kerak");
const oldin = { ichki: Object.freeze({ chuqur: { x: 1 } }) };
chuqurMuzlat(oldin);
tekshir(Object.isFrozen(oldin.ichki.chuqur), "Oldin muzlatilgan obyektning ichi ham muzlashi kerak");
--- solution
function chuqurMuzlat(o, korilgan = new WeakSet()) {
  if (o === null || typeof o !== "object" || korilgan.has(o)) return o;
  korilgan.add(o);
  for (const kalit of Reflect.ownKeys(o)) chuqurMuzlat(o[kalit], korilgan);
  return Object.freeze(o);
}

const s = chuqurMuzlat({ til: "uz", ranglar: ["oq"], ichki: { a: { b: 1 } } });
console.log(Object.isFrozen(s.ranglar), Object.isFrozen(s.ichki.a));
--- expected
true true
--- hints
- Rekursiya: avval ichki qiymatlar, keyin obyektning o'zi. Obyekt bo'lmagan qiymatni shundayicha qaytaring.
- Halqada qolmaslik uchun ko'rilgan obyektlarni WeakSet da belgilang. isFrozen bilan to'xtash yetarli emas: tashqi qavat muzlagan, ichi esa yo'q bo'lishi mumkin.
