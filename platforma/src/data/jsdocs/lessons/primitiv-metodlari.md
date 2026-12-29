Primitiv — bitta qiymat, obyekt — xossalar to'plami. Shunda nega `"salom".toUpperCase()` ishlaydi? Satr obyekt emas-ku.

## Ziddiyat va yechim

Til yaratuvchilari ikki narsani birga xohlagan:

- satr va sonlar bilan ko'p amal bajariladi, ularni **metod** sifatida yozish qulay;
- primitivlar iloji boricha **yengil va tez** bo'lishi kerak.

Yechim: primitiv bitta qiymatligicha qoladi, xossasi o'qilganda esa unga vaqtinchalik **o'ram obyekt** yaratiladi. O'ramlar har tur uchun alohida: `String`, `Number`, `Boolean`, `Symbol`, `BigInt`.

```js run
const matn = "Salom";
console.log(matn.toUpperCase()); // SALOM
console.log(typeof matn);        // string — o'zgarmadi
```

`matn.toUpperCase()` chaqirilganda:

1. `matn` — primitiv. Xossasi so'ralgani uchun metodlari bor maxsus obyekt yaratiladi.
2. Metod ishlaydi va yangi satr qaytaradi.
3. Maxsus obyekt yo'q qilinadi, primitiv o'z holicha qoladi.

Dvigatel buni juda optimallaydi, ko'pincha obyekt umuman yaratilmaydi. Sekinlashishidan xavotir olmang.

## Son metodlari

```js run
const n = 1.23456;
console.log(n.toFixed(2)); // 1.23
```

Butun son literalidan keyin nuqta qo'yishda ehtiyot bo'ling. `5.toFixed(1)` da nuqta kasr belgisi deb tushuniladi:

```js run
console.log((5).toFixed(1)); // 5.0
console.log(5..toFixed(1));  // 5.0 — birinchi nuqta kasr, ikkinchisi metod
```

O'zgaruvchi bilan bunday muammo yo'q.

## Primitivga xossa yozib bo'lmaydi

```js run
const matn = "Salom";
matn.izoh = 5;          // vaqtinchalik obyektga yozildi va u yo'qoldi
console.log(matn.izoh); // undefined
```

Qat'iy rejimda bu satr xato beradi:

```js run error
"use strict";
const matn = "Salom";
matn.izoh = 5;
```

Primitivning o'zini ham o'zgartirib bo'lmaydi: satr metodlari har doim **yangi** satr qaytaradi. Natijani o'zlashtirmaslik ko'p uchraydigan xato:

```js run
let ism = "  Aziza ";
ism.trim();                // natija tashlab yuborildi
console.log(ism.length);   // 8
ism = ism.trim();
console.log(ism.length);   // 5
```

## null va undefined

Ularning o'rami ham, metodi ham yo'q. Bular «eng primitiv» qiymatlar:

```js run error
console.log(null.toString());
```

«Cannot read properties of null» — amaliyotda eng ko'p uchraydigan xato aynan shu.

## O'ramni qo'lda yaratmang

`new Number(0)`, `new String("")` texnik jihatdan mumkin, lekin natijasi obyekt bo'ladi va har doim rost:

```js run
const nol = new Number(0);
console.log(typeof nol);              // object
if (nol) console.log("nol ham rost?!"); // nol ham rost?!
```

`new` siz `Number("5")`, `String(5)` esa oddiy va foydali: ular turni aylantiradi.

## Xulosa

- `null` va `undefined` dan boshqa primitivlarning metodlari bor.
- Metod chaqirilganda vaqtinchalik o'ram ishlatiladi, primitiv o'zgarmaydi.
- Satr metodlari yangi qiymat qaytaradi, uni saqlab oling.

--- task
`tozala(matn)` funksiyasi foydalanuvchi kiritgan ismni tartibga keltirishi kerak, lekin hech narsa qilmayapti. Uni tuzating: chetdagi bo'sh joylar olib tashlansin, birinchi harf katta, qolganlari kichik bo'lsin. Bo'sh matn uchun `""` qaytsin.
--- starter
function tozala(matn) {
  matn.trim();
  matn.toLowerCase();
  matn[0] = matn[0].toUpperCase();
  return matn;
}

console.log(tozala("  aZIZA "));
--- checks
teng(tozala("  aZIZA "), "Aziza", 'tozala("  aZIZA ")');
teng(tozala("bobur"), "Bobur", 'tozala("bobur")');
teng(tozala("X"), "X", 'tozala("X")');
teng(tozala("   "), "", 'tozala("   ")');
teng(tozala(""), "", 'tozala("")');
--- solution
function tozala(matn) {
  const toza = matn.trim().toLowerCase();
  if (!toza) return "";
  return toza[0].toUpperCase() + toza.slice(1);
}

console.log(tozala("  aZIZA "));
--- expected
Aziza
--- hints
- Metodlar satrni o'zgartirmaydi, yangisini qaytaradi. Natijani o'zgaruvchiga yozing.
- matn[0] = ... ishlamaydi. Yangi satr yig'ing: birinchi harf + qolgani (slice(1)).
- Bo'sh satrda toza[0] — undefined, uning metodi yo'q. Avval tekshiring.
