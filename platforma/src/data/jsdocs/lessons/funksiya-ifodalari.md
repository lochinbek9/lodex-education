JavaScriptda funksiya — «sehrli til tuzilmasi» emas, **qiymatning maxsus turi**. Uni o'zgaruvchiga yozish, massivga solish, boshqa funksiyaga uzatish mumkin.

Oldingi mavzudagi yozuv **funksiya e'loni** (declaration). Yana bir yo'li bor — **funksiya ifodasi** (expression):

```js run
const salomlash = function () {
  console.log("Salom");
};
salomlash(); // Salom
```

Bu yerda funksiya o'zlashtirish ifodasi ichida yaratildi. `function` dan keyin nom yo'q, ifodada u shart emas.

> Oxiridagi `;` ga e'tibor bering. U funksiyaga emas, `const ... = ...;` ko'rsatmasiga tegishli. E'londan keyin esa nuqtali vergul qo'yilmaydi.

## Funksiya — qiymat

Qavssiz nom funksiyaning **o'zi**, qavs bilan esa — uning **natijasi**:

```js run
function yigindi(a, b) { return a + b; }

console.log(yigindi);       // [Function: yigindi]
console.log(yigindi(2, 3)); // 5

const qosh = yigindi; // nusxa emas, o'sha funksiyaga ikkinchi nom
console.log(qosh(10, 5)); // 15
```

Ko'p uchraydigan xato: `const natija = hisobla;` deb qavsni unutish. Dastur xato bermaydi, `natija` da son o'rniga funksiya turadi.

## Callback

Funksiyani argument sifatida uzatib, «kerak bo'lganda shuni chaqir» deyish mumkin. Uzatilgan funksiya **callback** (qayta chaqiruv) deyiladi:

```js run
function sorov(rozimi, ha, yoq) {
  if (rozimi) ha();
  else yoq();
}

sorov(
  true,
  function () { console.log("Rozi bo'ldingiz"); }, // — shu chaqiriladi
  function () { console.log("Bekor qildingiz"); },
);
```

`sorov` qachon chaqirishni biladi, nima qilishni esa chaqirgan odam hal qiladi. Butun brauzer dasturlash shu g'oyaga qurilgan: «tugma bosilganda shu funksiyani chaqir».

Massivlarni saralashda ham callback beriladi:

```js run
const mahsulotlar = [{ nomi: "Un", narx: 9000 }, { nomi: "Tuz", narx: 3000 }];
mahsulotlar.sort(function (a, b) { return a.narx - b.narx; });
console.log(mahsulotlar[0].nomi); // Tuz
```

## E'lon va ifoda farqi

**1. Qachon tayyor bo'ladi.** Ifoda kod o'sha satrga yetganda yaratiladi. E'lon esa skript ishga tushishidan **oldin** tayyorlanadi, shuning uchun uni yuqoridan ham chaqirish mumkin:

```js run
elon("Ali"); // Salom, Ali

function elon(ism) {
  console.log(`Salom, ${ism}`);
}
```

```js run error
ifoda("Ali");

const ifoda = function (ism) {
  console.log(`Salom, ${ism}`);
};
```

**2. Ko'rinish sohasi.** Qat'iy rejimda blok ichida e'lon qilingan funksiya faqat shu blokda ko'rinadi:

```js run error
"use strict";
const yosh = 16;
if (yosh < 18) {
  function xushKelibsiz() { console.log("Salom!"); }
}
xushKelibsiz();
```

Shartga qarab funksiya tanlash uchun ifoda mos:

```js run
const yosh = 16;
const xushKelibsiz = yosh < 18
  ? function () { return "Salom!"; }
  : function () { return "Assalomu alaykum!"; };
console.log(xushKelibsiz()); // Salom!
```

## Qaysi birini tanlash kerak?

Odatda **e'lon** qulayroq: kodni istalgan tartibda joylashtirish mumkin va `function nom` ko'zga tez tashlanadi. Ifoda esa callback sifatida, shart ichida yoki obyekt metodi sifatida kerak bo'ladi. Qisqa callbacklar uchun keyingi mavzudagi [strelkali funksiyalar](/javascript/strelkali-funksiyalar) ishlatiladi.

## Funksiya qaytaradigan funksiya

Qiymat bo'lgani uchun funksiyani `return` ham qilish mumkin:

```js run
function kopaytiruvchi(n) {
  return function (x) {
    return x * n;
  };
}
const ikkilantir = kopaytiruvchi(2);
console.log(ikkilantir(21)); // 42
console.log(kopaytiruvchi(3)(5)); // 15
```

Ichki funksiya `n` ni eslab qoldi. Bu xossa **yopilma** (closure) deyiladi va keyingi bo'limda chuqur o'tiladi.

## Xulosa

- Funksiya — qiymat: o'zgaruvchiga yoziladi, uzatiladi, qaytariladi.
- `f` — funksiyaning o'zi, `f()` — natijasi.
- E'lon skript boshida tayyor, ifoda faqat o'z satridan keyin.

--- task
`har(royxat, amal)` funksiyasini yozing: massivning har bir elementi uchun `amal(element, tartibRaqami)` ni chaqirsin. Massivning `forEach`, `map` metodlaridan foydalanmang.
--- starter
function har(royxat, amal) {

}

har(["non", "sut"], function (nomi, i) {
  console.log(i + 1 + ". " + nomi);
});
--- checks
teng(chiqish.split("\n"), ["1. non", "2. sut"], "Chiqqan satrlar");
const olindi = [];
har([10, 20, 30], function (x, i) { olindi.push([x, i]); });
teng(olindi, [[10, 0], [20, 1], [30, 2]], "amal olgan argumentlar");
let soni = 0;
har([], function () { soni++; });
teng(soni, 0, "Bo'sh massivda chaqiruvlar soni");
tekshir(!/forEach|\.map/.test(kod), "forEach va map ishlatmang");
--- solution
function har(royxat, amal) {
  for (let i = 0; i < royxat.length; i++) {
    amal(royxat[i], i);
  }
}

har(["non", "sut"], function (nomi, i) {
  console.log(i + 1 + ". " + nomi);
});
--- expected
1. non
2. sut
--- hints
- amal — oddiy o'zgaruvchi, ichida funksiya bor. Uni amal(...) deb chaqirasiz.
- Oddiy for sikli yetadi: amal(royxat[i], i).

--- task
`oraliq(engKam, engKop)` funksiyasi **funksiya qaytarsin**. Qaytarilgan funksiya berilgan son shu oraliqda (chegaralar kiradi) bo'lsa `true`, aks holda `false` bersin.
--- starter
function oraliq(engKam, engKop) {

}

const talabaYoshi = oraliq(17, 30);
console.log(typeof talabaYoshi);
--- checks
teng(typeof talabaYoshi, "function", "typeof talabaYoshi");
teng([16, 17, 25, 30, 31].map(x => talabaYoshi(x)), [false, true, true, true, false], "16, 17, 25, 30, 31 uchun natijalar");
const foiz = oraliq(0, 100);
teng([foiz(-1), foiz(0), talabaYoshi(0)], [false, true, false], "Ikki xil oraliq bir-biriga aralashmasin");
--- solution
function oraliq(engKam, engKop) {
  return function (son) {
    return son >= engKam && son <= engKop;
  };
}

const talabaYoshi = oraliq(17, 30);
console.log(typeof talabaYoshi);
--- expected
function
--- hints
- return function (son) { ... } deb boshlang.
- Ichki funksiya tashqi funksiyaning parametrlarini ko'radi.
