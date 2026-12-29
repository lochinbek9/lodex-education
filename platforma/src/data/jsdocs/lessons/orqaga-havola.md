Namuna ichida oldin topilgan guruhga murojaat qilish mumkin: «shu yerda **o'sha matnning o'zi** yana bo'lsin». Bu — orqaga havola.

## Raqam bilan: \1

Matnda iqtibos `"..."` yoki `'...'` bo'lishi mumkin. Birinchi urinish:

```js run
const matn = `U: "It's fine" dedi`;
console.log(matn.match(/['"](.*?)['"]/)[0]); // "It'
```

Ochuvchi `"` edi, yopuvchi sifatida esa `'` olindi. Yopuvchi **o'sha** belgi bo'lishi kerak:

```js run
const matn = `U: "It's fine" dedi`;
console.log(matn.match(/(['"])(.*?)\1/)[2]); // It's fine
```

`\1` — «birinchi guruh nimani topgan bo'lsa, o'sha matn». Namunani emas, **natijani** takrorlaydi: `(\d)\1` ga `22` mos, `23` mos emas.

## Nom bilan: \k<nom>

```js run
const TEG = /<(?<teg>[a-z]+)>(?<ichi>.*?)<\/\k<teg>>/g;
for (const { groups: g } of "<b>qalin</b> <i>og'ma</b></i>".matchAll(TEG)) {
  console.log(g.teg, "→", g.ichi); // i → og'ma</b>
}
```

## Takror so'zlar

Matn yozishda ko'p uchraydigan xato — «va va», «bu bu»:

```js run
const matn = "Bu bu yerda hamma hamma narsa bor";
console.log(matn.match(/\b(\w+)\s+\1\b/gi)); // [ 'Bu bu', 'hamma hamma' ]
console.log(matn.replace(/\b(\w+)\s+\1\b/gi, "$1")); // Bu yerda hamma narsa bor
```

`i` bayrog'i havolaga ham ta'sir qiladi: `Bu` va `bu` bir xil hisoblandi.

## Chalkashmang

- Namunada — `\1`, almashtiriladigan matnda — `$1`.
- Satrda yozilgan namunada (`new RegExp`) `\\1`.
- `(?:...)` guruh raqam olmaydi, unga havola qilib bo'lmaydi.
- Qatnashmagan guruhga havola bo'sh matnga mos keladi.

## Xulosa

- `\1`, `\2` yoki `\k<nom>` — oldin topilgan **matnning** takrori.
- Juft belgilar va takror so'zlarni topish uchun qulay.

--- task
`satrlar(kod)` JavaScript kodidagi `"..."`, `'...'` va `` `...` `` satrlarning **ichini** qaytarsin; yopuvchi belgi ochuvchi bilan bir xil bo'lsin va ekranlangan belgi (`\"`) satrni tugatmasin. `takrorlar(matn)` ketma-ket takrorlangan so'zlarni (istalgan alifbo, katta-kichik harfsiz, ikki yoki undan ko'p marta) bittaga qisqartirsin, birinchi yozilishi qolsin.
--- starter
function satrlar(kod) {

}

function takrorlar(matn) {

}

console.log(satrlar(`f("It's", 'a', \`b\`)`));
console.log(takrorlar("Bu bu yerda ҳамма ҳамма ҳамма bor"));
--- checks
teng(satrlar(`f("It's", 'a', \`b\`)`), ["It's", "a", "b"], "satrlar natijasi");
teng(satrlar(String.raw`x = "u \"zo'r\" dedi" + 'b'`), [String.raw`u \"zo'r\" dedi`, "b"], "Ekranlangan qo'shtirnoq");
teng(satrlar(`a = ""`), [""], "Bo'sh satr");
teng(satrlar("1 + 2"), [], "Satrsiz kod");
teng(takrorlar("Bu bu yerda ҳамма ҳамма ҳамма bor"), "Bu yerda ҳамма bor", "takrorlar natijasi");
teng(takrorlar("bola bolalar, ona-ona"), "bola bolalar, ona-ona", "Takror bo'lmagan matn");
--- solution
function satrlar(kod) {
  return [...kod.matchAll(/(["'`])((?:\\.|(?!\1)[^\\])*)\1/gs)].map(m => m[2]);
}

function takrorlar(matn) {
  return matn.replace(/(?<!\p{L})(\p{L}+)(?:\s+\1)+(?!\p{L})/giu, "$1");
}

console.log(satrlar(`f("It's", 'a', \`b\`)`));
console.log(takrorlar("Bu bu yerda ҳамма ҳамма ҳамма bor"));
--- expected
[ "It's", 'a', 'b' ]
Bu yerda ҳамма bor
--- hints
- Ochuvchi belgini guruhga oling: (["'`]), yopuvchisi \1.
- Satr ichi: yo ekranlangan juftlik \\. , yo ochuvchi belgidan boshqa belgi: (?!\1)[^\\].
- Takror: (\p{L}+)(?:\s+\1)+ va bayroqlar giu. So'z chegarasini \b emas, (?<!\p{L}) va (?!\p{L}) bilan tekshiring.
