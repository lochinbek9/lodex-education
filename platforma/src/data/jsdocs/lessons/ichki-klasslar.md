`Array`, `Map`, `Error` ham klass, ularni kengaytirib, o'zingizga kerakli metodlarni qo'shish mumkin. Bu tayyor prototipni o'zgartirishdan xavfsiz: global `Array` ga tegilmaydi.

## Massivni kengaytirish

```js run
class Royxat extends Array {
  boshmi() { return this.length === 0; }
  get oxirgi() { return this.at(-1); }
}
const r = new Royxat(1, 2, 5, 10, 50);
console.log(r.boshmi(), r.oxirgi, r.length); // false 50 5
const katta = r.filter(x => x >= 10);
console.log(katta); // Royxat(2) [ 10, 50 ]
console.log(katta.boshmi()); // false
```

E'tibor bering: `filter` oddiy massiv emas, **`Royxat`** qaytardi. `map`, `slice`, `splice` ham shunday. Ular natijani `this.constructor` orqali yaratadi, demak metodlarimiz zanjirda saqlanadi.

## Symbol.species

Natija oddiy massiv bo'lishini xohlasangiz, maxsus statik getter yoziladi:

```js run
class Royxat extends Array {
  boshmi() { return this.length === 0; }
  static get [Symbol.species]() { return Array; }
}
const r = new Royxat(1, 2, 3);
console.log(r.filter(x => x > 1) instanceof Royxat); // false
```

Bu kam ishlatiladigan imkoniyat. Uni uchratsangiz, nima qilishini bilsangiz kifoya.

## Konstruktor tuzog'i

`Array` bitta son argumentni **uzunlik** deb tushunadi, voris ham:

```js run
class Royxat extends Array {}
console.log(new Royxat(3).length, Royxat.of(3).length); // 3 1
```

Voris konstruktorini o'zgartirsangiz, `filter` va `map` ham buziladi: ular konstruktorga son beradi. Shuning uchun `Array` vorisida konstruktorni odatda qayta yozmaydilar, o'rniga statik fabrika qo'shadilar.

## Map ni kengaytirish

Amaliy misol — standart qiymatli `Map`:

```js run
class StandartMap extends Map {
  constructor(yarat, juftlar) {
    super(juftlar);
    this.yarat = yarat;
  }
  get(k) {
    if (!this.has(k)) this.set(k, this.yarat());
    return super.get(k);
  }
}
const guruhlar = new StandartMap(() => []);
for (const s of ["olma", "anor", "behi", "banan"]) guruhlar.get(s[0]).push(s);
console.log(guruhlar.get("b")); // [ 'behi', 'banan' ]
```

## Statiklar meros bo'lmaydi

O'z klasslarimizda `extends` statiklarni ham beradi. Tayyor klasslar orasida esa bunday bog'lanish yo'q: `Array` `Object` dan statik metodlarni olmaydi:

```js run
console.log(Object.getPrototypeOf(Array) === Object); // false
console.log(typeof Array.keys, typeof [].keys); // undefined function
```

O'z vorisimizda bog'lanish bor: `Royxat.from`, `Royxat.of` ishlaydi va `Royxat` qaytaradi.

## Kengaytirish shartmi?

`extends Array` hamma massiv metodini tashqariga ochib qo'yadi: `length = 0`, `splice`, indeks bilan yozish. Qoidasi bor to'plam (masalan, saralangan ro'yxat) uchun bu xavfli, istalgan metod tartibni buzadi. Bunday holda massivni maxfiy maydonda saqlab, faqat kerakli metodlarni oching:

```js run
class Saralangan {
  #m = [];
  qosh(x) {
    const i = this.#m.findIndex(y => y > x);
    this.#m.splice(i === -1 ? this.#m.length : i, 0, x);
    return this;
  }
  [Symbol.iterator]() { return this.#m.values(); }
}
console.log([...new Saralangan().qosh(5).qosh(1).qosh(3)]); // [ 1, 3, 5 ]
```

## Xulosa

- Tayyor klassni `extends` bilan kengaytirish mumkin, `map`/`filter` voris turini qaytaradi.
- `Array` vorisida konstruktorni o'zgartirmang.
- Qoidasi bor to'plam uchun meros o'rniga maxfiy maydon.

--- task
`KeshMap` — `Map` vorisi, ko'pi bilan `chegara` ta yozuv saqlaydi: `new KeshMap(chegara)`. Yangi kalit sig'masa, eng **uzoq ishlatilmagan** yozuv o'chirilsin. `get` va `set` yozuvni «hozirgina ishlatilgan» qiladi. (Bu — LRU kesh.)
--- starter
class KeshMap extends Map {
  constructor(chegara) {
    super();
    this.chegara = chegara;
  }
}

const k = new KeshMap(2);
k.set("a", 1).set("b", 2);
k.get("a");
k.set("c", 3);
console.log([...k.keys()]);
--- checks
const m = new KeshMap(2);
m.set("a", 1).set("b", 2);
teng(m.get("a"), 1, 'get("a")');
m.set("c", 3);
teng([...m.keys()], ["a", "c"], '"a" o\'qilgandan keyin "c" qo\'shilsa, qolgan kalitlar');
m.set("a", 10);
teng([m.size, m.get("a")], [2, 10], "Bor kalitni yangilash");
m.set("d", 4);
teng([...m.keys()], ["a", "d"], "Yangilash ham ishlatish hisoblanadi");
teng([m.get("yoq"), m.size], [undefined, 2], "Yo'q kalitni o'qish");
const u = new KeshMap(3); u.set("x", undefined).set("y", 1); u.get("x"); u.set("z", 1).set("w", 1);
teng(u.has("x"), true, "Qiymati undefined bo'lgan yozuvni o'qish ham ishlatish hisoblanadi");
tekshir(m instanceof Map, "Map vorisi bo'lishi kerak");
--- solution
class KeshMap extends Map {
  constructor(chegara) {
    super();
    this.chegara = chegara;
  }

  get(kalit) {
    if (!this.has(kalit)) return undefined;
    const qiymat = super.get(kalit);
    this.set(kalit, qiymat);
    return qiymat;
  }

  set(kalit, qiymat) {
    this.delete(kalit);
    super.set(kalit, qiymat);
    if (this.size > this.chegara) this.delete(this.keys().next().value);
    return this;
  }
}

const k = new KeshMap(2);
k.set("a", 1).set("b", 2);
k.get("a");
k.set("c", 3);
console.log([...k.keys()]);
--- expected
[ 'a', 'c' ]
--- hints
- Map qo'shilish tartibini saqlaydi. Yozuvni o'chirib, qayta qo'shsangiz, u oxiriga o'tadi.
- Eng eski kalit: this.keys().next().value.
- Metod ichida asl amal uchun super.set, super.get yozing, aks holda o'zini cheksiz chaqiradi.
