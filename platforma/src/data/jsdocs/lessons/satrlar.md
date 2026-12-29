Matn JavaScriptda `string` turida saqlanadi. Alohida «belgi» turi yo'q. Ichki kodlash har doim UTF-16, sahifa kodirovkasi qanday bo'lishidan qat'i nazar.

## Maxsus belgilar

```js run
console.log("Birinchi\nIkkinchi");
console.log("Yo'l: C:\\Kitoblar"); // Yo'l: C:\Kitoblar
console.log("U \"ha\" dedi");      // U "ha" dedi
console.log("a\tb".length);        // 3 — \t bitta belgi
```

`\n` — yangi satr, `\t` — tabulyatsiya, `\\` — teskari chiziqning o'zi, `\uXXXX` — Unicode kodi.

## Uzunlik va belgi

`length` — xossa, metod emas, qavs yozilmaydi:

```js run
const s = "Toshkent";
console.log(s.length);    // 8
console.log(s[0], s.at(-1)); // T t
console.log(s[100]);      // undefined
for (const belgi of "Oq") console.log(belgi); // q
```

`s[-1]` ishlamaydi, oxiridan sanash uchun `at` bor. Satrni o'zgartirib bo'lmaydi: `s[0] = "t"` hech narsa qilmaydi, yangi satr yig'iladi.

## Qidirish

```js run
const s = "Python va JavaScript, yana JavaScript";
console.log(s.includes("Java"));       // true
console.log(s.startsWith("Python"));   // true
console.log(s.endsWith(".js"));        // false
console.log(s.indexOf("JavaScript"));      // 10
console.log(s.indexOf("JavaScript", 11));  // 27 — 11-o'rindan boshlab
console.log(s.indexOf("Ruby"));            // -1
```

`if (s.indexOf("Python"))` — klassik xato: topilgan o'rin `0`, u esa yolg'on. Faqat bor-yo'qligi kerak bo'lsa, `includes` yozing.

## Kesish

Uchta metoddan **bittasini** eslab qolish yetadi — `slice(boshi, oxiri)`. `oxiri` kirmaydi, manfiy son oxiridan sanaydi:

```js run
const fayl = "hisobot.pdf";
console.log(fayl.slice(0, 7)); // hisobot
console.log(fayl.slice(-3));   // pdf
console.log(fayl.slice(0, -4)); // hisobot
```

`substring` manfiy sonni nol deb oladi, `substr` eskirgan.

## O'zgartirish

```js run
console.log("Salom".toUpperCase(), "Salom".toLowerCase()); // SALOM salom
console.log("  matn ".trim() + "|"); // matn|
console.log("7".padStart(3, "0"));   // 007
console.log("-".repeat(10));         // ----------
console.log("a-b-c".replace("-", "+"));    // a+b-c — faqat birinchisi
console.log("a-b-c".replaceAll("-", "+")); // a+b+c
console.log("olma,anor".split(","));       // [ 'olma', 'anor' ]
console.log(["olma", "anor"].join(" va ")); // olma va anor
```

## Taqqoslash

Satrlar belgilar **kodi** bo'yicha taqqoslanadi: katta harflar kichiklardan oldin, `ʻ` va boshqa maxsus belgili harflar oxirida:

```js run
console.log("a" > "Z");           // true
console.log("a".codePointAt(0), "Z".codePointAt(0)); // 97 90
console.log(String.fromCodePoint(90)); // Z
```

Odamlar uchun to'g'ri tartib — `localeCompare`:

```js run
const ismlar = ["bobur", "Aziza", "anvar"];
console.log([...ismlar].sort());  // [ 'Aziza', 'anvar', 'bobur' ]
console.log([...ismlar].sort((a, b) => a.localeCompare(b))); // [ 'anvar', 'Aziza', 'bobur' ]
```

## O'zbekcha tutuq belgisi

`o'` ni yozishning kamida uch xil belgisi uchraydi: `'` (to'g'ri tirnoq), `’` va `ʻ`. Kompyuter uchun ular har xil:

```js run
console.log("so'z" === "soʻz"); // false
const tekisla = s => s.replace(/[’‘ʻʼ`]/g, "'");
console.log(tekisla("soʻz") === tekisla("so’z")); // true
```

Qidiruv va taqqoslashdan oldin ularni bir xil shaklga keltiring.

## Unicode nozikliklari

Emoji va kam uchraydigan belgilar **ikki** 16 bitli birlikdan iborat (surrogat juftlik):

```js run
console.log("😀".length);      // 2
console.log([..."😀"].length); // 1
console.log("a😀b".slice(0, 2) === "a😀"); // false — emoji yarmidan kesildi
```

`for..of` va `[...s]` juftlikni butun belgi deb oladi. Harf va ustidagi belgi alohida saqlangan bo'lsa, `s.normalize()` ularni bir xil ko'rinishga keltiradi:

```js run
const a = "\u00e9", b = "e\u0301"; // ikkalasi ham "é" ko'rinadi
console.log(a === b, a === b.normalize()); // false true
```

## Xulosa

- Satr o'zgarmas, har metod yangisini qaytaradi.
- Qidirish — `includes`, `startsWith`; kesish — `slice`; bo'lish — `split`.
- Alifbo tartibi uchun `localeCompare`, emoji bor matnda `[...s]`.

--- task
`qisqart(matn, uzunlik)` — matn `uzunlik` dan uzun bo'lsa, uni qirqib, oxiriga `…` qo'ysin. Natija uzunligi (`…` bilan birga) aynan `uzunlik` bo'lsin. Qisqa matn o'zgarmasin.
--- starter
function qisqart(matn, uzunlik) {
  return matn;
}

console.log(qisqart("Bugun JavaScriptda satrlarni o'rgandik", 16));
--- checks
teng(qisqart("Bugun JavaScriptda satrlarni o'rgandik", 16), "Bugun JavaScrip…", "Uzun matn");
teng(qisqart("Salom", 20), "Salom", "Qisqa matn");
teng(qisqart("Salom", 5), "Salom", "Aynan teng uzunlik");
teng(qisqart("Salom", 4), "Sal…", 'qisqart("Salom", 4)');
--- solution
function qisqart(matn, uzunlik) {
  return matn.length > uzunlik ? matn.slice(0, uzunlik - 1) + "…" : matn;
}

console.log(qisqart("Bugun JavaScriptda satrlarni o'rgandik", 16));
--- expected
Bugun JavaScrip…
--- hints
- «…» bitta belgi, demak matndan uzunlik - 1 ta belgi qoladi.
- Uzunligi teng bo'lsa, qirqish kerak emas: > ishlating.

--- task
`palindrom(matn)` — matn ikki tomondan bir xil o'qilsa `true`. Katta-kichik harf, bo'sh joy va tinish belgilari hisobga olinmaydi (faqat harf va raqamlar qoladi).
--- starter
function palindrom(matn) {

}

console.log(palindrom("Non, non!"), palindrom("salom"));
--- checks
teng(palindrom("Non, non!"), true, 'palindrom("Non, non!")');
teng(palindrom("salom"), false, 'palindrom("salom")');
teng(palindrom("A man, a plan, a canal: Panama"), true, "Inglizcha gap");
teng(palindrom("12321"), true, 'palindrom("12321")');
teng(palindrom("ab"), false, 'palindrom("ab")');
teng(palindrom("Қиёқ"), false, 'palindrom("Қиёқ")');
--- solution
function palindrom(matn) {
  const belgilar = [...matn.toLowerCase()].filter(b => /[\p{L}\p{N}]/u.test(b));
  return belgilar.join("") === belgilar.reverse().join("");
}

console.log(palindrom("Non, non!"), palindrom("salom"));
--- expected
true false
--- hints
- Avval kichik harfga o'tkazing va faqat harf-raqamlarni qoldiring. /[\p{L}\p{N}]/u istalgan alifbo harfini taniydi.
- Satrni teskari qilish: [...s].reverse().join("").
