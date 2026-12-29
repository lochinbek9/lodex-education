Fayl yoki tarmoqdan kelgan baytlar matn bo'lsa, ularni satrga aylantirish kerak. Baytdan matnga — `TextDecoder`, matndan baytga — `TextEncoder`.

## Baytdan matnga

```js run
const baytlar = new Uint8Array([83, 97, 108, 111, 109]);
console.log(new TextDecoder().decode(baytlar)); // Salom
```

`new TextDecoder(kodlash, sozlamalar)`:

- **kodlash** — sukut bo'yicha `utf-8`. `windows-1251`, `utf-16le` va boshqalar ham bor;
- `fatal: true` — buzuq bayt uchrasa xato beradi. Sukut bo'yicha `�` belgisi qo'yiladi;
- `ignoreBOM: true` — boshidagi maxsus belgini olib tashlamaydi, kamdan-kam kerak.

Eski ruscha yoki kirill yozuvli fayllar ko'pincha `windows-1251` da:

```js run
const eski = new Uint8Array([210, 238, 248, 234, 229, 237, 242]);
console.log(new TextDecoder("windows-1251").decode(eski)); // Тошкент
console.log(new TextDecoder().decode(eski).includes("�")); // true
```

Ekranda `�` yoki `Ð¢Ð¾` kabi yozuvlar ko'rsangiz, sabab deyarli doim noto'g'ri kodlash.

## Matndan baytga

```js run
const enc = new TextEncoder(); // faqat utf-8
console.log(enc.encode("Oʻ")); // Uint8Array(3) [ 79, 202, 187 ]
console.log("Oʻzbek".length, enc.encode("Oʻzbek").length); // 6 7
```

UTF-8 da lotin harflari 1, kirill 2, emoji 4 bayt. Demak `length` — hajm **emas**. Serverda «ko'pi bilan 1000 bayt» cheklovi bo'lsa, baytlarni sanang.

`enc.encodeInto(matn, massiv)` tayyor massivga yozadi va `{ read, written }` qaytaradi.

## Bo'laklab kelganda

Matn tarmoqdan qismlarga bo'linib keladi va chegara belgining **o'rtasiga** to'g'ri kelishi mumkin. Har bo'lakni alohida o'qish buzadi:

```js run
const hammasi = new TextEncoder().encode("қиш");
const b1 = hammasi.slice(0, 3), b2 = hammasi.slice(3); // «и» ikkiga bo'lindi

const oddiy = new TextDecoder().decode(b1) + new TextDecoder().decode(b2);
console.log(oddiy === "қиш"); // false

const dec = new TextDecoder();
console.log(dec.decode(b1, { stream: true }) + dec.decode(b2)); // қиш
```

`stream: true` — «davomi bor»: tugallanmagan baytlar keyingi chaqiruvgacha saqlanadi. **Bitta** dekoder ishlatiladi, oxirgi chaqiruv `stream` siz.

## Qismini o'qish

Buferning bir bo'lagi kerak bo'lsa, `subarray` nusxa olmasdan beradi:

```js run
const b = new Uint8Array([0, 0, 83, 97, 0]);
console.log(new TextDecoder().decode(b.subarray(2, 4))); // Sa
```

## Xulosa

- `TextDecoder` — baytdan matnga, `TextEncoder` — matndan UTF-8 baytlarga.
- Satr uzunligi va bayt hajmi boshqa-boshqa.
- Bo'laklangan matnda bitta dekoder va `stream: true`.

--- task
`qisqart(matn, chegara)` matnni UTF-8 da `chegara` **baytdan** oshmaydigan qilib kessin; belgi (emoji ham) yarmidan bo'linmasin. `qatorlar()` — bo'laklab kelgan baytlardan qatorlar yig'adigan obyekt qaytarsin: `qosh(baytlar)` shu paytgacha **tugagan** yangi qatorlar massivini (`\n` siz) beradi, `tugat()` qolgan matnni (bo'sh bo'lsa ham) satr qilib qaytaradi.
--- starter
function qisqart(matn, chegara) {

}

function qatorlar() {

}

console.log(qisqart("Салом😀", 11));
const q = qatorlar();
const b = new TextEncoder().encode("қор\nёмғир\nшамол");
console.log(q?.qosh(b.slice(0, 9)), q?.qosh(b.slice(9)), q?.tugat());
--- checks
for (const [m, n, j] of [["Салом😀", 11, "Салом"], ["Салом😀", 14, "Салом😀"], ["Салом", 5, "Са"], ["abc", 10, "abc"], ["abc", 2, "ab"], ["😀", 3, ""], ["", 5, ""]]) teng(qisqart(m, n), j, `qisqart(${JSON.stringify(m)}, ${n})`);
const baytlar = new TextEncoder().encode("қор\nёмғир\n\nшамол");
for (const qadam of [1, 3, 100]) {
  const q = qatorlar(), r = [];
  for (let i = 0; i < baytlar.length; i += qadam) r.push(...q.qosh(baytlar.slice(i, i + qadam)));
  teng([r, q.tugat()], [["қор", "ёмғир", ""], "шамол"], `${qadam} baytdan bo'lib berilganda [qatorlar, qoldiq]`);
}
const q1 = qatorlar(); teng([q1.qosh(new TextEncoder().encode("a\n")), q1.tugat()], [["a"], ""], "Yangi qator bilan tugagan matn");
--- solution
function qisqart(matn, chegara) {
  const enc = new TextEncoder();
  let hajm = 0, natija = "";
  for (const belgi of matn) {
    hajm += enc.encode(belgi).length;
    if (hajm > chegara) break;
    natija += belgi;
  }
  return natija;
}

function qatorlar() {
  const dec = new TextDecoder();
  let qoldiq = "";
  return {
    qosh(baytlar) {
      const qismlar = (qoldiq + dec.decode(baytlar, { stream: true })).split("\n");
      qoldiq = qismlar.pop();
      return qismlar;
    },
    tugat() {
      return qoldiq + dec.decode();
    },
  };
}

console.log(qisqart("Салом😀", 11));
const q = qatorlar();
const b = new TextEncoder().encode("қор\nёмғир\nшамол");
console.log(q?.qosh(b.slice(0, 9)), q?.qosh(b.slice(9)), q?.tugat());
--- expected
Салом
[ 'қор' ] [ 'ёмғир' ] шамол
--- hints
- for...of satrni to'liq belgilar bo'yicha aylanadi, emoji bo'linmaydi. Har belgining bayt hajmini qo'shib boring.
- qatorlar ichida bitta TextDecoder saqlang va { stream: true } bilan o'qing.
- split("\n") ning oxirgi bo'lagi — tugamagan qator: uni pop() bilan olib, keyingi safarga qoldiring.
