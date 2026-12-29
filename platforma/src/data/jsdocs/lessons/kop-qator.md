Jurnal, CSV yoki sozlama fayllari ko'p qatorli. `m` (multiline) bayrog'i bilan `^` va `$` butun matnning emas, **har qatorning** boshi va oxiriga mos keladi.

## Farqi

```js run
const royxat = `1-o'rin: Aziza
2-o'rin: Bobur
3-o'rin: Dilnoza`;

console.log(royxat.match(/^\d/g));  // [ '1' ]
console.log(royxat.match(/^\d/gm)); // [ '1', '2', '3' ]
console.log(royxat.match(/\w+$/gm)); // [ 'Aziza', 'Bobur', 'Dilnoza' ]
```

`m` ning `g` bilan ishi yo'q: `g` — hammasini top, `m` — langarlar qatorlarda ishlasin. Odatda ikkalasi birga kerak.

## \n o'rniga $

`/\d\n/g` ham «qator oxiridagi raqam»ni topadi, lekin ikki farqi bor: yangi qator belgisi natijaga **kirib** qoladi va oxirgi qator tushib qoladi, chunki undan keyin `\n` yo'q:

```js run
const matn = "a1\nb2\nc3";
console.log(matn.match(/\d$/gm));  // [ '1', '2', '3' ]
console.log(matn.match(/\d\n/g).length); // 2
```

## Windows qatorlari

Windows'da yaratilgan fayllarda qator `\r\n` bilan tugaydi. `$` `\n` dan oldin ham, `\r` dan oldin ham mos keladi, shuning uchun `/\w+$/gm` to'g'ri ishlaydi. Lekin `.+` `\r` ni ham **olmaydi**: nuqta uni ham yangi qator belgisi deb biladi. Xatolar ko'proq `split("\n")` da bo'ladi, unda satr oxirida ko'rinmas `\r` qoladi. Ishonchlisi — `split(/\r?\n/)`:

```js run
console.log("a\r\nb".split("\n").map(s => s.length)); // [ 2, 1 ]
console.log("a\r\nb".split(/\r?\n/));                 // [ 'a', 'b' ]
```

## Har qatorga ishlov berish

```js run
const kod = "a = 1\nb = 2";
console.log(kod.replace(/^/gm, "  "));
//   a = 1
//   b = 2
console.log("x \ny\t\nz".replace(/[ \t]+$/gm, "") === "x\ny\nz"); // true
```

Ikkinchisida ataylab `\s` emas, `[ \t]`: `\s+$` yangi qatorlarning o'zini ham yeb, bo'sh qatorlarni yo'q qilib yuborardi.

## Diqqat: m va tekshirish

To'liq tekshiruvda `m` qo'ymang. `/^\d+$/m` namunasi `"123\nyovuz kod"` satrini **o'tkazadi**, chunki birinchi qator mos.

## Xulosa

- `m` — `^` va `$` har qator uchun.
- `\n` ni yozish o'rniga `$` ishlating.
- Qiymatni tekshirishda `m` xavfli.

--- task
`oqi(matn)` sozlama faylini obyektga aylantirsin. Har qator `kalit = qiymat`; kalit — qator boshidan harf, raqam, `_` yoki nuqta. `#` bilan boshlangan (oldida bo'shliq bo'lishi mumkin) va bo'sh qatorlar e'tiborsiz. Qiymat chetidagi bo'shliqlarsiz satr; ichida `=` bo'lishi mumkin. Windows qatorlari ham ishlasin. `izohsiz(matn)` esa izoh qatorlarini (yangi qatori bilan) olib tashlagan matnni qaytarsin.
--- starter
const fayl = `# Sayt sozlamalari
nom = Lodex Education
port=8080
  # vaqtincha
server.url = https://lodex.uz/?a=1
`;

function oqi(matn) {

}

function izohsiz(matn) {

}

console.log(oqi(fayl));
console.log(izohsiz(fayl)?.trimEnd());
--- checks
teng(oqi(fayl), { nom: "Lodex Education", port: "8080", "server.url": "https://lodex.uz/?a=1" }, "oqi(fayl)");
teng(oqi("a = 1\r\n\r\nb =  2  \r\n"), { a: "1", b: "2" }, "Windows qatorlari bilan");
teng(oqi("# x = 1\nbo'sh"), {}, "Izoh va noto'g'ri qator");
teng(izohsiz("# a\nx=1\n  # b\ny=2 # izoh emas\n"), "x=1\ny=2 # izoh emas\n", "izohsiz natijasi");
teng(izohsiz("x=1\n\ny=2"), "x=1\n\ny=2", "Bo'sh qator qolsin");
--- solution
const fayl = `# Sayt sozlamalari
nom = Lodex Education
port=8080
  # vaqtincha
server.url = https://lodex.uz/?a=1
`;

function oqi(matn) {
  const natija = {};
  for (const [, kalit, qiymat] of matn.matchAll(/^([\w.]+)[ \t]*=(.*)$/gm)) {
    natija[kalit] = qiymat.trim();
  }
  return natija;
}

function izohsiz(matn) {
  return matn.replace(/^[ \t]*#.*(\r?\n|$)/gm, "");
}

console.log(oqi(fayl));
console.log(izohsiz(fayl)?.trimEnd());
--- expected
{
  nom: 'Lodex Education',
  port: '8080',
  'server.url': 'https://lodex.uz/?a=1'
}
nom = Lodex Education
port=8080
server.url = https://lodex.uz/?a=1

--- hints
- matchAll qavsdagi guruhlarni ham beradi: [, kalit, qiymat] deb oching.
- Kalit: ^([\w.]+), keyin bo'shliqlar, =, qolgani (.*)$. Bayroqlar gm.
- izohsiz da \s* emas, [ \t]* ishlating: \s oldingi bo'sh qatorni ham yeb yuboradi.
