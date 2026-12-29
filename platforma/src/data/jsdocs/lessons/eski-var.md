2015-yilgacha o'zgaruvchi faqat `var` bilan e'lon qilingan. Yangi kodda u kerak emas, lekin eski loyiha, qo'llanma va intervyularda uchraydi. Farqini bilmasangiz, tushunarsiz xatolarga duch kelasiz.

## Blokni bilmaydi

`var` ning chegarasi — **funksiya** yoki butun skript. `if`, `for`, `{}` uni to'xtatmaydi:

```js run
if (true) {
  var a = "ko'rinadi";
  let b = "ko'rinmaydi";
}
console.log(a, typeof b); // ko'rinadi undefined
```

```js run
for (var i = 0; i < 3; i++) {}
console.log(i); // 3 — sikldan keyin ham yashaydi
```

Funksiyadan esa tashqariga chiqmaydi:

```js run error
function f() { var ichki = 1; }
f();
console.log(ichki);
```

## Takror e'lon xato emas

`let` ikkinchi marta e'lon qilinsa, sintaksis xatosi bo'ladi. `var` esa jim:

```js run
var foydalanuvchi = "Aziza";
var foydalanuvchi;             // e'tiborsiz qoldi
console.log(foydalanuvchi);    // Aziza
```

Katta faylda tasodifan bir xil nom ishlatilsa, birinchi qiymat bilinmay almashadi.

## Yuqoriga ko'tarilish (hoisting)

`var` e'loni funksiya boshida bajariladi, qayerda yozilganidan qat'i nazar. Ammo **o'zlashtirish joyida qoladi**:

```js run
function f() {
  console.log(x); // undefined — xato emas!
  var x = 5;
  console.log(x); // 5
}
f();
```

Dvigatel uni shunday ko'radi: avval `var x;`, o'z o'rnida `x = 5`. E'lon hech qachon bajarilmaydigan shoxda bo'lsa ham ko'tariladi:

```js run
function g() {
  y = 1;
  if (false) { var y; }
  return y;
}
console.log(g()); // 1
```

`let` bunday holatda darhol `ReferenceError` beradi. Bu yaxshi: xato ertaroq bilinadi.

## Sikl va taymer

Eng mashhur intervyu savoli:

```js run
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i)); // var: 3
}
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j)); // let: 0
}
```

`var i` bitta, uchala funksiya ham sikl tugagandagi 3 ni ko'radi. `let` esa har qadamga alohida o'zgaruvchi yaratadi.

## IIFE

Blok chegarasi yo'q paytda dasturchilar uni funksiya bilan yasagan: funksiya yaratib, shu zahoti chaqirgan. Buning nomi IIFE (immediately invoked function expression):

```js run
(function () {
  var xabar = "faqat shu yerda";
  console.log(xabar); // faqat shu yerda
})();
```

Tashqi qavslar shart: usiz `function` so'zi e'lon deb tushuniladi va nomsiz e'lon xato beradi. Bugun buning o'rniga oddiy `{ ... }` bloki yoki modul ishlatiladi. IIFE hali ham eski va siqilgan kodlarda ko'p.

## Global obyekt

Skriptda yuqori darajadagi `var` global obyektning xossasiga aylanadi, `let` va `const` esa yo'q:

```js run
var eski = 1;
let yangi = 2;
console.log(globalThis.eski, globalThis.yangi); // 1 undefined
```

## Xulosa

| | `var` | `let` / `const` |
| --- | --- | --- |
| Chegarasi | Funksiya | Blok |
| E'londan oldin | `undefined` | `ReferenceError` |
| Takror e'lon | Mumkin | Xato |
| Global xossa | Bo'ladi | Bo'lmaydi |

Eski kodni `let` ga o'tkazayotganda oddiy almashtirish yetmaydi: o'zgaruvchi blokdan tashqarida ishlatilganmi, shuni tekshiring.

--- task
Eski funksiyani `var` siz qayta yozing. U hozir ham noto'g'ri ishlaydi: `sozlama` obyekti bo'lsa-da, topilmagan narsa oldingi qadamdan qolib ketadi. Har buyurtma uchun chegirma bo'lmasa `0` yozilsin.
--- starter
function hisobla(buyurtmalar, chegirmalar) {
  var natija = [];
  for (var i = 0; i < buyurtmalar.length; i++) {
    var b = buyurtmalar[i];
    if (chegirmalar[b.kod]) {
      var chegirma = chegirmalar[b.kod];
    }
    natija.push(b.kod + ": " + (chegirma || 0));
  }
  return natija;
}

console.log(hisobla([{ kod: "A" }, { kod: "B" }], { A: 10 }));
--- checks
teng(hisobla([{ kod: "A" }, { kod: "B" }], { A: 10 }), ["A: 10", "B: 0"], "A va B");
teng(hisobla([{ kod: "B" }, { kod: "A" }, { kod: "C" }], { A: 5, C: 7 }), ["B: 0", "A: 5", "C: 7"], "Uch buyurtma");
teng(hisobla([], {}), [], "Bo'sh ro'yxat");
tekshir(!/\bvar\b/.test(kod), "Kodda var qolmasin");
--- solution
function hisobla(buyurtmalar, chegirmalar) {
  const natija = [];
  for (const { kod } of buyurtmalar) {
    const chegirma = chegirmalar[kod] ?? 0;
    natija.push(`${kod}: ${chegirma}`);
  }
  return natija;
}

console.log(hisobla([{ kod: "A" }, { kod: "B" }], { A: 10 }));
--- expected
[ 'A: 10', 'B: 0' ]
--- hints
- var chegirma butun funksiyaga bitta, shuning uchun oldingi buyurtmaniki saqlanib qoladi.
- Uni sikl ichida const bilan e'lon qiling: const chegirma = chegirmalar[kod] ?? 0.
