Sakkizta turdan yettitasi primitiv: ichida bitta qiymat turadi. **Obyekt** esa ko'p ma'lumotni nomlari bilan saqlaydi. JavaScriptda deyarli hamma narsa shunga tayanadi, shuning uchun bu bo'limni puxta o'rganing.

Obyekt — «kalit: qiymat» juftliklari to'plami. Uni papkali javonga o'xshatish mumkin: har bir papkaning yorlig'i (kalit) va ichidagi hujjati (qiymat) bor.

## Yaratish

```js run
const kitob = {
  nomi: "O'tkan kunlar",
  yili: 1926,
  "javondagi soni": 12,
};
console.log(kitob.nomi, kitob.yili); // O'tkan kunlar 1926
```

Kalitning yana bir nomi — **xossa** (property). Ko'p so'zli kalit qo'shtirnoqqa olinadi. Oxirgi satrdan keyingi vergul xato emas: yangi xossa qo'shish va o'zgarishlarni Git'da ko'rish osonlashadi.

Qo'shish, o'zgartirish va o'chirish:

```js run
const kitob = { nomi: "Sarob" };
kitob.muallif = "Abdulla Qahhor"; // qo'shildi
kitob.nomi = "Sarob (roman)";     // o'zgardi
delete kitob.muallif;             // o'chdi
console.log(kitob); // { nomi: 'Sarob (roman)' }
console.log(kitob.muallif); // undefined
```

Yo'q xossani o'qish xato bermaydi, `undefined` qaytaradi.

`const` obyekt ichini qotirmaydi: xossalarni o'zgartirsa bo'ladi, faqat `kitob = ...` deb qayta tayinlab bo'lmaydi.

## Kvadrat qavs

Nuqta faqat nom qoidalariga mos kalit uchun ishlaydi. Boshqa kalitlar va **o'zgaruvchida turgan** kalit uchun kvadrat qavs kerak:

```js run
const narxlar = { olma: 12000, "qora uzum": 25000 };
console.log(narxlar["qora uzum"]); // 25000

const tanlangan = "olma"; // masalan, foydalanuvchi tanladi
console.log(narxlar[tanlangan]); // 12000
console.log(narxlar.tanlangan);  // undefined — "tanlangan" nomli xossa qidirildi
```

Oxirgi ikki satr farqi juda ko'p xatoga sabab bo'ladi.

### Hisoblanadigan kalit

Yaratish paytida kalitni ham o'zgaruvchidan olish mumkin:

```js run
const til = "uz";
const tarjima = { [til]: "Salom", [`${til}_rasmiy`]: "Assalomu alaykum" };
console.log(tarjima); // { uz: 'Salom', uz_rasmiy: 'Assalomu alaykum' }
```

## Qisqa yozuv

O'zgaruvchi nomi kalit bilan bir xil bo'lsa, bir marta yozish yetadi:

```js run
function yarat(ism, yosh) {
  return { ism, yosh, faol: true }; // ism: ism, yosh: yosh
}
console.log(yarat("Dilshod", 31)); // { ism: 'Dilshod', yosh: 31, faol: true }
```

## Kalitlar haqida

Kalit satr yoki `symbol` bo'ladi. Boshqa turlar satrga aylantiriladi:

```js run
const o = { 0: "nol", for: "band so'z ham mumkin" };
console.log(o["0"], o[0]); // nol nol
console.log(o.for);        // band so'z ham mumkin
```

Bitta istisno — tarixiy `__proto__` xossasi, unga oddiy qiymat yozib bo'lmaydi. Kalitlar foydalanuvchidan kelsa, `Map` ishlatish xavfsizroq.

## Xossa bormi: in

`undefined` bilan solishtirish deyarli har doim ishlaydi. Lekin xossa **bor**, qiymati esa `undefined` bo'lsa, faqat `in` to'g'ri javob beradi:

```js run
const profil = { ism: "Laylo", telefon: undefined };
console.log(profil.telefon === undefined); // true
console.log("telefon" in profil);          // true
console.log("email" in profil);            // false
```

`in` ning chap tomonida kalit **satr** bo'ladi. Qo'shtirnoqsiz yozilsa, shu nomli o'zgaruvchi qidiriladi. Xossa meros orqali kelmaganini tekshirish uchun `Object.hasOwn(profil, "ism")` ishlatiladi.

