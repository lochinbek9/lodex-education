Funksiya yozishning yana bir, ko'pincha eng qisqa usuli — **strelkali funksiya** (arrow function):

```text
const f = (parametr1, parametr2) => ifoda;
```

U parametrlarni oladi, `=>` ning o'ng tomonidagi ifodani hisoblaydi va natijani qaytaradi:

```js run
const yigindi = (a, b) => a + b;
console.log(yigindi(1, 2)); // 3

// xuddi shu narsa, uzun yozuvda
const yigindi2 = function (a, b) {
  return a + b;
};
console.log(yigindi2(1, 2)); // 3
```

## Parametrlar

Bitta parametr bo'lsa, qavsni tushirib qoldirish mumkin. Parametr bo'lmasa, bo'sh qavs shart:

```js run
const ikkilantir = n => n * 2;
const salom = () => "Salom!";
console.log(ikkilantir(7), salom()); // 14 Salom!
```

Prettier bitta parametrni ham qavsga oladi: `(n) => n * 2`. Ikkala uslub ham uchraydi, muhimi — loyihada bir xil bo'lishi.

## Ko'p satrli tana

Bir nechta ko'rsatma kerak bo'lsa, jingalak qavs yoziladi. Unda natija **o'zi qaytmaydi**, `return` ochiq yozilishi shart:

```js run
const chek = (narx, soni) => {
  const jami = narx * soni;
  return jami >= 100000 ? jami * 0.95 : jami;
};
console.log(chek(30000, 4)); // 114000

const xato = (a, b) => { a + b; }; // return unutildi
console.log(xato(1, 2)); // undefined
```

`return` ni unutish — strelkali funksiyalardagi eng ko'p uchraydigan xato.

## Obyekt qaytarish

Jingalak qavs tana deb tushuniladi. Obyekt qaytarish uchun uni oddiy qavsga oling:

```js run
const xatoNuqta = x => { x: x };   // bu blok va "x" belgisi, obyekt emas
const nuqta = (x, y) => ({ x, y });
console.log(xatoNuqta(1)); // undefined
console.log(nuqta(1, 2));  // { x: 1, y: 2 }
```

## Qayerda qulay?

Qisqa callbacklarda. Massiv metodlari bilan birga o'qilishi oson zanjir hosil qiladi:

```js run
const ballar = [55, 91, 78, 62];
const otganlar = ballar.filter(b => b >= 60).map(b => `${b} ball`);
console.log(otganlar); // [ '91 ball', '78 ball', '62 ball' ]

const jami = ballar.reduce((s, b) => s + b, 0);
console.log(jami / ballar.length); // 71.5
```

Shartga qarab funksiya tanlash ham ixcham chiqadi:

```js run
const til = "uz";
const xayr = til === "uz" ? () => "Xayr!" : () => "Bye!";
console.log(xayr()); // Xayr!
```

## Faqat qisqa yozuv emas

Strelkali funksiyalarning boshqa xossalari ham bor, ular keyingi bo'limlarda ochiladi:

- o'zining `this` i yo'q, uni tashqaridan oladi. Shuning uchun obyekt metodi qilib yozishga mos emas;
- `arguments` obyekti yo'q;
- `new` bilan chaqirib bo'lmaydi.

Hozircha qoida: **callback uchun strelka, mustaqil nomli funksiya uchun e'lon, obyekt metodi uchun metod yozuvi**.

## Haddan oshmang

Bir satrga sig'dirish maqsad emas. Uchta ichma-ich strelka va ikki `?` bor satr qisqa, lekin o'qib bo'lmaydi:

```js
const f = a => b => (a > b ? a : b > 10 ? b - a : a + b);   // nima qiladi?
```

Bunday paytda nomli funksiya va oddiy `if` yozing.

## Xulosa

- `(...) => ifoda` — natija o'zi qaytadi.
- `(...) => { ... }` — `return` yozish kerak.
- Obyekt qaytarilsa, uni `( )` ichiga oling.

--- task
Uchta funksiyani strelkali ko'rinishga o'tkazing. Nomlari va natijalari o'zgarmasin, kodda `function` so'zi qolmasin.
--- starter
const kvadrat = function (x) {
  return x * x;
};

const nuqta = function (x, y) {
  return { x: x, y: y };
};

const ortacha = function (sonlar) {
  let jami = 0;
  for (const s of sonlar) jami += s;
  return jami / sonlar.length;
};

console.log(kvadrat(5), nuqta(1, 2), ortacha([2, 4, 9]));
--- checks
teng(kvadrat(5), 25, "kvadrat(5)");
teng(nuqta(3, 4), { x: 3, y: 4 }, "nuqta(3, 4)");
teng(ortacha([2, 4, 9]), 5, "ortacha([2, 4, 9])");
tekshir(!/\bfunction\b/.test(kod), "function so'zi qolmasin");
--- solution
const kvadrat = x => x * x;

const nuqta = (x, y) => ({ x, y });

const ortacha = sonlar => {
  let jami = 0;
  for (const s of sonlar) jami += s;
  return jami / sonlar.length;
};

console.log(kvadrat(5), nuqta(1, 2), ortacha([2, 4, 9]));
--- expected
25 { x: 1, y: 2 } 5
--- hints
- Obyekt qaytaradigan strelkada qo'shimcha oddiy qavs kerak: => ({ ... }).
- Uchinchisi ko'p satrli, unda jingalak qavs va return qoladi.

--- task
`filter`, `map` va strelkali funksiyalar bilan `arzonNomlar(mahsulotlar, chegara)` ni yozing: narxi `chegara` dan **kichik** mahsulotlarning nomlarini katta harflarda, massiv qilib qaytarsin.
--- starter
const mahsulotlar = [
  { nomi: "non", narx: 4000 },
  { nomi: "go'sht", narx: 95000 },
  { nomi: "choy", narx: 12000 },
];

const arzonNomlar = (mahsulotlar, chegara) => mahsulotlar;

console.log(arzonNomlar(mahsulotlar, 20000));
--- checks
teng(arzonNomlar(mahsulotlar, 20000), ["NON", "CHOY"], "arzonNomlar(mahsulotlar, 20000)");
teng(arzonNomlar(mahsulotlar, 4000), [], "arzonNomlar(mahsulotlar, 4000)");
teng(mahsulotlar[0].nomi, "non", "Asl massivdagi nom");
--- solution
const mahsulotlar = [
  { nomi: "non", narx: 4000 },
  { nomi: "go'sht", narx: 95000 },
  { nomi: "choy", narx: 12000 },
];

const arzonNomlar = (mahsulotlar, chegara) =>
  mahsulotlar.filter(m => m.narx < chegara).map(m => m.nomi.toUpperCase());

console.log(arzonNomlar(mahsulotlar, 20000));
--- expected
[ 'NON', 'CHOY' ]
--- hints
- Avval filter bilan tanlang, keyin map bilan nomga aylantiring.
- Satrning toUpperCase() metodi katta harfli nusxa qaytaradi.
