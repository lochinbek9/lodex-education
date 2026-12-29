Miqdor belgilari sukut bo'yicha **ochko'z**: iloji boricha ko'p belgi oladi. Qo'shtirnoq yoki teg ichini ajratishda bu kutilmagan natija beradi.

## Muammo

```js run
const matn = `u "olma" va "anor" oldi`;
console.log(matn.match(/".+"/g)); // [ '"olma" va "anor"' ]
```

Ikki so'z kutgan edik, bittasi chiqdi. Dvigatel shunday ishlaydi:

1. `"` ni topadi.
2. `.+` matn **oxirigacha** hamma narsani oladi.
3. Endi yopuvchi `"` kerak, lekin matn tugagan. Bir belgidan **orqaga qaytadi** va har safar `"` ni sinaydi.
4. Orqadan birinchi uchragan `"` — `anor` dan keyingisi.

## Dangasa rejim

Miqdordan keyin `?` qo'yilsa, u iloji boricha **kam** oladi: `+?`, `*?`, `??`, `{2,5}?`:

```js run
const matn = `u "olma" va "anor" oldi`;
console.log(matn.match(/".+?"/g)); // [ '"olma"', '"anor"' ]
```

Endi `.+?` bitta belgi olib, har qadamda «keyingisi `"` emasmi?» deb so'raydi.

Dangasalik faqat o'sha miqdorga tegishli, qolganlari ochko'zligicha qoladi:

```js run
console.log("123 456".match(/\d+ \d+?/)[0]); // 123 4
```

Ikkinchi `\d+?` bitta raqam bilan qanoatlandi: undan keyin hech narsa talab qilinmagan.

## Uchinchi yo'l: inkor to'plam

```js run
const matn = `u "olma" va "anor" oldi`;
console.log(matn.match(/"[^"]+"/g)); // [ '"olma"', '"anor"' ]
```

«Qo'shtirnoq, keyin qo'shtirnoq **bo'lmagan** belgilar, keyin qo'shtirnoq». Bu ko'pincha dangasa variantdan ham yaxshi. Farqi shu yerda ko'rinadi:

```js run
const html = `<a href="1" class="x"> <p style="y" class="doc">`;
console.log(html.match(/<a .*?class="doc"/g).length); // 1 — a tegidan chiqib, p ga o'tib ketdi
console.log(html.match(/<a [^>]*class="doc"/g));      // null
```

Dangasa qidiruv ham kerak bo'lsa **cho'ziladi**: `class="doc"` ni topguncha teg chegarasidan o'tib ketaveradi. `[^>]*` esa chegaradan chiqa olmaydi.

## Qaysi biri?

- Yopuvchi belgi bitta — inkor to'plam: `"[^"]*"`, `\([^)]*\)`.
- Yopuvchi belgi bir necha harfli (`*/`, `-->`) — dangasa: `/\/\*[\s\S]*?\*\//`.
- Oxirgi uchrashi kerak bo'lsa — ochko'z: `/.*\//` yo'ldagi oxirgi `/` gacha oladi.

## Xulosa

- Ochko'z — ko'pini oladi, keyin qaytadi.
- `?` qo'shilsa — kamini oladi, keyin cho'ziladi.
- Imkon bo'lsa inkor to'plam ishlating.

--- task
`izohlar(kod)` koddagi hamma `/* ... */` izohlarning **ichini** (chetidagi bo'shliqlarsiz, ko'p qatorli bo'lishi mumkin) massiv qilib qaytarsin. `tegsiz(html)` `<...>` teglarni olib tashlasin; atribut qiymati ichidagi `>` tegni tugatmasin (`<a title="a > b">`). `papka(yol)` yo'lning oxirgi `/` gacha bo'lgan qismini qaytarsin, `/` bo'lmasa bo'sh satr.
--- starter
function izohlar(kod) {

}

function tegsiz(html) {

}

function papka(yol) {

}

console.log(izohlar("a(); /* bir */ b(); /* ikki\nqator */"));
console.log(tegsiz(`<a title="a > b">Havola</a> <b>matn</b>`));
console.log(papka("rasm/2026/a.png"));
--- checks
teng(izohlar("a(); /* bir */ b(); /* ikki\nqator */"), ["bir", "ikki\nqator"], "izohlar natijasi");
teng(izohlar("/**/ a /* * / */"), ["", "* /"], "Bo'sh izoh va ichida yulduzchali izoh");
teng(izohlar("a * b / c"), [], "Izohsiz kod");
teng(tegsiz(`<a title="a > b">Havola</a> <b>matn</b>`), "Havola matn", "tegsiz natijasi");
teng(tegsiz("<img\n src='x>y'>a<br/>b"), "ab", "Bir qo'shtirnoq va yangi qator");
teng(tegsiz("a < b"), "a < b", "Tegga o'xshamagan <");
teng(papka("rasm/2026/a.png"), "rasm/2026/", "papka natijasi");
teng(papka("a.png"), "", 'papka("a.png")');
--- solution
function izohlar(kod) {
  return [...kod.matchAll(/\/\*([\s\S]*?)\*\//g)].map(m => m[1].trim());
}

function tegsiz(html) {
  return html.replace(/<\/?[a-z](?:"[^"]*"|'[^']*'|[^'">])*>/gi, "");
}

function papka(yol) {
  return yol.match(/^.*\//)?.[0] ?? "";
}

console.log(izohlar("a(); /* bir */ b(); /* ikki\nqator */"));
console.log(tegsiz(`<a title="a > b">Havola</a> <b>matn</b>`));
console.log(papka("rasm/2026/a.png"));
--- expected
[ 'bir', 'ikki\nqator' ]
Havola matn
rasm/2026/
--- hints
- Yopuvchisi ikki belgili (*/) bo'lgani uchun dangasa [\s\S]*? kerak. Nuqta yangi qatorni olmaydi.
- Teg ichi: yo qo'shtirnoqli butun qiymat, yo qo'shtirnoq va > dan boshqa belgi: (?:"[^"]*"|'[^']*'|[^'">])*
- Oxirgi / gacha olish uchun ochko'z .* mos.
