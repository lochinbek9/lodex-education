JavaScript satrlari **UTF-16** da saqlanadi. Lotin va kirill harflarida buni sezmaysiz, lekin emoji yoki ba'zi yozuvlar bilan `length`, `slice` va solishtirish kutilmagan natija beradi.

## Belgi va kod

Unicode'da har belgining raqami — **kod nuqtasi** bor, `U+` va o'n oltilik son bilan yoziladi:

```js run
console.log("A".codePointAt(0), "ʻ".codePointAt(0).toString(16)); // 65 2bb
console.log("\u0041", "\u{1F600}", String.fromCodePoint(0x1F600)); // A 😀 😀
```

- `\xHH` — ikki xonali, `\uHHHH` — to'rt xonali;
- `\u{H...}` — istalgan uzunlik, yangi kod uchun shunisi qulay.

## Surrogat juftlik

UTF-16 da bir birlik 2 bayt: 65 536 qiymat. Unicode'da esa yuz mingdan ortiq belgi bor. Sig'maganlari **ikki** birlik bilan yoziladi, bu surrogat juftlik:

```js run
const s = "😀";
console.log(s.length); // 2
console.log(s[0] === "😀", s.charCodeAt(0).toString(16)); // false d83d
console.log(s.codePointAt(0).toString(16)); // 1f600
```

Oqibati: `slice`, `split("")` va `s[i]` juftlikni o'rtasidan kesib, buzuq belgi qoldirishi mumkin. `for..of`, `...` va `Array.from` esa kod nuqtalari bo'yicha yuradi:

```js run
const s = "a😀b";
console.log(s.length, [...s].length); // 4 3
console.log(s.split("").reverse().join("") === "b😀a"); // false
console.log([...s].reverse().join("")); // b😀a
```

| Kod birligi bo'yicha | Kod nuqtasi bo'yicha |
| --- | --- |
| `length`, `s[i]`, `slice`, `charCodeAt` | `for..of`, `[...s]`, `codePointAt` |

## Birikma belgilar

Ko'rinishi bir xil harf ikki yo'l bilan yozilishi mumkin: tayyor belgi yoki harf + alohida diakritik belgi:

```js run
const a = "\u00f6";   // ö — bitta belgi
const b = "o\u0308";  // o + ikki nuqta
console.log(a, b); // — ikkalasi ham ö ko'rinadi
console.log(a === b, a.length, b.length); // false 1 2
console.log(a.normalize() === b.normalize()); // true
```

`normalize()` ikkalasini bir ko'rinishga keltiradi. Foydalanuvchi matnini solishtirish, qidirish yoki bazaga saqlashdan oldin qo'llang. macOS'dan kelgan fayl nomlarida bu ayniqsa ko'p uchraydi.

Diakritikani olib tashlash ham shunga tayanadi: `NFD` belgini bo'laklaydi, keyin alohida belgilar o'chiriladi:

```js run
console.log("Köln café".normalize("NFD").replace(/\p{M}/gu, "")); // Koln cafe
```

## Grafema: odam ko'radigan belgi

Ba'zi emoji bir necha kod nuqtasidan yig'iladi: oila, bayroq, teri rangi. `[...s]` ham ularni bo'lib yuboradi. Odam ko'radigan belgi **grafema** deyiladi, uni `Intl.Segmenter` ajratadi:

```js run
const s = "👩‍💻🇺🇿";
console.log(s.length, [...s].length); // 9 5
const boluvchi = new Intl.Segmenter("uz", { granularity: "grapheme" });
console.log([...boluvchi.segment(s)].length); // 2
```

«Izoh 100 belgidan oshmasin» kabi hisoblagichda aynan shu kerak.

## O'zbekcha tutuq belgisi

O'zbek lotin yozuvida `oʻ` va `gʻ` dagi belgi, `ʼ` tutuq belgisi turli matnda turlicha yoziladi: `'` (U+0027), `‘` (U+2018), `’` (U+2019), `ʻ` (U+02BB), `ʼ` (U+02BC), `` ` ``. Odam farqini ko'rmaydi, `===` esa ko'radi:

```js run
console.log("o'quv" === "oʻquv"); // false
const bir = s => s.normalize().replace(/[\u0027\u0060\u2018\u2019\u02BB\u02BC]/g, "'");
console.log(bir("o'quv") === bir("oʻquv")); // true
```

`normalize()` bularni birlashtirmaydi: Unicode uchun ular alohida belgilar. O'zbekcha qidiruv yozsangiz, shu almashtirishni unutmang.

