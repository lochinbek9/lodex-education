JavaScriptdagi har bir qiymatning ma'lum bir **turi** bor. O'zgaruvchining esa turi yo'q: u hozir satrni, keyin sonni saqlashi mumkin. Bunday tillar **dinamik turlangan** deyiladi.

```js run
let qiymat = "salom";
console.log(typeof qiymat); // string
qiymat = 123456;
console.log(typeof qiymat); // number
```

Tilda sakkizta asosiy tur bor: yettitasi **primitiv** (ichida bitta qiymat turadi) va bittasi — obyekt.

## number

Butun va kasr sonlar uchun bitta tur. Oddiy sonlardan tashqari maxsus qiymatlari bor: `Infinity`, `-Infinity` va `NaN`.

```js run
console.log(1 / 0);          // Infinity
console.log("olma" / 2);     // NaN
console.log(NaN + 1);        // NaN — hisobdagi bitta NaN butun natijani NaN qiladi
console.log(NaN ** 0);       // 1 — yagona istisno
```

`NaN` (Not a Number) — noto'g'ri hisob natijasi. JavaScriptda matematik amallar «xavfsiz»: dastur hech qachon halokatli xato bilan to'xtamaydi, eng yomoni `NaN` chiqadi. Kamchiligi ham shunda: xato joyida emas, ancha keyin bilinadi.

Kasrlar ikkilik ko'rinishda saqlanadi, shuning uchun ayrimlari taqribiy:

```js run
console.log(0.1 + 0.2);         // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // false
```

Pul bilan ishlaganda kasr emas, eng kichik birlikni (tiyin) butun son qilib saqlang.

## bigint

`number` turida butun sonlar ±(2⁵³ − 1) gacha aniq saqlanadi. Undan kattasida xato boshlanadi:

```js run
console.log(9007199254740991 + 1); // 9007199254740992
console.log(9007199254740991 + 2); // 9007199254740992 — noto'g'ri
console.log(9007199254740991n + 2n); // 9007199254740993n
```

`bigint` istalgan uzunlikdagi butun sonni saqlaydi, oxiriga `n` yoziladi. U kriptografiya, katta identifikatorlar va mikrosekundli vaqt belgilarida kerak bo'ladi.

## string

Satr uch xil belgidan biriga olinadi:

```js run
const ism = "Nodira";
console.log('Bir qavat');
console.log("Navoiy ko'chasi");      // Navoiy ko'chasi
console.log(`Salom, ${ism}!`);       // Salom, Nodira!
console.log(`2 + 3 = ${2 + 3}`);     // 2 + 3 = 5
console.log("Salom, ${ism}!");       // Salom, ${ism}!
```

Qo'shtirnoq va bir tirnoq orasida farq yo'q. **Teskari tirnoq** (backtick) esa ikki imkoniyat beradi: `${...}` ichida istalgan ifoda va ko'p satrli matn. O'zbekcha matnda `o'`, `g'` ko'p uchraydi, shuning uchun qo'shtirnoq yoki teskari tirnoq qulay.

Alohida «bitta belgi» turi yo'q. Bir belgi ham, bo'sh matn ham — `string`.

## boolean

