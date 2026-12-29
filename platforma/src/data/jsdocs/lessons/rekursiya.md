Funksiya o'zini o'zi chaqirsa, bu **rekursiya**. Masalani xuddi shunday, faqat soddaroq masalaga keltirish mumkin bo'lganda qulay.

## Ikki xil fikrlash

Darajaga ko'tarish: `daraja(2, 4)` = 16. Takrorlash bilan:

```js run
function daraja(x, n) {
  let natija = 1;
  for (let i = 0; i < n; i++) natija *= x;
  return natija;
}
console.log(daraja(2, 4)); // 16
```

Rekursiya bilan: x ning n-darajasi — bu x ko'paytirilgan (n − 1)-daraja.

```js run
function daraja(x, n) {
  if (n === 0) return 1;            // tayanch holat
  return x * daraja(x, n - 1);      // rekursiv qadam
}
console.log(daraja(2, 4)); // 16
```

Har rekursiv funksiyada ikki qism bo'lishi shart:

- **tayanch holat** — javobi darhol ma'lum, boshqa chaqiruv yo'q;
- **rekursiv qadam** — masala tayanchga **yaqinlashadi**.

## Bajarish konteksti va stek

Funksiya chaqirilganda dvigatel uning **bajarish kontekstini** yaratadi: qaysi satrda turgani, lokal o'zgaruvchilari, `this`. Ichkarida yana chaqiruv bo'lsa, joriy kontekst to'xtatib, **stek** ustiga qo'yiladi, ichkisi tugagach davom etadi.

`daraja(2, 2)` ning eng chuqur payti:

| Stek (yuqorisi — joriy) | Kutayotgan ishi |
| --- | --- |
| `x: 2, n: 0` | 1 qaytaradi |
| `x: 2, n: 1` | `2 * ?` |
| `x: 2, n: 2` | `2 * ?` |

Buni ko'rish mumkin:

```js run
function iz(n, chekinish = "") {
  console.log(`${chekinish}kirdi ${n}`);
  if (n > 0) iz(n - 1, chekinish + "  ");
  console.log(`${chekinish}chiqdi ${n}`);
}
iz(2);
```

Har kontekst xotira oladi, stek cheklangan. Tayanch holat unutilsa yoki chuqurlik juda katta bo'lsa (odatda bir necha ming – o'n ming), xato chiqadi:

```js run error
function cheksiz(n) { return cheksiz(n + 1); }
cheksiz(0);
```

Sikl bitta kontekstda ishlaydi, shuning uchun u xotirani tejaydi. Oddiy takrorlash uchun sikl, **shoxlanadigan** masala uchun rekursiya yarashadi.

## Shoxlangan ma'lumot

Kompaniya bo'limlari: har bo'lim yo xodimlar massivi, yo kichik bo'limlardan iborat obyekt. Chuqurligi oldindan noma'lum:

```js run
const kompaniya = {
  savdo: [{ ism: "Ali", maosh: 10 }, { ism: "Zuhra", maosh: 16 }],
  texnika: {
    saytlar: [{ ism: "Bobur", maosh: 20 }],
    ichki: [{ ism: "Laylo", maosh: 13 }],
  },
};
function jami(bolim) {
  if (Array.isArray(bolim)) return bolim.reduce((s, x) => s + x.maosh, 0);
  return Object.values(bolim).reduce((s, b) => s + jami(b), 0);
}
console.log(jami(kompaniya)); // 59
```

Ichma-ich sikl bilan har darajaga alohida sikl kerak bo'lardi. Rekursiya esa istalgan chuqurlikda ishlaydi. HTML daraxti, papkalar, izohlar zanjiri ham shunday tuzilgan.

## Rekursiv tuzilma: bog'langan ro'yxat

Tuzilmaning o'zi ham rekursiv ta'riflanishi mumkin. **Bog'langan ro'yxat** — qiymat va qolgan ro'yxatga havola (yoki `null`):

```js run
let royxat = { qiymat: 1, keyingi: { qiymat: 2, keyingi: { qiymat: 3, keyingi: null } } };
royxat = { qiymat: 0, keyingi: royxat };        // boshiga qo'shish — bir amal
royxat.keyingi = royxat.keyingi.keyingi;        // 1 ni olib tashlash
const chiqar = r => (r ? [r.qiymat, ...chiqar(r.keyingi)] : []);
console.log(chiqar(royxat)); // [ 0, 2, 3 ]
```

Massivda boshiga qo'shish hamma elementni suradi, bu yerda yo'q. Kamchiligi: n-elementga yetish uchun boshidan yurish kerak.

## Takroriy hisob xavfi

