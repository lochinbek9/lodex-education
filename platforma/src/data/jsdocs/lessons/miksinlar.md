JavaScriptda klass faqat **bitta** otadan meros oladi. Ammo ba'zi imkoniyatlar turli klasslarga kerak: masalan, hodisa yuborish menyuga ham, foydalanuvchiga ham. **Miksin** — merossiz ulanadigan metodlar to'plami.

## Oddiy miksin

Metodlar bor obyekt, u klassning prototipiga ko'chiriladi:

```js run
const salomMiksin = {
  salom() { return `Salom, ${this.ism}`; },
  xayr() { return `Xayr, ${this.ism}`; },
};
class User {
  constructor(ism) { this.ism = ism; }
}
Object.assign(User.prototype, salomMiksin);
console.log(new User("Aziza").salom()); // Salom, Aziza
```

Bu meros emas, nusxa ko'chirish. Demak, `User` bemalol boshqa klassdan ham meros oladi: `class User extends Person`, keyin `Object.assign(...)`.

## Miksinlar orasida meros

Miksin obyektlari bir-biridan `__proto__` orqali meros olishi va `super` ishlatishi mumkin:

```js run
const aytish = { ayt(m) { return m; } };
const salomlashish = {
  __proto__: aytish,
  salom() { return super.ayt(`Salom, ${this.ism}`); },
};
class User { constructor(ism) { this.ism = ism; } }
Object.assign(User.prototype, salomlashish);
console.log(new User("Bobur").salom()); // Salom, Bobur
```

`super` metod **yozilgan** obyektning prototipini qidiradi, ko'chirilgan joyniki emas. Shuning uchun `salomlashish → aytish` bog'lanishi saqlanadi.

## Hodisalar miksini

Eng foydali misol: istalgan obyekt voqea haqida xabar bersin, boshqalar esa unga quloq solsin.

```js run
const hodisaMiksin = {
  on(nomi, f) {
    this._ishlovchilar ??= {};
    (this._ishlovchilar[nomi] ??= []).push(f);
  },
  yubor(nomi, ...args) {
    this._ishlovchilar?.[nomi]?.forEach(f => f.apply(this, args));
  },
};
class Menyu {
  tanla(band) { this.yubor("tanlandi", band); }
}
Object.assign(Menyu.prototype, hodisaMiksin);
const menyu = new Menyu();
menyu.on("tanlandi", b => console.log("Tanlandi:", b)); // — quloq soluvchi
menyu.tanla("Fayl"); // — Tanlandi: Fayl
```

`Menyu` kim quloq solayotganini bilmaydi va bilishi shart emas. Brauzer hodisalari, Node.js'dagi `EventEmitter` shu g'oyaga qurilgan.

Ro'yxat `this._ishlovchilar ??= {}` orqali **birinchi ishlatishda** obyektning o'zida yaratiladi. Uni miksinning ichiga tayyor obyekt qilib yozsangiz, hamma obyektga umumiy bo'lib qolardi.

## Klass qaytaradigan miksin

Zamonaviyroq uslub: miksin — klassni olib, uning kengaytirilganini qaytaradigan funksiya. Bunda maydon, konstruktor va `super` to'liq ishlaydi:

```js run
const Vaqtli = Ota => class extends Ota {
  yaratilgan = 1000;
  yosh(hozir) { return hozir - this.yaratilgan; }
};
const Nomli = Ota => class extends Ota {
  nomi = "nomsiz";
};
class Hujjat extends Nomli(Vaqtli(Object)) {}
const h = new Hujjat();
console.log(h.nomi, h.yosh(1500)); // nomsiz 500
```

## Ehtiyot choralari

- **Nom to'qnashuvi.** `Object.assign` klassdagi bir xil nomli metodni jimgina almashtiradi. Metod nomini aniq tanlang.
- Kutilmagan bog'liqlik: miksin `this.ism` borligiga tayansa, buni izohda yozing.
- `Object.assign` getterni hisoblab, qiymatini ko'chiradi. Getterli miksin uchun `Object.defineProperties(P, Object.getOwnPropertyDescriptors(miksin))`.

