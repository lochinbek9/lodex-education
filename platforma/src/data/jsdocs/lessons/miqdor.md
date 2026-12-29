Belgi necha marta takrorlanishini **miqdor belgilari** bildiradi. Ular o'zidan oldingi **bitta** narsaga: belgi, sinf, to'plam yoki guruhga tegishli.

## Aniq son: {n}

```js run
console.log("Yil 2026, kod 12345".match(/\b\d{4}\b/)[0]);  // 2026
console.log("5, 42, 1234".match(/\d{2,4}/g));             // [ '42', '1234' ]
console.log("5, 42, 12345678".match(/\d{3,}/g));          // [ '12345678' ]
```

- `{4}` — aniq 4 ta;
- `{2,4}` — 2 tadan 4 tagacha;
- `{3,}` — kamida 3 ta.

Vergul atrofida bo'shliq qo'ymang: `{2, 4}` oddiy matn bo'lib qoladi.

## Qisqa yozuvlar

| Belgi | Teng | Ma'nosi |
| --- | --- | --- |
| `+` | `{1,}` | Bir yoki undan ko'p |
| `*` | `{0,}` | Nol yoki undan ko'p |
| `?` | `{0,1}` | Bor yoki yo'q |

```js run
console.log("+998 90 123".match(/\d+/g));           // [ '998', '90', '123' ]
console.log("100 10 1".match(/\d0*/g));             // [ '100', '10', '1' ]
console.log("rangi rang".match(/rangi?/g));         // [ 'rangi', 'rang' ]
```

## * va bo'sh moslik

`*` nol marta ham rozi, shuning uchun hech narsa topilmagan joyda ham «topadi»:

```js run
console.log("ab".match(/\d*/g)); // [ '', '', '' ]
console.log(/^\d*$/.test(""));   // true
```

Tekshiruvda «bo'sh ham bo'laveradi» degani shu. Majburiy bo'lsa `+` yozing.

## Amaliy namunalar

```js run
const son = /-?\d+(\.\d+)?/g;   // 5, -3.14
console.log("t = -3.14, x = 5".match(son)); // [ '-3.14', '5' ]

const teg = /<\/?[a-z][a-z0-9]*>/gi; // <h1>, </p>
console.log("<h1>Salom</h1>".match(teg)); // [ '<h1>', '</h1>' ]
```

Ikkinchi namuna sodda `/<\w+>/` dan uzun, lekin aniqroq. Regexda har doim shu muvozanat bor: aniqroq namuna qiyinroq o'qiladi. Bir martalik qidiruvga soddasi yetadi, foydalanuvchi ma'lumotini tekshirishga aniqrog'i kerak.

## Nimaga tegishli?

`/ab+/` — bitta `a` va bir necha `b`. Ikkalasi takrorlansin desangiz, guruh kerak: `/(ab)+/`.

```js run
console.log("ababab abbb".match(/ab+/g));      // [ 'ab', 'ab', 'ab', 'abbb' ]
console.log("ababab abbb".match(/(?:ab)+/g));  // [ 'ababab', 'ab' ]
```

## Xulosa

- `{n}`, `{n,m}`, `{n,}`, `+`, `*`, `?`.
- Miqdor faqat o'zidan oldingi bitta narsaga ta'sir qiladi.
- `*` bo'sh matnga ham mos.

--- task
`sonlar(matn)` matndagi hamma sonlarni (manfiy va kasr ham) `number` massivi qilib qaytarsin: `"-1.5 va 20, .5"` → `[-1.5, 20, 0.5]`. `siqish(matn)` ikki va undan ko'p bo'shliqni bittaga, uch va undan ko'p nuqtani `…` ga, takrorlangan `!` yoki `?` larni bitta belgiga aylantirsin.
--- starter
function sonlar(matn) {

}

function siqish(matn) {

}

console.log(sonlar("-1.5 va 20, .5"));
console.log(siqish("Voy....   Rostdanmi???  Zo'r!!"));
--- checks
teng(sonlar("-1.5 va 20, .5"), [-1.5, 20, 0.5], "sonlar natijasi");
teng(sonlar("narx 1200.75 so'm. Jami 3."), [1200.75, 3], "Gap oxiridagi nuqta songa kirmasin");
teng(sonlar("yo'q"), [], "Son bo'lmaganda");
teng(siqish("Voy....   Rostdanmi???  Zo'r!!"), "Voy… Rostdanmi? Zo'r!", "siqish natijasi");
teng(siqish("a..b! c?"), "a..b! c?", "O'zgarmaydigan matn");
teng(siqish("Nima?!"), "Nima?!", "Har xil belgilar yonma-yon");
--- solution
function sonlar(matn) {
  return (matn.match(/-?\d*\.?\d+/g) ?? []).map(Number);
}

function siqish(matn) {
  return matn
    .replace(/ {2,}/g, " ")
    .replace(/\.{3,}/g, "…")
    .replace(/!+/g, "!")
    .replace(/\?+/g, "?");
}

console.log(sonlar("-1.5 va 20, .5"));
console.log(siqish("Voy....   Rostdanmi???  Zo'r!!"));
--- expected
[ -1.5, 20, 0.5 ]
Voy… Rostdanmi? Zo'r!
--- hints
- -?\d*\.?\d+ — ixtiyoriy minus, ixtiyoriy butun qism, ixtiyoriy nuqta va kamida bitta raqam.
- Son raqam bilan tugashi shart, shunda gap oxiridagi nuqta kirmaydi.
- {2,} — ikki va undan ko'p, {3,} — uch va undan ko'p.
