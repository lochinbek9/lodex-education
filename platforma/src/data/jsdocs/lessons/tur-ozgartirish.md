Operator va funksiyalar odatda qiymatni kerakli turga o'zi aylantiradi: `alert` hamma narsani satrga, matematik amallar esa songa. Bu **yashirin** aylantirish. Ba'zan turni o'zimiz **ochiq** o'zgartiramiz. Uchta asosiy yo'nalish bor: satrga, songa va mantiqiy qiymatga.

## Satrga: String

```js run
console.log(String(true), typeof String(true)); // true string
console.log(String(null)); // null
console.log(String(12.50)); // 12.5
```

Natija kutilganidek: `false` → `"false"`, `null` → `"null"`. Satr bilan `+` ham qiymatni satrga aylantiradi: `"Narx: " + 5`.

## Songa: Number

Matematik amallar satrni o'zi songa aylantiradi:

```js run
console.log("6" / "2"); // 3
console.log("7" - 2);   // 5
```

Ochiq aylantirish forma yoki `prompt` dan kelgan matn uchun kerak:

```js run
const matn = "123";
console.log(typeof Number(matn)); // number
console.log(Number("123 so'm"));  // NaN
```

Qoidalari:

| Qiymat | Natija |
| --- | --- |
| `undefined` | `NaN` |
| `null` | `0` |
| `true` / `false` | `1` / `0` |
| satr | Chetdagi bo'sh joylar olib tashlanadi. Bo'sh qolsa `0`, son o'qilsa — o'sha son, aks holda `NaN` |

```js run
console.log(Number("   42   ")); // 42
console.log(Number(""));         // 0
console.log(Number(undefined));  // NaN
console.log(Number(null));       // 0
```

`null` va `undefined` farqiga e'tibor bering: birinchisi `0`, ikkinchisi `NaN`. Bo'sh satrning `0` bo'lishi ham tuzoq: to'ldirilmagan maydon «nol» bo'lib o'tib ketadi. Shuning uchun bo'shlikni alohida tekshiring.

`parseInt` va `parseFloat` boshqacha ishlaydi: ular satrni boshidan o'qiy oladigan joyigacha o'qiydi. O'lchov birligi bor matnga mos:

```js run
console.log(parseInt("100px"));      // 100
console.log(parseFloat("12.5rem"));  // 12.5
console.log(parseInt("narx 100"));   // NaN
```

## Mantiqiy qiymatga: Boolean

Qoidasi sodda. **Yolg'on** (falsy) qiymatlar ro'yxati qisqa, uni yodlab oling:

`false`, `0`, `-0`, `0n`, `""`, `null`, `undefined`, `NaN`

Qolgan **hamma narsa** — rost (truthy):

```js run
console.log(Boolean(0), Boolean(""));       // false false
console.log(Boolean("0"), Boolean(" "));    // true true
console.log(Boolean([]), Boolean({}));      // true true
```

`"0"` satri va bo'sh massiv `[]` rost ekani ko'p xatoga sabab bo'ladi. Ayrim tillarda (masalan, PHP yoki Python'da) ular yolg'on. Massiv bo'shligini `royxat.length === 0` bilan tekshiring.

## Yashirin aylantirish qayerda uchraydi?

`+` operatorida bir tomon satr bo'lsa, ikkinchisi ham satrga aylanadi. Qolgan amallar esa songa aylantiradi:

```js run
console.log("5" + 2);  // 52
console.log("5" - 2);  // 3
console.log("5" * "2"); // 10
console.log(2 + 3 + "5"); // 55 — avval 2 + 3, keyin satrga qo'shildi
console.log("5" + 2 + 3); // 523
```

Bitta kodda `"5" + 2` satr, `"5" - 2` esa son berishi noqulay. Shuning uchun amaliy qoida: **tashqaridan kelgan qiymatni dasturga kirish joyida bir marta aylantiring**, keyin faqat kerakli tur bilan ishlang.

