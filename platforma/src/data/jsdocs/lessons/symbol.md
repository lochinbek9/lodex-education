Obyekt kaliti ikki xil bo'ladi: satr yoki **symbol**. Symbol — takrorlanmas identifikator.

## Yaratish

```js run
const id = Symbol("id");
const boshqaId = Symbol("id");
console.log(id === boshqaId); // false
console.log(id.description);  // id
```

Qavs ichidagi matn — faqat **tavsif**, debugging uchun. U qiymatga ta'sir qilmaydi. `new` yozilmaydi.

Symbol satrga o'zi aylanmaydi. Bu ikki xil narsa adashmasligi uchun qo'yilgan himoya:

```js run error
const id = Symbol("id");
console.log("Kalit: " + id);
```

Ko'rsatish kerak bo'lsa, `id.toString()` yoki `id.description`.

## «Yashirin» xossa

Boshqa kod (kutubxona) yaratgan obyektga o'z belgingizni qo'shmoqchisiz. Satr kalit xavfli: o'sha nom allaqachon band bo'lishi yoki keyingi versiyada paydo bo'lishi mumkin. Symbol hech qachon to'qnashmaydi:

```js run
const foydalanuvchi = { ism: "Aziza" }; // boshqa kutubxonadan keldi
const id = Symbol("id");
foydalanuvchi[id] = 42;

console.log(foydalanuvchi[id]);           // 42
console.log(Object.keys(foydalanuvchi));  // [ 'ism' ]
console.log(JSON.stringify(foydalanuvchi)); // {"ism":"Aziza"}
```

Obyekt yaratishda kvadrat qavs kerak, aks holda oddiy `"id"` satri kalit bo'ladi:

```js run
const id = Symbol("id");
const o = { [id]: 1, id: 2 };
console.log(o[id], o.id); // 1 2
```

## Qayerda ko'rinmaydi?

| Amal | Symbol kalit |
| --- | --- |
| `for..in`, `Object.keys`, `JSON.stringify` | O'tkazib yuboriladi |
| `Object.assign`, `{ ...o }` | **Ko'chiriladi** |
| `Object.getOwnPropertySymbols(o)` | Ko'rsatiladi |
| `Reflect.ownKeys(o)` | Hamma kalitlar |

Demak, bu haqiqiy maxfiylik emas, tasodifiy to'qnashuvdan himoya. Haqiqiy maxfiy maydon uchun klasslarda `#maydon` bor.

## Global reyestr

Ba'zan dasturning turli qismlari **bitta** symbolga murojaat qilishi kerak. `Symbol.for(kalit)` uni global reyestrdan topadi, bo'lmasa yaratadi:

```js run
const a = Symbol.for("ilova.id");
const b = Symbol.for("ilova.id");
console.log(a === b); // true
console.log(Symbol.keyFor(a)); // ilova.id
console.log(Symbol.keyFor(Symbol("oddiy"))); // undefined
```

## Tizim symbollari

Til o'zi ishlatadigan symbollar bor. Ular orqali obyektning ichki xatti-harakati sozlanadi:

- `Symbol.iterator` — `for..of` bilan aylanish;
- `Symbol.toPrimitive` — primitivga aylanish ([keyingi mavzu](/javascript/obyekt-primitiv));
- `Symbol.toStringTag` — obyektning tur nomi;
- `Symbol.hasInstance` — `instanceof` xatti-harakati.

```js run
const oraliq = {
  *[Symbol.iterator]() {
    for (let i = 1; i <= 3; i++) yield i;
  },
};
console.log([...oraliq]); // [ 1, 2, 3 ]
```

`function*` va `yield` generatorlar mavzusida tushuntiriladi. Hozir muhimi: `for..of` aynan shu symbol kalitli metodni qidiradi, satr kalit bo'lganida esa u sizning xossangiz bilan to'qnashishi mumkin edi.

## Doimiy qiymat sifatida

Symbol «maxsus belgi» qiymat uchun ham qulay: u hech qanday haqiqiy ma'lumot bilan teng chiqmaydi.

```js run
const TOPILMADI = Symbol("topilmadi");
function qidir(royxat, shart) {
  for (const x of royxat) if (shart(x)) return x;
  return TOPILMADI;
}
console.log(qidir([1, undefined], x => x === undefined) === TOPILMADI); // false
console.log(qidir([1, 2], x => x > 5) === TOPILMADI); // true
```

Oddiy `find` ikkala holatda ham `undefined` qaytarar edi.

## Xulosa

- `Symbol("tavsif")` har safar yangi qiymat, `Symbol.for("kalit")` umumiy.
- Symbol kalit `for..in` va JSON'da ko'rinmaydi, lekin maxfiy emas.
- Tizim symbollari til ichki xatti-harakatini sozlaydi.

--- task
`belgila(obyekt)` obyektga ko'rilganlik belgisini qo'ysin, `belgilanganmi(obyekt)` esa `true`/`false` qaytarsin. Belgi `Object.keys` va JSON'da ko'rinmasin hamda obyektning o'z `korildi` xossasi bilan to'qnashmasin.
--- starter
function belgila(obyekt) {
  obyekt.korildi = true;
}

function belgilanganmi(obyekt) {
  return obyekt.korildi === true;
}

const maqola = { nomi: "JS", korildi: 1520 };
belgila(maqola);
console.log(belgilanganmi(maqola), maqola);
--- checks
const m = { nomi: "JS", korildi: 1520 };
teng(belgilanganmi(m), false, "Belgilashdan oldin");
belgila(m);
teng(belgilanganmi(m), true, "Belgilashdan keyin");
teng(m.korildi, 1520, "Obyektning o'z korildi xossasi");
teng(Object.keys(m), ["nomi", "korildi"], "Object.keys");
teng(JSON.stringify(m), '{"nomi":"JS","korildi":1520}', "JSON");
teng(belgilanganmi({ korildi: true }), false, "Oddiy korildi: true belgi hisoblanmaydi");
--- solution
const KORILDI = Symbol("korildi");

function belgila(obyekt) {
  obyekt[KORILDI] = true;
}

function belgilanganmi(obyekt) {
  return obyekt[KORILDI] === true;
}

const maqola = { nomi: "JS", korildi: 1520 };
belgila(maqola);
console.log(belgilanganmi(maqola), maqola);
--- expected
true { nomi: 'JS', korildi: 1520, [Symbol(korildi)]: true }
--- hints
- Symbolni funksiyalardan tashqarida bir marta yarating, ikkalasi ham o'shani ishlatsin.
- Symbol kalitga murojaat faqat kvadrat qavs bilan: obyekt[KORILDI].