## Xulosa

- `length` belgilarni emas, UTF-16 birliklarini sanaydi.
- `[...s]` — kod nuqtalari, `Intl.Segmenter` — odam ko'radigan belgilar.
- Solishtirishdan oldin `normalize()`, o'zbekchada tutuq belgilarini ham birlashtiring.

--- task
`qisqart(matn, n)` — matn `n` tadan ko'p **ko'rinadigan** belgidan iborat bo'lsa, natija aynan `n` ta ko'rinadigan belgi bo'lsin, oxirgisi `…`. Emoji va birikma harflar o'rtasidan kesilmasin. Sig'sa, matn o'zgarmasin.
--- starter
function qisqart(matn, n) {
  return matn.length > n ? matn.slice(0, n - 1) + "…" : matn;
}

console.log(qisqart("Assalomu alaykum", 9));
--- checks
teng(qisqart("Assalomu alaykum", 9), "Assalomu…", 'qisqart("Assalomu alaykum", 9)');
teng(qisqart("salom", 5), "salom", "Aynan sig'adigan matn");
teng(qisqart("😀😀😀", 3), "😀😀😀", "Uchta emoji, n = 3");
teng(qisqart("😀😀😀😀", 3), "😀😀…", "To'rtta emoji, n = 3");
teng(qisqart("👩‍💻🇺🇿ab", 3), "👩‍💻🇺🇿…", "Bir necha kod nuqtali emoji");
teng(qisqart("o\u0308o\u0308o\u0308", 2), "o\u0308…", "Birikma harflar");
teng(qisqart("abc", 1), "…", "n = 1");
--- solution
function qisqart(matn, n) {
  const boluvchi = new Intl.Segmenter("uz", { granularity: "grapheme" });
  const belgilar = Array.from(boluvchi.segment(matn), b => b.segment);
  if (belgilar.length <= n) return matn;
  return belgilar.slice(0, n - 1).join("") + "…";
}

console.log(qisqart("Assalomu alaykum", 9));
--- expected
Assalomu…
--- hints
- Array.from(new Intl.Segmenter("uz", { granularity: "grapheme" }).segment(matn), b => b.segment) — ko'rinadigan belgilar massivi.
- Uzunlikni ham, kesishni ham shu massivda bajaring, keyin join("").

--- task
`izla(royxat, sorov)` — o'zbekcha ro'yxatdan qidiruv: `sorov` ichida bo'lgan elementlarni asl ko'rinishida qaytarsin. Harf kattaligi, tutuq belgisining turi (`' ‘ ’ ʻ ʼ` va `` ` ``) hamda harf birikma yoki tayyor yozilgani farq qilmasin. So'rovning chetidagi bo'shliqlar hisobga olinmasin.
--- starter
function izla(royxat, sorov) {
  return royxat.filter(x => x.includes(sorov));
}

console.log(izla(["Oʻzbekiston", "Oʼquvchi", "Kitob"], "o'"));
--- checks
teng(izla(["Oʻzbekiston", "Oʼquvchi", "Kitob"], "o'"), ["Oʻzbekiston", "Oʼquvchi"], `izla(..., "o'")`);
teng(izla(["g'isht", "G‘ijduvon", "gilam"], "Gʻi"), ["g'isht", "G‘ijduvon"], 'izla(..., "Gʻi")');
teng(izla(["Ko\u0308ln", "K\u00f6ln", "Koln"], "k\u00f6"), ["Ko\u0308ln", "K\u00f6ln"], "Birikma va tayyor harf");
teng(izla(["Tosh", "tosh yo`l"], "  YO’L "), ["tosh yo`l"], "Bo'shliqli so'rov");
teng(izla(["a", "b"], "  "), ["a", "b"], "Bo'sh so'rov hammasini qaytaradi");
--- solution
function izla(royxat, sorov) {
  const kalit = s => s
    .normalize()
    .toLowerCase()
    .replace(/[\u0060\u2018\u2019\u02BB\u02BC]/g, "'");
  const q = kalit(sorov).trim();
  return royxat.filter(x => kalit(x).includes(q));
}

console.log(izla(["Oʻzbekiston", "Oʼquvchi", "Kitob"], "o'"));
--- expected
[ 'Oʻzbekiston', 'Oʼquvchi' ]
--- hints
- Matnni bir ko'rinishga keltiradigan yordamchi yozing va uni ro'yxat elementiga ham, so'rovga ham qo'llang.
- normalize(), toLowerCase(), keyin replace bilan hamma tutuq belgisini ' ga almashtiring.