## for..in

Obyekt kalitlarini aylanadi:

```js run
const maosh = { Aziza: 9_000_000, Jasur: 7_500_000 };
let jami = 0;
for (const ism in maosh) {
  console.log(ism, maosh[ism]); // Aziza 9000000
  jami += maosh[ism];
}
console.log(jami); // 16500000
```

Tayyor massiv kerak bo'lsa: `Object.keys(o)`, `Object.values(o)`, `Object.entries(o)`.

### Tartib

**Butun songa o'xshash** kalitlar o'sish tartibida, qolganlari qo'shilgan tartibda keladi:

```js run
const kodlar = { "998": "O'zbekiston", "7": "Qozog'iston", "1": "AQSH" };
console.log(Object.keys(kodlar)); // [ '1', '7', '998' ]
const kodlar2 = { "+998": "O'zbekiston", "+7": "Qozog'iston" };
console.log(Object.keys(kodlar2)); // [ '+998', '+7' ]
```

Tartib muhim bo'lsa, massiv ishlating.

## Boshqa obyektlar

Bu yerdagilar oddiy obyektlar. Bir oila a'zolari: `Array` — tartiblangan ro'yxat, `Date` — sana, `Error` — xato. Ular ham obyekt, faqat qo'shimcha imkoniyatlari bor.

## Xulosa

- `o.kalit` — ma'lum nom, `o[ifoda]` — hisoblanadigan yoki g'ayrioddiy nom.
- Yo'q xossa `undefined` beradi. Borligini `"kalit" in o` tekshiradi.
- `for..in` kalitlarni aylanadi, butun sonli kalitlar oldinga o'tadi.

--- task
`boshmi(obyekt)` funksiyasini yozing: obyektda birorta ham xossa bo'lmasa `true`, bo'lsa `false`. Qiymati `undefined` bo'lgan xossa ham hisobga olinadi. `Object.keys` ishlatmay, sikl bilan yeching.
--- starter
function boshmi(obyekt) {

}

const jadval = {};
console.log(boshmi(jadval));
jadval["8:30"] = "turish";
console.log(boshmi(jadval));
--- checks
teng(boshmi({}), true, "boshmi({})");
teng(boshmi({ a: 1 }), false, "boshmi({ a: 1 })");
teng(boshmi({ a: undefined }), false, "boshmi({ a: undefined })");
teng(boshmi({ a: 0 }), false, "boshmi({ a: 0 })");
tekshir(!/Object\.(keys|values|entries)|JSON/.test(kod), "for..in sikli bilan yeching");
--- solution
function boshmi(obyekt) {
  for (const kalit in obyekt) {
    return false;
  }
  return true;
}

const jadval = {};
console.log(boshmi(jadval));
jadval["8:30"] = "turish";
console.log(boshmi(jadval));
--- expected
true
false
--- hints
- Sikl tanasi bir marta bo'lsa ham bajarilsa, demak xossa bor.
- Qiymatni tekshirish shart emas, kalitning borligi yetarli.

--- task
`sanab(matn)` funksiyasi matndagi har bir so'z necha marta uchrashini obyekt qilib qaytarsin. Katta-kichik harf farqlanmaydi, so'zlar bitta bo'sh joy bilan ajratilgan.
--- starter
function sanab(matn) {
  const natija = {};

  return natija;
}

console.log(sanab("olma anor Olma uzum olma"));
--- checks
teng(sanab("olma anor Olma uzum olma"), { olma: 3, anor: 1, uzum: 1 }, "Birinchi matn");
teng(sanab("ha"), { ha: 1 }, 'sanab("ha")');
teng(sanab("a b A B a"), { a: 3, b: 2 }, 'sanab("a b A B a")');
--- solution
function sanab(matn) {
  const natija = {};

  for (const soz of matn.toLowerCase().split(" ")) {
    natija[soz] = (natija[soz] ?? 0) + 1;
  }

  return natija;
}

console.log(sanab("olma anor Olma uzum olma"));
--- expected
{ olma: 3, anor: 1, uzum: 1 }
--- hints
- Matnni so'zlarga matn.split(" ") ajratadi.
- Kalit o'zgaruvchida turibdi, demak natija[soz].
- Birinchi uchrashda natija[soz] — undefined. Uni 0 deb oling: natija[soz] ?? 0.
