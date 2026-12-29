Bir xil tuzilishli ko'p obyekt kerak bo'lsa — foydalanuvchilar, mahsulotlar, oynalar — `class` ishlatiladi.

## Yozilishi

```js run
class User {
  constructor(ism) {
    this.ism = ism;
  }
  salom() {
    return `Salom, ${this.ism}`;
  }
}
const u = new User("Aziza");
console.log(u.salom()); // Salom, Aziza
```

`new User("Aziza")` yangi obyekt yaratadi va `constructor` ni shu argument bilan ishga tushiradi. Metodlar orasiga **vergul qo'yilmaydi**: bu obyekt literali emas.

## Klass aslida nima?

Klass — funksiya. Metodlari uning `prototype` ida turadi:

```js run
class User {
  constructor(ism) { this.ism = ism; }
  salom() {}
}
console.log(typeof User); // function
console.log(User === User.prototype.constructor); // true
console.log(Object.getOwnPropertyNames(User.prototype)); // [ 'constructor', 'salom' ]
```

Ya'ni metod hamma obyektga bitta, ma'lumot esa har obyektda alohida.

Shunga qaramay, bu shunchaki qisqa yozuv emas. Konstruktor funksiyadan farqlari:

- `new` siz chaqirib bo'lmaydi;
- metodlari `enumerable: false`, `for..in` da chiqmaydi;
- klass ichidagi kod doim qat'iy rejimda;
- e'londan oldin ishlatib bo'lmaydi (`let` kabi).

```js run error
class User {}
User();
```

## Klass ifodasi

Funksiya kabi, klassni ham o'zgaruvchiga olish, qaytarish, argument qilib berish mumkin:

```js run
function klassYarat(salom) {
  return class {
    ayt() { return salom; }
  };
}
const Uz = klassYarat("Assalomu alaykum");
console.log(new Uz().ayt()); // Assalomu alaykum
```

## Getter, setter, hisoblanadigan nom

```js run
class User {
  constructor(ism) { this.ism = ism; } // setter ishlaydi
  get ism() { return this._ism; }
  set ism(q) {
    if (q.trim().length < 2) throw new Error("Ism juda qisqa");
    this._ism = q.trim();
  }
  ["ayt" + "Salom"]() { return `Salom, ${this.ism}`; }
}
console.log(new User(" Bobur ").aytSalom()); // Salom, Bobur
```

## Klass maydonlari

Maydon konstruktorsiz ham e'lon qilinadi va **har obyektning o'ziga** yoziladi, prototipga emas:

```js run
class Savat {
  mahsulotlar = [];       // har obyektga yangi massiv
  valyuta = "so'm";
  qosh(x) { this.mahsulotlar.push(x); return this; }
}
const a = new Savat().qosh("non"), b = new Savat();
console.log(a.mahsulotlar.length, b.mahsulotlar.length); // 1 0
console.log(Savat.prototype.valyuta); // undefined
```

Maydonlar konstruktor tanasidan **oldin** ishga tushadi.

### this ni mahkamlash

Metodni callback qilib bersangiz, `this` yo'qoladi. Maydondagi strelka buni hal qiladi:

```js run
class Tugma {
  constructor(matn) { this.matn = matn; }
  bosildi = () => `${this.matn} bosildi`;
}
const { bosildi } = new Tugma("Saqlash");
console.log(bosildi()); // Saqlash bosildi
```

## Xulosa

```js
class Nom {
  maydon = qiymat;
  constructor(...) { ... }
  metod() { ... }
  get x() { ... }
  set x(q) { ... }
}
```

Klass — `new` bilan chaqiriladigan funksiya, metodlari prototipda, maydonlari obyektning o'zida.

--- task
`Hamyon` klassini yozing: `new Hamyon(egasi, balans = 0)`. `qosh(s)` va `yech(s)` balansni o'zgartirib, obyektning o'zini qaytarsin. Summa musbat son bo'lmasa — `RangeError`, yechishda mablag' yetmasa — `Error("Mablag' yetarli emas")`. `matn` getteri `"Aziza: 150"` ko'rinishida bersin.
--- starter
class Hamyon {

}

const h = new Hamyon("Aziza", 100);
console.log(h.qosh(80).yech(30).matn);
--- checks
const w = new Hamyon("Laylo");
teng(w.matn, "Laylo: 0", "Boshlang'ich balans");
teng(w.qosh(80).yech(30).matn, "Laylo: 50", "qosh(80).yech(30)");
const xato = f => { try { f(); } catch (e) { return [e.name, e.message]; } return ["xato chiqmadi"]; };
teng(xato(() => w.yech(1000)), ["Error", "Mablag' yetarli emas"], "Ko'p yechish");
teng([0, -5, NaN, "10"].map(s => xato(() => w.qosh(s))[0]), Array(4).fill("RangeError"), "qosh(0), qosh(-5), qosh(NaN), qosh(\"10\")");
teng(xato(() => w.yech(-5))[0], "RangeError", "yech(-5)");
teng(w.matn, "Laylo: 50", "Xatolardan keyingi balans");
--- solution
class Hamyon {
  constructor(egasi, balans = 0) {
    this.egasi = egasi;
    this.balans = balans;
  }

  tekshirSumma(s) {
    if (typeof s !== "number" || !(s > 0)) throw new RangeError("Summa musbat son bo'lishi kerak");
  }

  qosh(s) {
    this.tekshirSumma(s);
    this.balans += s;
    return this;
  }

  yech(s) {
    this.tekshirSumma(s);
    if (s > this.balans) throw new Error("Mablag' yetarli emas");
    this.balans -= s;
    return this;
  }

  get matn() {
    return `${this.egasi}: ${this.balans}`;
  }
}

const h = new Hamyon("Aziza", 100);
console.log(h.qosh(80).yech(30).matn);
--- expected
Aziza: 150
--- hints
- Umumiy tekshiruvni alohida metodga chiqaring. NaN > 0 yolg'on, demak !(s > 0) uni ham ushlaydi.
- Zanjir ishlashi uchun metodlar return this qilsin.
- Avval tekshiring, keyin balansni o'zgartiring.
