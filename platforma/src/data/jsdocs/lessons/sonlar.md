JavaScriptda ikki xil son bor: oddiy `number` (64 bitli, IEEE-754) va istalgan uzunlikdagi butun son — `bigint`. Bu mavzu birinchisi haqida.

## Yozilishi

```js run
const milliard = 1_000_000_000; // pastki chiziq faqat o'qish uchun
console.log(milliard === 1e9);  // true — 1 va 9 ta nol
console.log(7.3e6);             // 7300000
console.log(2e-3);              // 0.002
console.log(0xff, 0b1010, 0o17); // 255 10 15 — 16, 2 va 8 lik sanoq
```

## Sanoq sistemasi

`son.toString(asos)` sonni berilgan sanoqda satrga aylantiradi, asos 2 dan 36 gacha:

```js run
console.log((255).toString(16)); // ff
console.log((255).toString(2));  // 11111111
console.log(parseInt("ff", 16)); // 255 — teskari yo'nalish
```

16 lik ranglarda, 2 lik bit amallarini tekshirishda, 36 lik qisqa identifikatorlarda ishlatiladi.

## Yaxlitlash

| | `Math.floor` | `Math.ceil` | `Math.round` | `Math.trunc` |
| --- | --- | --- | --- | --- |
| `3.1` | 3 | 4 | 3 | 3 |
| `3.6` | 3 | 4 | 4 | 3 |
| `-1.1` | -2 | -1 | -1 | -1 |
| `-1.6` | -2 | -1 | -2 | -1 |

`floor` — pastga, `ceil` — yuqoriga, `round` — eng yaqiniga, `trunc` — kasrini tashlab yuboradi.

Verguldan keyin `n` xonagacha yaxlitlashning ikki yo'li:

```js run
const narx = 12.3456;
console.log(Math.round(narx * 100) / 100); // 12.35
console.log(narx.toFixed(2), typeof narx.toFixed(2)); // 12.35 string
console.log((12).toFixed(2)); // 12.00
```

`toFixed` **satr** qaytaradi va yetmagan xonalarni nol bilan to'ldiradi.

## Aniqlik yo'qolishi

```js run
console.log(0.1 + 0.2); // 0.30000000000000004
console.log((0.1).toFixed(20)); // 0.10000000000000000555
```

Son ikkilik kasrda saqlanadi. O'nlik sanoqda 1/3 cheksiz bo'lgani kabi, ikkilikda 0.1 ham cheksiz kasr, uni aniq saqlab bo'lmaydi. Bu JavaScript kamchiligi emas: Python, Java, C da ham xuddi shunday.

Yechimlar:

```js run
const jami = 0.1 + 0.2;
console.log(+jami.toFixed(2)); // 0.3 — ko'rsatishdan oldin yaxlitlash
console.log(Math.abs(jami - 0.3) < Number.EPSILON); // true — taqqoslash
console.log((10 + 20) / 100);  // 0.3 — butun birlikda hisoblash
```

Pul uchun uchinchisi eng ishonchli.

Shu sababli `toFixed` ham ba'zan kutilmagan natija beradi: `1.005` aslida `1.00499...` bo'lib saqlanadi:

```js run
console.log((1.005).toFixed(2)); // 1.00
```

## Tekshirish: isNaN, isFinite

`NaN` hech narsaga, o'ziga ham teng emas. Shuning uchun maxsus funksiya bor:

```js run
console.log(NaN === NaN);           // false
console.log(Number.isNaN(NaN));     // true
console.log(Number.isNaN("matn"));  // false — bu satr, NaN emas
console.log(isNaN("matn"));         // true — eskisi avval songa aylantiradi
console.log(Number.isFinite(1 / 0)); // false
console.log(Number.isInteger(5.0));  // true
```

`Number.` bilan boshlanganlari turni aylantirmaydi, ularni afzal ko'ring.

`Object.is(a, b)` — `===` ga o'xshaydi, lekin `NaN` ni o'ziga teng, `0` va `-0` ni har xil deb biladi.

## parseInt va parseFloat

`Number` qat'iy: satr to'liq son bo'lmasa, `NaN`. Bular esa o'qiy olgancha o'qiydi:

```js run
console.log(Number("100px"));       // NaN
console.log(parseInt("100px"));     // 100
console.log(parseFloat("12.5em"));  // 12.5
console.log(parseFloat("12.3.4"));  // 12.3
console.log(parseInt("a100"));      // NaN
```

Foydalanuvchi kiritgan sonni tekshirish uchun `Number`, o'lchov birligini ajratish uchun `parseInt` mos.

## Math

