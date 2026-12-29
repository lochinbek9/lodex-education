Obyekt nomli qiymatlarni saqlaydi. **Tartib** muhim bo'lsa (foydalanuvchilar ro'yxati, qatorlar, navbat), massiv kerak.

## Yaratish va o'qish

```js run
const mevalar = ["olma", "anor", "uzum"];
console.log(mevalar[0], mevalar.length); // olma 3
mevalar[2] = "nok";       // almashtirish
mevalar[3] = "behi";      // qo'shish
console.log(mevalar);     // [ 'olma', 'anor', 'nok', 'behi' ]
console.log(mevalar.at(-1)); // behi — oxirgi element
```

Elementlar 0 dan sanaladi va istalgan turda bo'lishi mumkin. `mevalar[-1]` — `undefined`, chunki "-1" nomli xossa yo'q.

## Ikki uchidan ishlash

| | Oxiri | Boshi |
| --- | --- | --- |
| Qo'shish | `push` | `unshift` |
| Olib tashlash | `pop` | `shift` |

```js run
const navbat = ["Ali", "Vali"];
navbat.push("Salim");
console.log(navbat.shift()); // Ali — olib tashlangan element qaytadi
console.log(navbat);         // [ 'Vali', 'Salim' ]
console.log(navbat.push("Karim")); // 3 — yangi uzunlik qaytadi
```

`push` + `shift` — **navbat** (birinchi kelgan birinchi ketadi), `push` + `pop` — **stek** (oxirgi kelgan birinchi ketadi).

**Tezlik.** `push`/`pop` tez: qolgan elementlar joyidan qo'zg'almaydi. `shift`/`unshift` da hamma elementning raqami o'zgaradi, katta massivda sekin.

## Ichki tuzilishi

Massiv — maxsus obyekt: `typeof []` — `"object"`, u havola bo'yicha ko'chiriladi:

```js run
const a = [1, 2];
const b = a;
b.push(3);
console.log(a); // [ 1, 2, 3 ]
console.log(Array.isArray(a)); // true
```

Dvigatel elementlarni xotirada yonma-yon joylaydi. `massiv.nom = 5` kabi oddiy xossa qo'shish yoki `massiv[1000]` bilan katta bo'shliq qoldirish bu optimallashni buzadi.

## Aylanish

```js run
const shaharlar = ["Nukus", "Termiz"];
for (const shahar of shaharlar) console.log(shahar); // Nukus

for (let i = 0; i < shaharlar.length; i++) {
  console.log(i, shaharlar[i]); // 1 Termiz
}
for (const [i, shahar] of shaharlar.entries()) {
  console.log(i, shahar); // 0 Nukus
}
```

`for..in` ni massivda ishlatmang: u qo'shimcha xossalarni ham aylanadi, indekslari satr va sekinroq.

## length haqida

`length` — elementlar soni emas, **eng katta indeks + 1**:

```js run
const a = [];
a[99] = "oxirgi";
console.log(a.length); // 100

const b = [1, 2, 3, 4, 5];
b.length = 2;          // qisqartirildi, qaytarib bo'lmaydi
console.log(b);        // [ 1, 2 ]
b.length = 0;          // tozalashning eng qisqa yo'li
console.log(b);        // []
```

## new Array tuzog'i

```js run
console.log(new Array(3).length);      // 3 — uchta bo'sh joy
console.log(new Array("3").length);    // 1
console.log(Array(3).fill(0));         // [ 0, 0, 0 ]
console.log(Array.from({ length: 3 }, (_, i) => i * 10)); // [ 0, 10, 20 ]
```

Odatda `[]` yozing. Ma'lum uzunlikdagi massiv uchun `Array.from`.

`fill` ga obyekt berilsa, hamma katakda **bitta** obyekt turadi:

```js run
const xato = Array(2).fill([]);
xato[0].push("x");
console.log(xato); // [ [ 'x' ], [ 'x' ] ]
const togri = Array.from({ length: 2 }, () => []);
togri[0].push("x");
console.log(togri); // [ [ 'x' ], [] ]
```

## Ko'p o'lchovli massiv

```js run
const jadval = [
  [1, 2, 3],
  [4, 5, 6],
];
console.log(jadval[1][2]); // 6
for (const qator of jadval) console.log(qator.join(" ")); // 4 5 6
```

## Taqqoslash

`==` va `===` massivlarda havolani solishtiradi, ichini emas:

```js run
console.log([1] === [1]); // false
const tengmi = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);
console.log(tengmi([1, 2], [1, 2])); // true
```

## Xulosa

- `push`/`pop` oxirida, `shift`/`unshift` boshida. Boshidagisi sekin.
- `at(-1)` — oxirgi element. `length` ni kamaytirsangiz, massiv qisqaradi.
- Aylanish uchun `for..of`.

--- task
`engKattaQism(sonlar)` — ketma-ket turgan elementlardan iborat qismlar orasida eng katta yig'indini toping. Hamma son manfiy bo'lsa, `0` (hech narsa olinmaydi). Massivni bir marta aylanib yeching.
--- starter
function engKattaQism(sonlar) {

}

console.log(engKattaQism([-1, 2, 3, -9, 11]));
--- checks
teng(engKattaQism([-1, 2, 3, -9]), 5, "[-1, 2, 3, -9]");
teng(engKattaQism([2, -1, 2, 3, -9]), 6, "[2, -1, 2, 3, -9]");
teng(engKattaQism([-1, 2, 3, -9, 11]), 11, "[-1, 2, 3, -9, 11]");
teng(engKattaQism([1, 2, 3]), 6, "[1, 2, 3]");
teng(engKattaQism([-1, -2]), 0, "[-1, -2]");
teng(engKattaQism([]), 0, "[]");
teng(engKattaQism(Array.from({ length: 200000 }, (_, i) => (i % 2 ? -1 : 2))), 100001, "200 000 elementli massiv");
--- solution
function engKattaQism(sonlar) {
  let eng = 0;
  let joriy = 0;
  for (const son of sonlar) {
    joriy = Math.max(0, joriy + son);
    eng = Math.max(eng, joriy);
  }
  return eng;
}

console.log(engKattaQism([-1, 2, 3, -9, 11]));
--- expected
11
--- hints
- Joriy yig'indini yuritib boring. U manfiy bo'lib qolsa, davom ettirishdan foyda yo'q: noldan boshlang.
- Har qadamda eng katta qiymatni alohida o'zgaruvchida saqlang.

--- task
`kvadratJadval(n)` — `n × n` o'lchamli ko'paytirish jadvali qaytarsin: `jadval[i][j]` — `(i + 1) * (j + 1)`. Qatorlar mustaqil massivlar bo'lsin.
--- starter
function kvadratJadval(n) {
  return Array(n).fill(Array(n).fill(0));
}

console.log(kvadratJadval(3));
--- checks
teng(kvadratJadval(3), [[1, 2, 3], [2, 4, 6], [3, 6, 9]], "kvadratJadval(3)");
teng(kvadratJadval(1), [[1]], "kvadratJadval(1)");
const j = kvadratJadval(2);
j[0][0] = 100;
teng(j[1][0], 2, "Birinchi qator o'zgarganda ikkinchisi");
--- solution
function kvadratJadval(n) {
  return Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i + 1) * (j + 1)));
}

console.log(kvadratJadval(3));
--- expected
[ [ 1, 2, 3 ], [ 2, 4, 6 ], [ 3, 6, 9 ] ]
--- hints
- fill hamma qatorga bitta massivni qo'yadi.
- Array.from({ length: n }, (_, i) => ...) har qator uchun funksiyani qaytadan chaqiradi.
