Obyektni tarmoqdan yuborish yoki faylga saqlash uchun uni satrga aylantirish kerak. **JSON** (JavaScript Object Notation) — shu ishning umumiy tili: uni deyarli hamma dasturlash tili tushunadi.

## JSON.stringify

```js run
const talaba = { ism: "Aziza", yosh: 20, kurslar: ["js", "sql"], turmush: null };
const json = JSON.stringify(talaba);
console.log(typeof json); // string
console.log(json); // {"ism":"Aziza","yosh":20,"kurslar":["js","sql"],"turmush":null}
```

JSON sintaksisi JavaScript obyektidan qat'iyroq: kalitlar va satrlar faqat **qo'shtirnoqda**, oxirgi vergul va izoh yo'q.

Qo'llanadigan turlar: obyekt, massiv, satr, son, `true`/`false`, `null`. Qolganlari yo'qoladi yoki o'zgaradi:

```js run
console.log(JSON.stringify({ f() {}, u: undefined, [Symbol("s")]: 1, son: NaN })); // {"son":null}
console.log(JSON.stringify([undefined, () => 1])); // [null,null]
console.log(JSON.stringify({ m: new Map([[1, 2]]) })); // {"m":{}}
```

`Map` jimgina bo'sh obyektga aylandi. `bigint` esa xato beradi. Halqali havola ham:

```js run error
const xona = { raqam: 23 };
const yigilish = { joy: xona };
xona.band = yigilish;
JSON.stringify(xona);
```

## Tanlash: ikkinchi argument

Massiv berilsa, faqat o'sha kalitlar kiradi (hamma darajada):

```js run
const f = { ism: "Aziza", parol: "123", manzil: { shahar: "Xiva", uy: 5 } };
console.log(JSON.stringify(f, ["ism", "manzil", "shahar"])); // {"ism":"Aziza","manzil":{"shahar":"Xiva"}}
```

Funksiya berilsa, har juftlik uchun chaqiriladi va qaytargan qiymati yoziladi. `undefined` — tashlab yuborish:

```js run
const f = { ism: "Aziza", parol: "123", rollar: new Set(["admin"]) };
const json = JSON.stringify(f, (kalit, qiymat) => {
  if (kalit === "parol") return undefined;
  return qiymat instanceof Set ? [...qiymat] : qiymat;
});
console.log(json); // {"ism":"Aziza","rollar":["admin"]}
```

Birinchi chaqiruvda kalit — bo'sh satr, qiymat — obyektning o'zi. Uni ham qaytarish kerak.

## Chiroyli ko'rinish: uchinchi argument

```js run
const chiroyli = JSON.stringify({ a: 1, b: 2 }, null, 2);
console.log(chiroyli);
console.log(chiroyli.split("\n").length); // 4 — har xossa alohida qatorda
```

Log va sozlama fayllari uchun qulay. Tarmoqqa yuborishda kerak emas, hajmni oshiradi.

## toJSON

Obyekt o'zining JSON ko'rinishini belgilashi mumkin. `Date` da shunday metod bor, shuning uchun sana ISO satriga aylanadi:

```js run
const narx = { summa: 5000, valyuta: "UZS", toJSON() { return `${this.summa} ${this.valyuta}`; } };
console.log(JSON.stringify({ narx, sana: new Date(0) })); // {"narx":"5000 UZS","sana":"1970-01-01T00:00:00.000Z"}
```

## JSON.parse

```js run
const o = JSON.parse('{"ism":"Aziza","ballar":[5,4]}');
console.log(o.ballar[1]); // 4
```

Noto'g'ri JSON xato beradi. Tashqaridan kelgan matnni har doim `try..catch` bilan o'qing:

```js run error
JSON.parse("{ism: 'Aziza'}");
```

### Tiklash

Sana satr bo'lib qaytadi, `Date` emas. Ikkinchi argument har qiymatni tiklash imkonini beradi:

