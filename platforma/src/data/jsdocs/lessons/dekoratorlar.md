**Dekorator** — funksiyani qabul qilib, uning kengaytirilgan variantini qaytaradigan funksiya. Asl funksiya kodi o'zgarmaydi, imkoniyat **o'ram** orqali qo'shiladi: kesh, jurnal, cheklov.

## Kesh

Sekin, lekin bir xil argumentga bir xil javob beradigan funksiya bor:

```js run
function ogirHisob(x) {
  console.log(`hisoblanmoqda: ${x}`); // hisoblanmoqda: 2
  return x * x;
}
function keshla(f) {
  const kesh = new Map();
  return function (x) {
    if (!kesh.has(x)) kesh.set(x, f(x));
    return kesh.get(x);
  };
}
const tez = keshla(ogirHisob);
tez(2);
console.log(tez(2)); // 4 — qayta hisoblanmadi
```

Foydasi: kesh mantig'i alohida, bir necha funksiyada qayta ishlatiladi va bir-birining ustiga kiydirsa bo'ladi.

## Metodda this yo'qoladi

```js run error
"use strict";
function keshla(f) {
  const kesh = new Map();
  return function (x) {
    if (!kesh.has(x)) kesh.set(x, f(x)); // f shu yerda this siz chaqirildi
    return kesh.get(x);
  };
}
const ishchi = {
  stavka: 3,
  hisobla(x) { return x * this.stavka; },
};
ishchi.hisobla = keshla(ishchi.hisobla);
ishchi.hisobla(2);
```

O'ram `f(x)` deb chaqirdi, `this` uzatilmadi.

## call va apply

Funksiyani kerakli `this` bilan chaqirish:

- `f.call(kontekst, a, b)` — argumentlar alohida;
- `f.apply(kontekst, [a, b])` — argumentlar massivda (yoki massivsimon).

```js run
function tanishtir(salom, belgi) { return `${salom}, men ${this.ism}${belgi}`; }
const aziza = { ism: "Aziza" };
console.log(tanishtir.call(aziza, "Salom", "!"));    // Salom, men Aziza!
console.log(tanishtir.apply(aziza, ["Hayrli kun", "."])); // Hayrli kun, men Aziza.
```

Dekorator endi `this` ni ham, istalgancha argumentni ham uzatadi:

```js run
function keshla(f, kalit = (...a) => a.join()) {
  const kesh = new Map();
  return function (...args) {
    const k = kalit(...args);
    if (!kesh.has(k)) kesh.set(k, f.apply(this, args));
    return kesh.get(k);
  };
}
const ishchi = { stavka: 3, hisobla(a, b) { return (a + b) * this.stavka; } };
ishchi.hisobla = keshla(ishchi.hisobla);
console.log(ishchi.hisobla(1, 2), ishchi.hisobla(1, 2)); // 9 9
```

O'ram oddiy `function` ekaniga e'tibor bering: strelkaning o'z `this` i yo'q, u `ishchi` ni ololmasdi.

Kesh kaliti nozik joy: `join` da `(1, "2")` va `("1", 2)` bir xil `"1,2"` beradi. Argumentlar turi aralash bo'lsa, `JSON.stringify` yoki maxsus kalit funksiyasi ishlating.

## Metodni qarzga olish

`call` boshqa obyektning metodini massivsimonga qo'llash imkonini beradi. Eski kodda ko'p uchraydi:

```js run
function birlashtir() { return [].join.call(arguments, "-"); }
console.log(birlashtir(1, 2, 3)); // 1-2-3
console.log({}.toString.call([])); // [object Array]
```

## Debounce

Foydalanuvchi qidiruv maydoniga yozyapti. Har harfda serverga so'rov yuborish isrof. **Debounce** — chaqiruvlar to'xtaganidan keyin `ms` kutib, faqat **oxirgisini** bajaradi:

```js run
function debounce(f, ms) {
  let id;
  return function (...args) {
    clearTimeout(id);
    id = setTimeout(() => f.apply(this, args), ms);
  };
}
const qidir = debounce(s => console.log("so'rov:", s), 100); // — faqat oxirgisi
qidir("k"); qidir("ki"); qidir("kitob");
setTimeout(() => console.log("150 ms o'tdi"), 150); // 150 ms o'tdi
```

## Throttle

Sahifani aylantirish hodisasi soniyada yuzlab marta keladi. **Throttle** — har `ms` da ko'pi bilan **bir marta** bajaradi, lekin umuman kutib qolmaydi:

