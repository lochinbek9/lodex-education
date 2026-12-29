«Til asoslari» bo'limi tugadi. Bu sahifada asosiy fikrlar va e'tibor talab qiladigan nozik joylar jamlangan. Biror band tushunarsiz bo'lsa, havola orqali mavzuga qayting.

## Kod tuzilishi

Ko'rsatmalar `;` bilan ajratiladi. Yangi satr odatda uning o'rnini bosadi, lekin `(` yoki `[` bilan boshlangan satr oldingisiga yopishib qoladi. [Batafsil](/javascript/kod-tuzilishi)

Zamonaviy qoidalar faylning boshidagi `"use strict"` bilan yoqiladi, modul va klasslarda u avtomatik. [Batafsil](/javascript/use-strict)

## O'zgaruvchi va turlar

`const` — odatiy tanlov, `let` — qayta tayinlanadigan qiymat uchun, `var` — faqat eski kodda.

Sakkiz tur bor: `number`, `bigint`, `string`, `boolean`, `null`, `undefined`, `symbol`, `object`. `typeof` ikki joyda aldaydi:

```js run
console.log(typeof null);       // object — tildagi eski xato
console.log(typeof function () {}); // function — aslida obyekt
```

## Muloqot

`prompt` — satr yoki `null`, `confirm` — `true`/`false`, `alert` — faqat ko'rsatadi. Uchalasi ham dasturni to'xtatib turadi.

## Aylantirish

```js run
console.log(Number(""), Number(null), Number(undefined)); // 0 0 NaN
console.log("5" + 2, "5" - 2); // 52 3
console.log(Boolean("0"), Boolean([])); // true true
```

Yolg'on qiymatlar: `false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`. Qolgani rost.

## Operatorlar

- `==` turni aylantiradi, `===` yo'q. `null == undefined` rost, lekin ular boshqa hech narsaga `==` bo'yicha teng emas.
- `||` birinchi rost, `&&` birinchi yolg'on, `??` birinchi berilgan qiymatni qaytaradi.
- `??` ni `||` yoki `&&` bilan qavssiz aralashtirib bo'lmaydi.

```js run
const chegirma = 0;
console.log(chegirma || 10, chegirma ?? 10); // 10 0
```

## Sikl va shartlar

```js run
for (let i = 0; i < 10; i++) {
  if (i === 2) continue; // bu qadamni tashlash
  if (i === 4) break;    // siklni tugatish
  console.log(i); // 3
}
```

`switch` qat'iy `===` bilan solishtiradi va `break` bo'lmasa, keyingi `case` ga o'tib ketadi.

## Funksiyalar

```js run
function elon(a, b = 1) { return a + b; }      // hamma joyda ko'rinadi
const ifoda = function (a, b) { return a + b; }; // o'z satridan keyin
const strelka = (a, b) => a + b;                 // qisqa callback uchun
console.log(elon(5), ifoda(1, 2), strelka(3, 4)); // 6 3 7
```

- `return` bo'lmasa, natija `undefined`.
- Standart qiymat faqat `undefined` uchun ishlaydi.
- Funksiya — qiymat: `f` — o'zi, `f()` — natijasi.

## O'zingizni sinang

Quyidagi savollarga kodga qaramay javob bera olsangiz, keyingi bo'limga tayyorsiz:

1. `let x = prompt("?") + 1` da foydalanuvchi 5 yozsa, `x` nimaga teng?
2. Nega `if (soni)` nol uchun ishlamaydi va uni qanday tuzatasiz?
3. `const` massivga element qo'shish mumkinmi?
4. Funksiya e'loni bilan ifodasining ikki farqi qaysi?
5. `a ?? b || c` nega xato beradi?

Javoblar: 1) `"51"`; 2) `0` yolg'on qiymat, `soni !== undefined` deb yozing; 3) ha, nom qotirilgan, ichi emas; 4) e'lon oldindan tayyor bo'ladi va blokda e'lon qilinsa, faqat blokda ko'rinadi; 5) `??` va `||` qavssiz aralashtirilmaydi.

--- task
**Kichik loyiha: savatcha hisobi.** `hisobla(savat, promokod)` funksiyasini yozing. `savat` — `{ nomi, narx, soni }` obyektlar massivi.

