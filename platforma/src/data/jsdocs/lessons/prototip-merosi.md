`user` obyekti bor, unga juda o'xshash `admin` kerak. Hammasini ko'chirish o'rniga `admin` ni `user` **ustiga qurish** mumkin. JavaScriptda meros aynan shunday ishlaydi.

## [[Prototype]]

Har obyektda yashirin `[[Prototype]]` xossasi bor: u yo `null`, yo boshqa obyektga havola. Shu boshqa obyekt **prototip** deyiladi.

Obyektda topilmagan xossa prototipdan **o'qiladi**:

```js run
const hayvon = {
  oyoq: 4,
  yur() { return `${this.nomi} yuryapti`; },
};
const quyon = { nomi: "Oqvoy", __proto__: hayvon };
console.log(quyon.oyoq, "/", quyon.yur()); // 4 / Oqvoy yuryapti
```

Zanjir uzunroq bo'lishi mumkin: `uzunquloq → quyon → hayvon → Object.prototype → null`. Qidiruv shu tartibda davom etadi, hech qayerda bo'lmasa — `undefined`.

Ikki cheklov: zanjir aylana bo'la olmaydi va prototip faqat obyekt yoki `null` bo'ladi.

`__proto__` — `[[Prototype]]` ning eski getter/setteri. Literal ichida `{ __proto__: x }` yozish normal, boshqa joyda `Object.getPrototypeOf` va `Object.setPrototypeOf` ishlatiladi.

## Yozish prototipga tegmaydi

```js run
const hayvon = { yur() { return "yuryapti"; } };
const quyon = { __proto__: hayvon };
quyon.yur = () => "sakrayapti"; // o'zida yangi xossa paydo bo'ldi
console.log(quyon.yur(), hayvon.yur()); // sakrayapti yuryapti
delete quyon.yur;
console.log(quyon.yur()); // yuryapti
```

Istisno — setter: u prototipda bo'lsa, yozuv o'sha setterni chaqiradi.

## this kimga tegishli?

Metod qayerdan topilganidan qat'i nazar, `this` — **nuqtadan oldingi** obyekt:

```js run
const hayvon = { uxla() { this.uxlayapti = true; } };
const quyon = { __proto__: hayvon };
quyon.uxla();
console.log(quyon.uxlayapti, hayvon.uxlayapti); // true undefined
```

Demak, metodlar umumiy, holat esa har obyektda o'ziniki. Merosning butun foydasi shunda.

### Umumiy havola tuzog'i

Yozish emas, **o'zgartirish** bo'lsa, ish boshqacha:

```js run
const olmaxon = { oshqozon: [], ye(x) { this.oshqozon.push(x); } };
const tez = { __proto__: olmaxon };
const dangasa = { __proto__: olmaxon };
tez.ye("yong'oq");
console.log(dangasa.oshqozon); // [ "yong'oq" ] — nega?
```

`this.oshqozon.push` avval `oshqozon` ni **o'qiydi**. U `tez` da yo'q, prototipdagi umumiy massiv topiladi. Yechim: har obyektning o'z massivi bo'lsin yoki `this.oshqozon = [...this.oshqozon, x]` deb yozilsin.

## Aylanish

`for..in` meros xossalarni ham beradi, `Object.keys` esa faqat o'zinikini:

```js run
const hayvon = { oyoq: 4 };
const quyon = { nomi: "Oqvoy", __proto__: hayvon };
const hammasi = [];
for (const k in quyon) hammasi.push(k);
console.log(hammasi, Object.keys(quyon)); // [ 'nomi', 'oyoq' ] [ 'nomi' ]
console.log(Object.hasOwn(quyon, "oyoq"), "oyoq" in quyon); // false true
```

`toString` ham meros, lekin `for..in` da chiqmaydi: u `enumerable: false`.

## Tezlik

Xossa zanjirda qayerda turgani deyarli ahamiyatsiz, dvigatel joyini eslab qoladi. Ammo mavjud obyektning prototipini keyin **almashtirish** (`setPrototypeOf`) bu optimallashni buzadi. Uni yaratish paytida belgilang.

## Xulosa

- Topilmagan xossa prototipdan o'qiladi, yozuv obyektning o'ziga tushadi.
- `this` — har doim nuqtadan oldingi obyekt.
- Prototipdagi massiv va obyektlar hamma merosxo'rga umumiy.

--- task
Sozlamalar uch darajali: standart → jamoa → foydalanuvchi. `sozlamaYarat(standart, jamoa, foydalanuvchi)` shunday obyekt qaytarsinki, xossa avval foydalanuvchidan, keyin jamoadan, keyin standartdan olinsin. Keyinchalik `standart` o'zgarsa, natijada ham ko'rinsin. Natijaga yozish uch asl obyektning **hech birini** o'zgartirmasin; asl obyektlarning prototipiga ham tegmang.
--- starter
function sozlamaYarat(standart, jamoa, foydalanuvchi) {
  return { ...standart, ...jamoa, ...foydalanuvchi };
}

const standart = { til: "uz", shrift: 14 };
const s = sozlamaYarat(standart, { shrift: 16 }, {});
standart.mavzu = "tun";
console.log(s.til, s.shrift, s.mavzu);
--- checks
const a = { til: "uz", shrift: 14, mavzu: "kun" }, b = { shrift: 16 }, c = { mavzu: "tun" };
const n = sozlamaYarat(a, b, c);
teng([n.til, n.shrift, n.mavzu], ["uz", 16, "tun"], "Uch darajadan o'qish");
a.yangi = 1;
teng(n.yangi, 1, "standart ga keyin qo'shilgan xossa");
n.til = "ru";
teng([n.til, a.til, b.til, c.til], ["ru", "uz", undefined, undefined], "Natijaga yozish");
teng([a, b, c].map(x => Object.getPrototypeOf(x) === Object.prototype), [true, true, true], "Asl obyektlarning prototipi o'zgarmasligi");
--- solution
function sozlamaYarat(standart, jamoa, foydalanuvchi) {
  const jamoaniki = { __proto__: standart, ...jamoa };
  return { __proto__: jamoaniki, ...foydalanuvchi };
}

const standart = { til: "uz", shrift: 14 };
const s = sozlamaYarat(standart, { shrift: 16 }, {});
standart.mavzu = "tun";
console.log(s.til, s.shrift, s.mavzu);
--- expected
uz 16 tun
--- hints
- Yoyish nusxa oladi, shuning uchun keyingi o'zgarish ko'rinmaydi. standart prototip bo'lishi kerak.
- Oraliq obyekt yarating: { __proto__: standart, ...jamoa }, keyin uning ustiga foydalanuvchiniki.