| | Debounce | Throttle |
| --- | --- | --- |
| Qachon ishlaydi | Tinchlik bo'lgach | Doimiy, belgilangan sur'atda |
| Misol | Qidiruv, avtosaqlash | Aylantirish, o'yin tugmasi |

Uni mashqda o'zingiz yozasiz.

## Eslatma

O'ram — boshqa funksiya. Asl funksiyaning `name`, `length` va qo'shilgan xossalari unda yo'q.

Yangi til imkoniyati sifatida klasslar uchun `@dekorator` yozuvi ham kelyapti. Hozir u asosan TypeScript va Babel orqali ishlatiladi, g'oyasi esa aynan shu.

## Xulosa

- Dekorator funksiyani o'raydi, asliga tegmaydi.
- `f.apply(this, args)` — chaqiruvni to'liq uzatish.
- Debounce tinchlikni kutadi, throttle sur'atni cheklaydi.

--- task
`kuzat(f)` dekoratorini yozing: o'ram `f` kabi ishlasin (`this` va natija bilan), hamma chaqiruv argumentlari `chaqiruvlar` massivida yig'ilib borsin.
--- starter
function kuzat(f) {
  return f;
}

const qosh = kuzat((a, b) => a + b);
qosh(1, 2);
qosh(4, 5);
console.log(qosh.chaqiruvlar);
--- checks
const q = kuzat((a, b) => a + b);
teng([q(1, 2), q(4, 5)], [3, 9], "Natijalar");
teng(q.chaqiruvlar, [[1, 2], [4, 5]], "chaqiruvlar");
const o = { k: 10, f: kuzat(function (x) { return x * this.k; }) };
teng(o.f(3), 30, "Metod sifatida (this)");
teng(kuzat(() => 1).chaqiruvlar, [], "Hali chaqirilmagan");
--- solution
function kuzat(f) {
  function oram(...args) {
    oram.chaqiruvlar.push(args);
    return f.apply(this, args);
  }
  oram.chaqiruvlar = [];
  return oram;
}

const qosh = kuzat((a, b) => a + b);
qosh(1, 2);
qosh(4, 5);
console.log(qosh.chaqiruvlar);
--- expected
[ [ 1, 2 ], [ 4, 5 ] ]
--- hints
- O'ram oddiy function bo'lsin, strelka emas: unga this kerak.
- Funksiya ham obyekt: oram.chaqiruvlar = [].

--- task
`throttle(f, ms)` ni yozing. Birinchi chaqiruv darhol bajariladi. Keyingi `ms` ichidagilar bajarilmaydi, lekin ularning **oxirgisi** eslab qolinib, `ms` tugaganda bajariladi va yangi `ms` boshlanadi. `this` va argumentlar uzatilsin.
--- starter
function throttle(f, ms) {
  return f;
}

const f = throttle(x => console.log(x), 100);
f(1);
f(2);
f(3);
--- checks
const kut = ms => new Promise(r => setTimeout(r, ms));
let r = [];
const t = throttle(x => r.push(x), 80);
t(1); t(2); t(3);
teng(r, [1], "Darhol");
await kut(120);
teng(r, [1, 3], "80 ms dan keyin");
await kut(160);
t(4);
teng(r, [1, 3, 4], "Uzoq tanaffusdan keyin darhol");
await kut(160);
teng(r, [1, 3, 4], "Bitta chaqiruv takrorlanmasin");
const o = { n: 5, natija: 0, f: throttle(function (x) { this.natija = this.n * x; }, 20) };
o.f(2);
teng(o.natija, 10, "this uzatilishi");
--- solution
function throttle(f, ms) {
  let kutyapti = false;
  let oxirgi = null;

  return function oram(...args) {
    if (kutyapti) {
      oxirgi = { kontekst: this, args };
      return;
    }
    f.apply(this, args);
    kutyapti = true;
    setTimeout(() => {
      kutyapti = false;
      if (oxirgi) {
        const { kontekst, args: a } = oxirgi;
        oxirgi = null;
        oram.apply(kontekst, a);
      }
    }, ms);
  };
}

const f = throttle(x => console.log(x), 100);
f(1);
f(2);
f(3);
--- expected
1
3
--- hints
- Ikki holat: «kutyapti» bayrog'i va oxirgi chaqiruvning this va argumentlari.
- Taymer tugaganda bayroqni tushiring, eslab qolingan chaqiruv bo'lsa, o'ramning o'zini shu bilan chaqiring: yangi kutish o'zi boshlanadi.
