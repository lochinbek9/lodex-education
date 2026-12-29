## klass
Nima chiqadi?
```js
class A { f() {} }
console.log(typeof A, Object.keys(new A()).length);
```
+ `function 0`
- `class 1`
- `object 1`
- `function 1`
> Klass — funksiya. Metodlari obyektda emas, `A.prototype` da turadi.

## klass
Klass maydoni (`x = 1`) qayerga yoziladi?
+ Har bir yangi obyektning o'ziga
- Klassning `prototype` obyektiga
- Klassning o'ziga, statik xossa sifatida
- Global obyektga
> Shuning uchun `savat = []` maydoni hamma obyektga umumiy bo'lib qolmaydi.

## klass
Nima chiqadi?
```js
class T { n = 5; f = () => this.n; }
const { f } = new T();
console.log(f());
```
+ `5`
- `undefined`
- `TypeError`
- `null`
> Maydondagi strelka `this` ni yaratilayotgan obyektdan oladi va uni yo'qotmaydi.

## klass-merosi
Voris konstruktorida `super()` dan oldin `this` ishlatilsa, nima bo'ladi?
+ `ReferenceError`
- `this` `undefined` bo'ladi
- `this` ota klassni ko'rsatadi
- Hech narsa, tartib ahamiyatsiz
> Voris klassda obyektni ota konstruktor yaratadi, ungacha `this` yo'q.

## klass-merosi
Nima chiqadi?
```js
class A { kim() { return "A"; } }
class B extends A { kim() { return super.kim() + "B"; } }
console.log(new B().kim());
```
+ `AB`
- `B`
- `A`
- `BA`
> `super.kim()` ota metodini chaqiradi, natijasiga `"B"` qo'shildi.

## klass-merosi
Nima chiqadi?
```js
class A { n = 1; constructor() { console.log(this.n); } }
class B extends A { n = 2; }
new B();
```
+ `1`
- `2`
- `undefined`
- `ReferenceError`
> Ota konstruktori ishlayotganda voris maydonlari hali yozilmagan.

## statik
Nima chiqadi?
```js
class A { static yarat() { return new this(); } }
class B extends A {}
console.log(B.yarat() instanceof B);
```
+ `true`
- `false`
- `TypeError`
- `undefined`
> Statik metodda `this` — chaqirilgan klass, bu yerda `B`.

## statik
Statik metod qanday chaqiriladi?
+ `Klass.metod()`
- `new Klass().metod()`
- `obyekt.metod()`
- `Klass.prototype.metod()`
> U klassning o'z xossasi, obyekt uni ko'rmaydi.

## maxfiy-maydonlar
`#balans` maydonini kim o'qiy oladi?
+ Faqat shu klass ichidagi kod
- Shu klass va uning vorislari
- Shu fayldagi hamma kod
- `obyekt["#balans"]` deb yozgan har kim
> Voris uchun ham getter yoki metod kerak.

## maxfiy-maydonlar
`_nom` ko'rinishidagi xossani tashqaridan o'zgartirsa, til nima qiladi?
+ Hech narsa, bu faqat kelishuv
- `TypeError` tashlaydi
- O'zgarishni bekor qiladi
- Konsolga ogohlantirish yozadi
> Tilning haqiqiy himoyasi — `#nom`.

## ichki-klasslar
Nima chiqadi?
```js
class R extends Array {}
const r = R.of(1, 2, 3).filter(x => x > 1);
console.log(r instanceof R, r.length);
```
+ `true 2`
- `false 2`
- `true 3`
- `false 3`
> `filter` natijani o'sha klass konstruktori bilan yaratadi.

## instanceof
Nima chiqadi?
```js
console.log("a" instanceof String, [] instanceof Object);
```
+ `false true`
- `true true`
- `false false`
- `true false`
> Primitiv satr obyekt emas. Massiv zanjirida esa `Object.prototype` bor.

## instanceof
`x instanceof K` aslida nimani tekshiradi?
+ `K.prototype` `x` ning zanjirida bormi
- `x.constructor` nomi `K` ga tengmi
- `x` ning xossalari `K` nikiga mosmi
- `typeof x` natijasi `"K"` ga tengmi
> Shuning uchun `prototype` almashtirilsa, natija ham o'zgaradi.

## miksinlar
Miksinning merosdan asosiy farqi nima?
+ Bir klassga bir nechta miksin ulash mumkin
- Miksin metodlarida `this` ishlamaydi
- Miksin faqat statik metodlardan iborat bo'ladi
- Miksin klass yaratilishidan oldin ulanadi
> Ota esa bitta. Miksin metodlari prototipga ko'chiriladi va `this` odatdagidek ishlaydi.
