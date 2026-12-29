`{...}` bitta obyekt yaratadi. Bir xil tuzilishdagi ko'p obyekt kerak bo'lsa (foydalanuvchilar, menyu bandlari), **konstruktor funksiya** va `new` operatori ishlatiladi.

## Konstruktor

Texnik jihatdan bu oddiy funksiya. Ikki kelishuv bor: nomi katta harfdan boshlanadi va faqat `new` bilan chaqiriladi.

```js run
function Foydalanuvchi(ism) {
  this.ism = ism;
  this.admin = false;
}

const f = new Foydalanuvchi("Jasur");
console.log(f.ism, f.admin); // Jasur false
```

`new` bilan chaqirilganda uch ish bo'ladi:

1. Yangi bo'sh obyekt yaratilib, `this` ga yoziladi.
2. Funksiya tanasi bajariladi, odatda `this` ga xossa qo'shadi.
3. `this` qaytariladi.

```js
function Foydalanuvchi(ism) {
  // this = {};      — o'zi bajariladi
  this.ism = ism;
  this.admin = false;
  // return this;    — o'zi bajariladi
}
```

Maqsadi — obyekt yaratish kodini bir joyda saqlab, qayta ishlatish.

Strelkadan boshqa har qanday funksiya konstruktor bo'la oladi. Strelkada `this` yo'q:

```js run error
const Nuqta = (x) => { this.x = x; };
new Nuqta(1);
```

## new unutilsa

Oddiy chaqiruvda yangi obyekt yaratilmaydi. Qat'iy rejimda `this` — `undefined` va darhol xato chiqadi:

```js run error
"use strict";
function Foydalanuvchi(ism) { this.ism = ism; }
const f = Foydalanuvchi("Jasur");
```

Oddiy rejimda esa xossalar jimgina global obyektga yozilib ketadi. Bu ham `"use strict"` foydasiga bir dalil.

Funksiya ichida `new.target` chaqiruv usulini bildiradi: `new` siz `undefined` bo'ladi. Ayrim kutubxonalar shu orqali `new` ni o'zi qo'shadi:

```js run
function Foydalanuvchi(ism) {
  if (!new.target) return new Foydalanuvchi(ism);
  this.ism = ism;
}
console.log(Foydalanuvchi("Laylo").ism); // Laylo
```

Bunday erkinlik chalkashtiradi: `new` ko'rinib tursa, yangi obyekt yaratilayotgani darhol bilinadi.

## return bo'lsa

Odatda konstruktorda `return` yozilmaydi. Yozilsa: **obyekt** qaytarilsa, `this` o'rniga o'sha olinadi; primitiv qaytarilsa, e'tiborga olinmaydi.

```js run
function A() { this.x = 1; return { x: 2 }; }
function B() { this.x = 1; return 5; }
console.log(new A().x, new B().x); // 2 1
```

## Metodlar

`this` ga funksiya ham yoziladi:

```js run
function Hisob(egasi) {
  this.egasi = egasi;
  this.qoldiq = 0;
  this.kirim = function (summa) {
    this.qoldiq += summa;
  };
}
const h = new Hisob("Kamola");
h.kirim(50000);
console.log(h.egasi, h.qoldiq); // Kamola 50000
console.log(new Hisob("A").kirim === new Hisob("B").kirim); // false
```

Oxirgi satr kamchilikni ko'rsatadi: har obyekt uchun metodning alohida nusxasi yaratiladi. Prototiplar va **klasslar** buni hal qiladi:

```js run
class Hisob {
  constructor(egasi) {
    this.egasi = egasi;
    this.qoldiq = 0;
  }
  kirim(summa) { this.qoldiq += summa; }
}
const h = new Hisob("Kamola");
h.kirim(700);
console.log(h.qoldiq); // 700
```

`class` shu mexanizm ustiga qurilgan. Yangi kodda klass yoziladi, konstruktor funksiyani esa tushunish kerak: eski kod va klasslarning ichki ishlashi shunga asoslangan.

## Tayyor konstruktorlar

`new Date()`, `new Map()`, `new Set()`, `new Error("...")` — til bergan konstruktorlar. `new Number(5)`, `new String("a")` ni esa **ishlatmang**: ular primitiv emas, obyekt yaratadi va shartlarda kutilmagan natija beradi:

```js run
console.log(typeof new Number(0), typeof Number("0")); // object number
console.log(Boolean(new Number(0))); // true
```

## Xulosa

- Konstruktor — katta harfli nom, `new` bilan chaqiriladi.
- `new`: bo'sh obyekt → tana → `this` qaytadi.
- Metodlar ko'p bo'lsa, `class` yozing.

--- task
`Yiguvchi(boshlanish)` konstruktorini yozing. Unda `qiymat` xossasi (boshida `boshlanish`), `qosh(son)` va `ayir(son)` metodlari bo'lsin. Metodlar zanjir bo'lib ulansin. `new` unutilsa ham to'g'ri obyekt yaratilsin.
--- starter
function Yiguvchi(boshlanish) {

}

const y = new Yiguvchi(100);
console.log(y.qosh(50).ayir(30).qiymat);
--- checks
teng(new Yiguvchi(100).qosh(50).ayir(30).qiymat, 120, "100 + 50 - 30");
const a = new Yiguvchi(1), b = new Yiguvchi(1);
a.qosh(5);
teng([a.qiymat, b.qiymat], [6, 1], "Ikki obyekt mustaqil");
teng(Yiguvchi(7).qosh(1).qiymat, 8, "new siz chaqiruv");
tekshir(new Yiguvchi(1) instanceof Yiguvchi, "Natija Yiguvchi obyekti bo'lsin");
--- solution
function Yiguvchi(boshlanish) {
  if (!new.target) return new Yiguvchi(boshlanish);

  this.qiymat = boshlanish;

  this.qosh = function (son) {
    this.qiymat += son;
    return this;
  };
  this.ayir = function (son) {
    this.qiymat -= son;
    return this;
  };
}

const y = new Yiguvchi(100);
console.log(y.qosh(50).ayir(30).qiymat);
--- expected
120
--- hints
- new siz chaqiruvni new.target aniqlaydi, u holda new Yiguvchi(boshlanish) ni qaytaring.
- Zanjir uchun har metod this ni qaytarishi kerak.
