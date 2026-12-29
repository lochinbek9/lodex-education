Obyektlar haqiqiy narsalarni ifodalaydi: foydalanuvchi, buyurtma, robot. Ular faqat ma'lumot saqlamaydi, **harakat** ham qiladi. Xossa ichidagi funksiya **metod** deyiladi.

## Metod yozish

```js run
const robot = {
  nomi: "R2",
  // qisqa yozuv, salom: function () { ... } bilan deyarli bir xil
  salom() {
    console.log("Bip!");
  },
};
robot.salom(); // Bip!

robot.yur = function () { console.log("Yuryapman"); };
robot.yur(); // Yuryapman
```

## this

Metodga obyektdagi ma'lumot kerak bo'ladi. Uni `this` orqali oladi. Uning qiymati — **nuqtadan oldingi obyekt**:

```js run
const hisob = {
  egasi: "Aziza",
  qoldiq: 500,
  malumot() {
    return `${this.egasi}: ${this.qoldiq}`;
  },
};
console.log(hisob.malumot()); // Aziza: 500
```

`this` o'rniga `hisob.egasi` deb yozish ham mumkindek. Lekin obyekt boshqa nomga ko'chsa, u buziladi:

```js run error
let hisob = {
  egasi: "Aziza",
  malumot() { return hisob.egasi; },
};
const nusxa = hisob;
hisob = null;
console.log(nusxa.malumot());
```

## this chaqiruv paytida aniqlanadi

Ko'p tillarda `this` metod yozilgan joyga bog'langan. JavaScriptda esa u **har chaqiruvda** qaytadan aniqlanadi. Bitta funksiya har xil obyektda ishlashi mumkin:

```js run
function tanishtir() {
  return `Men ${this.ism}`;
}
const a = { ism: "Aziza", tanishtir };
const b = { ism: "Bobur", tanishtir };
console.log(a.tanishtir()); // Men Aziza
console.log(b.tanishtir()); // Men Bobur
```

Qoida oddiy: `obyekt.f()` — chaqiruv paytida `this` nuqtadan oldingi `obyekt`.

Obyektsiz chaqirilsa, qat'iy rejimda `this` — `undefined`. Oddiy rejimda esa global obyekt bo'lib qoladi:

```js run
"use strict";
function kim() { return this; }
console.log(kim()); // undefined
```

## this ni yo'qotish

Metodni o'zgaruvchiga olsangiz, funksiyaning **o'zi** ko'chadi, obyekt bilan aloqasi emas:

```js run error
"use strict";
const hisob = { egasi: "Aziza", malumot() { return this.egasi; } };
const f = hisob.malumot;
console.log(f());
```

Metod callback qilib uzatilganda ham xuddi shu xato chiqadi: `setTimeout(hisob.malumot, 1000)`. Yechimi — strelkaga o'rash:

```js run
"use strict";
const hisob = { egasi: "Aziza", malumot() { console.log(this.egasi); } };
setTimeout(() => hisob.malumot(), 10); // Aziza
```

Endi nuqta bilan chaqiruv strelka ichida, `this` joyida. Boshqa usul — `bind`, funksiyalar bo'limida o'tamiz.

## Strelkali funksiyada this yo'q

Strelka o'z `this` iga ega emas, uni **tashqi** funksiyadan oladi. Metod ichidagi callback uchun aynan shu kerak:

```js run
const guruh = {
  nomi: "JS-1",
  talabalar: ["Ali", "Zuhra"],
  royxat() {
    return this.talabalar.map(t => `${this.nomi}: ${t}`);
  },
};
console.log(guruh.royxat()); // [ 'JS-1: Ali', 'JS-1: Zuhra' ]
```

Lekin metodning **o'zini** strelka qilib yozmang:

```js run
const xato = {
  ism: "Aziza",
  salom: () => typeof this?.ism, // this — obyekt emas
};
console.log(xato.salom()); // undefined
```

Obyektning jingalak qavsi funksiya emas, u `this` yaratmaydi.

## Zanjir

Metod `this` ni qaytarsa, chaqiruvlarni ketma-ket ulash mumkin:

```js run
const hisoblagich = {
  qiymat: 0,
  qosh(n) { this.qiymat += n; return this; },
  ayir(n) { this.qiymat -= n; return this; },
};
console.log(hisoblagich.qosh(10).ayir(3).qosh(1).qiymat); // 8
```

## Xulosa

| Chaqiruv | `this` |
| --- | --- |
| `obyekt.metod()` | `obyekt` |
| `f()` | `undefined` (qat'iy rejim) yoki global obyekt |
| Strelka | Tashqi funksiyaning `this` i |

--- task
`kalkulyator` obyektiga uch metod yozing: `kirit(a, b)` ikki sonni obyektning `a` va `b` xossalariga saqlaydi va **obyektning o'zini** qaytaradi; `yigindi()` va `kopaytma()` saqlangan sonlar bilan hisoblaydi.
--- starter
const kalkulyator = {

};

console.log(kalkulyator.kirit(3, 5).yigindi());
console.log(kalkulyator.kopaytma());
--- checks
teng(chiqish.split("\n"), ["8", "15"], "Chiqqan natijalar");
teng(kalkulyator.kirit(2, 10).kopaytma(), 20, "kirit(2, 10).kopaytma()");
teng([kalkulyator.a, kalkulyator.b], [2, 10], "Saqlangan a va b");
const boshqa = { ...kalkulyator };
boshqa.kirit(1, 1);
teng([boshqa.yigindi(), kalkulyator.yigindi()], [2, 12], "Nusxa va asl obyekt mustaqil ishlashi (this ishlating)");
--- solution
const kalkulyator = {
  kirit(a, b) {
    this.a = a;
    this.b = b;
    return this;
  },
  yigindi() {
    return this.a + this.b;
  },
  kopaytma() {
    return this.a * this.b;
  },
};

console.log(kalkulyator.kirit(3, 5).yigindi());
console.log(kalkulyator.kopaytma());
--- expected
8
15
--- hints
- Sonlarni this.a va this.b ga yozing.
- kirit dan keyin nuqta qo'yish uchun u this ni qaytarishi kerak.
- Metodlarni strelka qilib yozmang, unda this obyekt bo'lmaydi.

--- task
Taymer kodi `this` ni yo'qotyapti. `boshla()` metodini shunday tuzatingki, 10 millisekunddan keyin `Vazifa: Hisobot` chiqsin. `setTimeout` qolsin, `eslatma` nomini metodlar ichida ishlatmang.
--- starter
"use strict";
const eslatma = {
  matn: "Hisobot",
  korsat() {
    console.log(`Vazifa: ${this.matn}`);
  },
  boshla() {
    setTimeout(this.korsat, 10);
  },
};

eslatma.boshla();
--- checks
teng(chiqish.trim(), "Vazifa: Hisobot", "Chiqqan matn");
tekshir(/setTimeout/.test(kod), "setTimeout qolsin");
teng((kod.match(/\beslatma\b/g) || []).length, 2, "«eslatma» nomi necha marta uchraydi (e'lon va chaqiruv)");
--- solution
"use strict";
const eslatma = {
  matn: "Hisobot",
  korsat() {
    console.log(`Vazifa: ${this.matn}`);
  },
  boshla() {
    setTimeout(() => this.korsat(), 10);
  },
};

eslatma.boshla();
--- expected
Vazifa: Hisobot
--- hints
- setTimeout ga metodning o'zi uzatilsa, u keyin obyektsiz chaqiriladi.
- Strelka this ni boshla metodidan oladi: () => this.korsat().