## Xulosa

- Miksin — bir necha klassga qo'shiladigan umumiy imkoniyat.
- `Object.assign(Klass.prototype, miksin)` yoki `Ota => class extends Ota {...}`.
- Miksin holatini har obyektda alohida yarating.

--- task
Hodisalar miksinini to'liq yozing: `on(nomi, f)` — obuna va **obunani bekor qiladigan funksiya** qaytaradi; `birMarta(nomi, f)` — faqat birinchi hodisada ishlaydi; `yubor(nomi, ...args)` — hamma ishlovchini `this` bilan chaqiradi va ularning sonini qaytaradi. Ishlovchi ish paytida obunani bekor qilsa ham, qolganlari o'tkazib yuborilmasin. Har obyektning obunalari alohida.
--- starter
const hodisaMiksin = {
  on(nomi, f) {

  },
  birMarta(nomi, f) {

  },
  yubor(nomi, ...args) {

  },
};

class Savat {}
Object.assign(Savat.prototype, hodisaMiksin);

const savat = new Savat();
const bekor = savat.on("qoshildi", x => console.log("+", x));
savat.yubor("qoshildi", "non");
bekor?.();
savat.yubor("qoshildi", "sut");
--- checks
class K {}
Object.assign(K.prototype, hodisaMiksin);
const a = new K(), b = new K(), r = [];
const stop = a.on("x", function (p, q) { r.push([this === a, p, q]); });
teng([a.yubor("x", 1, 2), b.yubor("x", 3, 4), a.yubor("yoq")], [1, 0, 0], "yubor qaytargan sonlar");
teng(r, [[true, 1, 2]], "this va argumentlar");
stop();
teng(a.yubor("x"), 0, "Bekor qilingandan keyin");
let n = 0;
a.birMarta("y", () => n++); a.yubor("y"); a.yubor("y");
teng(n, 1, "birMarta chaqiruvlari");
const t = [];
const s1 = a.on("z", () => { t.push(1); s1(); });
a.on("z", () => t.push(2)); a.birMarta("z", () => t.push(3)); a.on("z", () => t.push(4));
a.yubor("z"); a.yubor("z");
teng(t, [1, 2, 3, 4, 2, 4], "Ish paytida obunani bekor qilish");
--- solution
const hodisaMiksin = {
  on(nomi, f) {
    this._obunalar ??= new Map();
    if (!this._obunalar.has(nomi)) this._obunalar.set(nomi, []);
    const obuna = { f };
    this._obunalar.get(nomi).push(obuna);
    return () => {
      const royxat = this._obunalar.get(nomi);
      this._obunalar.set(nomi, royxat.filter(o => o !== obuna));
    };
  },
  birMarta(nomi, f) {
    const bekor = this.on(nomi, function (...args) {
      bekor();
      f.apply(this, args);
    });
    return bekor;
  },
  yubor(nomi, ...args) {
    const royxat = this._obunalar?.get(nomi) ?? [];
    for (const { f } of royxat) f.apply(this, args);
    return royxat.length;
  },
};

class Savat {}
Object.assign(Savat.prototype, hodisaMiksin);

const savat = new Savat();
const bekor = savat.on("qoshildi", x => console.log("+", x));
savat.yubor("qoshildi", "non");
bekor?.();
savat.yubor("qoshildi", "sut");
--- expected
+ non
--- hints
- Ro'yxatni obyektning o'zida, birinchi obunada yarating: this._obunalar ??= new Map().
- Bekor qilishda massivni splice bilan o'zgartirmang, filter bilan yangisini qo'ying: aylanayotgan eski massiv buzilmaydi.
- birMarta ni on orqali yozing: o'ram avval bekor() qiladi, keyin f ni chaqiradi.
