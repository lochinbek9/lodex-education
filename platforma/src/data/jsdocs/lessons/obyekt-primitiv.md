Obyektlar qo'shilsa (`a + b`), ayirilsa yoki satr ichiga qo'yilsa nima bo'ladi? JavaScript operatorlarga yangi ma'no berishga ruxsat bermaydi: ikki obyekt «yig'indisi» uchinchi obyekt bo'la olmaydi. Buning o'rniga obyektlar avval **primitivga** aylantiriladi, keyin amal bajariladi.

Bu imkoniyat o'z ishingizda kam kerak bo'ladi (asosiy istisno — sanalarni ayirish). Lekin g'alati natijalarni tushunish uchun qoidasini bilish kerak.

## Uch xil kutish (hint)

Kontekstga qarab dvigatel qanday tur kutayotganini belgilaydi:

- `"string"` — satr kutiladi: `` `${o}` ``, `alert(o)`, kalit sifatida `boshqa[o]`;
- `"number"` — son kutiladi: `Number(o)`, `+o`, `a - b`, `a > b`;
- `"default"` — aniq emas: binar `+` va `==`.

Mantiqiy aylantirish yo'q: har qanday obyekt **rost**.

## Tartib

1. `obyekt[Symbol.toPrimitive](hint)` bo'lsa, faqat shu chaqiriladi.
2. Bo'lmasa, hint `"string"` da avval `toString()`, keyin `valueOf()`.
3. `"number"` va `"default"` da avval `valueOf()`, keyin `toString()`.

Birinchi **primitiv** qaytargan natija olinadi.

## Symbol.toPrimitive

```js run
const hamyon = {
  egasi: "Aziza",
  pul: 1000,
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? `${this.egasi} hamyoni` : this.pul;
  },
};
console.log(`${hamyon}`); // Aziza hamyoni
console.log(+hamyon);     // 1000
console.log(hamyon + 500); // 1500
```

Primitiv o'rniga obyekt qaytarsa, `TypeError` chiqadi.

## toString va valueOf

Eski, lekin hali ham ko'p ishlatiladigan usul. Oddiy obyektda `toString` `"[object Object]"` qaytaradi, `valueOf` esa obyektning o'zini (primitiv emas, shuning uchun e'tiborga olinmaydi):

```js run
const o = { ism: "Aziza" };
console.log(`${o}`);          // [object Object]
console.log(o.valueOf() === o); // true
```

Sahifada `[object Object]` yozuvini ko'rsangiz, demak, obyekt satrga aylangan: xossasini yoki `JSON.stringify(o)` ni chiqarish kerak edi.

Ko'pincha bitta `toString` yetarli, u hamma holat uchun ishlaydi:

```js run
const mahsulot = {
  nomi: "Choy",
  narx: 12000,
  toString() { return `${this.nomi} (${this.narx} so'm)`; },
};
console.log(`${mahsulot}`);        // Choy (12000 so'm)
console.log("Tanlandi: " + mahsulot); // Tanlandi: Choy (12000 so'm)
```

## Keyingi aylantirish

Hint natija turini **majburlamaydi**, faqat primitiv bo'lishi shart. Keyin operator o'z qoidasini qo'llaydi:

```js run
const ikki = { toString() { return "2"; } };
console.log(ikki * 2); // 4 — "2" songa aylandi
console.log(ikki + 2); // 22 — satr bilan qo'shildi
```

## Mashhur g'alati natijalar

Endi bularni tushuntira olasiz:

```js run
console.log([] + []);       // — bo'sh satr: ikkala massiv "" ga aylandi
console.log([1, 2] + [3]);  // 1,23
console.log([] + {});       // [object Object]
console.log([5] * 2);       // 10
console.log([] == false);   // true
```

Massivning `toString` metodi elementlarni vergul bilan ulaydi, bo'sh massiv esa `""` bo'ladi.

## Sana: foydali misol

`Date` da `"number"` hinti millisekundlarni, `"default"` esa satrni beradi:

```js run
const boshi = new Date(2026, 0, 1);
const oxiri = new Date(2026, 0, 31);
console.log((oxiri - boshi) / (24 * 60 * 60 * 1000)); // 30
console.log(typeof (oxiri + boshi)); // string
```

Shuning uchun sanalarni ayirish mumkin, qo'shish esa ma'nosiz satr beradi.

## Amalda nima qilish kerak?

- Tushunarli chiqish uchun obyektga `toString` yozish foydali: xabar va loglarda o'qiladi.
- Obyektlar bilan matematik amalni yashirin aylantirishga tashlamang. `a.qosh(b)` kabi ochiq metod niyatni aniq ko'rsatadi.

## Xulosa

- Obyekt amaldan oldin primitivga aylanadi, hint: `string`, `number` yoki `default`.
- Avval `Symbol.toPrimitive`, keyin `toString`/`valueOf`.
- Mantiqiy kontekstda har obyekt rost.

--- task
`masofa(metr)` funksiyasi obyekt qaytarsin. U satrda `1500` metr uchun `"1.5 km"`, `1000` dan kichigi uchun `"800 m"` bo'lib ko'rinsin. Hisob va taqqoslashda esa metrlar soni sifatida ishlasin.
--- starter
function masofa(metr) {
  return {
    metr,
  };
}

const uy = masofa(800), maktab = masofa(1500);
console.log(`${uy}, ${maktab}`);
console.log(uy + maktab, maktab > uy);
--- checks
teng(`${masofa(1500)}`, "1.5 km", "Satrda 1500 metr");
teng(`${masofa(800)}`, "800 m", "Satrda 800 metr");
teng(`${masofa(1000)}`, "1 km", "Satrda 1000 metr");
teng(masofa(800) + masofa(1500), 2300, "Qo'shish");
teng(masofa(1500) - masofa(800), 700, "Ayirish");
teng(masofa(1500) > masofa(800), true, "Taqqoslash");
--- solution
function masofa(metr) {
  return {
    metr,
    [Symbol.toPrimitive](hint) {
      if (hint !== "string") return this.metr;
      return this.metr >= 1000 ? `${this.metr / 1000} km` : `${this.metr} m`;
    },
  };
}

const uy = masofa(800), maktab = masofa(1500);
console.log(`${uy}, ${maktab}`);
console.log(uy + maktab, maktab > uy);
--- expected
800 m, 1.5 km
2300 true
--- hints
- [Symbol.toPrimitive](hint) metodini yozing.
- + uchun hint "default", > uchun "number". Demak, "string" dan boshqa hammasida sonni qaytaring.
