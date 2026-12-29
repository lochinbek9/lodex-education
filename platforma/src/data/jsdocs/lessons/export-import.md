`export` va `import` ning bir necha ko'rinishi bor. Ularning vazifasi bitta, farqi — o'qilishi va nomlash erkinligida.

## Nomli eksport

E'lon oldida yoki alohida ro'yxat bilan:

```js
// matematika.js
export const PI = 3.14;
export function yuza(r) { return PI * r * r; }

function perimetr(r) { return 2 * PI * r; }
export { perimetr, perimetr as aylana };
```

Funksiya va klass eksportidan keyin nuqtali vergul qo'yilmaydi: bu oddiy e'lon.

## Import

```js
import { yuza, PI } from "./matematika.js";
import { yuza as doiraYuzasi } from "./matematika.js"; // boshqa nom
import * as mat from "./matematika.js";                // hammasi bitta obyektda
import "./uslublar.js";                                // faqat bajarish
```

`* as mat` qulay, lekin aniq ro'yxat yaxshiroq: nima ishlatilayotgani ko'rinadi, nomlar qisqaroq.

```html run height=0
<script type="importmap">
{ "imports": {
  "matematika": "data:text/javascript,export const PI = 3.14; export function yuza(r) { return PI * r * r; } export default 'asosiy';"
} }
</script>
<script type="module">
  import asosiy, { yuza as doiraYuzasi } from "matematika";
  import * as mat from "matematika";
  console.log(doiraYuzasi(10), asosiy); // 314 asosiy
  console.log(Object.keys(mat)); // [ 'PI', 'default', 'yuza' ]
</script>
```

## export default

Fayl bitta asosiy narsani bersa, unga `default` yoziladi. Import qilganda jingalak qavs yo'q, nomni **o'zingiz tanlaysiz**:

```js
// User.js
export default class User {
  constructor(ism) { this.ism = ism; }
}

// asosiy.js
import User from "./User.js";
```

| Nomli | Default |
| --- | --- |
| `export class User {}` | `export default class User {}` |
| `import { User } from ...` | `import User from ...` |
| Faylda istalgancha | Faylda bittadan ko'p emas |
| Nom hamma joyda bir xil | Har kim har xil nomlashi mumkin |

Ko'p jamoalar nomli eksportni afzal ko'radi: muharrir nomni o'zi to'ldiradi, qidirish va qayta nomlash oson. React kabi muhitda komponent uchun default keng tarqalgan. Muhimi — loyihada bitta uslub.

Ichkarida default — shunchaki `default` nomli eksport: `import { default as User } from "./User.js"` ham ishlaydi.

## Qayta eksport

Paketning ichida yuzta fayl bo'lishi mumkin, foydalanuvchiga esa bitta eshik kerak:

```js
// auth/index.js
export { kirish, chiqish } from "./amallar.js";
export { default as User } from "./User.js";
export * from "./yordamchi.js";
```

Bu nomlar `index.js` ning o'zida ko'rinmaydi, shunchaki o'tkazib yuboriladi. `export *` haqida ikki qoida:

- u `default` ni **olmaydi**, uni alohida yozish kerak;
- ikki `export *` bir xil nom bersa, o'sha nom umuman eksport qilinmaydi.

## Import — jonli bog'lanish

Import qilingan nom qiymat nusxasi emas. Modul uni o'zgartirsa, siz ham yangisini ko'rasiz, lekin **o'zingiz** o'zgartira olmaysiz:

```html run height=0
<script type="importmap">
{ "imports": {
  "sanagich": "data:text/javascript,export let son = 0; export function oshir() { son++; }"
} }
</script>
<script type="module">
  import { son, oshir } from "sanagich";
  oshir(); oshir();
  console.log(son); // 2
  try { son = 10; } catch (e) { console.log(e.name); } // TypeError
</script>
```

## Joylashuvi

`import` va `export` faylning **yuqori darajasida** turadi, `if` yoki funksiya ichida emas. Shartli yuklash uchun — dinamik import. Import satrlari kod boshida bo'lmasa ham, birinchi bajariladi, lekin ularni tepaga yozish odat.

Sababi foydali: bog'liqliklar kodni bajarmasdan turib ma'lum, shu tufayli yig'uvchi keraksizini tashlab yubora oladi.

## CommonJS

Node.js'ning eski kodida boshqa yozuv uchraydi: `const x = require("./x")` va `module.exports = ...`. Bu — standartdan oldingi tizim. Yangi loyihada `import`/`export` ishlating (`package.json` da `"type": "module"`).

## Xulosa

- Nomli: `export { a, b as c }`, `import { a, c as d }`.
- Default: `export default`, `import Nom`.
- Qayta eksport: `export { x } from`, `export * from` (`default` siz).

--- task
`yulduzcha(...modullar)` — bir necha modulning eksport obyektini `export * from` qoidasi bilan birlashtirsin: `default` olinmaydi; bir xil nom ikki modulda bo'lsa va ular **har xil** qiymat bo'lsa, o'sha nom natijaga tushmaydi; bir xil qiymat bo'lsa (`===`), tushadi. Natija muzlatilgan va kalitlari alifbo tartibida bo'lsin.
--- starter
function yulduzcha(...modullar) {
  return Object.assign({}, ...modullar);
}

console.log(yulduzcha({ b: 1, default: 0 }, { a: 2 }));
--- checks
const n = yulduzcha({ b: 1, default: 0 }, { a: 2 });
teng(n, { a: 2, b: 1 }, "default olinmaydi");
teng(Object.keys(n), ["a", "b"], "Kalitlar tartibi");
tekshir(Object.isFrozen(n), "Natija muzlatilgan bo'lishi kerak");
teng(yulduzcha({ x: 1, y: 1 }, { x: 2 }), { y: 1 }, "Ziddiyatli nom");
teng(yulduzcha({ x: 1 }, { x: 2 }, { x: 1 }), {}, "Ziddiyat uchinchi modulda qaytib paydo bo'lmasin");
const f = () => {};
teng(Object.keys(yulduzcha({ f }, { f })), ["f"], "Bir xil qiymat");
teng(yulduzcha(), {}, "Modulsiz");
--- solution
function yulduzcha(...modullar) {
  const topilgan = new Map();
  const ziddiyat = new Set();

  for (const modul of modullar) {
    for (const [nom, qiymat] of Object.entries(modul)) {
      if (nom === "default") continue;
      if (topilgan.has(nom) && topilgan.get(nom) !== qiymat) ziddiyat.add(nom);
      topilgan.set(nom, qiymat);
    }
  }

  const juftlar = [...topilgan]
    .filter(([nom]) => !ziddiyat.has(nom))
    .sort(([a], [b]) => (a < b ? -1 : 1));
  return Object.freeze(Object.fromEntries(juftlar));
}

console.log(yulduzcha({ b: 1, default: 0 }, { a: 2 }));
--- expected
{ a: 2, b: 1 }
--- hints
- Ziddiyatli nomlarni alohida Set da eslab qoling, shunchaki o'chirib yuborsangiz, uchinchi modulda qaytib qo'shiladi.
- Oxirida filtrlang, saralang va Object.freeze qiling.
