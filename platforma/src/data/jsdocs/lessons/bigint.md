Oddiy son (`Number`) 2⁵³ − 1 dan katta butun sonlarni aniq saqlay olmaydi. **BigInt** — istalgan uzunlikdagi butun sonlar uchun alohida tur.

## Muammo

```js run
console.log(9007199254740991 + 2); // 9007199254740992 — 993 bo'lishi kerak edi
console.log(9007199254740991n + 2n); // 9007199254740993n
console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991
```

Bunday sonlar bazadagi 64 bitli ID, bank yozuvlari, kriptografiya va nanosekundli vaqtda uchraydi.

## Yaratish

```js run
console.log(123n, BigInt("90071992547409931234"), BigInt(10)); // 123n 90071992547409931234n 10n
console.log(typeof 5n); // bigint
try { BigInt(1.5); } catch (e) { console.log(e.name); } // RangeError
```

Katta sonni **satrdan** yasang: `BigInt(9007199254740993)` da son qavsga tushguncha allaqachon yaxlitlangan bo'ladi.

## Amallar

```js run
console.log(7n / 2n, -7n / 2n, 7n % 2n); // 3n -3n 1n
console.log(2n ** 100n); // 1267650600228229401496703205376n
```

Bo'lish kasr qismini tashlaydi, chunki BigInt faqat butun.

**Aralashtirib bo'lmaydi.** Oddiy son bilan bitta amalda xato chiqadi, birini aylantirish kerak:

```js run error
console.log(1n + 2);
```

```js run
const n = 5n, x = 2;
console.log(n + BigInt(x), Number(n) + x); // 7n 7
```

`Number(n)` katta qiymatda aniqlikni jimgina yo'qotadi, `BigInt(x)` esa kasrda xato beradi. Qaysi tomonga aylantirishni shunga qarab tanlang.

Unar `+5n` ham ishlamaydi, `Number(5n)` yozing. `Math` funksiyalari BigInt qabul qilmaydi.

## Taqqoslash

`<`, `>` va `==` aralash ishlaydi, `===` esa tur har xil bo'lgani uchun yolg'on:

```js run
console.log(2n > 1, 1n == 1, 1n === 1); // true true false
console.log([3n, 1, 2n].sort((a, b) => (a < b ? -1 : 1))); // [ 1, 2n, 3n ]
console.log(0n ? "rost" : "yolg'on"); // yolg'on
```

`sort((a, b) => a - b)` BigInt bilan ishlamaydi: taqqoslovchi oddiy son qaytarishi kerak.

## JSON

`JSON.stringify` BigInt'da xato beradi. Odatda satr qilib yuboriladi:

```js run
const hisob = { id: 9007199254740993n, summa: 100 };
const json = JSON.stringify(hisob, (k, q) => (typeof q === "bigint" ? q.toString() : q));
console.log(json); // {"id":"9007199254740993","summa":100}
```

Teskari yo'nalishda ehtiyot bo'ling: server katta ID ni son qilib yuborsa, `JSON.parse` uni buzib o'qiydi. Yechim — serverdan satr qilib so'rash.

## Qachon ishlatmaslik kerak

- Pul. Tiyin yoki kopeykani butun `Number` da saqlash trillionlargacha yetadi. BigInt juda katta summalar uchun.
- Kasrli hisob: BigInt'da kasr yo'q.
- Oddiy sanoq: `Number` tezroq.

`BigInt.asIntN(64, x)` va `BigInt.asUintN(64, x)` sonni 64 bitga sig'diradi, boshqa tillar bilan ma'lumot almashganda kerak.

## Xulosa

- `n` qo'shimchasi yoki `BigInt("...")`.
- Faqat butun, `Number` bilan aralashmaydi, bo'lish kasrni tashlaydi.
- JSON'da satr qilib yuboring.

--- task
`bolYaxlit(a, b, xona)` — ikki BigInt bo'linmasini **satr** qilib qaytarsin: verguldan keyin aynan `xona` ta raqam, matematik yaxlitlash bilan (yarmi noldan uzoqlashadi). Manfiy sonlar ham ishlasin, natija nolga teng bo'lsa, minus qo'yilmasin. `Number` ga aylantirmang.
--- starter
function bolYaxlit(a, b, xona) {
  return (Number(a) / Number(b)).toFixed(xona);
}

console.log(bolYaxlit(10n, 3n, 4));
--- checks
teng(bolYaxlit(10n, 3n, 4), "3.3333", "bolYaxlit(10n, 3n, 4)");
teng(bolYaxlit(2n, 3n, 2), "0.67", "bolYaxlit(2n, 3n, 2)");
teng(bolYaxlit(1n, 8n, 2), "0.13", "bolYaxlit(1n, 8n, 2)");
teng(bolYaxlit(-1n, 8n, 2), "-0.13", "bolYaxlit(-1n, 8n, 2)");
teng(bolYaxlit(7n, 2n, 0), "4", "bolYaxlit(7n, 2n, 0)");
teng(bolYaxlit(-1n, 1000n, 2), "0.00", "bolYaxlit(-1n, 1000n, 2)");
teng(bolYaxlit(90071992547409931234n, 7n, 3), "12867427506772847319.143", "Katta son");
teng(bolYaxlit(5n, -2n, 1), "-2.5", "bolYaxlit(5n, -2n, 1)");
tekshir(!/Number\s*\(|parseFloat|parseInt/.test(kod), "Number ga aylantirmang");
--- solution
function bolYaxlit(a, b, xona) {
  const manfiy = (a < 0n) !== (b < 0n);
  const A = a < 0n ? -a : a;
  const B = b < 0n ? -b : b;

  const karra = 10n ** BigInt(xona);
  const q = (A * karra * 2n + B) / (B * 2n);

  const raqamlar = q.toString().padStart(xona + 1, "0");
  const butun = raqamlar.slice(0, raqamlar.length - xona);
  const kasr = raqamlar.slice(raqamlar.length - xona);
  return (manfiy && q !== 0n ? "-" : "") + butun + (xona ? `.${kasr}` : "");
}

console.log(bolYaxlit(10n, 3n, 4));
--- expected
3.3333
--- hints
- Suratni 10n ** BigInt(xona) ga ko'paytirib bo'ling: natija verguldan keyingi raqamlar bilan birga butun son bo'ladi.
- Yaxlitlash: (2A + B) / (2B), musbat sonlarda. Ishorani alohida saqlang.
- Vergul o'rni uchun padStart(xona + 1, "0") va slice.
