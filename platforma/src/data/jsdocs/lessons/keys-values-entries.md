`Map`, `Set` va massivda `keys()`, `values()`, `entries()` metodlari bor. Oddiy obyekt uchun ham shunga o'xshashi mavjud, faqat yozilishi boshqacha.

## Uch funksiya

```js run
const narxlar = { olma: 12000, non: 4000 };
console.log(Object.keys(narxlar));    // [ 'olma', 'non' ]
console.log(Object.values(narxlar));  // [ 12000, 4000 ]
console.log(Object.entries(narxlar)); // [ [ 'olma', 12000 ], [ 'non', 4000 ] ]
```

`Map` dan ikki farqi bor:

| | `Map` | Obyekt |
| --- | --- | --- |
| Chaqiruv | `map.keys()` | `Object.keys(obyekt)` |
| Natija | Iterator | Haqiqiy massiv |

Nega `obyekt.keys()` emas? Obyekt sizniki, unda o'zingizning `keys` nomli xossangiz bo'lishi mumkin. Natija massiv bo'lgani uchun unga darhol `map`, `filter` qo'llasa bo'ladi.

Symbol kalitlar va prototipdan kelgan xossalar kirmaydi.

## Aylanish

```js run
const narxlar = { olma: 12000, non: 4000 };
for (const [nomi, narx] of Object.entries(narxlar)) {
  console.log(`${nomi}: ${narx}`); // olma: 12000
}
```

`for..in` dan afzalligi: meros xossalar aralashmaydi, kalit va qiymat birga keladi.

## Obyektni aylantirish: entries → fromEntries

Obyektda `map` va `filter` yo'q. Ammo uch qadamli usul bor:

1. `Object.entries(o)` — juftliklar massivi;
2. massiv metodlari bilan ishlov;
3. `Object.fromEntries(massiv)` — yana obyekt.

```js run
const narxlar = { olma: 12000, non: 4000, gosht: 95000 };

const chegirma = Object.fromEntries(
  Object.entries(narxlar).map(([nomi, narx]) => [nomi, narx * 0.9]),
);
console.log(chegirma); // { olma: 10800, non: 3600, gosht: 85500 }

const arzon = Object.fromEntries(
  Object.entries(narxlar).filter(([, narx]) => narx < 20000),
);
console.log(arzon); // { olma: 12000, non: 4000 }
```

Tayyor funksiyaga chiqarib qo'ysangiz, kod yanada tozalanadi:

```js run
const mapQiymat = (o, f) =>
  Object.fromEntries(Object.entries(o).map(([k, v]) => [k, f(v, k)]));
console.log(mapQiymat({ a: 1, b: 2 }, v => v * 10)); // { a: 10, b: 20 }
```

## Kalit va qiymatni almashtirish

```js run
const kodlar = { UZ: "998", KZ: "7" };
const teskari = Object.fromEntries(Object.entries(kodlar).map(([k, v]) => [v, k]));
console.log(teskari["998"]); // UZ
```

Qiymatlar takrorlansa, oxirgisi qoladi.

## Hisoblar

```js run
const maosh = { Aziza: 9, Bobur: 6, Kamola: 11 };
const jami = Object.values(maosh).reduce((a, b) => a + b, 0);
const [engKop] = Object.entries(maosh).toSorted((a, b) => b[1] - a[1]);
console.log(jami, engKop); // 26 [ 'Kamola', 11 ]
console.log(Object.keys({}).length === 0); // true — obyekt bo'shmi
```

## Boshqa kerakli funksiyalar

- `Object.hasOwn(o, "kalit")` — xossa obyektning **o'zida** bormi (merosdan emas);
- `Object.getOwnPropertySymbols(o)` — symbol kalitlar;
- `Reflect.ownKeys(o)` — hamma o'z kalitlari.

```js run
const o = { nomi: "x" };
console.log("toString" in o, Object.hasOwn(o, "toString")); // true false
```

## Xulosa

- `Object.keys/values/entries` massiv qaytaradi.
- Obyektni qayta ishlash: `entries` → `map`/`filter` → `fromEntries`.
- O'z xossasini tekshirish — `Object.hasOwn`.

--- task
`tanla(obyekt, kalitlar)` faqat ro'yxatdagi kalitlardan iborat **yangi** obyekt, `tashla(obyekt, kalitlar)` esa ulardan boshqa hammasini qaytarsin. Obyektda yo'q kalitlar natijaga tushmasin.
--- starter
function tanla(obyekt, kalitlar) {

}

function tashla(obyekt, kalitlar) {

}

const mijoz = { ism: "Aziza", parol: "123", yosh: 30 };
console.log(tanla(mijoz, ["ism", "yosh"]));
console.log(tashla(mijoz, ["parol"]));
--- checks
const m = { ism: "Aziza", parol: "123", yosh: undefined };
teng(tanla(m, ["ism", "email"]), { ism: "Aziza" }, "tanla: yo'q kalit");
teng(Object.keys(tanla(m, ["yosh"])), ["yosh"], "tanla: qiymati undefined bo'lgan xossa");
teng(Object.keys(tanla(m, ["toString"])), [], "tanla: meros xossa kirmasin");
teng(tashla(m, ["parol", "yosh"]), { ism: "Aziza" }, "tashla");
teng(Object.keys(m), ["ism", "parol", "yosh"], "Asl obyekt");
--- solution
function tanla(obyekt, kalitlar) {
  return Object.fromEntries(Object.entries(obyekt).filter(([k]) => kalitlar.includes(k)));
}

function tashla(obyekt, kalitlar) {
  return Object.fromEntries(Object.entries(obyekt).filter(([k]) => !kalitlar.includes(k)));
}

const mijoz = { ism: "Aziza", parol: "123", yosh: 30 };
console.log(tanla(mijoz, ["ism", "yosh"]));
console.log(tashla(mijoz, ["parol"]));
--- expected
{ ism: 'Aziza', yosh: 30 }
{ ism: 'Aziza', yosh: 30 }
--- hints
- Object.entries faqat obyektning o'z xossalarini beradi, demak meros muammosi yo'q.
- filter da juftlikning kaliti: ([k]) => kalitlar.includes(k).