```js run
console.log(Math.max(3, 5, -10), Math.min(1, 2)); // 5 1
console.log(Math.max(...[4, 8, 1])); // 8 — massiv yoyiladi
console.log(Math.sqrt(49), Math.cbrt(27), Math.hypot(3, 4)); // 7 3 5
```

`Math.random()` 0 (kiradi) va 1 (kirmaydi) orasidagi tasodifiy son beradi. Butun oraliq uchun:

```js run
function tasodifiy(min, max) {
  return min + Math.floor(Math.random() * (max - min + 1));
}
const zar = tasodifiy(1, 6);
console.log(zar >= 1 && zar <= 6); // true
```

`floor` o'rniga `round` ishlatilsa, chekka sonlar ikki marta kam chiqadi. Parol va kalitlar uchun `Math.random` emas, `crypto.getRandomValues` ishlating: birinchisini oldindan topish mumkin.

## Ko'rsatish

```js run
const n = 1234567.5;
console.log(n.toLocaleString("en-US")); // 1,234,567.5
console.log(new Intl.NumberFormat("en-US", { style: "percent" }).format(0.256)); // 26%
```

`toLocaleString("uz-UZ")` o'zbekcha ko'rinish beradi, aniq belgilar brauzerga bog'liq.

## Xulosa

- Kasrlar taqribiy: ko'rsatishda yaxlitlang, pulni butun birlikda hisoblang.
- `toFixed` satr qaytaradi.
- `Number.isNaN`, `Number.isFinite`, `Number.isInteger` — aylantirishsiz tekshiruv.

--- task
`yaxlitla(son, xona)` funksiyasini yozing: sonni verguldan keyin `xona` xonagacha yaxlitlab, **son** qaytarsin. `yaxlitla(1.005, 2)` ham `1.01` bo'lishi kerak.
--- starter
function yaxlitla(son, xona) {
  return son.toFixed(xona);
}

console.log(yaxlitla(1.005, 2), yaxlitla(12.3456, 2));
--- checks
teng(yaxlitla(12.3456, 2), 12.35, "yaxlitla(12.3456, 2)");
teng(yaxlitla(1.005, 2), 1.01, "yaxlitla(1.005, 2)");
teng(yaxlitla(6.35, 1), 6.4, "yaxlitla(6.35, 1)");
teng(yaxlitla(7, 2), 7, "yaxlitla(7, 2)");
teng(yaxlitla(1234.5, 0), 1235, "yaxlitla(1234.5, 0)");
--- solution
function yaxlitla(son, xona) {
  const surilgan = Math.round(Number(`${son}e${xona}`));
  return Number(`${surilgan}e-${xona}`);
}

console.log(yaxlitla(1.005, 2), yaxlitla(12.3456, 2));
--- expected
1.01 12.35
--- hints
- 1.005 * 100 aslida 100.49999999999999. Ko'paytirish xato qo'shmoqda.
- Vergulni ko'paytirmasdan surish mumkin: Number("1.005e2") aniq 100.5 beradi.
- Math.round dan keyin teskari suring: Number(`${natija}e-2`).

--- task
`sonniOqi(matn)` formadan kelgan satrni songa aylantirsin. Chetdagi bo'sh joy va raqamlar orasidagi bo'sh joylar e'tiborga olinmasin, kasr belgisi sifatida vergul ham qabul qilinsin. Natija chekli son bo'lmasa yoki satr bo'sh bo'lsa, `null` qaytsin.
--- starter
function sonniOqi(matn) {
  return parseFloat(matn);
}

console.log(sonniOqi(" 1 250,5 "), sonniOqi("12abc"));
--- checks
teng(sonniOqi(" 1 250,5 "), 1250.5, 'sonniOqi(" 1 250,5 ")');
teng(sonniOqi("12abc"), null, 'sonniOqi("12abc")');
teng(sonniOqi(""), null, 'sonniOqi("")');
teng(sonniOqi("   "), null, 'sonniOqi("   ")');
teng(sonniOqi("-7"), -7, 'sonniOqi("-7")');
teng(sonniOqi("0"), 0, 'sonniOqi("0")');
teng(sonniOqi("Infinity"), null, 'sonniOqi("Infinity")');
--- solution
function sonniOqi(matn) {
  const toza = matn.replaceAll(" ", "").replace(",", ".");
  if (toza === "") return null;
  const son = Number(toza);
  return Number.isFinite(son) ? son : null;
}

console.log(sonniOqi(" 1 250,5 "), sonniOqi("12abc"));
--- expected
1250.5 null
--- hints
- parseFloat "12abc" ni qabul qiladi, qat'iy tekshiruv uchun Number kerak.
- Bo'sh joylarni replaceAll(" ", "") olib tashlaydi, vergulni nuqtaga almashtiring.
- Number.isFinite NaN ni ham, Infinity ni ham rad etadi.
