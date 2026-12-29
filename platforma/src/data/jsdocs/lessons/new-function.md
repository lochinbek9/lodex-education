Funksiya yaratishning yana bir, kam uchraydigan yo'li bor: tanasi **satr** bo'lib beriladi.

## Yozilishi

`new Function(parametr1, parametr2, ..., tana)`:

```js run
const kop = new Function("a", "b", "return a * b");
console.log(kop(3, 4)); // 12
console.log(new Function("return 42")()); // 42 — parametrsiz
```

Boshqa usullarda kod dastur yozilayotganda ma'lum bo'ladi. Bu yerda esa u ish paytida paydo bo'lishi mumkin: shablon kompilyatorlari, formulali jadvallar, kod muharrirlari shundan foydalanadi. Bu sahifadagi «Ishga tushirish» tugmasi ham sizning matningizni kodga aylantiradi.

## Yopilma yo'q

Oddiy funksiya yaratilgan joyini eslaydi. `new Function` niki esa har doim **global** muhitni:

```js run error
function yarat() {
  const maxfiy = "ichki";
  return new Function("return maxfiy");
}
yarat()();
```

Bu cheklov emas, himoya. Saytga chiqarishdan oldin kod **siqiladi**: minifikator lokal o'zgaruvchilarni `a`, `b` kabi qisqa nomlarga almashtiradi. Satr ichidagi nomni u bilmaydi, demak `maxfiy` baribir topilmas edi. Kerakli qiymatni argument qilib bering:

```js run
const f = new Function("narx", "soni", "return narx * soni");
console.log(f(500, 3)); // 1500
```

## eval

`eval(satr)` ham kodni bajaradi, lekin **joriy** muhitda: lokal o'zgaruvchilarni o'qiydi va o'zgartiradi. Bundan ham xavfliroq va dvigatel optimallashiga xalaqit beradi. Yangi kodda uchramasligi kerak.

```js run
const x = 1;
console.log(eval("x + 1")); // 2
```

## Xavfsizlik

Eng muhim qoida: **begona matnni hech qachon kod qilib bajarmang**. Formadan, manzil satridan yoki bazadan kelgan matn `new Function` yoki `eval` ga tushsa, hujumchi sahifada istalgan narsani qila oladi: foydalanuvchi nomidan so'rov yuborish, ma'lumotni o'g'irlash.

Shu sababli ko'p saytlar Content Security Policy orqali buni butunlay taqiqlaydi, bunday sahifada `new Function` xato beradi.

Odatda uning o'rniga oddiyroq yechim bor:

| Vazifa | `new Function` o'rniga |
| --- | --- |
| JSON o'qish | `JSON.parse` |
| Xossani nomi bilan olish | `obyekt[nom]` |
| Amalni nomi bilan tanlash | Funksiyalar obyekti |
| Formula hisoblash | Kichik tahlilchi yozish |

```js run
const amallar = {
  "+": (a, b) => a + b,
  "*": (a, b) => a * b,
};
const matn = "6 * 7";
const [a, belgi, b] = matn.split(" ");
console.log(amallar[belgi](+a, +b)); // 42
```

## Xulosa

- `new Function(...parametrlar, tana)` satrdan funksiya yasaydi, u faqat global o'zgaruvchilarni ko'radi.
- Begona matnni bajarish — xavfsizlik teshigi.
- Amaliy ishlarning deyarli hammasida undan qochish mumkin.

--- task
`hisobla(ifoda)` funksiyasi `eval` da yozilgan va xavfli. Uni `eval` va `Function` siz qayta yozing: `"son amal son"` ko'rinishini hisoblasin, amallar `+ - * /`. Boshqa har qanday matn uchun `null` qaytsin.
--- starter
function hisobla(ifoda) {
  return eval(ifoda);
}

console.log(hisobla("12 / 4"));
--- checks
teng(hisobla("12 / 4"), 3, 'hisobla("12 / 4")');
teng(hisobla("2.5 * -2"), -5, 'hisobla("2.5 * -2")');
teng(hisobla("7 - 10"), -3, 'hisobla("7 - 10")');
teng(hisobla("1 + 2"), 3, 'hisobla("1 + 2")');
teng(hisobla("globalThis"), null, 'hisobla("globalThis")');
teng(hisobla("1 + 2 + 3"), null, 'hisobla("1 + 2 + 3")');
teng(hisobla("a + 1"), null, 'hisobla("a + 1")');
teng(hisobla("2 toString 3"), null, 'hisobla("2 toString 3")');
tekshir(!/eval|Function/.test(kod), "eval va Function ishlatmang");
--- solution
const amallar = new Map([
  ["+", (a, b) => a + b],
  ["-", (a, b) => a - b],
  ["*", (a, b) => a * b],
  ["/", (a, b) => a / b],
]);

function hisobla(ifoda) {
  const qismlar = ifoda.split(" ");
  if (qismlar.length !== 3) return null;
  const a = Number(qismlar[0]);
  const amal = amallar.get(qismlar[1]);
  const b = Number(qismlar[2]);
  if (!amal || Number.isNaN(a) || Number.isNaN(b)) return null;
  return amal(a, b);
}

console.log(hisobla("12 / 4"));
--- expected
3
--- hints
- Matnni split(" ") bilan bo'ling, aynan uch qism bo'lishi kerak.
- Amallarni Map da saqlang. Oddiy obyektda "toString" kabi nomlar prototipdan topilib qoladi.