Faqat ikki qiymat: `true` (ha) va `false` (yo'q). Ko'pincha taqqoslash natijasi sifatida paydo bo'ladi:

```js run
const yosh = 20;
const kattami = yosh >= 18;
console.log(kattami); // true
```

## null va undefined

`null` hech bir yuqoridagi turga kirmaydi, u o'zi alohida tur. Ma'nosi: «qiymat yo'q», «bo'sh», «noma'lum». Uni dasturchi **ataylab** yozadi.

`undefined` ham alohida tur. Ma'nosi: «qiymat berilmagan». Uni odatda tilning **o'zi** qo'yadi:

```js run
let telefon;
console.log(telefon); // undefined
let manzil = null;    // ma'lum: manzil ko'rsatilmagan
console.log(manzil);  // null
```

O'zgaruvchiga qo'lda `undefined` yozmang. «Bo'sh» demoqchi bo'lsangiz, `null` ishlating.

## object va symbol

Primitivlarda bitta qiymat turadi. **Obyekt** esa ko'p ma'lumot va murakkab tuzilmalar uchun: `{ ism: "Ali", yosh: 25 }`. Massiv, funksiya va sana ham ichki tomondan obyekt. Ularga alohida bo'lim bag'ishlangan.

`symbol` obyekt uchun takrorlanmas kalit yaratadi, u ham keyinroq o'tiladi.

## typeof

`typeof` qiymat turini satr qilib qaytaradi:

```js run
console.log(typeof undefined);    // undefined
console.log(typeof 0);            // number
console.log(typeof 10n);          // bigint
console.log(typeof true);         // boolean
console.log(typeof "matn");       // string
console.log(typeof Symbol("id")); // symbol
console.log(typeof { a: 1 });     // object
console.log(typeof [1, 2]);       // object — massiv ham obyekt
console.log(typeof null);         // object — tildagi rasmiy tan olingan xato
console.log(typeof console.log);  // function
```

Oxirgi uchtasiga e'tibor bering:

- Massivni ajratish uchun `Array.isArray(qiymat)` ishlatiladi.
- `typeof null` — tilning ilk versiyasidan qolgan xato. `null` obyekt emas. Eski kodni buzmaslik uchun tuzatilmagan, tekshirish uchun `qiymat === null` yoziladi.
- `function` degan alohida tur yo'q, funksiyalar obyekt. Lekin `typeof` ularni ajratib berishi amalda qulay.

`typeof` — operator, funksiya emas. `typeof(x)` ham ishlaydi, bunda qavs oddiy guruhlash. E'lon qilinmagan nomda ham xato bermaydi:

```js run
console.log(typeof yoqBundayNom); // undefined
```

## Xulosa

| Tur | Nima uchun |
| --- | --- |
| `number` | Butun va kasr sonlar, ±(2⁵³ − 1) gacha aniq butun |
| `bigint` | Istalgan uzunlikdagi butun son |
| `string` | Matn |
| `boolean` | `true` / `false` |
| `null` | Ataylab «bo'sh» |
| `undefined` | Hali qiymat berilmagan |
| `symbol` | Takrorlanmas identifikator |
| `object` | Murakkab tuzilmalar |

--- task
`turi(qiymat)` funksiyasini yozing. U `typeof` kabi ishlasin, lekin ikki joyni to'g'rilasin: `null` uchun `"null"`, massiv uchun `"array"` qaytarsin.
--- starter
function turi(qiymat) {
  return typeof qiymat;
}

console.log(turi(null), turi([1, 2]), turi("matn"));
--- checks
teng(turi(null), "null", "turi(null)");
teng(turi([1, 2]), "array", "turi([1, 2])");
teng(turi([]), "array", "turi([])");
teng(turi({}), "object", "turi({})");
teng(turi(undefined), "undefined", "turi(undefined)");
teng(turi(5), "number", "turi(5)");
teng(turi("null"), "string", 'turi("null")');
teng(turi(() => 1), "function", "turi(funksiya)");
--- solution
function turi(qiymat) {
  if (qiymat === null) return "null";
  if (Array.isArray(qiymat)) return "array";
  return typeof qiymat;
}

console.log(turi(null), turi([1, 2]), turi("matn"));
--- expected
null array string
--- hints
- Maxsus holatlarni avval tekshiring: if (qiymat === null) return "null";
- Massivni Array.isArray(qiymat) aniqlaydi.

--- task
Shablon satr yordamida `chek(nomi, narxi, soni)` funksiyasini yozing. `chek("Choy", 12000, 3)` natijasi aynan `Choy x 3 = 36000 so'm` bo'lsin.
--- starter
function chek(nomi, narxi, soni) {
  return "";
}

console.log(chek("Choy", 12000, 3));
--- checks
teng(chek("Choy", 12000, 3), "Choy x 3 = 36000 so'm", 'chek("Choy", 12000, 3)');
teng(chek("Non", 4000, 1), "Non x 1 = 4000 so'm", 'chek("Non", 4000, 1)');
tekshir(/`[^`]*\$\{/.test(kod), "Shablon satrdan foydalaning: ` ` ichida ${ }");
--- solution
function chek(nomi, narxi, soni) {
  return `${nomi} x ${soni} = ${narxi * soni} so'm`;
}

console.log(chek("Choy", 12000, 3));
--- expected
Choy x 3 = 36000 so'm
--- hints
- Teskari tirnoq klaviaturada odatda Esc ostida turadi.
- Hisobni ham ${ } ichida yozish mumkin: ${narxi * soni}.
