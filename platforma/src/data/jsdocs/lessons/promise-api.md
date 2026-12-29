Bir necha asinxron ishni birga boshqarish uchun `Promise` klassining statik metodlari bor. To'rttasi parallel ishlar uchun, qolganlari qisqa yozuv.

## Promise.all — hammasi kerak

Hammasini kutadi va natijalar massivini qaytaradi. Tartib tugash vaqtiga emas, **massivdagi o'rniga** qarab:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
const boshi = Date.now();
Promise.all([kut(90, "a"), kut(30, "b"), kut(60, "c")]).then(r => {
  console.log(r); // [ 'a', 'b', 'c' ]
  console.log(Date.now() - boshi < 170); // true — 180 emas, eng sekiniga teng
});
```

Ma'lumotlar ro'yxatini parallel yuklash: `Promise.all(idlar.map(id => yukla(id)))`.

**Bittasi** xato bersa, darhol o'sha xato bilan rad etiladi, qolgan natijalar yo'qoladi:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
Promise.all([kut(30, "a"), Promise.reject(new Error("b yo'q"))])
  .catch(e => console.log(e.message)); // b yo'q
```

Qolgan ishlar to'xtamaydi, ular fonda davom etadi, shunchaki natijasi kerak bo'lmay qoladi. Haqiqiy bekor qilish uchun `AbortController` bor.

## Promise.allSettled — har birining taqdiri

Hammasini oxirigacha kutadi va hech qachon rad etilmaydi:

```js run
Promise.allSettled([Promise.resolve(1), Promise.reject(new Error("yo'q"))]).then(r => {
  for (const x of r) console.log(x.status, x.value ?? x.reason.message); // rejected yo'q
});
```

Uchta vidjetdan biri yuklanmasa ham, qolgan ikkitasini ko'rsatish uchun ayni muddao.

## Promise.race — birinchi tugagan

Birinchi **tugagani** (natija yoki xato) hal qiladi. Klassik misol — vaqt chegarasi:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
const chegara = ms => new Promise((_, rad) => setTimeout(() => rad(new Error("Vaqt tugadi")), ms));
Promise.race([kut(200, "javob"), chegara(50)])
  .catch(e => console.log(e.message)); // Vaqt tugadi
```

## Promise.any — birinchi muvaffaqiyatli

Xatolarga qaramay, birinchi **muvaffaqiyatni** kutadi. Hammasi buzilsa — `AggregateError`, ichida hamma xato:

```js run
Promise.any([Promise.reject(new Error("1")), Promise.resolve("ikkinchi")])
  .then(x => console.log(x)); // ikkinchi
Promise.any([Promise.reject(new Error("1")), Promise.reject(new Error("2"))])
  .catch(e => console.log(e.name, e.errors.map(x => x.message))); // AggregateError [ '1', '2' ]
```

## Qaysi birini tanlash?

| Savol | Metod |
| --- | --- |
| Hammasi kerak, bittasi buzilsa foydasi yo'q | `all` |
| Hammasining natijasini bilish kerak | `allSettled` |
| Kim birinchi tugasa | `race` |
| Kim birinchi **uddalasa** | `any` |

Hammasi promise bo'lmagan qiymatni ham qabul qiladi, u tayyor natija hisoblanadi.

## Tayyor promise

`Promise.resolve(x)` va `Promise.reject(xato)`. Birinchisi funksiya doim promise qaytarishi uchun kerak bo'ladi, masalan kesh bor holatda:

```js run
const kesh = new Map([["/a", "keshdan"]]);
function ol(url) {
  if (kesh.has(url)) return Promise.resolve(kesh.get(url));
  return new Promise(r => setTimeout(() => r("tarmoqdan"), 20));
}
ol("/a").then(x => console.log(x)); // keshdan
```

`Promise.withResolvers()` promise bilan birga `resolve` va `reject` ni tashqariga beradi, uni yangi brauzerlarda ishlatsa bo'ladi.

## Xulosa

- Parallel ishlarning o'zi `Promise.all` dan emas, funksiyalar **chaqirilganda** boshlanadi.
- `all` bitta xatoda to'xtaydi, `allSettled` hech qachon.

--- task
`chegarali(ishlar, n)` — promise qaytaradigan funksiyalar massivini bajarsin, lekin bir vaqtda ko'pi bilan `n` tasi ishlasin: bittasi tugashi bilan navbatdagisi boshlansin. Natijalar `Promise.all` dagi kabi massiv tartibida qaytsin, birinchi xatoda rad etilsin.
--- starter
function chegarali(ishlar, n) {
  return Promise.all(ishlar.map(ish => ish()));
}

const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
chegarali([() => kut(30, "a"), () => kut(10, "b"), () => kut(10, "c")], 2)
  .then(r => console.log(r));
--- checks
const k1 = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
let hozir = 0, engKop = 0;
const ish = (ms, q) => () => { hozir++; engKop = Math.max(engKop, hozir); return k1(ms, q).finally(() => { hozir--; }); };
teng(await chegarali([ish(60, 1), ish(20, 2), ish(20, 3), ish(20, 4), ish(10, 5)], 2), [1, 2, 3, 4, 5], "Natijalar tartibi");
teng(engKop, 2, "Bir vaqtda ishlaganlarning eng ko'p soni");
const t0 = Date.now();
await chegarali([ish(100, 1), ish(25, 2), ish(25, 3), ish(25, 4)], 2);
tekshir(Date.now() - t0 < 160, "Bo'shagan joyga navbatdagi ish darhol boshlansin, butun guruhni kutmang");
teng(await chegarali([], 3), [], "Bo'sh massiv");
teng(await chegarali([ish(5, 1)], 10), [1], "n ishlar sonidan katta");
teng(await chegarali([ish(5, 1), () => Promise.reject(new Error("buzildi")), ish(5, 3)], 1).catch(e => e.message), "buzildi", "Xato");
--- solution
function chegarali(ishlar, n) {
  const natijalar = [];
  let keyingi = 0;

  function ishchi() {
    if (keyingi >= ishlar.length) return Promise.resolve();
    const i = keyingi++;
    return ishlar[i]().then(q => {
      natijalar[i] = q;
      return ishchi();
    });
  }

  return Promise.all(Array.from({ length: n }, ishchi)).then(() => natijalar);
}

const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
chegarali([() => kut(30, "a"), () => kut(10, "b"), () => kut(10, "c")], 2)
  .then(r => console.log(r));
--- expected
[ 'a', 'b', 'c' ]
--- hints
- n ta «ishchi» tasavvur qiling: har biri umumiy navbatdan ish oladi, tugatgach keyingisini.
- Umumiy hisoblagich keyingi: const i = keyingi++. Natijani natijalar[i] ga yozing.
- Promise.all n ta ishchining tugashini kutadi.