```js run
function yoshniOl(matn) {
  const son = Number(matn);
  if (matn.trim() === "" || !Number.isInteger(son)) return null;
  return son;
}
console.log(yoshniOl("25"));  // 25
console.log(yoshniOl(""));    // null
console.log(yoshniOl("2.5")); // null
```

## Qisqa yozuvlar

Kodda quyidagilar ham uchraydi, ma'nosi bir xil:

```js run
console.log(+"15");     // 15 — Number("15")
console.log(!!"matn");  // true — Boolean("matn")
console.log(`${15}` === String(15)); // true
```

## Xulosa

- `String(x)`, `Number(x)`, `Boolean(x)` — uch asosiy aylantirish.
- `Number(null)` — `0`, `Number(undefined)` — `NaN`, `Number("")` — `0`.
- Sakkizta yolg'on qiymatdan boshqa hammasi rost, jumladan `"0"`, `[]` va `{}`.

--- task
`yigindi(a, b)` formadan kelgan ikki **satr**ni qabul qiladi va ularning yig'indisini **son** qilib qaytaradi. Agar satrlardan biri bo'sh bo'lsa yoki son bo'lmasa, `null` qaytarsin.
--- starter
function yigindi(a, b) {
  return a + b;
}

console.log(yigindi("10", "5"));
--- checks
teng(yigindi("10", "5"), 15, 'yigindi("10", "5")');
teng(yigindi(" 2.5 ", "0"), 2.5, 'yigindi(" 2.5 ", "0")');
teng(yigindi("", "5"), null, 'yigindi("", "5")');
teng(yigindi("5", "   "), null, 'yigindi("5", "   ")');
teng(yigindi("besh", "5"), null, 'yigindi("besh", "5")');
teng(yigindi("0", "0"), 0, 'yigindi("0", "0")');
--- solution
function yigindi(a, b) {
  if (a.trim() === "" || b.trim() === "") return null;
  const natija = Number(a) + Number(b);
  return Number.isNaN(natija) ? null : natija;
}

console.log(yigindi("10", "5"));
--- expected
15
--- hints
- Number("") nol qaytaradi. Bo'sh satrni Number dan oldin alohida tekshiring.
- Son yoki yo'qligini Number.isNaN bilan tekshiring. if (natija) deb yozsangiz, 0 ham rad etiladi.

--- task
Kodni ishga tushirmasdan har ifodaning natijasini yozing. `javoblar` massividagi `null` larni to'g'ri qiymat bilan almashtiring (son bo'lsa son, satr bo'lsa satr, `true`/`false`).

1. `"" + 1 + 0`
2. `"" - 1 + 0`
3. `true + false`
4. `6 / "3"`
5. `"2" * "3"`
6. `4 + 5 + "px"`
7. `"$" + 4 + 5`
8. `null + 1`
9. `" \t \n" - 2`
--- starter
const javoblar = [null, null, null, null, null, null, null, null, null];
console.log(javoblar);
--- checks
const togri = ["" + 1 + 0, "" - 1 + 0, true + false, 6 / "3", "2" * "3", 4 + 5 + "px", "$" + 4 + 5, null + 1, " \t \n" - 2];
teng(javoblar.length, 9, "Javoblar soni");
togri.forEach((t, i) => tekshir(Object.is(t, javoblar[i]), `${i + 1}-javob noto'g'ri. Qaysi amal birinchi bajariladi va u satrgami, songami aylantiradi?`));
--- solution
const javoblar = ["10", -1, 1, 2, 6, "9px", "$45", 1, -2];
console.log(javoblar);
--- expected
[ '10', -1, 1, 2, 6, '9px', '$45', 1, -2 ]
--- hints
- + bilan bitta tomon satr bo'lsa, natija satr. - esa doim songa aylantiradi, bo'sh satr 0 bo'ladi.
- Amallar chapdan o'ngga: 4 + 5 + "px" da avval 9 hosil bo'ladi, "$" + 4 + 5 da esa birinchi amalning o'zi satr beradi.
- Tab va yangi satr ham bo'sh joy hisoblanadi, demak " \t \n" soni 0.
