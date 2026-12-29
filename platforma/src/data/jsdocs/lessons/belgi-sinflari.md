Aniq harf emas, «istalgan raqam» yoki «istalgan bo'shliq» kerak bo'lganda **belgi sinflari** ishlatiladi.

## Asosiy sinflar

| Sinf | Nimaga mos | Aksi |
| --- | --- | --- |
| `\d` | Raqam: 0–9 | `\D` |
| `\s` | Bo'shliq, tab, yangi qator | `\S` |
| `\w` | Lotin harfi, raqam yoki `_` | `\W` |
| `.` | Yangi qatordan boshqa har qanday belgi | |

```js run
const tel = "+998 (90) 123-45-67";
console.log(tel.match(/\d/g).join("")); // 998901234567
console.log(tel.replace(/\D/g, ""));    // 998901234567
```

Ikkalasi bir ish: birinchisi raqamlarni yig'adi, ikkinchisi raqam **bo'lmaganini** o'chiradi. Ikkinchisi qisqaroq.

Sinflar oddiy belgilar bilan aralashadi:

```js run
console.log("CSS3 va HTML5".match(/\w\w\w\d/)[0]); // CSS3
console.log("soat 14:05 da".match(/\d\d:\d\d/)[0]); // 14:05
```

## \w va o'zbek yozuvi

`\w` faqat `a-z`, `A-Z`, `0-9` va `_`. Tutuq belgisi ham, kirill harfi ham unga **kirmaydi**:

```js run
console.log("o'quvchi".match(/\w+/g)); // [ 'o', 'quvchi' ]
console.log("мактаб".match(/\w/g));    // null
```

`+` — «bir yoki undan ko'p», uni «Miqdor belgilari» mavzusida ko'ramiz. Butun so'zni olish yo'li keyingi mavzuda.

## Nuqta

Nuqta istalgan **bitta** belgiga mos, lekin belgi bo'lishi shart:

```js run
console.log(/ES.6/.test("ES-6"), /ES.6/.test("ES6")); // true false
```

Yangi qatorni nuqta olmaydi. Kerak bo'lsa `s` bayrog'i:

```js run
console.log(/a.b/.test("a\nb"), /a.b/s.test("a\nb")); // false true
```

Eski kodda shu maqsadda `[\s\S]` uchraydi: «bo'shliq yoki bo'shliq emas», ya'ni hammasi.

## Bo'shliq ham belgi

Namunadagi bo'shliq tasodifiy emas: `/\d - \d/` ga `1-5` **mos kelmaydi**. Bo'shliq bo'lishi ham, bo'lmasligi ham mumkin bo'lsa, `\s*` yoziladi.

```js run
console.log(/\d - \d/.test("1-5"), /\d\s*-\s*\d/.test("1-5")); // false true
```

`\s` ga uzilmas bo'shliq (`\u00A0`) ham kiradi. Word yoki saytdan ko'chirilgan sonlarda u ko'p uchraydi va `Number("1 000")` ni buzadi: `replace(/\s/g, "")` ikkalasini ham tozalaydi.

## Xulosa

- `\d`, `\s`, `\w` va akslari `\D`, `\S`, `\W`.
- `\w` o'zbekcha tutuq belgisi va kirillni bilmaydi.
- Nuqta — yangi qatordan boshqa bitta belgi, `s` bilan hammasi.

--- task
`songa(matn)` narx yozuvidan son ajratsin: `"1 250 000 so'm"` → `1250000`, `"-15 000"` → `-15000` (minus faqat **birinchi raqamdan oldin** bevosita tursa). Raqam bo'lmasa — `null`. `soatlar(matn)` esa matndagi hamma `HH:MM` ko'rinishidagi yozuvlarni massiv qilib qaytarsin, bo'lmasa bo'sh massiv.
--- starter
function songa(matn) {

}

function soatlar(matn) {

}

console.log(songa("1 250 000 so'm"), songa("-15 000"), songa("bepul"));
console.log(soatlar("Dars 09:00 da boshlanib, 10:30 da tugaydi"));
--- checks
teng(songa("1 250 000 so'm"), 1250000, `songa("1 250 000 so'm")`);
teng(songa("1\u00A0250\u00A0000"), 1250000, "Uzilmas bo'shliqli son");
teng(songa("-15 000"), -15000, 'songa("-15 000")');
teng(songa("Narx - 200"), 200, 'songa("Narx - 200"): minus raqamga yopishmagan');
teng(songa("bepul"), null, 'songa("bepul")');
teng(songa("0 so'm"), 0, `songa("0 so'm")`);
teng(soatlar("Dars 09:00 da boshlanib, 10:30 da tugaydi"), ["09:00", "10:30"], "soatlar natijasi");
teng(soatlar("vaqt noma'lum"), [], "Soat bo'lmaganda");
--- solution
function songa(matn) {
  const raqamlar = matn.replace(/\D/g, "");
  if (raqamlar === "") return null;
  const birinchi = matn.match(/\d/).index;
  return Number(raqamlar) * (matn[birinchi - 1] === "-" ? -1 : 1);
}

function soatlar(matn) {
  return matn.match(/\d\d:\d\d/g) ?? [];
}

console.log(songa("1 250 000 so'm"), songa("-15 000"), songa("bepul"));
console.log(soatlar("Dars 09:00 da boshlanib, 10:30 da tugaydi"));
--- expected
1250000 -15000 null
[ '09:00', '10:30' ]
--- hints
- Raqam bo'lmagan hamma narsani \D bilan o'chiring.
- g siz match birinchi raqamning index ini beradi, undan oldingi belgini tekshiring.
- match topa olmaganda null qaytaradi, soatlar esa bo'sh massiv berishi kerak.
