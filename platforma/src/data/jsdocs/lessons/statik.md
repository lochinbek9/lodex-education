Ba'zi funksiya va qiymatlar alohida obyektga emas, **butun klassga** tegishli. Ular `static` bilan yoziladi va klass nomi orqali chaqiriladi.

## Statik metod

```js run
class Maqola {
  constructor(nomi, sana) { this.nomi = nomi; this.sana = sana; }
  static solishtir(a, b) { return a.sana - b.sana; }
}
const maqolalar = [
  new Maqola("CSS", new Date(2026, 5, 1)),
  new Maqola("HTML", new Date(2026, 0, 1)),
];
console.log(maqolalar.sort(Maqola.solishtir)[0].nomi); // HTML
```

Solishtirish bitta maqolaning emas, ikkitasining ishi, shuning uchun u klassda turadi. Obyekt orqali chaqirib bo'lmaydi:

```js run error
class A { static f() {} }
new A().f();
```

Statik metodda `this` — klassning o'zi.

## Fabrika metodi

Obyektni bir necha usulda yaratish kerak bo'lsa, konstruktorni murakkablashtirmay, nomli metodlar yoziladi:

```js run
class Nuqta {
  constructor(x, y) { this.x = x; this.y = y; }
  static matndan(s) {
    const [x, y] = s.split(",").map(Number);
    return new this(x, y);
  }
  static markaz() { return new this(0, 0); }
}
console.log(Nuqta.matndan("3,4")); // Nuqta { x: 3, y: 4 }
```

`new Nuqta` o'rniga `new this` yozilsa, voris klassda ham to'g'ri ishlaydi: `Nuqta3D.markaz()` `Nuqta3D` qaytaradi.

Tilning o'zida ham shunday: `Array.from`, `Object.fromEntries`, `Date.now`.

## Statik xossa

```js run
class Sozlama {
  static versiya = "2.1";
  static #soni = 0;                 // klass ichida yashirin
  constructor() { Sozlama.#soni++; }
  static get soni() { return Sozlama.#soni; }
}
new Sozlama(); new Sozlama();
console.log(Sozlama.versiya, Sozlama.soni); // 2.1 2
```

Bu `Sozlama.versiya = "2.1"` deb tashqarida yozish bilan bir xil, faqat klass ichida turadi. Murakkabroq tayyorgarlik uchun `static { ... }` bloki bor, u klass yaratilganda bir marta bajariladi.

## Statiklar ham meros bo'ladi

```js run
class Hayvon {
  static sayyora = "Yer";
  static yarat(...a) { return new this(...a); }
  constructor(nomi) { this.nomi = nomi; }
}
class Quyon extends Hayvon {}
console.log(Quyon.sayyora, Quyon.yarat("Oqvoy")); // Yer Quyon { nomi: 'Oqvoy' }
console.log(Object.getPrototypeOf(Quyon) === Hayvon); // true
```

`extends` ikki bog'lanish yaratadi: `Quyon.prototype → Hayvon.prototype` (oddiy metodlar uchun) va `Quyon → Hayvon` (statiklar uchun).

O'zgaruvchan statik xossada ehtiyot bo'ling: massiv yoki obyekt bo'lsa, u hamma voris bilan **umumiy**.

## Qachon kerak?

| Statik | Oddiy metod |
| --- | --- |
| Bitta obyektga bog'liq emas | `this` dagi ma'lumot bilan ishlaydi |
| Fabrika, solishtirish, umumiy sozlama | Obyektning xatti-harakati |

Klassda faqat statik metodlar qolsa, u klass emas: oddiy funksiyalar yoki modul yozing.

## Xulosa

- `static` — klassning o'ziga tegishli, `Klass.nom` deb chaqiriladi.
- Fabrikada `new this(...)`.
- Statiklar vorisga ham o'tadi.

--- task
`Harorat` klassini to'ldiring: obyektda `c` (Selsiy) saqlansin. Fabrikalar: `Harorat.selsiydan(c)`, `Harorat.farengeytdan(f)`, `Harorat.matndan("68F")` yoki `"20C"`. Tushunarsiz matnda `SyntaxError`. `Harorat.solishtir(a, b)` saralashga mos bo'lsin. Fabrikalar voris klassda voris obyektini qaytarsin.
--- starter
class Harorat {
  constructor(c) {
    this.c = c;
  }
}

console.log(new Harorat(20));
--- checks
teng(Harorat.selsiydan(20).c, 20, "selsiydan(20)");
teng(Harorat.farengeytdan(212).c, 100, "farengeytdan(212)");
teng([Harorat.matndan("68F").c, Harorat.matndan("-5.5C").c], [20, -5.5], 'matndan("68F") va matndan("-5.5C")');
const xatoTuri = s => { try { Harorat.matndan(s); } catch (e) { return e.name; } return "xato chiqmadi"; };
teng(["issiq", "20", "C", ""].map(xatoTuri), Array(4).fill("SyntaxError"), 'matndan("issiq"), ("20"), ("C"), ("")');
teng([30, 10, 20].map(x => new Harorat(x)).sort(Harorat.solishtir).map(h => h.c), [10, 20, 30], "Saralash");
class Tana extends Harorat {}
tekshir(Tana.farengeytdan(100) instanceof Tana && Tana.matndan("36C") instanceof Tana, "Fabrika voris obyektini qaytarishi kerak");
--- solution
class Harorat {
  constructor(c) {
    this.c = c;
  }
  static selsiydan(c) {
    return new this(c);
  }
  static farengeytdan(f) {
    return new this((f - 32) * 5 / 9);
  }
  static matndan(matn) {
    const birlik = matn.at(-1);
    const sonMatni = matn.slice(0, -1);
    const son = Number(sonMatni);
    if (sonMatni.trim() === "" || Number.isNaN(son) || !["C", "F"].includes(birlik)) {
      throw new SyntaxError(`Harorat tushunarsiz: "${matn}"`);
    }
    return birlik === "C" ? this.selsiydan(son) : this.farengeytdan(son);
  }
  static solishtir(a, b) {
    return a.c - b.c;
  }
}

console.log(new Harorat(20));
--- expected
Harorat { c: 20 }
--- hints
- Fabrikalarda new this(...) yozing, new Harorat emas.
- matndan: oxirgi belgi birlik (at(-1)), qolgani son. Bo'sh satr Number da 0 beradi, uni alohida tekshiring.
