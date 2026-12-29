`scroll` hodisasi sahifa yoki element aylantirilganda keladi. U bilan «tepaga» tugmasi, o'qish jarayoni, cheksiz lenta va kech yuklanadigan rasmlar yasaladi. Lekin ko'pincha undan yaxshiroq vosita bor.

## scroll hodisasi

```html run height=140
<div id="d" style="height: 90px; overflow: auto; border: 1px solid #94a3b8"><div style="height: 500px">Aylantiring</div></div>
<script>
  const d = document.getElementById("d");
  d.addEventListener("scroll", () => console.log(d.scrollTop)); // 120
</script>
```
<!-- sinov: d.scrollTop = 120; await kut(80); -->

- Butun sahifa uchun `window` yoki `document` da tinglanadi. Elementdagi `scroll` ko'tarilmaydi.
- Bekor qilib bo'lmaydi: aylantirish bo'lib **o'tgan**. Oldini olish uchun CSS'da `overflow: hidden` yoki `wheel`, `touchmove`, `keydown` ni bekor qilish kerak.
- Aylantirish tugaganini `scrollend` bildiradi.

## Tez-tez keladi

`scroll` sekundiga o'nlab marta keladi. Og'ir ish sahifani tirishtiradi. Har kadrda ko'pi bilan bir marta ishlash uchun `requestAnimationFrame`:

```js
let navbatda = false;
window.addEventListener("scroll", () => {
  if (navbatda) return;
  navbatda = true;
  requestAnimationFrame(() => {
    navbatda = false;
    yangila();
  });
});
```

Buning ustiga har chaqiruvda o'lcham o'qish (`getBoundingClientRect`) joylashuvni qayta hisoblatishi mumkin. Shuning uchun «element ko'rindimi?» savoliga boshqa javob bor.

## IntersectionObserver

Element ko'rinadigan maydonga kirganini yoki chiqqanini **brauzerning o'zi** xabar qiladi, `scroll` ishlovchisi kerak emas:

```html run height=150
<div id="oyna" style="height: 100px; overflow: auto; border: 1px solid #94a3b8">
  <div style="height: 300px">Pastga aylantiring ↓</div>
  <p id="x">Ko'rindi!</p>
</div>
<script>
  const kuzatuvchi = new IntersectionObserver(yozuvlar => {
    for (const y of yozuvlar) console.log(y.target.id, y.isIntersecting); // x true
  }, { root: document.getElementById("oyna") });
  kuzatuvchi.observe(document.getElementById("x"));
</script>
```
<!-- sinov: await kut(80); document.getElementById("oyna").scrollTop = 999; await kut(150); -->

Funksiya kuzatuv boshlanganda ham bir marta chaqiriladi va joriy holatni aytadi.

| Sozlama | Ma'nosi |
| --- | --- |
| `root` | Qaysi konteynerga nisbatan. Standart — sahifa oynasi |
| `rootMargin` | Maydonni kengaytirish: `"200px"` — 200 piksel oldinroq xabar ber |
| `threshold` | Qancha qismi ko'ringanda: `0` — bir piksel, `1` — to'liq |

`unobserve(el)` bittasini, `disconnect()` hammasini to'xtatadi.

## Kech yuklash

Rasmlar uchun tayyor atribut bor, kod kerak emas:

```html
<img src="/rasm.webp" width="600" height="400" loading="lazy" alt="Dars xonasi">
```

`width` va `height` ni yozing: rasm yuklanganda mazmun pastga sakramaydi. Sahifa ochilishidayoq ko'rinadigan rasmga `loading="lazy"` qo'ymang, u keraksiz kechikadi.

## Cheksiz lenta

Ro'yxat oxiriga bo'sh «qorovul» element qo'yiladi. U ko'rinsa, keyingi qism yuklanadi. Uch xatodan saqlaning:

1. yuklanish tugamasdan ikkinchi so'rov ketmasin;
2. ma'lumot tugaganda kuzatuv to'xtasin;
3. yangi qism oynani to'ldirmasa, qorovul ko'rinib turaveradi va hodisa **qayta kelmaydi**: `isIntersecting` o'zgarmadi. Har yuklashdan keyin qorovulni `unobserve` va `observe` qilib qayta tekshiriladi.

Lenta ostida sahifa pastki qismi (aloqa, havolalar) bo'lsa, foydalanuvchi unga yeta olmaydi. «Yana ko'rsatish» tugmasi ko'pincha qulayroq.

## Xulosa

