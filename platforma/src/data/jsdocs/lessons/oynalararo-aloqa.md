Sahifaga `<iframe>` bilan boshqa sahifa joylash mumkin: xarita, video, to'lov formasi. Ular orasida nima ruxsat etilganini **bir xil manba qoidasi** (Same-Origin Policy) belgilaydi. Bu brauzer xavfsizligining asosi.

## Manba nima

Manba (origin) = protokol + domen + port. Uchalasi bir xil bo'lsa, manba bir xil:

```js run
const manba = u => new URL(u).origin;
const a = "https://lodex.uz/kurs";
for (const b of ["https://lodex.uz/blog", "http://lodex.uz/", "https://www.lodex.uz/", "https://lodex.uz:8080/"]) {
  console.log(b, manba(a) === manba(b)); // https://lodex.uz:8080/ false
}
```

Faqat birinchisi `true`. `www.` li domen ham boshqa manba.

- **Bir xil manba** — sahifalar bir-birining DOM'i, o'zgaruvchilari, funksiyalariga to'liq kiradi.
- **Har xil manba** — deyarli hech narsaga kira olmaydi. Shu sababli reklama iframe'i bank sahifangizdagi raqamlarni o'qiy olmaydi.

Begona oynada faqat shular ishlaydi: `postMessage`, `close`, `focus`, `blur`, `closed`, `frames`, `length`, `parent`, `top`, `opener` va `location` ga yozish (o'qish emas).

## iframe ichiga kirish

`iframe.contentWindow` — ichki oyna, `iframe.contentDocument` — ichki hujjat (begona bo'lsa `null`):

```html run height=80
<iframe id="ramka" srcdoc="<p>Ichki sahifa</p>" style="height:50px"></iframe>
<script>
  ramka.onload = () => {
    console.log(ramka.contentDocument); // null
    try {
      ramka.contentWindow.document;
    } catch (e) {
      console.log(e.name); // SecurityError
    }
  };
</script>
```

Darslik oynasi saytdan ajratilgan (`sandbox`), shuning uchun bu yerda ichki sahifa **begona** hisoblanadi. O'z saytingizda `srcdoc` yoki o'z sahifangiz bo'lsa, `contentDocument.body` ochiq bo'ladi.

Kutishni unutmang: `iframe` yaratilganda unda avval bo'sh hujjat turadi, `load` dan keyin esa **boshqa** hujjat paydo bo'ladi. Ishlovchilarni `load` dan oldin qo'ysangiz, ular yo'qolib ketadi.

Ichkaridan tashqariga: `window.parent` — ota oyna, `window.top` — eng yuqorisi. `window === window.top` — sahifa iframe ichida emas.

## postMessage

Har xil manbadagi oynalar uchun ruxsat etilgan aloqa yo'li:

```html run height=110
<iframe id="kalkulyator" style="height:50px" srcdoc="
  <p id='p'>Kutyapman</p>
  <script>
    addEventListener('message', e => {
      p.textContent = 'Keldi: ' + e.data.a + ' va ' + e.data.b;
      e.source.postMessage({ natija: e.data.a + e.data.b }, '*');
    });
  </script>
"></iframe>
<script>
  addEventListener("message", e => {
    if (e.source !== kalkulyator.contentWindow) return;
    console.log(e.data.natija); // 5
  });
  kalkulyator.onload = () => {
    kalkulyator.contentWindow.postMessage({ a: 2, b: 3 }, "*");
  };
</script>
```

**Yuborish**: `oyna.postMessage(malumot, manzilManbasi)`. Ma'lumot istalgan obyekt bo'lishi mumkin (nusxalanadi, funksiya o'tmaydi). Ikkinchi argument — qabul qiluvchi qaysi manbada bo'lishi **shart**: mos kelmasa, xabar yetkazilmaydi. `"*"` — farqi yo'q degani, unga maxfiy ma'lumot bermang.

**Qabul qilish**: `message` hodisasida:

- `event.data` — ma'lumot;
- `event.origin` — yuboruvchi manbasi;
- `event.source` — yuboruvchi oyna, javob yozish uchun.

## Tekshirish shart

Sizning oynangizga **istalgan** sayt xabar yuborishi mumkin. Shuning uchun birinchi qator doim manbani tekshiradi:

```js
addEventListener("message", event => {
  if (event.origin !== "https://tolov.misol.uz") return;
  // endi event.data ga ishonish mumkin, lekin shaklini baribir tekshiring
});
```

`event.origin.includes("misol.uz")` deb yozmang: `https://misol.uz.yovuz.com` ham o'tib ketadi.

## sandbox

`<iframe sandbox>` ichki sahifani cheklaydi: skript, forma, oyna ochish taqiqlanadi, manba esa begona hisoblanadi. Keraklilari alohida yoqiladi: `sandbox="allow-scripts allow-forms"`. Begona sahifa bilan `allow-scripts` va `allow-same-origin` ni birga bermang: sizning manbangizdagi sahifa bo'lsa, u cheklovni o'zi olib tashlay oladi.

## Xulosa

- Manba: protokol, domen, port.
- Begona oyna bilan faqat `postMessage`.
- Yuborganda aniq manba yozing, qabul qilganda `event.origin` ni **to'liq** solishtiring.

--- task
To'lov oynasi iframe'dan xabar yuboradi. `tinglovchi(ruxsat, ishlar)` funksiyasini yozing: u `message` hodisasi uchun ishlovchi **qaytarsin**. Ishlovchi `event.origin` `ruxsat` massivida **aynan** bo'lsagina ishlasin. Xabar shakli `{ tur, malumot }`: `ishlar[tur]` funksiyasi bo'lsa (merosdan kelgani emas, o'ziniki), `malumot` bilan chaqirilsin va natijasi `event.source` ga `{ tur: tur + ":javob", malumot: natija }` ko'rinishida, **o'sha manbaga** yuborilsin. Boshqa har qanday xabar jim o'tkazib yuborilsin, xato chiqmasin.
--- starter
function tinglovchi(ruxsat, ishlar) {

}

const ishlovchi = tinglovchi(["https://tolov.uz"], {
  narx: ({ kurs }) => (kurs === "js" ? 300000 : 0),
});

const source = { postMessage: (x, manba) => console.log(manba, x) };
ishlovchi?.({ origin: "https://tolov.uz", data: { tur: "narx", malumot: { kurs: "js" } }, source });
ishlovchi?.({ origin: "https://yovuz.uz", data: { tur: "narx", malumot: {} }, source });
--- checks
const yuborildi = [], chaqirildi = [];
const src = { postMessage: (...a) => yuborildi.push(a) };
const f = tinglovchi(["https://tolov.uz", "https://b.uz"], { salom: x => { chaqirildi.push(x); return x + 1; } });
tekshir(typeof f === "function", "tinglovchi funksiya qaytarmadi");
f({ origin: "https://tolov.uz", data: { tur: "salom", malumot: 1 }, source: src });
teng([chaqirildi, yuborildi], [[1], [[{ tur: "salom:javob", malumot: 2 }, "https://tolov.uz"]]], "Ruxsatli xabar: [chaqiruvlar, yuborilgan javob]");
for (const [origin, data, nima] of [
  ["https://yovuz.uz", { tur: "salom" }, "begona manba"], ["https://tolov.uz.yovuz.com", { tur: "salom" }, "o'xshash manba"],
  ["https://b.uz", { tur: "yoq" }, "noma'lum tur"], ["https://b.uz", { tur: "toString" }, "merosdan kelgan tur"],
  ["https://b.uz", null, "null xabar"], ["https://b.uz", "salom", "satr xabar"], ["https://b.uz", undefined, "bo'sh xabar"],
]) {
  try { f({ origin, data, source: src }); } catch (e) { tekshir(false, `${nima}: xato chiqdi — ${e.message}`); }
  teng([chaqirildi.length, yuborildi.length], [1, 1], `${nima}: [chaqiruvlar, javoblar] soni`);
}
--- solution
function tinglovchi(ruxsat, ishlar) {
  return event => {
    if (!ruxsat.includes(event.origin)) return;
    const { tur, malumot } = event.data ?? {};
    if (!Object.hasOwn(ishlar, tur)) return;
    const natija = ishlar[tur](malumot);
    event.source.postMessage({ tur: `${tur}:javob`, malumot: natija }, event.origin);
  };
}

const ishlovchi = tinglovchi(["https://tolov.uz"], {
  narx: ({ kurs }) => (kurs === "js" ? 300000 : 0),
});

const source = { postMessage: (x, manba) => console.log(manba, x) };
ishlovchi?.({ origin: "https://tolov.uz", data: { tur: "narx", malumot: { kurs: "js" } }, source });
ishlovchi?.({ origin: "https://yovuz.uz", data: { tur: "narx", malumot: {} }, source });
--- expected
https://tolov.uz { tur: 'narx:javob', malumot: 300000 }
--- hints
- Massivda includes to'liq tenglikni tekshiradi, satrdagi includes esa qismini. Bu yerda massivniki kerak.
- event.data null yoki satr bo'lishi mumkin: event.data ?? {} dan oching.
- Object.hasOwn(ishlar, tur) toString kabi meros metodlarini o'tkazmaydi.
