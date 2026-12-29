Dastur ma'lumot bilan ishlaydi: do'konda tovar va savat, chatda foydalanuvchi va xabarlar. Ma'lumotni nomlab saqlash uchun **o'zgaruvchi** ishlatiladi.

## let

```js run
let xabar;            // e'lon
xabar = "Salom";      // qiymat berish
console.log(xabar);   // Salom

let muallif = "Aziza"; // ikkalasi birga
console.log(muallif);  // Aziza
```

Qiymat berilmagan o'zgaruvchida `undefined` turadi. Qiymatni istalgancha almashtirish mumkin, turi ham o'zgarishi mumkin, lekin ikkinchisi yaxshi odat emas:

```js run
let holat;
console.log(holat); // undefined
holat = "kutilmoqda";
holat = "tayyor";
console.log(holat); // tayyor
```

Bir nomni ikki marta e'lon qilish — xato:

```js run error
let soni = 1;
let soni = 2;
```

Bir satrda bir nechtasini e'lon qilsa bo'ladi (`let a = 1, b = 2;`), ammo har birini alohida satrda yozish o'qishga ham, o'zgartirishga ham qulay.

## const

O'zgarmasligi kerak bo'lgan qiymat `const` bilan e'lon qilinadi. U darhol qiymat olishi shart va qayta tayinlanmaydi:

```js run error
const TUGILGAN_KUN = "18.04.1995";
TUGILGAN_KUN = "01.01.2001";
```

`const` **nomni** qotiradi, qiymatning ichini emas. Obyekt yoki massivning ichi o'zgarishi mumkin:

```js run
const savat = ["non"];
savat.push("sut");
console.log(savat); // [ 'non', 'sut' ]
```

**Amaliy qoida:** har doim `const` yozing, qayta tayinlash kerak bo'lgandagina `let` ga almashtiring. Kodni o'qigan odam `const` ni ko'rib, qiymat pastda o'zgarmasligini darhol biladi.

### Katta harfli konstantalar

Dastur yozilayotganda ma'lum bo'lgan, eslab qolish qiyin qiymatlar uchun `KATTA_HARF` ishlatiladi:

```js run
const RANG_XATO = "#dc2626";
const KUN_MS = 24 * 60 * 60 * 1000;
console.log(KUN_MS); // 86400000
```

Ish paytida hisoblanadigan `const` esa oddiy yoziladi: `const yuklanishVaqti = tugadi - boshlandi;`. Uni qotirilgan «sozlama» deb bo'lmaydi.

## Nomlash qoidalari

Til talab qiladi:

1. Nomda faqat harf, raqam, `$` va `_` bo'ladi.
2. Birinchi belgi raqam bo'lmaydi.
3. Kalit so'zlar (`let`, `class`, `return`, `function`...) band.

Katta-kichik harf farqlanadi: `narx` va `Narx` — ikki xil nom. O'zbekcha `oʻ`, `gʻ` belgisi va tutuq belgisi nomda ishlamaydi, `ozgaruvchi`, `tugilganKun` deb yoziladi. Kirill va boshqa alifbo harflari texnik jihatdan mumkin, lekin xalqaro jamoada qabul qilinmaydi.

```js run error
let my-name;
```

Chiziqcha — ayirish belgisi, shuning uchun bu nom emas. Ko'p so'zli nom **camelCase** da yoziladi: `foydalanuvchiIsmi`.

## Yaxshi nom qanday tanlanadi?

Dasturlashdagi eng muhim va qiyin ko'nikmalardan biri. Koddagi nomlarga qarab uning muallifi tajribali yoki tajribasizligi bilinadi.

- O'qiladigan nom bering: `foydalanuvchi`, `savatchaSummasi`.
- `a`, `b`, `c` kabi qisqartmalardan qoching. Istisno — juda qisqa joy, masalan, sikldagi `i`.
- `data`, `qiymat`, `temp` hech narsa aytmaydi. Kontekst juda aniq bo'lgandagina yaraydi.
- Jamoada bitta tushunchaga bitta so'z: sayt mehmoni `user` deb atalgan bo'lsa, boshqa joyda `visitor` deb yozmang.

