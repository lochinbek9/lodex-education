JavaScript bitta ishni bir vaqtda bajaradi, lekin sahifa bir paytda taymer, bosish va tarmoq bilan ishlayotgandek ko'rinadi. Buni **hodisalar sikli** (event loop) ta'minlaydi. Uni tushunsangiz, «nega ekran qotib qoldi» va «nega avval bu chiqdi» degan savollarga javob topiladi.

## Qanday aylanadi

Brauzer to'xtovsiz shuni takrorlaydi:

1. Navbatdan **bitta** vazifani (makrovazifa) olib, oxirigacha bajaradi.
2. **Hamma** mikrovazifalarni bajaradi, ular qo'shgan yangilarini ham.
3. Kerak bo'lsa, ekranni chizadi. Undan oldin `requestAnimationFrame` funksiyalari ishlaydi.
4. Vazifa bo'lmasa, kutadi. Bor bo'lsa, 1-qadamga qaytadi.

| Makrovazifa | Mikrovazifa |
| --- | --- |
| Skriptning o'zi, `setTimeout`, foydalanuvchi hodisalari, `message` | `then` / `catch` / `finally`, `await` dan keyingi kod, `queueMicrotask`, `MutationObserver` |

```js run
setTimeout(() => console.log("taymer"));
Promise.resolve().then(() => console.log("va'da"));
queueMicrotask(() => console.log("mikro"));
console.log("kod");
// kod
// va'da
// mikro
// taymer
```

## Chizish — vazifalar orasida

Kod ishlayotganda ekran **yangilanmaydi**. Shuning uchun bu misolda faqat oxirgi qiymat ko'rinadi:

```html run height=60
<div id="d">0</div>
<script>
  const d = document.getElementById("d");
  for (let i = 1; i <= 100000; i++) d.textContent = i;
  console.log(d.textContent); // 100000
</script>
```

Buning foydali tomoni ham bor: elementni yaratib, sozlab, joylashtirish davomida foydalanuvchi yarim tayyor holatni ko'rmaydi.

Zarari: uzoq hisob tugaguncha tugmalar ham, aylantirish ham ishlamaydi. 50 millisekunddan uzun vazifa «uzun» hisoblanadi, foydalanuvchi uni sezadi.

## Og'ir ishni bo'lish

Ishni qismlarga bo'lib, orada brauzerga nafas beramiz:

```html run height=90
<progress id="p" max="100" value="0"></progress> <button id="b">Boshlash</button>
<script>
  const nafas = () => new Promise(ok => setTimeout(ok));
  document.getElementById("b").onclick = async () => {
    let yigindi = 0;
    for (let qism = 0; qism < 100; qism++) {
      for (let i = 0; i < 20000; i++) yigindi += i % 7;
      document.getElementById("p").value = qism + 1;
      if (qism % 10 === 9) await nafas(); // brauzer chizadi va bosishlarni ishlaydi
    }
    console.log(yigindi); // 5999700
  };
</script>
```
<!-- sinov: document.getElementById("b").click(); await kut(900); -->

`await Promise.resolve()` bu yerda **yordam bermaydi**: u mikrovazifa, chizishdan oldin bajariladi. Makrovazifa kerak: `setTimeout`. Yangi brauzerlarda aynan shu maqsad uchun `await scheduler.yield()` bor, lekin hali hammasida emas, shuning uchun borligini tekshirib ishlating.

Ichma-ich `setTimeout(..., 0)` beshinchi chaqiruvdan boshlab kamida 4 ms kutadi, demak, har bitta elementdan keyin nafas olish ishni sekinlashtiradi. Vaqtga qarab bo'lish yaxshiroq: masalan, har 16 ms da.

## Tartib muhim bo'lgan joy

Foydalanuvchi bosganda har ishlovchidan keyin mikrovazifalar bajariladi. Kod `el.click()` deb chaqirsa esa ishlovchilar joriy kod **ichida** ketma-ket ishlaydi va mikrovazifalar hammasidan keyin qoladi:

```html run height=60
<button id="b">Bosing</button>
<script>
  const b = document.getElementById("b"), iz = [];
  b.addEventListener("click", () => { iz.push("1"); queueMicrotask(() => iz.push("mikro")); });
  b.addEventListener("click", () => iz.push("2"));
  b.click();
  setTimeout(() => console.log(iz.join(" "))); // 1 2 mikro
</script>
```

Mikrovazifa o'zini to'xtovsiz qo'shaversa, brauzer 3-qadamga yetib bormaydi va sahifa **butunlay qotadi**. `setTimeout` bilan bunday bo'lmaydi.

## Web Worker

Haqiqatan og'ir hisob (rasm, katta jadval) uchun alohida oqim bor. U DOM'ga kira olmaydi, faqat xabar almashadi:

```js
const ishchi = new Worker("/hisob.js");
ishchi.postMessage(malumot);
ishchi.onmessage = e => korsat(e.data);
```

Bu darslikdagi «Ishga tushirish» tugmasi ham kodingizni shunday oqimda ishlatadi, shuning uchun cheksiz sikl sahifani qotirmaydi.

## Xulosa

- Bitta makrovazifa → hamma mikrovazifalar → chizish.
- Kod ishlayotganda ekran yangilanmaydi.
- Uzun ishni `setTimeout` bilan bo'ling yoki Worker'ga bering.

--- task
`qaytaIshla(massiv, ish, { ms = 10, jarayon } = {})` funksiyasini yozing: har elementga `ish(element, raqam)` ni qo'llab, natijalar massivi va'dasini qaytarsin. Har qismda ko'pi bilan taxminan `ms` millisekund ishlab, brauzerga **nafas** bersin: orada taymerlar va bosishlar ishlay olsin. Lekin har elementdan keyin emas: yengil ish 5000 element uchun ham tez tugasin. Har qismdan keyin `jarayon(tayyor, jami)` chaqirilsin, oxirgi chaqiruv `(jami, jami)` bo'lsin. `ish` xato bersa, va'da shu xato bilan rad etilsin.
--- page
height=100
--- starter
<progress id="p" value="0" max="100"></progress> <span id="s"></span>

<script>
  async function qaytaIshla(massiv, ish, { ms = 10, jarayon } = {}) {

  }

  const ogir = n => { const t = performance.now(); while (performance.now() - t < 2); return n * n; };
  qaytaIshla(Array.from({ length: 100 }, (_, i) => i), ogir, {
    jarayon: (n, jami) => { document.getElementById("p").value = (n / jami) * 100; },
  }).then(() => { document.getElementById("s").textContent = "Tayyor"; });
</script>
--- checks
await kut(600);
const band = t => { const b = performance.now(); while (performance.now() - b < t); };
let tiq = 0; const id = setInterval(() => tiq++, 4);
const iz = [], son = Array.from({ length: 60 }, (_, i) => i);
const n = await qaytaIshla(son, (x, i) => { band(3); return x + i; }, { ms: 10, jarayon: (a, b) => iz.push([a, b]) });
clearInterval(id);
teng(n, son.map(x => x * 2), "Natijalar (element + raqam)");
tekshir(tiq >= 5, `Ish davomida taymerlar ham ishlay olsin: 180 ms ichida ${tiq} marta ishladi. Mikrovazifa (Promise.resolve) emas, setTimeout kerak`);
tekshir(iz.length >= 5, `jarayon har qismdan keyin chaqirilsin: ${iz.length} marta chaqirildi`);
teng(iz.at(-1), [60, 60], "Oxirgi jarayon chaqiruvi");
const bosh = performance.now();
const y = await qaytaIshla(Array(5000).fill(1), x => x + 1);
const vaqt = performance.now() - bosh;
teng(y.length, 5000, "Yengil ish natijalari soni");
tekshir(vaqt < 1500, `Yengil 5000 element ${Math.round(vaqt)} ms oldi: har elementdan keyin nafas olmang, vaqtga qarang`);
teng(await qaytaIshla([], x => x), [], "Bo'sh massiv");
const x = await qaytaIshla([1], () => { throw new Error("buzildi"); }).then(() => "rad etilmadi", e => e.message);
teng(x, "buzildi", "ish xato berganda");
--- solution
<progress id="p" value="0" max="100"></progress> <span id="s"></span>

<script>
  async function qaytaIshla(massiv, ish, { ms = 10, jarayon } = {}) {
    const natija = [];
    let boshi = performance.now();

    for (const [i, element] of massiv.entries()) {
      natija.push(ish(element, i));
      if (performance.now() - boshi < ms) continue;

      jarayon?.(i + 1, massiv.length);
      await new Promise(ok => setTimeout(ok)); // makrovazifa: brauzer nafas oladi
      boshi = performance.now();
    }

    jarayon?.(massiv.length, massiv.length);
    return natija;
  }

  const ogir = n => { const t = performance.now(); while (performance.now() - t < 2); return n * n; };
  qaytaIshla(Array.from({ length: 100 }, (_, i) => i), ogir, {
    jarayon: (n, jami) => { document.getElementById("p").value = (n / jami) * 100; },
  }).then(() => { document.getElementById("s").textContent = "Tayyor"; });
</script>
--- hints
- Qism boshlangan vaqtni performance.now() bilan eslab qoling, har elementdan keyin farqni ms bilan solishtiring.
- Nafas: await new Promise(ok => setTimeout(ok)). Keyin boshlanish vaqtini yangilang.
- async funksiyada ish xato tashlasa, va'da o'zi rad etiladi, try/catch kerak emas.