Fibonachchi ketma-ketligida har son oldingi ikkitasining yig'indisi. To'g'ridan-to'g'ri yozilgan rekursiya bir xil narsani qayta-qayta hisoblaydi:

```js run
let chaqiruv = 0;
function fib(n) {
  chaqiruv++;
  return n < 2 ? n : fib(n - 1) + fib(n - 2);
}
console.log(fib(20), chaqiruv); // 6765 21891
```

`fib(50)` uchun bu milliardlab chaqiruv. Natijalarni **eslab qolsak**, har son bir marta hisoblanadi:

```js run
function fib(n, kesh = new Map()) {
  if (n < 2) return n;
  if (!kesh.has(n)) kesh.set(n, fib(n - 1, kesh) + fib(n - 2, kesh));
  return kesh.get(n);
}
console.log(fib(50)); // 12586269025
```

## Xulosa

- Tayanch holat + tayanchga yaqinlashadigan qadam.
- Har chaqiruv stekda joy oladi, juda chuqur rekursiya `RangeError` beradi.
- Daraxtsimon ma'lumotda rekursiya eng tabiiy yechim.

--- task
`yoy(massiv)` — istalgan chuqurlikdagi ichma-ich massivni bitta tekis massivga aylantiring. `flat` ishlatmang.
--- starter
function yoy(massiv) {
  return massiv;
}

console.log(yoy([1, [2, [3, [4]], 5]]));
--- checks
teng(yoy([1, [2, [3, [4]], 5]]), [1, 2, 3, 4, 5], "yoy([1, [2, [3, [4]], 5]])");
teng(yoy([]), [], "yoy([])");
teng(yoy([[], [[]]]), [], "yoy([[], [[]]])");
teng(yoy(["ab", ["cd"]]), ["ab", "cd"], "Satrlar bo'linib ketmasin");
tekshir(!/\.flat/.test(kod), "flat ishlatmang");
--- solution
function yoy(massiv) {
  const natija = [];
  for (const x of massiv) {
    if (Array.isArray(x)) natija.push(...yoy(x));
    else natija.push(x);
  }
  return natija;
}

console.log(yoy([1, [2, [3, [4]], 5]]));
--- expected
[ 1, 2, 3, 4, 5 ]
--- hints
- Element massiv bo'lsa, uni yoy bilan yoyib, natijasini qo'shing. Aks holda o'zini qo'shing.
- Tayanch holat — massiv bo'lmagan element.

--- task
Papkalar daraxti berilgan: `{ nomi, hajm }` — fayl, `{ nomi, ichida: [...] }` — papka. `topYol(daraxt, nomi)` shu nomli fayl yoki papkagacha yo'lni `/` bilan qaytarsin, topilmasa `null`.
--- starter
const disk = {
  nomi: "disk",
  ichida: [
    { nomi: "rasm.png", hajm: 5 },
    { nomi: "ish", ichida: [
      { nomi: "hisobot.docx", hajm: 2 },
      { nomi: "eski", ichida: [{ nomi: "reja.txt", hajm: 1 }] },
    ] },
  ],
};

function topYol(daraxt, nomi) {

}

console.log(topYol(disk, "reja.txt"));
--- checks
teng(topYol(disk, "reja.txt"), "disk/ish/eski/reja.txt", "reja.txt");
teng(topYol(disk, "disk"), "disk", "Ildizning o'zi");
teng(topYol(disk, "ish"), "disk/ish", "Papka");
teng(topYol(disk, "yoq.txt"), null, "Yo'q fayl");
teng(topYol({ nomi: "a", ichida: [] }, "b"), null, "Bo'sh papka");
--- solution
const disk = {
  nomi: "disk",
  ichida: [
    { nomi: "rasm.png", hajm: 5 },
    { nomi: "ish", ichida: [
      { nomi: "hisobot.docx", hajm: 2 },
      { nomi: "eski", ichida: [{ nomi: "reja.txt", hajm: 1 }] },
    ] },
  ],
};

function topYol(daraxt, nomi) {
  if (daraxt.nomi === nomi) return nomi;
  for (const bola of daraxt.ichida ?? []) {
    const yol = topYol(bola, nomi);
    if (yol !== null) return `${daraxt.nomi}/${yol}`;
  }
  return null;
}

console.log(topYol(disk, "reja.txt"));
--- expected
disk/ish/eski/reja.txt
--- hints
- Tayanch: tugunning o'z nomi mos kelsa, shu nomni qaytaring.
- Bolalardan biri yo'l qaytarsa, oldiga o'z nomingizni qo'shing.
- Faylda ichida xossasi yo'q: daraxt.ichida ?? [].
