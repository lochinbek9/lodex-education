Metodni callback qilib bersangiz, `this` yo'qoladi. Bu JavaScriptda eng ko'p chalkashtiradigan holatlardan biri.

## Muammo

```js run error
"use strict";
const user = {
  ism: "Aziza",
  salom() { console.log(`Salom, ${this.ism}`); },
};
const f = user.salom; // faqat funksiya olindi, obyekt ortda qoldi
f();
```

`this` funksiyaga yopishib turmaydi, u **chaqiruv paytida** nuqtadan oldingi obyektdan olinadi. `setTimeout(user.salom, 100)`, `massiv.forEach(user.salom)`, `tugma.addEventListener("click", user.salom)` — hammasida nuqta yo'q.

## 1-yechim: o'ram

```js run
const user = { ism: "Aziza", salom() { console.log(`Salom, ${this.ism}`); } }; // — metod
setTimeout(() => user.salom(), 0); // — Salom, Aziza
```

Sodda va ko'pincha yetarli. Nozik joyi: `user` ishga tushish **paytida** o'qiladi. Shu orada o'zgaruvchi almashsa, boshqa obyekt ishlaydi.

## 2-yechim: bind

`f.bind(kontekst)` `this` i mahkamlangan yangi funksiya qaytaradi:

```js run
let user = { ism: "Aziza", salom(s) { return `${s}, ${this.ism}`; } };
const salom = user.salom.bind(user);
user = { ism: "Bobur" };
console.log(salom("Salom")); // Salom, Aziza — asl obyektga bog'langan
```

`bind` funksiyani chaqirmaydi, `call` dan farqi shu. Argumentlar odatdagidek uzatiladi.

Bog'langanini qayta bog'lab bo'lmaydi, birinchisi qoladi:

```js run
const kim = function () { return this.n; };
console.log(kim.bind({ n: 1 }).bind({ n: 2 })()); // 1
console.log(kim.bind({ n: 1 }).call({ n: 2 }));   // 1
```

## Qisman qo'llash

`bind` ga argumentlar ham berilsa, ular ham mahkamlanadi:

```js run
const kop = (a, b) => a * b;
const ikkilash = kop.bind(null, 2);
console.log([1, 2, 3].map(x => ikkilash(x))); // [ 2, 4, 6 ]
```

Umumiy funksiyadan maxsusini yasash — **qisman qo'llash** (partial application). `this` kerak bo'lmasa, `null` beriladi. Strelka bilan ham yozsa bo'ladi va odatda o'qilishi osonroq: `const ikkilash = b => kop(2, b)`.

## Qaysi birini tanlash?

| Vaziyat | Yechim |
| --- | --- |
| Bir martalik callback | `() => obyekt.metod()` |
| Funksiyani saqlab, keyin olib tashlash kerak | `const f = obyekt.metod.bind(obyekt)` |
| Klassda ko'p ishlovchi | Strelkali maydon: `bosildi = () => {...}` |

Ikkinchi satr muhim: `removeEventListener` ga aynan **o'sha** funksiya kerak. Har `bind` chaqiruvi yangi funksiya yaratadi:

```js run
const o = { f() {} };
console.log(o.f.bind(o) === o.f.bind(o)); // false
```

Klass maydonidagi strelka:

```js run
class Sanagich {
  son = 0;
  oshir = () => { this.son++; }; // this — doim shu obyekt
}
const s = new Sanagich();
const { oshir } = s;
oshir(); oshir();
console.log(s.son); // 2
```

Evaziga har obyektda funksiyaning alohida nusxasi bo'ladi.

## Xulosa

- `this` chaqiruvda aniqlanadi, metodni ajratib olsangiz, yo'qoladi.
- `bind` `this` ni (va xohlasangiz birinchi argumentlarni) mahkamlaydi, yangi funksiya qaytaradi.
- Qayta `bind` qilib bo'lmaydi.

--- task
Kod har xabarni jurnal obyektiga yozishi kerak, lekin xato beradi. `Jurnal` klassi va `yubor` funksiyasini o'zgartirmay, faqat **oxirgi qismni** tuzating.
--- starter
class Jurnal {
  yozuvlar = [];
  yoz(daraja, matn) {
    this.yozuvlar.push(`${daraja}: ${matn}`);
  }
}

function yubor(xabarlar, ishlov) {
  for (const x of xabarlar) ishlov(x);
}

const jurnal = new Jurnal();
yubor(["kirdi", "chiqdi"], jurnal.yoz);
console.log(jurnal.yozuvlar);
--- checks
teng(jurnal.yozuvlar, ["info: kirdi", "info: chiqdi"], "jurnal.yozuvlar (daraja — info)");
teng(chiqish, "[ 'info: kirdi', 'info: chiqdi' ]", "Dastur natijasi");
tekshir(/yoz\(daraja, matn\) \{/.test(kod) && /ishlov\(x\)/.test(kod), "Klass va yubor funksiyasini o'zgartirmang");
--- solution
class Jurnal {
  yozuvlar = [];
  yoz(daraja, matn) {
    this.yozuvlar.push(`${daraja}: ${matn}`);
  }
}

function yubor(xabarlar, ishlov) {
  for (const x of xabarlar) ishlov(x);
}

const jurnal = new Jurnal();
yubor(["kirdi", "chiqdi"], jurnal.yoz.bind(jurnal, "info"));
console.log(jurnal.yozuvlar);
--- expected
[ 'info: kirdi', 'info: chiqdi' ]
--- hints
- Ikki narsa yetishmaydi: this va birinchi argument (daraja).
- bind ikkalasini ham beradi: jurnal.yoz.bind(jurnal, "info").

--- task
`hammasiniBogla(obyekt)` obyektning hamma metodini o'ziga bog'lab, **shu obyektni** qaytarsin. Metod bo'lmagan xossalarga tegilmasin.
--- starter
function hammasiniBogla(obyekt) {
  return obyekt;
}

const { ismi } = hammasiniBogla({ ism: "Laylo", ismi() { return this?.ism; } });
console.log(ismi());
--- checks
const o = { n: 5, a() { return this.n; }, b(x) { return this.n + x; }, r: [1] };
const r = o.r;
const q = hammasiniBogla(o);
tekshir(q === o, "O'sha obyekt qaytishi kerak");
const { a, b } = q;
teng([a(), b(2)], [5, 7], "Ajratib olingan metodlar");
o.n = 6;
teng(a(), 6, "Obyekt o'zgargandan keyin");
tekshir(o.r === r && o.n === 6, "Boshqa xossalar o'zgarmasin");
--- solution
function hammasiniBogla(obyekt) {
  for (const [kalit, qiymat] of Object.entries(obyekt)) {
    if (typeof qiymat === "function") obyekt[kalit] = qiymat.bind(obyekt);
  }
  return obyekt;
}

const { ismi } = hammasiniBogla({ ism: "Laylo", ismi() { return this?.ism; } });
console.log(ismi());
--- expected
Laylo
--- hints
- Object.entries bilan aylaning, typeof qiymat === "function" bo'lganlarini almashtiring.
- obyekt[kalit] = qiymat.bind(obyekt).
