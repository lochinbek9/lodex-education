Foydalanuvchi boshqa sahifaga o'tdi yoki qidiruvga yangi harf yozdi — eski so'rov endi keraksiz. Promise'ni o'zi bekor qilib bo'lmaydi, lekin `AbortController` buning umumiy yo'lini beradi.

## AbortController

Ikki qismdan iborat: `abort()` metodi va `signal` obyekti:

```js run
const c = new AbortController();
c.signal.addEventListener("abort", () => console.log("bekor qilindi")); // bekor qilindi
console.log(c.signal.aborted); // false
c.abort();
console.log(c.signal.aborted); // true
```

`signal` ni kerakli joylarga tarqatasiz, `abort()` esa hammasini birdan to'xtatadi.

## fetch bilan

```js run
async function yukla(signal) {
  try {
    const javob = await fetch("/api/sekin", { signal });
    console.log(await javob.json());
  } catch (e) {
    if (e.name === "AbortError") console.log("So'rov bekor qilindi"); // So'rov bekor qilindi
    else throw e;
  }
}

const c = new AbortController();
yukla(c.signal);
setTimeout(() => c.abort(), 50);
```

Bekor qilish promise'ni `AbortError` bilan rad etadi. Bu **nosozlik emas**, shuning uchun foydalanuvchiga xato ko'rsatmang, alohida ushlang. Tana o'qilayotgan paytda ham ishlaydi.

Bekor qilingan controller qayta ishlatilmaydi: har so'rovga yangisi.

Server so'rovni allaqachon olgan bo'lishi mumkin. `POST` ni bekor qilish serverdagi amalni **qaytarmaydi**.

## Muddat

`fetch` ning o'z muddati yo'q. `AbortSignal.timeout(ms)` tayyor signal beradi, xato nomi `TimeoutError`:

```js run
fetch("/api/sekin", { signal: AbortSignal.timeout(50) })
  .catch(e => console.log(e.name)); // TimeoutError
```

Ikkala shart birga kerak bo'lsa — `AbortSignal.any([c.signal, AbortSignal.timeout(5000)])`.

## Qidiruvdagi poyga

Ketma-ket ikki so'rovda javoblar **teskari tartibda** kelishi mumkin: «ol» javobi «olma» javobidan keyin kelib, natijani buzadi. Yechim — yangisidan oldin eskisini bekor qilish:

```js run
let oldingi = null;

async function qidir(soz) {
  oldingi?.abort();
  oldingi = new AbortController();
  try {
    const j = await fetch(`/api/aks?q=${soz}`, { signal: oldingi.signal });
    console.log("natija:", (await j.json()).sorov.q); // natija: olma
  } catch (e) {
    if (e.name !== "AbortError") throw e;
  }
}

qidir("ol");
qidir("olma");
```

## O'z ishlaringizda

`signal` faqat `fetch` uchun emas. Hodisa ishlovchilari ham qabul qiladi: `addEventListener("scroll", f, { signal })` — bitta `abort()` hammasini olib tashlaydi. O'z funksiyangizda `signal.throwIfAborted()` va `abort` hodisasidan foydalaning.

## Xulosa

- `new AbortController()`, `{ signal }`, `abort()`.
- `AbortError` — xato emas, jim o'tkaziladi.
- Muddat — `AbortSignal.timeout(ms)`, birlashtirish — `AbortSignal.any`.

--- task
`qidiruvchi(sorov)` ni yozing. `sorov(matn, signal)` — promise qaytaradigan funksiya. Qaytarilgan `qidir(matn)` yangi chaqiruvda avvalgi tugamagan so'rovni bekor qilsin va promise qaytarsin: natija yoki, so'rov bekor qilingan bo'lsa, `undefined`. `sorov` signalni **e'tiborsiz qoldirsa** ham eskirgan natija `undefined` bo'lsin. Boshqa xatolar tashqariga chiqsin (eskirgan so'rovniki emas). `kut(ms, signal)` — `ms` dan keyin bajariladigan, `abort` da esa darhol `signal.reason` bilan rad etiladigan promise; oldindan bekor qilingan signalda ham.
--- starter
function qidiruvchi(sorov) {

}

function kut(ms, signal) {

}

const qidir = qidiruvchi(async (matn, signal) => {
  await kut(50, signal);
  return `${matn} natijasi`;
});
qidir?.("ol").then(x => console.log(x));
qidir?.("olma").then(x => console.log(x));
--- checks
const uxla = ms => new Promise(r => setTimeout(r, ms));
const c = new AbortController(), t0 = performance.now();
setTimeout(() => c.abort(), 20);
let s; try { await kut(500, c.signal); s = "bajarildi"; } catch (e) { s = e === c.signal.reason ? "reason" : String(e); }
teng([s, performance.now() - t0 < 300], ["reason", true], "kut bekor qilinganda [xato, darhol]");
let s2; try { await Promise.race([kut(400, AbortSignal.abort("tayyor")), uxla(100).then(() => { throw "kutib qoldi"; })]); } catch (e) { s2 = e; }
teng(s2, "tayyor", "Oldindan bekor qilingan signal");
teng(await kut(5), undefined, "Signalsiz kut");
const signallar = [];
const q = qidiruvchi(async (m, signal) => { signallar.push(signal); await kut(m === "a" ? 60 : 20, signal); return m; });
teng(await Promise.all([q("a"), q("b")]), [undefined, "b"], "Ketma-ket ikki qidiruv natijasi");
teng(signallar.map(x => x.aborted), [true, false], "Signallar holati");
teng(await q("c"), "c", "Keyingi qidiruv");
const q2 = qidiruvchi(async m => { await uxla(m === "a" ? 60 : 10); if (m === "a") throw new Error("eski xato"); return m; });
teng(await Promise.all([q2("a"), q2("b")]), [undefined, "b"], "Signalni e'tiborsiz qoldirgan so'rov");
let x; try { await qidiruvchi(async () => { throw new Error("server"); })("a"); } catch (e) { x = e.message; }
teng(x, "server", "Joriy so'rov xatosi tashqariga chiqishi");
--- solution
function qidiruvchi(sorov) {
  let joriy = null;

  return async matn => {
    joriy?.abort();
    const c = new AbortController();
    joriy = c;
    try {
      const natija = await sorov(matn, c.signal);
      return c.signal.aborted ? undefined : natija;
    } catch (e) {
      if (c.signal.aborted) return undefined;
      throw e;
    }
  };
}

function kut(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    const id = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(id);
      reject(signal.reason);
    }, { once: true });
  });
}

const qidir = qidiruvchi(async (matn, signal) => {
  await kut(50, signal);
  return `${matn} natijasi`;
});
qidir?.("ol").then(x => console.log(x));
qidir?.("olma").then(x => console.log(x));
--- expected
undefined
olma natijasi
--- hints
- Har chaqiruv o'z controllerini mahalliy o'zgaruvchida saqlasin: natija kelganda aynan o'shaniki bekor bo'lganmi, tekshiriladi.
- catch da xato nomiga emas, c.signal.aborted ga qarang, shunda eskirgan so'rovning har qanday xatosi jim ketadi.
- kut: abort hodisasida clearTimeout va reject(signal.reason). Avval signal.aborted ni tekshiring.
