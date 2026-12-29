Strelkali funksiya oddiy funksiyaning qisqa yozuvigina emas. Unda bir necha narsa **ataylab yo'q**, va aynan shu uni callback uchun qulay qiladi.

## this yo'q

Strelkaning o'z `this` i bo'lmaydi, u tashqi funksiyadan olinadi, oddiy o'zgaruvchi kabi:

```js run
const guruh = {
  nomi: "JS-1",
  talabalar: ["Ali", "Laylo"],
  royxat() {
    return this.talabalar.map(t => `${this.nomi}: ${t}`);
  },
};
console.log(guruh.royxat()); // [ 'JS-1: Ali', 'JS-1: Laylo' ]
```

Oddiy funksiya bilan `map` uni `this` siz chaqirardi:

```js run error
"use strict";
const guruh = {
  nomi: "JS-1",
  talabalar: ["Ali"],
  royxat() {
    return this.talabalar.map(function (t) { return `${this.nomi}: ${t}`; });
  },
};
guruh.royxat();
```

`call`, `apply`, `bind` strelkaning `this` ini o'zgartira olmaydi:

```js run
const o = { n: 1, f() { return (() => this.n).call({ n: 99 }); } };
console.log(o.f()); // 1
```

### Qayerda bu xalaqit beradi?

Obyekt **metodini** strelka qilib yozmang: obyekt literali funksiya emas, `this` undan tashqaridan olinadi.

```js run
const user = {
  ism: "Aziza",
  salom: () => `Salom, ${globalThis === this ? "global" : this?.ism}`,
};
console.log(user.salom()); // Salom, global
```

Hodisa ishlovchisida `this` (bosilgan element) kerak bo'lsa ham strelka to'g'ri kelmaydi. Yaxshisi `event.currentTarget` dan foydalaning.

## arguments yo'q

`arguments` ham tashqi funksiyadan olinadi. Bu o'ram yozishda qulay:

```js run
function keyinroq(f, ms) {
  return function () {
    setTimeout(() => f.apply(this, arguments), ms); // this va arguments — tashqi funksiyaniki
  };
}
const salom = keyinroq(k => console.log("Salom,", k), 50); // — 50 ms dan keyin
salom("Bobur");
```

Strelkasiz ularni avval o'zgaruvchiga saqlash kerak edi, eski kodda uchraydigan `const self = this` shundan.

Strelkaning **o'z** argumentlari kerak bo'lsa: `(...args) => ...`.

## new bilan chaqirib bo'lmaydi

`this` yo'q, demak konstruktor bo'la olmaydi. `prototype` xossasi ham yo'q:

```js run error
const Mashina = () => {};
new Mashina();
```

`super` ham o'ziniki emas, tashqi metoddan olinadi. Buning foydasi klass merosida ko'rinadi: metod ichidagi `setTimeout(() => super.ishla())` to'g'ri ishlaydi.

## Yozilish nozikliklari

Obyekt qaytarish uchun qavs shart, aks holda `{` tana deb tushuniladi:

```js run
const xato = x => { qiymat: x };
const togri = x => ({ qiymat: x });
console.log(xato(1), togri(1)); // undefined { qiymat: 1 }
```

Strelka darhol chaqirilsa, qavsga olinadi: `(() => {...})()`.

## Qaysi birini yozish?

| Vaziyat | Tanlov |
| --- | --- |
| `map`, `filter`, `setTimeout` callback'i | Strelka |
| Obyekt yoki klass metodi | Metod: `f() {}` |
| `this` ni uzatadigan dekorator o'rami | `function` |
| Konstruktor | `class` |
| Alohida yordamchi funksiya | Ikkalasi ham |

## Xulosa

Strelkada `this`, `arguments`, `super` va `new` yo'q: birinchi uchtasi tashqi funksiyadan olinadi. U qisqa kod bo'lagi uchun, mustaqil «obyekt metodi» uchun emas.

--- task
Taymer obyekti ishlamayapti: bir joyda strelka ortiqcha, boshqa joyda esa yetishmaydi. Ikkalasini tuzating, `bind` va `self` ishlatmang.
--- starter
const taymer = {
  qoldi: 3,
  boshla: (tugadi) => {
    const id = setInterval(function () {
      this.qoldi--;
      if (this.qoldi === 0) {
        clearInterval(id);
        tugadi();
      }
    }, 20);
  },
};

taymer.boshla(() => console.log("Vaqt tugadi, qoldi:", taymer.qoldi));
setTimeout(() => { if (taymer.qoldi) throw new Error("Taymer ishlamadi"); }, 200);
--- checks
teng(chiqish, "Vaqt tugadi, qoldi: 0", "Dastur natijasi");
taymer.qoldi = 2;
await new Promise(r => taymer.boshla(r));
teng(taymer.qoldi, 0, "Qayta boshlangandan keyin qoldi");
tekshir(!/bind|self/.test(kod), "bind va self ishlatmang");
--- solution
const taymer = {
  qoldi: 3,
  boshla(tugadi) {
    const id = setInterval(() => {
      this.qoldi--;
      if (this.qoldi === 0) {
        clearInterval(id);
        tugadi();
      }
    }, 20);
  },
};

taymer.boshla(() => console.log("Vaqt tugadi, qoldi:", taymer.qoldi));
setTimeout(() => { if (taymer.qoldi) throw new Error("Taymer ishlamadi"); }, 200);
--- expected
Vaqt tugadi, qoldi: 0
--- hints
- boshla — obyekt metodi, unga o'z this i kerak: boshla(tugadi) { ... }.
- setInterval ichidagi funksiya esa this ni boshla dan olishi kerak: strelka.
