**Karrying** (currying) — `f(a, b, c)` ko'rinishidagi funksiyani `f(a)(b)(c)` deb chaqirsa bo'ladigan qilib o'zgartirish. Funksiya bajarilmaydi, faqat chaqirilish shakli o'zgaradi. Nomi matematik Xaskell Karri sharafiga qo'yilgan.

## Eng oddiy ko'rinishi

```js run
const karri = f => a => b => f(a, b);
const qosh = karri((a, b) => a + b);
console.log(qosh(1)(2)); // 3
```

`qosh(1)` birinchi argumentni yopilmada eslab qolgan **yangi funksiya** qaytaradi.

## Nimaga kerak?

Bir qismi oldindan ma'lum funksiya yasash uchun. Masalan, jurnal funksiyasi uch argument oladi: vaqt, daraja, matn.

```js run
const karri = f => a => b => c => f(a, b, c);
const jurnal = karri((vaqt, daraja, matn) => console.log(`[${vaqt}] ${daraja}: ${matn}`));
const bugun = jurnal("09:00");
const xato = bugun("XATO");
xato("server javob bermadi"); // [09:00] XATO: server javob bermadi
```

`bugun` va `xato` — **qisman qo'llangan** funksiyalar. Xuddi shu natijani `bind` bilan ham olish mumkin, karrying esa uni har qadamda tayyor qilib beradi.

Massiv metodlari bilan ham qulay, callback tayyor holda beriladi:

```js run
const kopaytir = a => b => a * b;
const kattaroq = chegara => x => x > chegara;
console.log([1, 5, 10].filter(kattaroq(3)).map(kopaytir(2))); // [ 10, 20 ]
```

## Mukammalroq variant

Amalda funksiya ham odatdagidek, ham bo'lib-bo'lib chaqirilishi kerak: `f(1, 2, 3)`, `f(1)(2, 3)`, `f(1)(2)(3)`. Buning uchun nechta argument kerakligini `f.length` dan bilib olamiz:

```js run
function karri(f) {
  return function karrilangan(...arglar) {
    if (arglar.length >= f.length) return f.apply(this, arglar);
    return (...yana) => karrilangan.apply(this, [...arglar, ...yana]);
  };
}
const yigindi = karri((a, b, c) => a + b + c);
console.log(yigindi(1, 2, 3), yigindi(1)(2, 3), yigindi(1)(2)(3)); // 6 6 6
```

Argument yetarli bo'lsa — asl funksiya, aks holda — qolganini kutadigan yangi funksiya. Lodash'dagi `_.curry` shu g'oyada.

**Chegarasi:** argumentlar soni aniq bo'lishi kerak. `...rest` va standart qiymatli parametrlar `length` ga kirmaydi, bunday funksiya erta bajarilib ketadi:

```js run
console.log(((a, b = 2) => a + b).length, ((...x) => x).length); // 1 0
```

## Argumentlar tartibi

Karrying foydali bo'lishi uchun kam o'zgaradigan argument **oldinda** turadi: sozlama, keyin ma'lumot. `kattaroq(chegara)(x)` qulay, `kattaroq(x)(chegara)` esa deyarli foydasiz.

## Me'yor

Karrying — qulaylik, majburiyat emas. `x => kopaytir(2, x)` ko'pincha aniqroq o'qiladi. Uni bir funksiya turli sozlamalar bilan qayta-qayta ishlatilganda qo'llang.

## Xulosa

- `f(a, b)` → `f(a)(b)`, natija — sozlangan yangi funksiyalar.
- Umumiy variant `f.length` ga tayanadi.
- Kam o'zgaradigan argument birinchi.

--- task
`karri(f)` ni o'rin tutqich bilan yozing. `karri._` belgisi berilgan joy bo'sh qoladi va keyingi chaqiruv argumentlari **avval bo'sh joylarni** to'ldiradi: `f(_, 2)(1)` = `f(1, 2)`. Funksiya birinchi `f.length` ta joy to'lib, ularda `_` qolmaganda bajarilsin. `this` ham uzatilsin.
--- starter
function karri(f) {
  return f;
}
karri._ = Symbol("bo'sh joy");

const _ = karri._;
const bol = karri((a, b) => a / b);
console.log(bol(10, 4));
--- checks
const _1 = karri._;
const f = karri((a, b, c) => `${a}-${b}-${c}`);
const sina = g => { try { return g(); } catch (e) { return `${e.name}`; } };
teng(sina(() => [f(1, 2, 3), f(1)(2, 3), f(1)(2)(3), f(1, 2)(3)]), ["1-2-3", "1-2-3", "1-2-3", "1-2-3"], "Oddiy karrying");
teng(sina(() => f(_1, 2, 3)(1)), "1-2-3", "f(_, 2, 3)(1)");
teng(sina(() => f(_1, 2)(1)(3)), "1-2-3", "f(_, 2)(1)(3)");
teng(sina(() => f(_1, _1, 3)(_1, 2)(1)), "1-2-3", "f(_, _, 3)(_, 2)(1)");
teng(sina(() => f(_1, 2)(1, 3)), "1-2-3", "f(_, 2)(1, 3)");
const yarim = sina(() => f(1));
teng(sina(() => [yarim(2, 3), yarim(8, 9)]), ["1-2-3", "1-8-9"], "Yarim to'lgan funksiyani qayta ishlatish");
const o = { k: 10, m: karri(function (a, b) { return (a + b) * this.k; }) };
teng(sina(() => o.m(1)(2)), 30, "this");
--- solution
function karri(f) {
  return function karrilangan(...arglar) {
    const toliq = arglar.length >= f.length
      && arglar.slice(0, f.length).every(a => a !== karri._);
    if (toliq) return f.apply(this, arglar);

    return (...yana) => {
      const navbat = [...yana];
      const birlashgan = arglar.map(a => (a === karri._ && navbat.length ? navbat.shift() : a));
      return karrilangan.apply(this, [...birlashgan, ...navbat]);
    };
  };
}
karri._ = Symbol("bo'sh joy");

const _ = karri._;
const bol = karri((a, b) => a / b);
console.log(bol(10, 4));
--- expected
2.5
--- hints
- Bajarish sharti ikkita: argument yetarli va birinchi f.length tasida _ yo'q.
- Yangi argumentlarni navbatga oling: eski ro'yxatdagi har _ o'rniga navbat.shift(), ortgani oxiriga.
- Eski massivni o'zgartirmang (map yangisini beradi), aks holda yarim to'lgan funksiya bir martalik bo'lib qoladi.
