Obyekt yoki massivdan bir necha qiymat kerak bo'lsa, ularni birma-bir o'qish o'rniga **yoyib** olish mumkin. Asl obyekt o'zgarmaydi, qiymatlar o'zgaruvchilarga ko'chiriladi.

## Massiv

```js run
const [ism, familiya] = "Aziza Karimova".split(" ");
console.log(ism, familiya); // Aziza Karimova

const [birinchi, , uchinchi] = ["oltin", "kumush", "bronza"]; // ikkinchisi tashlandi
console.log(birinchi, uchinchi); // oltin bronza
```

O'ng tomonda istalgan iterable bo'lishi mumkin: satr, `Set`, `Map`. Chap tomonda esa mavjud o'zgaruvchi yoki xossa ham tura oladi. O'rin almashtirish shunga asoslangan:

```js run
let a = 1, b = 2;
[a, b] = [b, a];
console.log(a, b); // 2 1
```

Qolganini `...` yig'adi, u faqat oxirida turadi:

```js run
const [bosh, ...qolgan] = [1, 2, 3, 4];
console.log(bosh, qolgan); // 1 [ 2, 3, 4 ]
```

Yetishmasa, `undefined` bo'ladi. Standart qiymat `=` bilan beriladi:

```js run
const [ism = "Mehmon", shahar = "Toshkent"] = ["Bobur"];
console.log(ism, shahar); // Bobur Toshkent
```

## Obyekt

Kalit **nomi** bo'yicha olinadi, tartib ahamiyatsiz:

```js run
const mahsulot = { nomi: "Choy", narx: 12000, ombor: { soni: 5 } };
const { narx, nomi } = mahsulot;
console.log(nomi, narx); // Choy 12000
```

Boshqa nom — ikki nuqta bilan («nima: qayerga»), standart qiymat — `=` bilan, ikkalasi birga ham bo'ladi:

```js run
const sozlama = { eni: 100 };
const { eni: w, boyi: h = 200, rang = "oq" } = sozlama;
console.log(w, h, rang); // 100 200 oq
```

Standart qiymat faqat `undefined` da ishlaydi, `null` da emas. Ifoda bo'lsa, kerak bo'lgandagina hisoblanadi.

Qolgan xossalar:

```js run
const { parol, ...ochiq } = { ism: "Aziza", parol: "123", yosh: 30 };
console.log(ochiq); // { ism: 'Aziza', yosh: 30 }
```

Bu bitta xossani tashlab, nusxa olishning qulay usuli.

### e'lonsiz yozish

`let` siz yozilsa, satr boshidagi `{` blok deb tushuniladi. Qavsga oling:

```js run
let nomi, narx;
({ nomi, narx } = { nomi: "Un", narx: 9000 });
console.log(nomi, narx); // Un 9000
```

## Ichma-ich

Chap tomon ma'lumotning shaklini takrorlaydi:

```js run
const buyurtma = {
  mijoz: { ism: "Bobur" },
  mahsulotlar: ["non", "sut"],
};
const { mijoz: { ism }, mahsulotlar: [birinchi] } = buyurtma;
console.log(ism, birinchi); // Bobur non
```

Bu yerda `mijoz` degan o'zgaruvchi yaratilmadi, u faqat yo'l. Oraliq obyekt bo'lmasa, xato chiqadi, standart qiymat bilan himoyalang: `{ mijoz: { ism } = {} }`.

## Funksiya parametrlari

Ko'p ixtiyoriy parametrli funksiyada tartibni eslab qolish qiyin: `menyu("Bosh", undefined, undefined, ["a"])`. Obyekt bilan esa nomlar ko'rinib turadi:

```js run
function menyu({ sarlavha = "Nomsiz", eni = 200, bandlar = [] } = {}) {
  return `${sarlavha} (${eni}px): ${bandlar.length} band`;
}
console.log(menyu({ sarlavha: "Asosiy", bandlar: ["a", "b"] })); // Asosiy (200px): 2 band
console.log(menyu()); // Nomsiz (200px): 0 band
```

Oxiridagi `= {}` muhim: usiz `menyu()` xato beradi, chunki `undefined` ni yoyib bo'lmaydi:

```js run error
function menyu({ sarlavha }) { return sarlavha; }
menyu();
```

## Sikl va bir nechta natija

```js run
const ballar = new Map([["Ali", 70], ["Zuhra", 95]]);
for (const [ism, ball] of ballar) console.log(ism, ball); // Zuhra 95

function minMax(sonlar) {
  return { min: Math.min(...sonlar), max: Math.max(...sonlar) };
}
const { min, max } = minMax([4, 9, 2]);
console.log(min, max); // 2 9
```

## Xulosa

- `[a, , b = 1, ...r] = massiv` — o'rni bo'yicha.
- `{ kalit: nom = standart, ...r } = obyekt` — nomi bo'yicha.
- Parametrda `= {}` ni unutmang.

--- task
`tashrif(sozlama)` funksiyasini bitta destrukturizatsiyali parametr bilan qayta yozing. Tanasida `sozlama` so'zi qolmasin, natija o'zgarmasin. Argumentsiz va `manzil` siz chaqiruv ham ishlasin.
--- starter
function tashrif(sozlama) {
  const ism = sozlama.ism === undefined ? "Mehmon" : sozlama.ism;
  const shahar = sozlama.manzil.shahar === undefined ? "noma'lum" : sozlama.manzil.shahar;
  const tillar = sozlama.tillar;
  return `${ism} (${shahar}), asosiy til: ${tillar[0]}`;
}

console.log(tashrif({ ism: "Aziza", manzil: { shahar: "Buxoro" }, tillar: ["uz", "en"] }));
--- checks
teng(tashrif({ ism: "Aziza", manzil: { shahar: "Buxoro" }, tillar: ["uz", "en"] }), "Aziza (Buxoro), asosiy til: uz", "To'liq obyekt");
teng(tashrif(), "Mehmon (noma'lum), asosiy til: uz", "Argumentsiz (standart til uz)");
teng(tashrif({ tillar: ["ru"] }), "Mehmon (noma'lum), asosiy til: ru", "Faqat tillar");
teng(tashrif({ manzil: {}, tillar: [] }), "Mehmon (noma'lum), asosiy til: uz", "Bo'sh manzil va tillar");
tekshir(!/sozlama/.test(kod), "sozlama so'zi qolmasin");
--- solution
function tashrif({ ism = "Mehmon", manzil: { shahar = "noma'lum" } = {}, tillar: [til = "uz"] = [] } = {}) {
  return `${ism} (${shahar}), asosiy til: ${til}`;
}

console.log(tashrif({ ism: "Aziza", manzil: { shahar: "Buxoro" }, tillar: ["uz", "en"] }));
--- expected
Aziza (Buxoro), asosiy til: uz
--- hints
- Parametr: ({ ism = "Mehmon", ... } = {}).
- Ichki obyekt ham bo'lmasligi mumkin: manzil: { shahar = "noma'lum" } = {}.
- Massivdan birinchisi: tillar: [til = "uz"] = [].