- `soni` berilmagan bo'lsa, `1` deb oling. `soni: 0` bo'lgan mahsulot hisobga kirmasin.
- Jami 200 000 so'm va undan ko'p bo'lsa, 5% chegirma.
- Promokod `"YANGI"` bo'lsa, chegirmadan keyingi summadan yana 10 000 so'm ayiriladi. Natija noldan kichik bo'lmasin.
- Funksiya yakuniy summani **son** qilib qaytarsin.
--- starter
function hisobla(savat, promokod) {
  let jami = 0;

  return jami;
}

const savat = [
  { nomi: "Kitob", narx: 60000, soni: 3 },
  { nomi: "Ruchka", narx: 5000 },
  { nomi: "Daftar", narx: 8000, soni: 0 },
  { nomi: "Sumka", narx: 115000, soni: 1 },
];
console.log(hisobla(savat, "YANGI"));
--- checks
teng(hisobla(savat, "YANGI"), 275000, 'hisobla(savat, "YANGI")');
teng(hisobla(savat), 285000, "hisobla(savat)");
teng(hisobla([{ nomi: "A", narx: 200000 }]), 190000, "Aniq 200 000 so'm");
teng(hisobla([{ nomi: "A", narx: 199000 }], "yangi"), 199000, "Kichik harfli promokod ishlamasin");
teng(hisobla([{ nomi: "A", narx: 6000 }], "YANGI"), 0, "Natija manfiy bo'lmasin");
teng(hisobla([], "YANGI"), 0, "Bo'sh savat");
--- solution
function hisobla(savat, promokod) {
  let jami = 0;

  for (const { narx, soni } of savat) {
    jami += narx * (soni ?? 1);
  }
  if (jami >= 200000) jami = (jami * 95) / 100;
  if (promokod === "YANGI") jami -= 10000;

  return jami > 0 ? jami : 0;
}

const savat = [
  { nomi: "Kitob", narx: 60000, soni: 3 },
  { nomi: "Ruchka", narx: 5000 },
  { nomi: "Daftar", narx: 8000, soni: 0 },
  { nomi: "Sumka", narx: 115000, soni: 1 },
];
console.log(hisobla(savat, "YANGI"));
--- expected
275000
--- hints
- soni || 1 deb yozsangiz, 0 ta mahsulot 1 ta bo'lib qoladi. Qaysi operator 0 ni saqlaydi?
- Tartib muhim: avval 5% chegirma, keyin promokod.
- Oxirida manfiy natijani nolga almashtiring.

--- task
**Kichik loyiha: son topish o'yini.** `oyin(yashirin, taxminlar)` funksiyasi taxminlar massivini ketma-ket tekshirib, javoblar massivini qaytarsin:

- taxmin kichik bo'lsa — `"kattaroq"`, katta bo'lsa — `"kichikroq"`;
- son bo'lmasa (`NaN`) — `"son kiriting"`;
- topilsa — `"topdingiz: N ta urinish"` va o'yin tugaydi. `N` ga noto'g'ri kiritilganlar ham kiradi.

Taxminlar satr ko'rinishida keladi.
--- starter
function oyin(yashirin, taxminlar) {
  const javoblar = [];

  return javoblar;
}

console.log(oyin(42, ["10", "abc", "60", "42", "5"]));
--- checks
teng(oyin(42, ["10", "abc", "60", "42", "5"]), ["kattaroq", "son kiriting", "kichikroq", "topdingiz: 4 ta urinish"], "Birinchi o'yin");
teng(oyin(7, ["7"]), ["topdingiz: 1 ta urinish"], "Birinchi urinishda topilsa");
teng(oyin(7, ["1", "2"]), ["kattaroq", "kattaroq"], "Topilmasa");
--- solution
function oyin(yashirin, taxminlar) {
  const javoblar = [];

  for (let i = 0; i < taxminlar.length; i++) {
    const son = Number(taxminlar[i]);
    if (Number.isNaN(son)) {
      javoblar.push("son kiriting");
      continue;
    }
    if (son === yashirin) {
      javoblar.push(`topdingiz: ${i + 1} ta urinish`);
      break;
    }
    javoblar.push(son < yashirin ? "kattaroq" : "kichikroq");
  }

  return javoblar;
}

console.log(oyin(42, ["10", "abc", "60", "42", "5"]));
--- expected
[ 'kattaroq', 'son kiriting', 'kichikroq', 'topdingiz: 4 ta urinish' ]
--- hints
- Har taxminni Number bilan songa aylantiring, aks holda "42" === 42 yolg'on bo'ladi.
- NaN uchun continue, topilganda break ishlating.
- Urinishlar soni — tartib raqami + 1.
