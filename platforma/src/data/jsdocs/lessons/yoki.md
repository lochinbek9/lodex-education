`|` — «yoki». Bir necha variantdan biri mos kelishi kerak:

```js run
const matn = "HTML paydo bo'ldi, keyin CSS, keyin JavaScript";
console.log(matn.match(/html|css|java(script)?/gi)); // [ 'HTML', 'CSS', 'JavaScript' ]
```

`[ab]` — bitta belgi tanlovi, `a|b` — istalgan uzunlikdagi ifodalar tanlovi.

## Chegarasi

`|` ning kuchi eng past: u namunaning **butun** chap va butun o'ng tomonini ajratadi:

- `/salom|xayr aziza/` — `salom` yoki `xayr aziza`;
- `/(salom|xayr) aziza/` — `salom aziza` yoki `xayr aziza`.

Langarlar bilan bu xato juda ko'p uchraydi:

```js run
console.log(/^jpg|png$/.test("jpg.exe"));     // true — «jpg bilan boshlanadi» YOKI «png bilan tugaydi»
console.log(/^(?:jpg|png)$/.test("jpg.exe")); // false
```

## Tartib muhim

Variantlar chapdan o'ngga sinaladi va **birinchi mosi** olinadi, eng uzuni emas:

```js run
console.log("JavaScript".match(/Java|JavaScript/)[0]); // Java
console.log("JavaScript".match(/JavaScript|Java/)[0]); // JavaScript
```

Biri ikkinchisining boshi bo'lsa, uzunini oldinga yozing.

## Misol: vaqt

Soat 00 dan 23 gacha, daqiqa 00 dan 59 gacha. `\d\d:\d\d` `25:99` ni ham o'tkazadi. Soatni ikki holatga bo'lamiz: `0` yoki `1` dan keyin istalgan raqam, `2` dan keyin faqat 0–3:

```js run
const VAQT = /\b(?:[01]\d|2[0-3]):[0-5]\d\b/g;
console.log("09:05 12:99 23:59 25:00".match(VAQT)); // [ '09:05', '23:59' ]
```

Sonlar bilan murakkab chegaralarni (1–31, oylar uzunligi) regexda yozishga urinmang: raqamlarni guruh bilan oling, chegarani esa oddiy kodda tekshiring.

## Chiroyli usul: chapdagi yutadi

«Qo'shtirnoq ichidagini **qoldirib**, izohlarni o'chirish» kabi vazifada `|` yordam beradi: saqlanadigan narsani birinchi variantga qo'yamiz, u matnni «yeb» ketadi:

```js run
const kod = `a = "// izoh emas"; // izoh`;
console.log(kod.replace(/("[^"]*")| *\/\/.*/g, "$1")); // a = "// izoh emas";
```

Birinchi variant topilsa `$1` o'zini qaytarib qo'yadi, ikkinchisi topilsa `$1` bo'sh, ya'ni izoh o'chadi.

## Xulosa

- `|` butun tomonlarni ajratadi, kerakli joyni `(?:...)` ga oling.
- Birinchi mos variant olinadi, uzunini oldinga.
- Son chegaralarini kodda tekshirish osonroq.

--- task
`sana(s)` `KK.OO.YYYY` yoki `YYYY-OO-KK` yozuvini qabul qilib `{ yil, oy, kun }` (sonlar) qaytarsin, boshqa ko'rinish yoki **mavjud bo'lmagan** sana (`31.02.2026`) bo'lsa `null`. `belgilar(ifoda)` arifmetik ifodani bo'laklarga ajratsin: sonlar (kasr ham), `+ - * / ( )` va ikki belgili `**`; bo'shliqlar tashlanadi, notanish belgi uchrasa `null`.
--- starter
function sana(s) {

}

function belgilar(ifoda) {

}

console.log(sana("29.12.2026"), sana("2026-02-31"));
console.log(belgilar("2 ** 3*(1.5-4)"));
--- checks
teng(sana("29.12.2026"), { yil: 2026, oy: 12, kun: 29 }, 'sana("29.12.2026")');
teng(sana("2024-02-29"), { yil: 2024, oy: 2, kun: 29 }, 'sana("2024-02-29")');
for (const s of ["2026-02-31", "31.04.2026", "00.01.2026", "2026-13-01", "29-12-2026", "x29.12.2026", "29.12.2026.", ""]) teng(sana(s), null, `sana(${JSON.stringify(s)})`);
teng(belgilar("2 ** 3*(1.5-4)"), ["2", "**", "3", "*", "(", "1.5", "-", "4", ")"], "belgilar natijasi");
teng(belgilar("2 $ 3"), null, "Notanish belgi");
teng(belgilar(""), [], "Bo'sh ifoda");
--- solution
function sana(s) {
  const m = s.match(/^(?:(\d\d)\.(\d\d)\.(\d{4})|(\d{4})-(\d\d)-(\d\d))$/);
  if (!m) return null;
  const [yil, oy, kun] = (m[1] ? [m[3], m[2], m[1]] : [m[4], m[5], m[6]]).map(Number);
  const d = new Date(yil, oy - 1, kun);
  return d.getMonth() === oy - 1 && d.getDate() === kun ? { yil, oy, kun } : null;
}

function belgilar(ifoda) {
  const topilgan = ifoda.match(/\d+(?:\.\d+)?|\*\*|[-+*/()]|\S/g) ?? [];
  return topilgan.every(x => /^(?:\d.*|\*\*|[-+*/()])$/.test(x)) ? topilgan : null;
}

console.log(sana("29.12.2026"), sana("2026-02-31"));
console.log(belgilar("2 ** 3*(1.5-4)"));
--- expected
{ yil: 2026, oy: 12, kun: 29 } null
[ '2', '**', '3', '*', '(', '1.5', '-', '4', ')' ]
--- hints
- Ikki ko'rinishni ^(?:...|...)$ ichiga yozing. Qatnashmagan variant guruhlari undefined bo'ladi.
- Sana borligini Date bilan tekshiring: 31-fevral keyingi oyga o'tib ketadi.
- belgilar da ** ni * dan oldin yozing. Oxiriga |\S qo'shsangiz, notanish belgilar ham ko'rinadi.