**Eski o'zgaruvchini boshqa maqsadda qayta ishlatmang.** Yangi e'lon tekin: dvigatel uni optimallaydi, o'qigan odam esa ichida nima turganini taxmin qilib o'tirmaydi.

## var haqida

Eski kodda `var` uchraydi. U deyarli `let` kabi ishlaydi, lekin blok chegarasini tan olmaydi va e'londan oldin ham ko'rinadi:

```js run
console.log(eski); // undefined — xato ham bermadi
var eski = 1;
{ var ichki = 2; }
console.log(ichki); // 2
```

Yangi kodda ishlatilmaydi. Farqlari [Eski "var"](https://javascript.info/var) mavzusida batafsil ochiladi.

## E'londan oldin foydalanish

`let` va `const` bilan e'lon qilingan nom blok boshidan e'lon satrigacha «o'lik zona»da turadi. Unga murojaat — xato:

```js run error
console.log(narx);
let narx = 100;
```

Bu cheklov foydali: `undefined` bilan davom etib ketgandan ko'ra, xatoni joyida ko'rsatgan ma'qul.

## Xulosa

- `const` — odatiy tanlov, `let` — qayta tayinlanadigan qiymat uchun, `var` — faqat eski kodda.
- `const` nomni qotiradi, obyekt ichini emas.
- Nom o'zgaruvchi ichida nima borligini aytib tursin.

--- task
Ikki o'zgaruvchi berilgan. Ularning qiymatlarini **almashtiring**: `birinchi` da `"choy"`, `ikkinchi` da `"qahva"` qolsin. Matnlarni qayta yozmang, faqat o'zgaruvchilar bilan ishlang.
--- starter
let birinchi = "qahva";
let ikkinchi = "choy";

// shu yerga yozing

console.log(birinchi, ikkinchi);
--- checks
teng(birinchi, "choy", "birinchi");
teng(ikkinchi, "qahva", "ikkinchi");
teng((kod.match(/qahva/g) || []).length, 1, "«qahva» so'zi kodda necha marta uchraydi");
teng((kod.match(/choy/g) || []).length, 1, "«choy» so'zi kodda necha marta uchraydi");
--- solution
let birinchi = "qahva";
let ikkinchi = "choy";

const vaqtincha = birinchi;
birinchi = ikkinchi;
ikkinchi = vaqtincha;

console.log(birinchi, ikkinchi);
--- expected
choy qahva
--- hints
- birinchi = ikkinchi deb yozsangiz, "qahva" yo'qoladi. Uni oldindan boshqa joyga olib qo'ying.
- Uchinchi, vaqtinchalik o'zgaruvchi kerak.
- Qisqa usuli ham bor: [birinchi, ikkinchi] = [ikkinchi, birinchi].

--- task
Kodda har bir e'lon `let` bilan yozilgan. Qayta tayinlanmaydiganlarini `const` ga almashtiring, qayta tayinlanadigani `let` bo'lib qolsin. Natija o'zgarmasin.
--- starter
let QQS_FOIZI = 12;
let narxlar = [10000, 25000];
let jami = 0;

for (let narx of narxlar) {
  jami += narx;
}
let soliq = (jami * QQS_FOIZI) / 100;

console.log("Jami:", jami + soliq);
--- checks
teng(chiqish, "Jami: 39200", "Natija");
for (const nom of ["QQS_FOIZI", "narxlar", "soliq", "narx"]) tekshir(new RegExp("const\\s+" + nom + "\\b").test(kod), `${nom} qayta tayinlanmaydi, u const bo'lishi kerak`);
tekshir(/let\s+jami\b/.test(kod), "jami har qadamda o'zgaradi, u let bo'lib qolsin");
--- solution
const QQS_FOIZI = 12;
const narxlar = [10000, 25000];
let jami = 0;

for (const narx of narxlar) {
  jami += narx;
}
const soliq = (jami * QQS_FOIZI) / 100;

console.log("Jami:", jami + soliq);
--- expected
Jami: 39200
--- hints
- Qaysi nomdan keyin yana bir marta = yoki += kelyapti? Faqat o'sha let bo'ladi.
- for..of siklida har qadamda yangi o'zgaruvchi yaratiladi, shuning uchun u ham const bo'la oladi.
