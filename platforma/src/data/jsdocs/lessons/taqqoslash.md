Matematikadan tanish taqqoslashlar JavaScriptda shunday yoziladi: `a > b`, `a < b`, `a >= b`, `a <= b`, teng — `a == b`, teng emas — `a != b`. Bitta `=` esa o'zlashtirish.

Natija har doim `boolean`:

```js run
console.log(2 > 1);  // true
console.log(2 == 1); // false
const kattami = 5 > 4;
console.log(kattami); // true
```

## Satrlarni taqqoslash

Satrlar belgima-belgi, «lug'at» tartibida solishtiriladi: birinchi farq qilgan belgi natijani hal qiladi. Hamma belgi teng bo'lib, bittasi uzunroq bo'lsa, uzuni katta:

```js run
console.log("Z" > "A");         // true
console.log("Buxoro" > "Bekobod"); // true — "u" "e" dan keyin
console.log("Nonvoy" > "Non");  // true
```

Bu haqiqiy lug'at emas, **Unicode** kodlari tartibi. Kichik harflar kattalaridan keyin turadi, raqamli satrlar esa son sifatida emas, belgi sifatida solishtiriladi:

```js run
console.log("a" > "Z");    // true
console.log("2" > "12");   // true — "2" belgisi "1" dan katta
console.log(2 > 12);       // false
```

Odamlar uchun to'g'ri alifbo tartibi kerak bo'lsa, `localeCompare` ishlating: `"a".localeCompare("B", "uz")` manfiy son qaytaradi, ya'ni «a» oldin.

## Turli turlar

Turlari har xil qiymatlar taqqoslanganda songa aylantiriladi:

```js run
console.log("2" > 1);    // true
console.log("01" == 1);  // true
console.log(true == 1);  // true
```

Shundan qiziq holat chiqadi: ikki qiymat `==` bo'yicha teng, lekin biri rost, ikkinchisi yolg'on:

```js run
console.log(0 == "0");                    // true
console.log(Boolean(0), Boolean("0"));    // false true
```

## Qat'iy tenglik ===

`==` turlarni aylantirgani uchun `0`, `""` va `false` ni ajrata olmaydi:

```js run
console.log(0 == false);  // true
console.log("" == false); // true
console.log(0 === false); // false
console.log("" === 0);    // false
```

`===` **hech narsani aylantirmaydi**: turlar har xil bo'lsa, darhol `false`. Teskarisi — `!==`.

**Qoida:** har doim `===` va `!==` ishlating. Yagona ko'p uchraydigan istisno — `qiymat == null`, u bir yo'la `null` va `undefined` ni tekshiradi.

## null va undefined

Bu ikki qiymat maxsus qoidaga bo'ysunadi.

```js run
console.log(null === undefined); // false
console.log(null == undefined);  // true
```

`==` da ular faqat **bir-biriga** teng, boshqa hech narsaga emas. `<`, `>`, `<=`, `>=` da esa songa aylanadi: `null` → `0`, `undefined` → `NaN`. Ikki xil qoida g'alati natija beradi:

```js run
console.log(null > 0);  // false
console.log(null == 0); // false
console.log(null >= 0); // true
```

Matematik jihatdan bu mumkin emas, lekin `==` da `null` songa aylanmaydi, `>=` da esa aylanadi.

`undefined` esa hech narsa bilan taqqoslanmaydi, chunki `NaN` bilan har qanday taqqoslash `false`:

```js run
console.log(undefined > 0, undefined < 0, undefined == 0); // false false false
```

**Muammodan qochish:** qiymat `null` yoki `undefined` bo'lishi mumkin bo'lsa, `<` yoki `>` dan oldin uni alohida tekshiring.

## NaN o'ziga teng emas

```js run
console.log(NaN === NaN);           // false
console.log(Number.isNaN("a" / 2)); // true
```

Shuning uchun `x === NaN` hech qachon ishlamaydi, `Number.isNaN(x)` yoziladi.

## Obyektlar havola bo'yicha solishtiriladi

Ichi bir xil ikki massiv yoki obyekt teng emas: ular xotiradagi ikki xil narsa.

```js run
console.log([1, 2] === [1, 2]); // false
const a = [1, 2];
const b = a;
console.log(a === b); // true
```

Sababi «Havola va nusxa olish» mavzusida ochiladi.

## Xulosa

- Taqqoslash natijasi — `true` yoki `false`.
- Satrlar belgima-belgi, Unicode tartibida solishtiriladi.
- `===` ishlating. `== null` — `null` va `undefined` ni birga tekshirishning ma'qul usuli.
- `null`, `undefined` va `NaN` bilan `<`, `>` ishlatishda ehtiyot bo'ling.

--- task
`bormi(qiymat)` funksiyasini yozing: qiymat `null` yoki `undefined` bo'lsa `false`, boshqa **hamma** holatda `true` qaytarsin. `0`, `""` va `false` — mavjud qiymatlar.
--- starter
function bormi(qiymat) {
  return Boolean(qiymat);
}

console.log(bormi(0), bormi(null));
--- checks
teng(bormi(null), false, "bormi(null)");
teng(bormi(undefined), false, "bormi(undefined)");
teng(bormi(0), true, "bormi(0)");
teng(bormi(""), true, 'bormi("")');
teng(bormi(false), true, "bormi(false)");
teng(bormi(NaN), true, "bormi(NaN)");
teng(bormi("ha"), true, 'bormi("ha")');
--- solution
function bormi(qiymat) {
  return qiymat != null;
}

console.log(bormi(0), bormi(null));
--- expected
true false
--- hints
- Boolean(qiymat) 0 va bo'sh satrni ham yo'q deb hisoblaydi, u bu yerga mos emas.
- null == undefined rost, lekin null == 0 yolg'on. Shundan foydalaning.

--- task
Har bir taqqoslash natijasini ishga tushirmasdan toping va `javoblar` ga `true` yoki `false` yozing.

1. `5 > 4`
2. `"olma" > "anor"`
3. `"2" > "12"`
4. `undefined == null`
5. `undefined === null`
6. `null == "\n0\n"`
7. `null >= 0`
8. `"" === 0`
--- starter
const javoblar = [null, null, null, null, null, null, null, null];
console.log(javoblar);
--- checks
const togri = [5 > 4, "olma" > "anor", "2" > "12", undefined == null, undefined === null, null == "\n0\n", null >= 0, "" === 0];
teng(javoblar.length, 8, "Javoblar soni");
togri.forEach((t, i) => tekshir(javoblar[i] === t, `${i + 1}-javob noto'g'ri`));
--- solution
const javoblar = [true, true, true, true, false, false, true, false];
console.log(javoblar);
--- expected
[ true, true, true, true, false, false, true, false ]
--- hints
- 2 va 3-misolda ikkala tomon ham satr, belgima-belgi solishtiring.
- null == bilan faqat null va undefined ga teng. Lekin >= da u 0 ga aylanadi.