- `scroll` bekor qilinmaydi va tez-tez keladi, ishni `requestAnimationFrame` bilan cheklang.
- Ko'rinishni kuzatish — `IntersectionObserver`.
- Rasm uchun `loading="lazy"` yetadi.

--- task
Cheksiz lenta yozing. `yukla(sahifa)` tayyor: u `{ bandlar, oxirgi }` va'dasini qaytaradi. `#oyna` ichida `#qorovul` ko'ringanda (100 piksel oldinroq) keyingi sahifa yuklansin (1 dan boshlab) va bandlar `#royxat` ga `li` bo'lib qo'shilsin. Bir vaqtda **bitta** so'rov bo'lsin; yangi qism oynani to'ldirmasa, yuklash o'zi davom etsin; `oxirgi: true` kelganda `#qorovul` olib tashlansin va boshqa so'rov ketmasin.
--- page
height=230
--- starter
<div id="oyna" style="height: 180px; overflow: auto; border: 1px solid #94a3b8">
  <ul id="royxat"></ul>
  <div id="qorovul">Yuklanmoqda…</div>
</div>

<script>
  const sorovlar = [];
  let birga = 0, engKop = 0;

  async function yukla(sahifa) {
    sorovlar.push(sahifa);
    engKop = Math.max(engKop, ++birga);
    await new Promise(ok => setTimeout(ok, 30));
    birga--;
    const bandlar = Array.from({ length: 4 }, (_, i) => `${(sahifa - 1) * 4 + i + 1}-band`);
    return { bandlar, oxirgi: sahifa === 8 };
  }

</script>
--- checks
const o = document.getElementById("oyna"), li = () => o.querySelectorAll("li").length;
await kut(900);
const bosh = li();
tekshir(bosh >= 12, `Oyna to'lguncha yuklash o'zi davom etsin: hozir ${bosh} ta band bor, oyna esa to'lmagan`);
tekshir(bosh < 32, "Hammasi birdan yuklanib ketdi: qorovul ko'ringandagina yuklang");
await kut(300);
teng(li(), bosh, "Aylantirilmaguncha bandlar soni");
for (let i = 0; i < 10 && document.getElementById("qorovul"); i++) { o.scrollTop = o.scrollHeight; await kut(250); }
teng(li(), 32, "Oxirigacha aylantirilgandagi bandlar soni");
teng(o.querySelector("li:last-child").textContent, "32-band", "Oxirgi band");
teng(document.getElementById("qorovul"), null, "Oxirida #qorovul");
teng(sorovlar, [1, 2, 3, 4, 5, 6, 7, 8], "So'ralgan sahifalar");
teng(engKop, 1, "Bir vaqtdagi eng ko'p so'rov");
--- solution
<div id="oyna" style="height: 180px; overflow: auto; border: 1px solid #94a3b8">
  <ul id="royxat"></ul>
  <div id="qorovul">Yuklanmoqda…</div>
</div>

<script>
  const sorovlar = [];
  let birga = 0, engKop = 0;

  async function yukla(sahifa) {
    sorovlar.push(sahifa);
    engKop = Math.max(engKop, ++birga);
    await new Promise(ok => setTimeout(ok, 30));
    birga--;
    const bandlar = Array.from({ length: 4 }, (_, i) => `${(sahifa - 1) * 4 + i + 1}-band`);
    return { bandlar, oxirgi: sahifa === 8 };
  }

  const qorovul = document.getElementById("qorovul");
  let sahifa = 0;

  const kuzatuvchi = new IntersectionObserver(async yozuvlar => {
    if (!yozuvlar.at(-1).isIntersecting) return;
    kuzatuvchi.unobserve(qorovul); // yuklanayotganda yangi so'rov ketmasin

    const { bandlar, oxirgi } = await yukla(++sahifa);
    document.getElementById("royxat").append(...bandlar.map(matn => {
      const li = document.createElement("li");
      li.textContent = matn;
      return li;
    }));

    if (oxirgi) qorovul.remove();
    else kuzatuvchi.observe(qorovul); // hali ko'rinib tursa, darhol yana xabar beradi
  }, { root: document.getElementById("oyna"), rootMargin: "100px" });

  kuzatuvchi.observe(qorovul);
</script>
--- hints
- IntersectionObserver ga root: #oyna va rootMargin: "100px" bering, #qorovul ni kuzating.
- Yuklash boshida unobserve, tugagach observe: bu bir vaqtda ikki so'rovni ham, oyna to'lmay qolishini ham hal qiladi.
- oxirgi true bo'lsa, qorovulni olib tashlang va qayta kuzatmang.
