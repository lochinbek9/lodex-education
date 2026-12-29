JavaScript har yili yangilanadi. Dvigatellar yangi imkoniyatlarni turli tezlikda qo'shadi, foydalanuvchilarning bir qismi esa brauzerini yangilamaydi. Shunda savol tug'iladi: zamonaviy kod yozib, uni eskiroq muhitda ham qanday ishlatamiz? Ikki vosita bor: **transpilyator** va **polifil**.

## Transpilyator — yangi sintaksis uchun

Transpilyator manba kodni boshqa, eskiroq sintaksisdagi kodga o'giradi. Eski dvigatel `??` ni tushunmaydi va butun fayl sintaksis xatosi bilan to'xtaydi. Transpilyator uni shunday almashtiradi:

```js run
const boy = 0;

// yozganimiz
const a = boy ?? 100;

// transpilyatordan keyin
const b = boy !== null && boy !== undefined ? boy : 100;

console.log(a, b); // 0 0
```

Natija bir xil. Mashhur transpilyatorlar: [Babel](https://babeljs.io/), [SWC](https://swc.rs/), [esbuild](https://esbuild.github.io/), TypeScript kompilyatori. Odatda ularni qo'lda chaqirmaysiz: Vite yoki webpack yig'ish paytida o'zi ishlatadi.

## Polifil — yangi funksiyalar uchun

Yangi imkoniyat faqat sintaksis emas, tayyor **metodlar** ham bo'ladi: `Array.prototype.at`, `Object.groupBy`, `structuredClone`. Ularni sintaksis o'girish bilan hal qilib bo'lmaydi, lekin yetishmasa, o'zimiz yozib qo'yishimiz mumkin. «Bo'shliqni to'ldiradigan» bunday skript **polifil** deyiladi.

Masalan, `Math.trunc` yo'q bo'lgan muhit uchun:

```js run
if (!Math.trunc) {
  Math.trunc = function (son) {
    return son < 0 ? Math.ceil(son) : Math.floor(son);
  };
}
console.log(Math.trunc(-4.7)); // -4
```

`if` muhim: tayyor, tez va aniq ishlaydigan ichki metodni o'zimizniki bilan bosib yubormaymiz.

Murakkabroq misol — massivning `at` metodi. Manfiy indeksni oxiridan sanaydi:

```js run
function at(massiv, n) {
  n = Math.trunc(n) || 0;          // NaN va undefined → 0
  if (n < 0) n += massiv.length;
  return massiv[n];
}
const kunlar = ["Du", "Se", "Ch"];
console.log(at(kunlar, -1), kunlar.at(-1)); // Ch Ch
console.log(at(kunlar, 9), kunlar.at(9));   // undefined undefined
```

Yaxshi polifil spetsifikatsiyadagi **chekka holatlarni** ham takrorlaydi. Shuning uchun amalda qo'lda yozilmaydi, [core-js](https://github.com/zloirock/core-js) to'plamidan olinadi.

## Hammasini polifil qilib bo'lmaydi

| Imkoniyat | Transpilyator | Polifil |
| --- | --- | --- |
| `??`, `?.`, `=>`, klasslar | Ha | Yo'q, bu sintaksis |
| `Array.prototype.at`, `Promise` | Yo'q | Ha |
| `Proxy` | Yo'q | To'liq emas |

## Imkoniyatni aniqlash

Brauzer nomini emas, imkoniyatning o'zini tekshiring. Nom aldashi mumkin, versiyalar o'zgaradi:

```js run
const bor = typeof structuredClone === "function";
console.log(bor ? "tayyor usul bor" : "zaxira usul kerak"); // tayyor usul bor
```

Nom e'lon qilinmagan bo'lsa ham `typeof` xato bermaydi, shuning uchun u shu yerda qulay.

## Loyihada qanday qaror qilinadi?

Qaysi brauzerlarni qo'llashni `package.json` dagi `browserslist` belgilaydi:

```json
{
  "browserslist": ["> 0.5%", "last 2 versions", "not dead"]
}
```

Vositalar shu ro'yxatga qarab faqat kerakli o'zgarishlarni qiladi. Ro'yxat qancha keng bo'lsa, fayl shuncha katta va sekin. Saytingizdagi haqiqiy statistikaga qarang: hech kim ishlatmaydigan brauzer uchun hammaga ortiqcha kod yuklatmang.

## Xulosa

- Sintaksis — transpilyator, metodlar — polifil.
- Polifil faqat imkoniyat yo'q bo'lsa qo'shiladi.
- Amalda buni yig'ish vositalari `browserslist` asosida o'zi hal qiladi.

--- task
Massivning `includes` metodi yo'q muhit uchun `ichidaBor(massiv, qidirilgan)` funksiyasini yozing. U haqiqiy `includes` kabi `NaN` ni ham topsin. `includes` va `indexOf` ishlatmang.
--- starter
function ichidaBor(massiv, qidirilgan) {
  for (const x of massiv) {
    if (x === qidirilgan) return true;
  }
  return false;
}

console.log(ichidaBor([1, NaN, 3], NaN));
--- checks
for (const [m, q] of [[[1, 2, 3], 2], [[1, 2, 3], "2"], [[1, NaN], NaN], [[], undefined], [[0], -0], [[null], undefined], [["NaN"], NaN]])
  teng(ichidaBor(m, q), m.includes(q), `ichidaBor(${JSON.stringify(m)}, ${Object.is(q, -0) ? "-0" : typeof q === "string" ? JSON.stringify(q) : String(q)})`);
tekshir(!/\.includes|\.indexOf/.test(kod), "includes va indexOf ishlatmang");
--- solution
function ichidaBor(massiv, qidirilgan) {
  for (const x of massiv) {
    if (x === qidirilgan) return true;
    if (Number.isNaN(x) && Number.isNaN(qidirilgan)) return true;
  }
  return false;
}

console.log(ichidaBor([1, NaN, 3], NaN));
--- expected
true
--- hints
- NaN === NaN yolg'on, shuning uchun u hech qachon topilmaydi.
- Ikkala qiymat ham NaN ekanini Number.isNaN bilan alohida tekshiring.
