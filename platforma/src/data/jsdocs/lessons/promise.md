**Promise** — hali tayyor bo'lmagan natijani ifodalovchi obyekt. Do'kondagi buyurtma cheki kabi: mahsulot hozir yo'q, lekin chek qo'lingizda, tayyor bo'lsa yoki bo'lmasa xabar beriladi.

## Yaratish

```js run
const buyurtma = new Promise((resolve, reject) => {
  setTimeout(() => resolve("tayyor"), 100);
});
console.log(buyurtma); // Promise { ... }
buyurtma.then(natija => console.log(natija)); // tayyor
```

`new Promise` ga berilgan funksiya (**ijrochi**) darhol ishga tushadi va ikki tayyor funksiya oladi:

- `resolve(qiymat)` — muvaffaqiyat;
- `reject(xato)` — muvaffaqiyatsizlik, odatda `Error` obyekti.

## Uch holat

| Holat | Qachon | Natija |
| --- | --- | --- |
| `pending` | Boshida | Yo'q |
| `fulfilled` | `resolve` dan keyin | Qiymat |
| `rejected` | `reject` dan keyin | Xato |

Holat **bir marta** o'zgaradi va qaytmaydi. Keyingi chaqiruvlar e'tiborsiz qoladi:

```js run
const p = new Promise((resolve, reject) => {
  resolve("birinchi");
  reject(new Error("kech qoldi"));
  resolve("ikkinchi");
});
p.then(x => console.log(x)); // birinchi
```

Callback'da bunday kafolat yo'q edi. Holat va natijani tashqaridan bevosita o'qib bo'lmaydi, faqat `then`, `catch`, `finally` orqali.

## then, catch

```js run
const yukla = ok => new Promise((resolve, reject) => {
  setTimeout(() => (ok ? resolve("ma'lumot") : reject(new Error("tarmoq yo'q"))), 30);
});
yukla(true).then(
  n => console.log("keldi:", n), // keldi: ma'lumot
  x => console.log("xato:", x.message),
);
yukla(false).catch(x => console.log("ushlandi:", x.message)); // ushlandi: tarmoq yo'q
```

- `then(f)` — faqat muvaffaqiyat;
- `then(f, g)` — ikkalasi;
- `catch(g)` — `then(null, g)` ning qisqa yozuvi.

Promise allaqachon tayyor bo'lsa ham, `then` ishlaydi: natija saqlanib turadi. Hodisalardan farqi shu — kech obuna bo'lsangiz ham hech narsani o'tkazib yubormaysiz.

```js run
const p = Promise.resolve(5);
p.then(x => console.log("a", x)); // a 5
setTimeout(() => p.then(x => console.log("b", x)), 50); // — b 5
```

## finally

Natija qanday bo'lmasin bajariladigan yakun: yuklanish belgisini yashirish, ulanishni yopish:

```js run
new Promise(r => setTimeout(() => r("natija"), 30))
  .finally(() => console.log("belgi yashirildi")) // belgi yashirildi
  .then(x => console.log(x)); // natija
```

`finally` argument olmaydi, natijani o'zgartirmay keyingisiga o'tkazadi. Faqat uning ichida xato chiqsa, o'sha xato davom etadi.

## Amalda

Taymerni promise'ga o'rash — eng ko'p ishlatiladigan yordamchi:

```js run
const kut = ms => new Promise(resolve => setTimeout(resolve, ms));
kut(100).then(() => console.log("100 ms o'tdi")); // 100 ms o'tdi
```

`fetch`, fayl API'lari va yangi kutubxonalar tayyor promise qaytaradi. `new Promise` ni asosan callback'li narsani o'rash uchun yozasiz. Mavjud promise'ni yana `new Promise` ga o'rash ortiqcha, uni to'g'ridan-to'g'ri qaytaring.

## Callback bilan solishtirish

| Callback | Promise |
| --- | --- |
| Nima qilishni ishni boshlashdan **oldin** bilish kerak | Avval boshlaysiz, `then` ni keyin yozasiz |
| Bitta tinglovchi | Istalgancha `then` |
| Necha marta chaqirilishi noma'lum | Aynan bir natija |

## Xulosa

- `new Promise((resolve, reject) => ...)` — ijrochi darhol ishlaydi.
- Natija bir marta belgilanadi.
- `then` — natija, `catch` — xato, `finally` — yakun.

--- task
`vaqtBilan(promise, ms)` — berilgan promise `ms` ichida tugasa, uning natijasi yoki xatosi bilan tugaydigan yangi promise qaytarsin; ulgurmasa, `Error("Vaqt tugadi")` bilan rad etilsin. Ulgurgan holda taymer bekor qilinsin. `Promise.race` ishlatmang.
--- starter
function vaqtBilan(promise, ms) {
  return promise;
}

const sekin = new Promise(r => setTimeout(() => r("kech"), 200));
vaqtBilan(sekin, 50).then(
  x => console.log("natija:", x),
  e => console.log("xato:", e.message),
);
--- checks
const kechik = (q, ms, ok = true) => new Promise((a, b) => setTimeout(() => (ok ? a(q) : b(new Error(q))), ms));
const holat = p => p.then(x => ["natija", x], e => ["xato", e.message]);
teng(await holat(vaqtBilan(kechik("tez", 10), 80)), ["natija", "tez"], "Ulgurgan promise");
teng(await holat(vaqtBilan(kechik("sekin", 120), 30)), ["xato", "Vaqt tugadi"], "Ulgurmagan promise");
teng(await holat(vaqtBilan(kechik("buzildi", 10, false), 80)), ["xato", "buzildi"], "Xato bilan tugagan promise");
const asl = clearTimeout; let bekor = 0;
globalThis.clearTimeout = id => { bekor++; asl(id); };
await holat(vaqtBilan(kechik("x", 10), 60));
globalThis.clearTimeout = asl;
tekshir(bekor > 0, "Ulgurgan holda taymerni clearTimeout bilan bekor qiling");
tekshir(!/\.race/.test(kod), "Promise.race ishlatmang");
--- solution
function vaqtBilan(promise, ms) {
  return new Promise((resolve, reject) => {
    const id = setTimeout(() => reject(new Error("Vaqt tugadi")), ms);
    promise.then(resolve, reject).finally(() => clearTimeout(id));
  });
}

const sekin = new Promise(r => setTimeout(() => r("kech"), 200));
vaqtBilan(sekin, 50).then(
  x => console.log("natija:", x),
  e => console.log("xato:", e.message),
);
--- expected
xato: Vaqt tugadi
--- hints
- Yangi promise ichida ikki narsa: reject qiladigan taymer va promise.then(resolve, reject).
- Qaysi biri birinchi bo'lsa, o'sha hal qiladi: keyingi resolve/reject e'tiborsiz qoladi.
- Taymerni finally da bekor qiling.
