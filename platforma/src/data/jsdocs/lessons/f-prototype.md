`new F()` bilan yaratilgan obyektning prototipi qayerdan keladi? Konstruktorning oddiy, `prototype` nomli xossasidan.

## new nima qiladi?

`F.prototype` obyekt bo'lsa, `new F()` yangi obyektning `[[Prototype]]` ini unga bog'laydi:

```js run
const hayvon = { tirik: true };
function Quyon(nomi) { this.nomi = nomi; }
Quyon.prototype = hayvon;

const q = new Quyon("Oqvoy");
console.log(q.tirik, Object.getPrototypeOf(q) === hayvon); // true true
```

`F.prototype` — `F` ning **o'z prototipi emas**. Bu shunchaki xossa, uning yagona vazifasi — `new F()` paytida yangi obyektga berilish. Keyin almashtirilsa, eski obyektlarda avvalgisi qoladi, yangilariga keyingisi tushadi.

## Standart prototype

Har oddiy funksiyada `prototype` avtomatik bor va unda bitta xossa — `constructor`, funksiyaning o'ziga havola:

```js run
function Quyon() {}
console.log(Quyon.prototype.constructor === Quyon); // true
const q = new Quyon();
console.log(q.constructor === Quyon); // true — prototipdan o'qildi
```

Shu sababli obyekt kim yaratganini bilmasak ham, xuddi shundayini yasay olamiz: `new q.constructor()`.

Lekin `constructor` ishonchli emas, til uni qo'riqlamaydi. `prototype` ni butunlay almashtirsangiz, u yo'qoladi:

```js run
function Quyon() {}
Quyon.prototype = { sakra: true };
console.log(new Quyon().constructor === Quyon); // false
```

Shuning uchun almashtirmang, **qo'shing**:

```js run
function Quyon(nomi) { this.nomi = nomi; }
Quyon.prototype.sakra = function () { return `${this.nomi} sakradi`; };
const q = new Quyon("Oqvoy");
console.log(q.sakra(), q.constructor === Quyon); // Oqvoy sakradi true
```

## Klassgacha bo'lgan uslub

2015-yilgacha «klass»lar shunday yozilgan: ma'lumot konstruktorda, metodlar `prototype` da. Metod hamma obyektga **bitta**:

```js run
function Nuqta(x) {
  this.x = x;
  this.yomon = function () {};   // har obyektda yangi funksiya
}
Nuqta.prototype.yaxshi = function () {};
const a = new Nuqta(1), b = new Nuqta(2);
console.log(a.yomon === b.yomon, a.yaxshi === b.yaxshi); // false true
```

Bugungi `class` ichkarida deyarli shuni qiladi. Shuning uchun klasslarni chuqur tushunish uchun `prototype` ni bilish kerak.

## Ikki nomni adashtirmang

| Yozuv | Kimda bor | Nima |
| --- | --- | --- |
| `obyekt.__proto__` | Deyarli hamma obyektda | O'zining prototipi |
| `F.prototype` | Funksiya va klassda | `new F()` beradigan prototip |

```js run
function F() {}
const o = new F();
console.log(o.__proto__ === F.prototype);            // true
console.log(F.__proto__ === Function.prototype);     // true — F ning o'z prototipi
console.log(o.prototype);                            // undefined
```

Strelkali funksiya va metodlarda `prototype` yo'q, ularni `new` bilan chaqirib bo'lmaydi.

## Xulosa

- `new F()` → `[[Prototype]]` = `F.prototype`.
- Standart `prototype` da `constructor` bor; uni almashtirish o'rniga unga xossa qo'shing.
- Umumiy metodlar prototipda, har obyektning ma'lumoti konstruktorda.

--- task
`Stek` konstruktor funksiyasini `class` siz yozing: `qosh(x)` — ustiga qo'yadi va obyektning o'zini qaytaradi, `ol()` — ustidagini olib qaytaradi, `hajm()` — soni. Metodlar **prototipda**, elementlar har obyektda alohida, `constructor` to'g'ri bo'lsin.
--- starter
function Stek() {

}

const s = new Stek();
console.log(s.qosh(1).qosh(2).ol(), s.hajm());
--- checks
const a = new Stek(), b = new Stek();
a.qosh("x").qosh("y");
teng([a.ol(), a.hajm(), b.hajm()], ["y", 1, 0], "[a.ol(), a.hajm(), b.hajm()]");
teng(b.ol(), undefined, "Bo'sh stekdan ol()");
tekshir(["qosh", "ol", "hajm"].every(m => Object.hasOwn(Stek.prototype, m) && !Object.hasOwn(a, m)), "Metodlar Stek.prototype da bo'lishi kerak");
tekshir(a.constructor === Stek, "a.constructor === Stek bo'lishi kerak");
tekshir(!/\bclass\b/.test(kod), "class ishlatmang");
--- solution
function Stek() {
  this.elementlar = [];
}

Stek.prototype.qosh = function (x) {
  this.elementlar.push(x);
  return this;
};
Stek.prototype.ol = function () {
  return this.elementlar.pop();
};
Stek.prototype.hajm = function () {
  return this.elementlar.length;
};

const s = new Stek();
console.log(s.qosh(1).qosh(2).ol(), s.hajm());
--- expected
2 1
--- hints
- Massivni konstruktorda yarating: this.elementlar = []. Prototipda bo'lsa, hamma stekka umumiy bo'lib qoladi.
- Stek.prototype ga metodlarni bittadan qo'shing, uni butunlay almashtirsangiz, constructor yo'qoladi.
- Metodlar strelka bo'lmasin: this kerak.
