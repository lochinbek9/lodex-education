Izoh qo'shish oson, **foydali** izoh yozish qiyin. Boshlovchilar odatda kod *nima* qilayotganini yozadi. Lekin buni kodning o'zi aytib turishi kerak.

## Yomon izoh

```js
// Bu kod avval ro'yxatni aylanadi, keyin tekshiradi, keyin...
murakkab;
kod;

i++;            // i ni birga oshiramiz
let yosh = 20;  // yosh
```

Bunday izoh hech narsa qo'shmaydi. Undan ham yomoni — **eskirgan** izoh: kod o'zgargan, izoh esa qolib, o'quvchini chalg'itadi.

Yaxshi qoida: «kod shu qadar chigalki, izoh kerak» bo'lsa, avval kodni qayta yozib ko'ring.

## Izoh o'rniga funksiya

Izoh bilan ajratilgan bo'lak:

```js
function tublar(n) {
  for (let i = 2; i < n; i++) {
    // i tub son ekanini tekshiramiz
    let tub = true;
    for (let j = 2; j < i; j++) {
      if (i % j === 0) tub = false;
    }
    if (tub) console.log(i);
  }
}
```

Nomli funksiyaga chiqarilsa, izohga hojat qolmaydi:

```js run
function tublar(n) {
  for (let i = 2; i < n; i++) {
    if (tubmi(i)) console.log(i); // 7
  }
}

function tubmi(n) {
  for (let j = 2; j < n; j++) {
    if (n % j === 0) return false;
  }
  return true;
}

tublar(10);
```

Bunday kod **o'zini o'zi hujjatlaydi**. Uzun «varaq» kod ham xuddi shunday bo'linadi: har bo'lak ustidagi izoh funksiya nomiga aylanadi.

## Izoh o'rniga nom

```js
// 86400000 — bir kundagi millisekundlar
if (hozir - oxirgi > 86400000) { ... }
```

o'rniga

```js run
const KUN_MS = 24 * 60 * 60 * 1000;
const otgan = 90_000_000;
if (otgan > KUN_MS) console.log("Bir kundan oshdi"); // Bir kundan oshdi
```

## Yaxshi izoh

**1. Nega shunday?** Eng qimmatli izoh. Kod nima qilishini ko'rsatadi, lekin **nima uchun** boshqacha emasligini ayta olmaydi:

```js
// Bank API'si bir soniyada 5 tadan ortiq so'rovni rad etadi.
await kut(200);
```

**2. G'alati ko'ringan yechim sababi.** Kelajakda kimdir «soddalashtirib» yubormasligi uchun:

```js
// sort() ishlatilmadi: ro'yxat deyarli tartiblangan va 1 mln elementda
// qo'yish usuli o'lchovda 8 marta tez chiqdi.
```

**3. Umumiy tuzilish.** Tizim qismlari qanday bog'lanadi, ma'lumot qayerdan qayerga o'tadi. Bitta fayldan bu ko'rinmaydi.

**4. Funksiya tavsifi — JSDoc:**

```js run
/**
 * Summaga foiz qo'shadi.
 *
 * @param {number} summa  Asosiy summa, so'mda.
 * @param {number} [foiz=12]  Qo'shiladigan foiz.
 * @returns {number} Foiz qo'shilgan summa.
 */
function foizBilan(summa, foiz = 12) {
  return summa + (summa * foiz) / 100;
}
console.log(foizBilan(100000)); // 112000
```

VS Code bunday izohni o'qiydi: funksiya nomi ustida tavsif chiqadi, noto'g'ri turdagi argument berilsa, ogohlantirishi mumkin (faylning boshiga `// @ts-check` yozilsa). `@param` — parametr, kvadrat qavs majburiy emasligini bildiradi, `@returns` — natija, `@deprecated` — eskirgan, `@example` — misol.

## Vaqtinchalik belgilar

`TODO` va `FIXME` ko'p muharrirda ajralib ko'rinadi. Ularga sabab yoki vazifa raqamini yozing, aks holda yillab qolib ketadi:

```js
// TODO(1284): valyuta kursi serverdan olinadigan bo'lgach, bu jadval o'chiriladi
```

O'chirilgan kodni izohga aylantirib saqlamang: eski holat Git tarixida turibdi.

## Xulosa

| Yozing | Yozmang |
| --- | --- |
| Nega shu yechim tanlangan | Kod satrma-satr nima qilayotgani |
| Kutilmagan cheklov va sabablar | Nom aytib turgan narsa |
| Umumiy tuzilish, JSDoc | O'chirilgan eski kod |

--- task
Funksiyani izohsiz ham tushunarli qiling. `baho(ballar)` natijasi o'zgarmasin. Ichidagi ikki bo'lak alohida funksiyaga chiqsin: `ortacha(ballar)` va `harfliBaho(ball)`. `86` va `71` sonlari nomli `const` larga aylansin.
--- starter
function baho(ballar) {
  // o'rtachani hisoblaymiz
  let s = 0;
  for (let i = 0; i < ballar.length; i++) {
    s = s + ballar[i];
  }
  let o = s / ballar.length;

  // harfga aylantiramiz: 86 dan A, 71 dan B, qolgani C
  if (o >= 86) return "A";
  if (o >= 71) return "B";
  return "C";
}

console.log(baho([90, 80, 88]));
--- checks
teng(baho([90, 80, 88]), "A", "baho([90, 80, 88])");
teng(baho([71]), "B", "baho([71])");
teng(baho([50, 60]), "C", "baho([50, 60])");
teng(ortacha([10, 20]), 15, "ortacha([10, 20])");
teng(harfliBaho(85.9), "B", "harfliBaho(85.9)");
teng(harfliBaho(86), "A", "harfliBaho(86)");
tekshir(/const\s+\w+\s*=\s*86\b/.test(kod) && /const\s+\w+\s*=\s*71\b/.test(kod), "86 va 71 ni nomli const ga chiqaring");
--- solution
const ALO_CHEGARASI = 86;
const YAXSHI_CHEGARASI = 71;

function baho(ballar) {
  return harfliBaho(ortacha(ballar));
}

function ortacha(ballar) {
  let jami = 0;
  for (const ball of ballar) jami += ball;
  return jami / ballar.length;
}

function harfliBaho(ball) {
  if (ball >= ALO_CHEGARASI) return "A";
  if (ball >= YAXSHI_CHEGARASI) return "B";
  return "C";
}

console.log(baho([90, 80, 88]));
--- expected
A
--- hints
- Har izoh ostidagi bo'lak bitta funksiya bo'ladi.
- baho ning tanasi bitta satrga qisqaradi: harfliBaho(ortacha(ballar)).
