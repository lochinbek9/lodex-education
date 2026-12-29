JavaScriptda funksiya ham qiymat, uning turi — **obyekt**. Chaqirsa bo'ladigan obyekt. Demak, unda xossalar bor va yangisini qo'shish mumkin.

## name

```js run
function salomlash() {}
const kop = (a, b) => a * b;
const o = { hisobla() {} };
console.log(salomlash.name, kop.name, o.hisobla.name); // salomlash kop hisobla
console.log([() => {}][0].name === ""); // true — nomni qayerdan olishni bilmaydi
```

Nom xato xabarlarida va stekda ko'rinadi, shuning uchun muhim.

## length

E'londagi parametrlar soni. Standart qiymatlidan boshlab va `...` sanalmaydi:

```js run
console.log(((a, b) => {}).length);        // 2
console.log(((a, b = 1, c) => {}).length); // 1
console.log(((a, ...r) => {}).length);     // 1
```

Ba'zi kutubxonalar ishlovchini shu orqali ajratadi: Express'da to'rt parametrli funksiya xato ishlovchisi hisoblanadi.

```js run
function sora(javob, ...ishlovchilar) {
  for (const f of ishlovchilar) {
    if (f.length === 0) { if (javob) f(); } else f(javob);
  }
}
sora(true, () => console.log("rozi"), j => console.log("javob:", j)); // rozi
```

## O'z xossalarimiz

```js run
function salom() {
  salom.soni++;
  return "Salom";
}
salom.soni = 0;
salom(); salom();
console.log(salom.soni); // 2
```

Xossa — lokal o'zgaruvchi **emas**: `salom.soni` va funksiya ichidagi `let soni` butunlay boshqa narsalar.

Yopilma bilan solishtiring: u yerda holat tashqaridan yashirin, bu yerda esa ochiq. Qaysi biri kerakligi maqsadga bog'liq.

Kutubxonalar bu imkoniyatdan ko'p foydalanadi: bitta global nom ham funksiya, ham yordamchilar to'plami bo'ladi (jQuery'dagi `$()` va `$.ajax`, lodash'dagi `_`):

```js run
function narx(son) { return `${son} so'm`; }
narx.chegirma = (son, foiz) => narx(son * (1 - foiz / 100));
console.log(narx(500), "/", narx.chegirma(500, 10)); // 500 so'm / 450 so'm
```

## Nomli funksiya ifodasi

Ifodaga ham nom berish mumkin:

```js run
const salom = function ichki(kim) {
  return kim ? `Salom, ${kim}` : ichki("Mehmon");
};
console.log(salom()); // Salom, Mehmon
console.log(typeof ichki); // undefined — nom tashqarida ko'rinmaydi
```

Nega shunchaki `salom("Mehmon")` deb chaqirmaymiz? Tashqi o'zgaruvchi almashib qolishi mumkin:

```js run error
let salom = function (kim) {
  return kim ? `Salom, ${kim}` : salom("Mehmon");
};
const nusxa = salom;
salom = null;
console.log(nusxa());
```

Ichki nom esa doim funksiyaning o'ziga ishora qiladi. Rekursiya va o'zini olib tashlaydigan ishlovchilarda foydali. Function Declaration'da bunday «ichki» nom yo'q.

## Xulosa

- `name` — nomi, `length` — majburiy parametrlar soni.
- Funksiyaga xossa qo'shish mumkin, u ochiq holat yoki yordamchilar uchun ishlatiladi.
- Nomli ifodaning nomi faqat ichkarida ko'rinadi va ishonchli.

--- task
`sanagichYarat()` funksiya qaytarsin: har chaqiruvda navbatdagi son (0, 1, 2 ...). Uning ikki metodi bo'lsin: `qoy(n)` — keyingi chaqiruv `n` qaytaradigan qilsin; `kamaytir()` — hisobni bittaga kamaytirsin.
--- starter
function sanagichYarat() {
  let son = 0;
  return () => son++;
}

const s = sanagichYarat();
console.log(s(), s());
--- checks
const s1 = sanagichYarat();
teng([s1(), s1()], [0, 1], "Ikki chaqiruv");
s1.qoy(10);
teng([s1(), s1()], [10, 11], "qoy(10) dan keyin");
s1.kamaytir();
teng(s1(), 11, "kamaytir() dan keyin");
const s2 = sanagichYarat();
teng(s2(), 0, "Ikkinchi sanagich mustaqil bo'lishi kerak, birinchi chaqiruvi");
--- solution
function sanagichYarat() {
  let son = 0;
  const sanagich = () => son++;
  sanagich.qoy = n => { son = n; };
  sanagich.kamaytir = () => { son--; };
  return sanagich;
}

const s = sanagichYarat();
console.log(s(), s());
--- expected
0 1
--- hints
- Funksiyani o'zgaruvchiga oling, unga xossa qo'shing, keyin qaytaring.
- Metodlar ham o'sha son o'zgaruvchisini yopilma orqali ko'radi.

--- task
`yig(a)(b)(c)...` istalgancha chaqirilsin va oxirida `Number(...)` yoki arifmetik amalda yig'indini bersin: `Number(yig(1)(2)(3))` — `6`. Har bosqich mustaqil bo'lsin: saqlab qo'yilgan `yig(1)` keyingi chaqiruvlardan o'zgarmasin.
--- starter
function yig(a) {
  return b => a + b;
}

console.log(Number(yig(1)(2)));
--- checks
teng(Number(yig(1)(2)(3)), 6, "Number(yig(1)(2)(3))");
teng(yig(5)(-1)(2) + 0, 6, "yig(5)(-1)(2) + 0");
teng(Number(yig(7)), 7, "Number(yig(7))");
const bir = yig(1);
bir(100);
teng(Number(bir(2)), 3, "Saqlangan yig(1) dan keyin (2)");
--- solution
function yig(a) {
  const keyingi = b => yig(a + b);
  keyingi[Symbol.toPrimitive] = () => a;
  return keyingi;
}

console.log(Number(yig(1)(2)));
--- expected
3
--- hints
- yig(a) funksiya qaytarishi kerak, u esa yig(a + b) ni qaytarsin: shunda istalgancha davom etadi.
- Funksiya ham obyekt: unga [Symbol.toPrimitive] metodini qo'shsangiz, songa aylanganda shu ishlaydi.
