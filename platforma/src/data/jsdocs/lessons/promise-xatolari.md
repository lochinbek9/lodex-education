Zanjirning qulay tomoni: istalgan qadamdagi xato pastdagi eng yaqin `catch` ga tushadi. Har qadamda tekshirish shart emas.

## Bitta catch hammasi uchun

```js run
const kut = ms => new Promise(r => setTimeout(r, ms));
kut(10)
  .then(() => { throw new Error("2-qadam buzildi"); })
  .then(() => console.log("bu o'tkazib yuboriladi"))
  .catch(e => console.log("Ushlandi:", e.message)); // Ushlandi: 2-qadam buzildi
```

Bu `try..catch` ga juda o'xshaydi: `then` lar — `try`, oxiridagi `catch` — `catch`.

## Yashirin try..catch

Ijrochi va ishlovchilar atrofida ko'rinmas `try..catch` bor. `throw` ham, dasturlash xatosi ham `reject` ga aylanadi:

```js run
new Promise(() => { throw new Error("A"); })
  .catch(e => console.log(e.message)); // A
Promise.resolve()
  .then(() => yoqFunksiya())
  .catch(e => console.log(e.name)); // ReferenceError
```

Lekin u faqat **sinxron** qismni qamraydi. Taymer ichidagi `throw` promise'ga yetib bormaydi:

```js run error
new Promise((resolve, reject) => {
  setTimeout(() => { throw new Error("yo'qolgan xato"); }, 10);
}).catch(e => console.log("bu yerga kelmaydi"));
```

Bunday joyda `reject(new Error(...))` yozing.

## catch dan keyin davom etish

`catch` xatosiz tugasa, zanjir **odatdagidek davom etadi**, qaytargan qiymati keyingisiga o'tadi:

```js run
Promise.reject(new Error("server yo'q"))
  .catch(() => ({ til: "uz" }))            // zaxira qiymat
  .then(s => console.log("Til:", s.til)); // Til: uz
```

`catch` ning joyi shu sababli muhim: u faqat **o'zidan yuqoridagi** xatolarni ushlaydi.

## Qayta tashlash

Tushunmaydigan xatoni qayta tashlang, u keyingi `catch` ga o'tadi:

```js run
Promise.resolve("{buzuq")
  .then(JSON.parse)
  .catch(e => {
    if (e instanceof SyntaxError) return null; // buni bilamiz
    throw e;
  })
  .then(x => console.log("natija:", x)); // natija: null
```

## then(f, g) va then(f).catch(g)

Bir xil emas:

```js run
const f = () => { throw new Error("f ichida"); };
Promise.resolve().then(f, () => console.log("ushlamaydi")).catch(() => console.log("tashqarida qoldi")); // tashqarida qoldi
Promise.resolve().then(f).catch(() => console.log("ushlandi")); // ushlandi
```

`then(f, g)` da `g` faqat **oldingi** promise xatosi uchun, `f` ning xatosini ko'rmaydi.

## Ushlanmagan xato

`catch` umuman bo'lmasa, dvigatel global hodisa yuboradi: brauzerda `unhandledrejection`, Node.js'da esa dastur to'xtaydi:

```js run error
Promise.reject(new Error("hech kim ushlamadi"));
```

```js
window.addEventListener("unhandledrejection", e => {
  jurnalgaYubor(e.reason); // dasturni qutqarish emas, xabar olish uchun
});
```

`fetch` haqida eslatma: u faqat tarmoq uzilganda rad etiladi. 404 va 500 — **muvaffaqiyatli** javob hisoblanadi, `javob.ok` ni o'zingiz tekshirasiz.

## Xulosa

- `catch` yuqoridagi hamma xatoni ushlaydi, joyini o'ylab tanlang.
- `catch` dan qaytgan qiymat bilan zanjir davom etadi.
- Callback ichida `throw` emas, `reject`.
- Zanjir oxirida `catch` bo'lsin yoki promise'ni tashqariga qaytaring.

--- task
`yuklaZaxira(manbalar)` — promise qaytaradigan funksiyalar massivi. Birinchisidan boshlab **navbat bilan** sinasin: muvaffaqiyatlisining natijasi qaytsin, keyingilari chaqirilmasin. Hammasi xato bersa, `Error("Hech bir manba ishlamadi")` bilan rad etilsin va uning `cause` xossasida **oxirgi** xato bo'lsin. Manba xatoni sinxron `throw` qilishi ham mumkin. `async/await` ishlatmang.
--- starter
function yuklaZaxira(manbalar) {
  return manbalar[0]();
}

yuklaZaxira([
  () => Promise.reject(new Error("asosiy server yo'q")),
  () => Promise.resolve("zaxiradan"),
]).then(x => console.log(x), e => console.log("xato:", e.message));
--- checks
const ok = q => () => Promise.resolve(q), yoq = m => () => Promise.reject(new Error(m));
teng(await yuklaZaxira([ok("a"), ok("b")]), "a", "Birinchisi ishlasa");
teng(await yuklaZaxira([yoq("1"), () => { throw new Error("sinxron"); }, ok("c")]), "c", "Ikkitasi buzilsa (biri sinxron throw)");
let n = 0;
await yuklaZaxira([ok(1), () => { n++; return Promise.resolve(2); }]);
teng(n, 0, "Muvaffaqiyatdan keyin chaqirilgan manbalar soni");
const e = await yuklaZaxira([yoq("1"), yoq("2")]).then(() => null, x => x);
teng([e?.message, e?.cause?.message], ["Hech bir manba ishlamadi", "2"], "Hammasi buzilsa: [message, cause.message]");
teng(await yuklaZaxira([yoq("1"), ok(null)]), null, "Natijasi null bo'lgan manba");
tekshir(!/\bawait\b/.test(kod), "async/await ishlatmang");
--- solution
function yuklaZaxira(manbalar) {
  let zanjir = Promise.reject(new Error("Manbalar ro'yxati bo'sh"));
  for (const manba of manbalar) {
    zanjir = zanjir.catch(() => manba());
  }
  return zanjir.catch(xato => {
    throw new Error("Hech bir manba ishlamadi", { cause: xato });
  });
}

yuklaZaxira([
  () => Promise.reject(new Error("asosiy server yo'q")),
  () => Promise.resolve("zaxiradan"),
]).then(x => console.log(x), e => console.log("xato:", e.message));
--- expected
zaxiradan
--- hints
- Zanjirni rad etilgan promise'dan boshlang va har manbani .catch(() => manba()) bilan ulang: catch faqat oldingisi buzilganda ishlaydi.
- .catch ichidagi sinxron throw ham o'zi rad etilgan promise'ga aylanadi.
- Oxirida bitta .catch: throw new Error("Hech bir manba ishlamadi", { cause: xato }).
