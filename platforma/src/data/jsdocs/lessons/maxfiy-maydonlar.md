Kofe mashinasini ishlatish uchun ichidagi simlarni bilish shart emas: tugma va kran yetadi. Dasturda ham shunday: **ichki** qismni tashqi **interfeysdan** ajratish — inkapsulyatsiya.

## Uch daraja

- **Ochiq** (public) — hamma joydan ko'rinadi. Odatdagi xossa va metodlar.
- **Himoyalangan** (protected) — klass va vorislari uchun. JavaScriptda faqat kelishuv: `_nom`.
- **Maxfiy** (private) — faqat klass ichida. Til qo'riqlaydi: `#nom`.

## Himoyalangan: _nom

```js run
class KofeMashina {
  _suv = 0;
  constructor(quvvat) { this._quvvat = quvvat; }
  set suv(q) { this._suv = Math.max(0, q); }
  get suv() { return this._suv; }
  get quvvat() { return this._quvvat; } // setter yo'q — faqat o'qish
}
const k = new KofeMashina(100);
k.suv = -10;
console.log(k.suv, k.quvvat); // 0 100
```

`_suv` ga tashqaridan yozish mumkin, lekin dasturchilar orasida bu qoidabuzarlik. Voris klasslar uni erkin ishlatadi.

## Maxfiy: #nom

```js run error
class Hisob {
  #balans = 0;
}
const h = new Hisob();
console.log(h.#balans);
```

`#` nomning qismi, klass ichida oldindan e'lon qilinishi shart. Metod, getter va statiklar ham maxfiy bo'la oladi:

```js run
class Hisob {
  #balans = 0;
  #tekshir(s) { if (!(s > 0)) throw new RangeError("Summa noto'g'ri"); }
  qosh(s) { this.#tekshir(s); this.#balans += s; return this; }
  get balans() { return this.#balans; }
}
const h = new Hisob().qosh(50);
h.balans = 1e6;             // setter yo'q
h["#balans"] = 1e6;         // bu — boshqa, oddiy xossa
console.log(h.balans);      // 50
```

Xususiyatlari:

- `Object.keys`, `JSON.stringify`, yoyishda ko'rinmaydi;
- `this["#balans"]` ishlamaydi, nomni o'zgaruvchidan olib bo'lmaydi;
- **voris klass ham ko'rmaydi**, unga getter yoki metod kerak;
- nomi ochiq xossa bilan to'qnashmaydi: `#suv` va `suv` birga yashaydi.

```js run error
class A { #x = 1; }
class B extends A { oqi() { return this.#x; } }
```

## Shu klassnikimi?

`#nom in obyekt` obyekt haqiqatan shu klassda yaratilganini tekshiradi:

```js run
class Token {
  #kod = "a1";
  static haqiqiymi(x) { return typeof x === "object" && x !== null && #kod in x; }
}
console.log(Token.haqiqiymi(new Token()), Token.haqiqiymi({ kod: "a1" })); // true false
```

## _ yoki #?

| | `_nom` | `#nom` |
| --- | --- | --- |
| Himoya | Kelishuv | Til darajasida |
| Voris ko'radimi | Ha | Yo'q |
| Sinovda va konsolda ko'rish | Oson | Cheklangan |

Kengaytirishga mo'ljallangan klassda `_`, haqiqatan daxlsiz ma'lumotda `#`.

## Nega bunga ovora bo'lish kerak?

- **Xato kamayadi.** Obyektni noto'g'ri holatga tushirib bo'lmaydi: hamma yozuv tekshiruvdan o'tadi.
- **O'zgartirish oson.** Ichki qism tashqarida ishlatilmaganiga ishonch bo'lsa, uni bemalol qayta yozasiz.
- **O'rganish oson.** Foydalanuvchi faqat ochiq metodlarni bilsa yetadi.

Bu himoya boshqa **dasturchidan** xatoni to'sadi, hujumchidan emas: brauzerdagi kod va ma'lumot foydalanuvchining qo'lida. Sirni klient kodiga yozmang.

## Xulosa

- `_x` — kelishuv, `#x` — til himoyasi.
- `#x` vorisga ham ko'rinmaydi.
- Tashqariga imkon qadar kam narsa oching.

--- task
`Qulf` klassi: `new Qulf(kod)` yopiq holda yaratiladi. `och(kod)` to'g'ri bo'lsa ochadi va `true`, aks holda `false` qaytaradi. Ketma-ket 3 ta xatodan keyin **bloklanadi**: to'g'ri kod ham ochmaydi. To'g'ri kod xatolar sonini nolga tushiradi. `yop()` yopadi. Tashqaridan faqat `holat` o'qilsin: `"ochiq"`, `"yopiq"`, `"bloklangan"`. Kod, xatolar soni va holat maxfiy bo'lsin.
--- starter
class Qulf {
  constructor(kod) {
    this.kod = kod;
    this.holat = "yopiq";
  }
}

const q = new Qulf("1234");
console.log(q.och("0000"), q.och("1234"), q.holat);
--- checks
const a = new Qulf("1234");
teng([a.holat, a.och("0000"), a.och("1234"), a.holat], ["yopiq", false, true, "ochiq"], "Oddiy ochish");
a.yop();
teng(a.holat, "yopiq", "yop() dan keyin");
a.och("x"); a.och("x");
teng(a.och("1234"), true, "Ikki xatodan keyin to'g'ri kod");
a.yop(); a.och("x"); a.och("x");
teng(a.holat, "yopiq", "Hisob nolga tushgani uchun yana ikki xatodan keyin");
a.och("x");
teng([a.holat, a.och("1234"), a.holat], ["bloklangan", false, "bloklangan"], "Uch xatodan keyin");
a.yop();
teng(a.holat, "bloklangan", "Bloklanganda yop()");
const b = new Qulf("7");
teng([Object.keys(b), JSON.stringify(b)], [[], "{}"], "Tashqaridan ko'rinadigan xossalar");
try { b.holat = "ochiq"; } catch {}
teng(b.holat, "yopiq", "holat ga tashqaridan yozish");
--- solution
class Qulf {
  #kod;
  #holat = "yopiq";
  #xatolar = 0;

  constructor(kod) {
    this.#kod = kod;
  }

  och(kod) {
    if (this.#holat === "bloklangan") return false;
    if (kod !== this.#kod) {
      this.#xatolar++;
      if (this.#xatolar === 3) this.#holat = "bloklangan";
      return false;
    }
    this.#xatolar = 0;
    this.#holat = "ochiq";
    return true;
  }

  yop() {
    if (this.#holat === "ochiq") this.#holat = "yopiq";
  }

  get holat() {
    return this.#holat;
  }
}

const q = new Qulf("1234");
console.log(q.och("0000"), q.och("1234"), q.holat);
--- expected
false true ochiq
--- hints
- Uch maxfiy maydon: #kod, #holat, #xatolar. holat uchun faqat getter yozing.
- och da avval bloklanganini tekshiring, keyin kodni.
- yop bloklangan qulfni «yopiq» ga aylantirib yubormasin.
