Kodda albatta xato bo'ladi. Odatda sahifani ko'rib turgan odam xatoni sezmaydi: nimadir ishlamaydi, sababi esa ko'rinmaydi. Brauzerdagi **dasturchi vositalari** (Developer Tools) aynan shu xatolarni ko'rsatadi.

## Ochish

| Brauzer | Windows / Linux | macOS |
| --- | --- | --- |
| Chrome, Edge | `F12` yoki `Ctrl+Shift+J` | `Cmd+Opt+J` |
| Firefox | `F12` yoki `Ctrl+Shift+K` | `Cmd+Opt+K` |
| Safari | — | `Cmd+Opt+C` |

Safari'da avval menyu yoqiladi: Settings → Advanced → «Show features for web developers».

Kerakli bo'limlar:

- **Console** — xatolar, `console.log` natijalari va buyruq satri;
- **Elements** — sahifaning hozirgi HTML va CSS holati;
- **Sources** — fayllar va qadamma-qadam bajarish;
- **Network** — serverga ketgan so'rovlar.

## Xatoni o'qish

Quyidagi kodni ishga tushiring:

```js run error
function narxniHisobla(mahsulot) {
  return mahsulot.narx * mahsulot.soni;
}

console.log(narxniHisobla({ narx: 5000, soni: 3 })); // 15000
console.log(narxniHisoblaa({ narx: 5000, soni: 3 }));
```

Konsolda u taxminan shunday ko'rinadi:

```text
Uncaught ReferenceError: narxniHisoblaa is not defined
    at script.js:6:1
```

Xabar uch qismdan iborat: xato **turi** (`ReferenceError`), **tavsifi** va **joyi** (fayl, satr, ustun). Joyi ustiga bossangiz, o'sha satr ochiladi. Eng ko'p uchraydigan turlar:

| Tur | Ma'nosi |
| --- | --- |
| `SyntaxError` | Kod yozilishida xato, dastur umuman boshlanmagan |
| `ReferenceError` | Bunday nom e'lon qilinmagan |
| `TypeError` | Qiymat turi amalga mos emas, masalan, `undefined` ning xossasi so'ralgan |
| `RangeError` | Qiymat ruxsat etilgan oraliqdan tashqarida |

## Buyruq satri

Konsoldagi `>` belgisidan keyin istalgan ifodani yozib, `Enter` bosing: natija darhol chiqadi. Ko'p satrli kod uchun `Shift+Enter`. Tekshirib ko'rishga arziydiganlar:

- `$0` — Elements bo'limida belgilangan element;
- `$_` — oxirgi ifodaning natijasi;
- `copy(qiymat)` — qiymatni xotiraga nusxalash (Chrome, Firefox).

`let x = 5` kabi e'londan keyin `undefined` chiqadi. Bu xato emas: e'lon qiymat qaytarmaydi, konsol esa har doim natijani ko'rsatadi.

> Notanish odam yuborgan kodni konsolga qo'ymang. U sahifada sizning hisobingiz nomidan har qanday amalni bajara oladi. Bu firibgarlarning eski usuli.

## console imkoniyatlari

`console.log` dan tashqari foydali metodlar bor:

```js run
const buyurtmalar = [
  { id: 1, mijoz: "Aziza", summa: 120000 },
  { id: 2, mijoz: "Jasur", summa: 85000 },
];
console.table(buyurtmalar);

console.group("Hisob-kitob");
console.log("Soni:", buyurtmalar.length); // — guruh ichidagi satr surilib chiqadi
console.log("Jami:", 120000 + 85000);
console.groupEnd();

console.warn("Ogohlantirish sariq rangda ko'rinadi");
console.assert(buyurtmalar.length > 5, "buyurtma kam");
```

`console.time("nom")` va `console.timeEnd("nom")` orasidagi kod qancha vaqt olganini ko'rsatadi:

```js run
console.time("yig'indi");
let jami = 0;
for (let i = 0; i < 1_000_000; i++) jami += i;
console.timeEnd("yig'indi");
console.log(jami); // 499999500000
```

## Obyekt konsolda «jonli» turadi

Brauzer konsolida obyekt chiqarilganda uning nusxasi emas, o'ziga havola saqlanadi. Uchburchakni **bosgan paytingizdagi** holat ko'rinadi, chiqarilgan paytdagi emas. Obyekt keyin o'zgarsa, chalkashtirishi mumkin. O'sha lahzadagi holat kerak bo'lsa, nusxasini chiqaring:

```js run
const savat = { olma: 1 };
console.log(structuredClone(savat)); // { olma: 1 }
savat.olma = 100;
console.log(savat); // { olma: 100 }
```

## Xulosa

- `F12` — ishlamayotgan sahifada birinchi qilinadigan ish.
- Xatoning turi, tavsifi va satrini o'qing, keyin kodga qarang.
- `console.table`, `group`, `time` bir qator `log` o'rnini bosadi.

--- task
Do'kon hisoboti xato bilan to'xtayapti. Kodni ishga tushirib, xabarni o'qing va xatolarni **ketma-ket** tuzating. Dastur oxirida `Jami: 63000` chiqishi kerak. Narx va sonlarni o'zgartirmang.
--- starter
const mahsulotlar = [
  { nomi: "Non", narx: 4000, soni: 5 },
  { nomi: "Sut", narx: 14000, soni: 2 },
  { nomi: "Tuz", narx: 3000, soni: 5 },
];

let jami = 0;
for (const m of mahsulotlar) {
  jami += m.narx * m.sony;
}
console.log("Jami: " + jamii);
--- checks
teng(chiqish.trim(), "Jami: 63000", "Natija");
tekshir(/narx: 4000, soni: 5/.test(kod) && /narx: 14000, soni: 2/.test(kod), "Mahsulot ma'lumotlarini o'zgartirmang");
tekshir(!/63000/.test(kod), "Natijani qo'lda yozmang, dastur o'zi hisoblasin");
--- solution
const mahsulotlar = [
  { nomi: "Non", narx: 4000, soni: 5 },
  { nomi: "Sut", narx: 14000, soni: 2 },
  { nomi: "Tuz", narx: 3000, soni: 5 },
];

let jami = 0;
for (const m of mahsulotlar) {
  jami += m.narx * m.soni;
}
console.log("Jami: " + jami);
--- expected
Jami: 63000
--- hints
- Birinchi xato turi ReferenceError: oxirgi satrdagi nomni e'lon qilingani bilan solishtiring.
- Uni tuzatsangiz, NaN chiqadi. Xato xabari yo'q, lekin natija noto'g'ri: hisobdagi xossa nomini tekshiring.
- Mavjud bo'lmagan xossa undefined beradi, songa ko'paytirilsa NaN bo'ladi. To'g'ri nomi — soni.
