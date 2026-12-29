Kodni, formulani yoki maxsus formatni o'qiydigan dastur matn bo'ylab yuradi va har joyda so'raydi: «**aynan shu yerda** nima turibdi?». Oddiy qidiruv buni bilmaydi: u topmasa, oldinga ketaveradi. `y` (sticky) bayrog'i aynan shuning uchun.

## lastIndex

`g` yoki `y` bayrog'i bor namunada `lastIndex` xossasi — qidiruv boshlanadigan joy. `exec` va `test` uni o'zi yangilaydi:

```js run
const matn = "let ism = 1";
const soz = /\w+/g;
soz.lastIndex = 3;
const m = soz.exec(matn);
console.log(m[0], m.index, soz.lastIndex); // ism 4 7
```

3-o'rinda bo'shliq turibdi, `g` esa oldinga o'tib, 4-o'rindagini topdi.

## y: faqat shu joyda

```js run
const matn = "let ism = 1";
const soz = /\w+/y;
soz.lastIndex = 3;
console.log(soz.exec(matn), soz.lastIndex); // null 0
soz.lastIndex = 4;
console.log(soz.exec(matn)[0]); // ism
```

Ikki foydasi bor: javob aniq va **tez**. Uzun matnda `g` keyingi moslikni qidirib oxirigacha borishi mumkin, `y` esa bitta joyni tekshirib to'xtaydi.

Topilmasa `lastIndex` nolga qaytadi. Shuning uchun joyni alohida o'zgaruvchida saqlash ishonchli.

## Leksik tahlilchi

Matnni ma'noli bo'laklarga (token) ajratadigan dastur `y` ning asosiy qo'llanishi:

```js run
const TURLAR = {
  son: /\d+/y,
  nom: /[a-z]\w*/iy,
  belgi: /[=+*-]/y,
  bosh: /\s+/y,
};

function ajrat(matn) {
  const natija = [];
  let joy = 0;
  while (joy < matn.length) {
    let topildi = false;
    for (const [tur, namuna] of Object.entries(TURLAR)) {
      namuna.lastIndex = joy;
      const m = namuna.exec(matn);
      if (!m) continue;
      if (tur !== "bosh") natija.push(`${tur}:${m[0]}`);
      joy = namuna.lastIndex;
      topildi = true;
      break;
    }
    if (!topildi) throw new SyntaxError(`${joy}-o'rinda notanish belgi: ${matn[joy]}`);
  }
  return natija;
}

console.log(ajrat("x = 10 + y2").join(" ")); // nom:x belgi:= son:10 belgi:+ nom:y2
```

Prettier, ESLint va kodni bo'yaydigan kutubxonalar ham shu g'oyada qurilgan.

## g bilan tuzoq

`lastIndex` `test` da ham o'zgaradi. Bitta `g` namunani turli satrlarda ishlatsangiz, natija almashinib chiqadi:

```js run
const bormi = /salom/g;
console.log(bormi.test("salom"), bormi.test("salom")); // true false
```

Ikkinchi `test` 5-o'rindan boshladi. `test` uchun `g` qo'ymang.

## Xulosa

- `y` — aynan `lastIndex` da mos kelishi shart.
- `g` — `lastIndex` dan boshlab oldinga qidiradi.
- `test` va `g` ni birga ishlatmang.

--- task
`tokenlar(kod)` ni yozing: `{ tur, matn, joy }` obyektlari massivi qaytsin. Turlar: `kalit` (`let`, `const`, `if`), `nom`, `son` (kasr ham), `satr` (`"..."`, qo'shtirnoqlari bilan), `belgi` (`===`, `==`, `=>`, `=`, `+`, `-`, `*`, `/`, `(`, `)`, `;`). `letter` kabi nom `let` deb olinmasin. Bo'shliqlar tashlansin. Notanish belgida `SyntaxError` (`Notanish belgi: @ (6)`: belgi va o'rni) tashlansin.
--- starter
function tokenlar(kod) {

}

for (const t of tokenlar('let x2 = 1.5;') ?? []) console.log(t.joy, t.tur, t.matn);
--- checks
const qisqa = k => tokenlar(k).map(t => `${t.tur}:${t.matn}`);
teng(tokenlar("let a"), [{ tur: "kalit", matn: "let", joy: 0 }, { tur: "nom", matn: "a", joy: 4 }], 'tokenlar("let a")');
teng(qisqa('let x2 = 1.5;'), ["kalit:let", "nom:x2", "belgi:=", "son:1.5", "belgi:;"], "let x2 = 1.5;");
teng(qisqa("letter if iff"), ["nom:letter", "kalit:if", "nom:iff"], "Kalit so'zga o'xshash nomlar");
teng(qisqa("a===b=>c==d"), ["nom:a", "belgi:===", "nom:b", "belgi:=>", "nom:c", "belgi:==", "nom:d"], "Ko'p belgili amallar");
teng(qisqa('"let 5" + ""'), ['satr:"let 5"', "belgi:+", 'satr:""'], "Satrlar");
teng(tokenlar("  "), [], "Faqat bo'shliq");
let xato; try { tokenlar("let a @ 1"); } catch (e) { xato = e; }
teng([xato?.name, xato?.message], ["SyntaxError", "Notanish belgi: @ (6)"], "Notanish belgi xatosi");
--- solution
function tokenlar(kod) {
  const QOIDALAR = [
    ["bosh", /\s+/y],
    ["kalit", /(?:let|const|if)\b/y],
    ["nom", /[a-z_$][\w$]*/iy],
    ["son", /\d+(?:\.\d+)?/y],
    ["satr", /"[^"]*"/y],
    ["belgi", /===|==|=>|[-=+*/();]/y],
  ];
  const natija = [];
  let joy = 0;

  while (joy < kod.length) {
    let topildi = null;
    for (const [tur, namuna] of QOIDALAR) {
      namuna.lastIndex = joy;
      const matn = namuna.exec(kod)?.[0];
      if (matn) {
        topildi = { tur, matn, joy };
        break;
      }
    }
    if (!topildi) throw new SyntaxError(`Notanish belgi: ${kod[joy]} (${joy})`);
    if (topildi.tur !== "bosh") natija.push(topildi);
    joy += topildi.matn.length;
  }
  return natija;
}

for (const t of tokenlar('let x2 = 1.5;') ?? []) console.log(t.joy, t.tur, t.matn);
--- expected
0 kalit let
4 nom x2
7 belgi =
9 son 1.5
12 belgi ;
--- hints
- Har tur uchun y bayroqli namuna yozing va har qadamda lastIndex = joy deb qo'yib, birinchi mosini oling.
- Kalit so'zlar namunasi \b bilan tugasin va nom dan oldin tursin.
- Belgilarda uzunlari oldin: ===, ==, =>, keyin bittaliklar.