```js run
const json = '{"nomi":"Imtihon","sana":"2026-06-01T09:00:00.000Z"}';
const oddiy = JSON.parse(json);
console.log(typeof oddiy.sana); // string
const tadbir = JSON.parse(json, (k, v) => (k === "sana" ? new Date(v) : v));
console.log(tadbir.sana.getUTCMonth()); // 5
```

## Nimalarga e'tibor berish kerak?

- Parol, token kabi maxfiy maydonlar JSON'ga tushib ketmasin: serverga yuborishdan oldin kerakli maydonlarni tanlang.
- Katta butun identifikatorlar (2⁵³ dan ortiq) `parse` da aniqligini yo'qotadi, ularni server satr qilib yuborishi kerak.
- Kelgan JSON to'g'ri sintaksisda bo'lsa ham, **kutilgan maydonlar bor** degani emas. Tekshiring.

## Xulosa

- `stringify(qiymat, tanlov, bo'shliq)`, `parse(matn, tiklovchi)`.
- Funksiya, `undefined` va symbol tushib qoladi, `Map`/`Set` bo'sh obyekt bo'ladi, sana satrga aylanadi.
- Halqali havola va `bigint` xato beradi.

--- task
`saqla(holat)` va `tikla(matn)` funksiyalarini yozing. `holat` ichida (istalgan chuqurlikda) `Map`, `Set` va oddiy qiymatlar bo'lishi mumkin, `tikla(saqla(holat))` ularni asl turida qaytarsin. `tikla` ga buzuq matn kelsa, `null` qaytarsin.
--- starter
function saqla(holat) {
  return JSON.stringify(holat);
}

function tikla(matn) {
  return JSON.parse(matn);
}

const asl = { savat: new Map([["non", 2]]), korilgan: new Set([1, 5]), til: "uz" };
const qaytgan = tikla(saqla(asl));
console.log(qaytgan);
--- checks
const h = { savat: new Map([["non", 2]]), ichki: { korilgan: new Set([1, 5]) }, royxat: [1, null, "x"], til: "uz" };
const matn = saqla(h);
teng(typeof matn, "string", "saqla natijasining turi");
const q = tikla(matn);
tekshir(q.savat instanceof Map && q.savat.get("non") === 2, "Map tiklanishi kerak");
tekshir(q.ichki.korilgan instanceof Set && q.ichki.korilgan.has(5), "Ichki obyektdagi Set tiklanishi kerak");
teng([q.royxat, q.til], [[1, null, "x"], "uz"], "Oddiy qiymatlar");
const ichma = tikla(saqla(new Map([["a", new Set([7])]])));
tekshir(ichma instanceof Map && ichma.get("a") instanceof Set, "Map ichidagi Set");
teng(tikla("{buzuq"), null, 'tikla("{buzuq")');
--- solution
function saqla(holat) {
  return JSON.stringify(holat, (kalit, qiymat) => {
    if (qiymat instanceof Map) return { $tur: "Map", qiymat: [...qiymat] };
    if (qiymat instanceof Set) return { $tur: "Set", qiymat: [...qiymat] };
    return qiymat;
  });
}

function tikla(matn) {
  try {
    return JSON.parse(matn, (kalit, q) => {
      if (q?.$tur === "Map") return new Map(q.qiymat);
      if (q?.$tur === "Set") return new Set(q.qiymat);
      return q;
    });
  } catch {
    return null;
  }
}

const asl = { savat: new Map([["non", 2]]), korilgan: new Set([1, 5]), til: "uz" };
const qaytgan = tikla(saqla(asl));
console.log(qaytgan);
--- expected
{ savat: Map(1) { 'non' => 2 }, korilgan: Set(2) { 1, 5 }, til: 'uz' }
--- hints
- stringify ning ikkinchi argumentida Map ni belgili oddiy obyektga aylantiring: { $tur: "Map", qiymat: [...] }.
- parse ning ikkinchi argumentida belgini tanib, new Map(...) qaytaring. Tiklovchi ichki qiymatlardan boshlab chaqiriladi.
- Buzuq matn uchun try { ... } catch { return null; }.
