Do'kon egasi har kuni ertalab bitta sahifani ochadi: kecha qancha sotildi, qaysi buyurtma kutyapti. **Boshqaruv paneli** (*dashboard*) — veb-dasturchining eng ko'p uchraydigan ishlaridan. Bu yerda grid, konteyner so'rovi, keng jadval va qulaylik bir joyda uchrashadi.

## Skelet

```html run height=360 en
<style>
  body { margin: 0; }
  .panel { display: grid; min-height: 340px; grid-template-areas: "tepa" "menyu" "asosiy"; grid-template-rows: auto auto 1fr; }
  .tepa { grid-area: tepa; background: #0f172a; color: white; padding: 12px; }
  .menyu { grid-area: menyu; background: #e2e8f0; padding: 12px; }
  .asosiy { grid-area: asosiy; min-width: 0; padding: 12px; }
  @media (min-width: 800px) {
    .panel { grid-template-columns: 200px 1fr; grid-template-rows: auto 1fr; grid-template-areas: "menyu tepa" "menyu asosiy"; }
  }
</style>
<div class="panel">
  <header class="tepa">Bugun</header>
  <nav class="menyu" aria-label="Panel">Menyu</nav>
  <main class="asosiy">Ko'rsatkichlar va jadval</main>
</div>
```

`.asosiy` dagi `min-width: 0` shunchaki ehtiyot chorasi emas. Ichida keng jadval bo'ladi va usiz `1fr` ustun jadval eniga **cho'zilib**, butun panelni yonga suradi. Panel yasaganlarning deyarli hammasi shu xatoga uchraydi.

## Joriy bo'lim

```html run height=150
<style>
  .m { list-style: none; margin: 0; padding: 0; width: 200px; }
  .m a { display: block; padding: 10px 12px; border-radius: 8px; color: #334155; text-decoration: none; }
  .m a[aria-current="page"] { background: #dbeafe; color: #1e3a8a; font-weight: bold; }
</style>
<nav aria-label="Panel"><ul class="m">
  <li><a href="/panel" aria-current="page">Umumiy</a></li>
  <li><a href="/buyurtmalar">Buyurtmalar</a></li>
</ul></nav>
```

Uslub klassga emas, `aria-current="page"` ga bog'langan: ko'rinish va ma'no ajralib ketmaydi.

## Ko'rsatkichlar

«Nomi — qiymati» juftliklari uchun `<dl>` tegi bor. HTML uning ichida juftlikni `<div>` ga o'rashga ruxsat beradi:

```html run height=240 en
<style>
  .k { display: grid; gap: 12px; margin: 0; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); }
  .k div { background: #f1f5f9; padding: 12px; border-radius: 10px; }
  .k dt { color: #475569; }
  .k dd { margin: 0; font-size: 1.5rem; font-weight: bold; font-variant-numeric: tabular-nums; white-space: nowrap; }
</style>
<dl class="k">
  <div><dt>Sotuv</dt><dd>4 250 000</dd></div>
  <div><dt>Buyurtma</dt><dd>38</dd></div>
  <div><dt>Kutmoqda</dt><dd>5</dd></div>
</dl>
```

`tabular-nums` hamma raqamni bir xil enda chizadi: son yangilanganda qator sakramaydi, ustunda xonalar bir chiziqda turadi.

## Keng jadval

Jadvalni telefonda «kartochkaga aylantirish» ko'p mashhur, lekin `display: block` jadvalning **ma'nosini** o'chiradi: ekran o'quvchi uni jadval deb bilmay qoladi. Oddiy va ishonchli yo'l — o'rab, surish:

```html run height=220 en
<style>
  .suriladi { overflow-x: auto; }
  .suriladi:focus-visible { outline: 3px solid #1d4ed8; }
  table { border-collapse: collapse; width: 100%; min-width: 520px; }
  caption { text-align: left; font-weight: bold; padding-bottom: 6px; }
  th, td { padding: 10px; text-align: left; border-bottom: 1px solid #e2e8f0; white-space: nowrap; }
  .son { text-align: right; font-variant-numeric: tabular-nums; }
</style>
<div class="suriladi" role="region" aria-labelledby="b" tabindex="0">
  <table>
    <caption id="b">Oxirgi buyurtmalar</caption>
    <thead><tr><th scope="col">Raqam</th><th scope="col">Mijoz</th><th scope="col">Holat</th><th scope="col" class="son">Summa</th></tr></thead>
    <tbody><tr><th scope="row">1042</th><td>Aziza</td><td>Yo'lda</td><td class="son">45 000</td></tr><tr><th scope="row">1041</th><td>Bekzod</td><td>Kutmoqda</td><td class="son">9 000</td></tr></tbody>
  </table>
</div>
```

`role="region"`, nom va `tabindex="0"` birga: klaviatura bilan borib, strelkalar bilan surish mumkin. Sonlar **o'ngga** tekislanadi, shunda kattasi ko'zga tashlanadi.

## Holat: rangning o'zi yetmaydi

Yashil va qizil doirachani har o'n ikki erkakdan biri farqlay olmaydi. Doim **so'z** bilan:

```html run height=80
<style>
  .holat { padding: 3px 10px; border-radius: 99px; background: var(--fon); color: var(--matn); font-size: 0.875rem; }
  .holat--yolda { --fon: #dbeafe; --matn: #1e3a8a; }
  .holat--kutmoqda { --fon: #fef3c7; --matn: #78350f; }
</style>
<span class="holat holat--yolda">Yo'lda</span> <span class="holat holat--kutmoqda">Kutmoqda</span>
```

## Vidjet o'z joyiga moslashsin

Panelda bitta vidjet goh keng, goh tor joyda turadi. Bu — [konteyner so'rovi](/html-css/konteyner-sorovlari) uchun eng to'g'ri joy:

```css
.vidjet { container-type: inline-size; }
@container (width >= 400px) {
  .vidjet__ichi { display: flex; justify-content: space-between; }
}
```

## Balandlik va aylantirish

Yon menyu ekranda qolsin, mazmun esa aylansin: menyuga `position: sticky; top: 0; height: 100dvh; overflow-y: auto`. Buning uchun grid'da `align-self: start` kerak, aks holda menyu butun ustunga cho'ziladi va yopishmaydi.

Butun panelni `height: 100vh; overflow: hidden` qilib, ichida alohida aylantirish yasamang: telefonda manzil satri, klaviatura va orqaga qaytganda joyni eslash buziladi.

## Kengaytirish

- jadval sarlavhasi yopishqoq: `th { position: sticky; top: 0 }` (suriladigan idish balandligi cheklangan bo'lsa);
- diagramma: [SVG](/html-css/svg) yoki `<progress>`, yonida raqami bilan;
- ma'lumotni serverdan olish va jadvalni saralash: [JavaScript darsligi](/javascript);
- tungi rejim: `.holat` larda faqat ikki o'zgaruvchi almashadi.

--- task
Panelni yig'ing. HTML'dagi klasslar qolsin, kerakli atribut va o'rovchilarni **o'zingiz** qo'shasiz.

**Belgilash**

1. Menyudagi «Umumiy» havolasi joriy sahifa ekanini atribut bilan bildiring. Uslubi shu atributga bog'lansin: qalin yozuv.
2. Jadvalga `caption`, ustun sarlavhalariga `scope="col"`.
3. Jadvalni `.suriladi` klassli blokka o'rang: u klaviatura bilan borib suriladigan va nomli bo'lsin (`role="region"`, `tabindex="0"`, `aria-label` yoki `aria-labelledby`).

**Joylashuv**

4. `800px` dan tor: bitta ustun, tartibi tepa, menyu, asosiy. `800px` dan boshlab: menyu chapda, eni `200px`, tepadan pastgacha; o'ngda tepa va asosiy.
5. `.korsatkichlar`: ustunlar soni o'zi aniqlansin, har biri kamida `140px`, orasi `12px`.
6. Jadval eni kamida `600px`, lekin **hech qaysi** oynada sahifa yonga surilmasin: faqat `.suriladi` surilsin.
7. `.son` katakchalari o'ngga tekislansin.
--- page
height=560 en
--- starter
<style>
  body { margin: 0; }
  .tepa { background: #0f172a; color: white; padding: 12px; }
  .menyu { background: #e2e8f0; padding: 12px; }
  .korsatkichlar { margin: 0 0 16px; }
  .korsatkichlar div { background: #f1f5f9; padding: 12px; }
  .korsatkichlar dd { margin: 0; font-weight: bold; }
  th, td { padding: 8px; text-align: left; white-space: nowrap; }
</style>

<div class="panel">
  <header class="tepa">Bugungi hisobot</header>
  <nav class="menyu" aria-label="Panel">
    <a href="/panel">Umumiy</a> <a href="/buyurtmalar">Buyurtmalar</a>
  </nav>
  <main class="asosiy">
    <dl class="korsatkichlar">
      <div><dt>Sotuv</dt><dd>4 250 000</dd></div>
      <div><dt>Buyurtma</dt><dd>38</dd></div>
      <div><dt>Kutmoqda</dt><dd>5</dd></div>
    </dl>
    <table>
      <thead><tr><th>Raqam</th><th>Mijoz</th><th>Holat</th><th class="son">Summa</th></tr></thead>
      <tbody>
        <tr><td>1042</td><td>Aziza</td><td>Yo'lda</td><td class="son">45 000</td></tr>
        <tr><td>1041</td><td>Bekzod</td><td>Kutmoqda</td><td class="son">9 000</td></tr>
      </tbody>
    </table>
  </main>
</div>
--- checks
const q = (s, n) => { const e = document.querySelector(s); tekshir(e, `Element topilmadi: ${n || s}`); return e; }, r = e => e.getBoundingClientRect(), g = e => getComputedStyle(e);
const [P, T, M, A, K, J] = [".panel", ".tepa", ".menyu", ".asosiy", ".korsatkichlar", ".asosiy table"].map(s => q(s)), h = [...M.querySelectorAll("a")];
teng(h.map(a => a.getAttribute("aria-current")), ["page", null], "Menyu havolalaridagi aria-current");
teng(h.map(a => +g(a).fontWeight >= 600), [true, false], "Qalin yozuv (joriy, boshqa)");
h[0].removeAttribute("aria-current"); const w = +g(h[0]).fontWeight; h[0].setAttribute("aria-current", "page");
tekshir(w < 600, "Qalin yozuv aria-current atributiga bog'lansin: a[aria-current=\"page\"]");
tekshir(J.caption?.textContent.trim(), "Jadvalga caption yozing");
teng([...J.tHead.rows[0].cells].map(c => c.getAttribute("scope")), ["col", "col", "col", "col"], "Ustun sarlavhalaridagi scope");
const S = J.closest(".suriladi"); tekshir(S, "Jadvalni .suriladi klassli blokka o'rang");
const nomi = S.getAttribute("aria-label") || document.getElementById(S.getAttribute("aria-labelledby"))?.textContent;
teng([S.getAttribute("role"), S.getAttribute("tabindex"), !!nomi?.trim()], ["region", "0", true], ".suriladi: role, tabindex, nomi bormi");
const keng = en => [...document.querySelectorAll("body *")].filter(e => !S.contains(e) && r(e).right > en + 1).map(e => e.tagName.toLowerCase() + "." + e.className).slice(0, 3);
await oyna({ en: 360 });
teng(keng(360), [], "360px oynadan chiqib ketgan elementlar (.asosiy ga min-width: 0 kerakdir)");
tekshir(r(S).right <= 361 && S.scrollWidth > S.clientWidth + 50 && ["auto", "scroll"].includes(g(S).overflowX), "360px oynada .suriladi ning o'zi surilsin: overflow-x: auto");
tekshir(r(J).width >= 600, `Jadval eni ${Math.round(r(J).width)}px, kamida 600px kerak: min-width`);
tekshir(r(T).bottom <= r(M).top + 1 && r(M).bottom <= r(A).top + 1, "Tor oynada tartib: tepa, menyu, asosiy");
const dv = [...K.querySelectorAll("div")], usti = () => dv.filter(x => Math.abs(r(x).top - r(dv[0]).top) < 2).length;
teng([usti(), Math.round(r(dv[1]).left - r(dv[0]).right)], [2, 12], "360px oynada bir qatordagi ko'rsatkichlar va oraliq");
await oyna({ en: 799 }); tekshir(r(M).bottom <= r(A).top + 1, "799px da hali bitta ustun bo'lsin");
await oyna({ en: 800 });
teng([Math.round(r(M).left), Math.round(r(M).width), Math.round(r(M).height - r(P).height)], [0, 200, 0], "800px oynada menyu: chapdan, eni, paneldan bo'y farqi");
teng([Math.round(r(T).left), Math.round(r(A).left), r(T).bottom <= r(A).top + 1], [200, 200, true], "800px oynada tepa va asosiy o'ngda");
teng([usti(), keng(800).length], [3, 0], "800px oynada bir qatordagi ko'rsatkichlar, chiqib ketgan elementlar");
teng([...J.querySelectorAll(".son")].map(c => g(c).textAlign), ["right", "right", "right"], ".son tekislanishi");
await oyna();
--- solution
<style>
  *, *::before, *::after { box-sizing: border-box; }
  body { margin: 0; }
  .panel { display: grid; grid-template-areas: "tepa" "menyu" "asosiy"; }
  .tepa { grid-area: tepa; background: #0f172a; color: white; padding: 12px; }
  .menyu { grid-area: menyu; background: #e2e8f0; padding: 12px; }
  .menyu a { display: inline-block; padding: 8px 10px; }
  .menyu a[aria-current="page"] { font-weight: bold; }
  .asosiy { grid-area: asosiy; min-width: 0; padding: 12px; }

  .korsatkichlar { display: grid; gap: 12px; margin: 0 0 16px; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); }
  .korsatkichlar div { background: #f1f5f9; padding: 12px; }
  .korsatkichlar dd { margin: 0; font-weight: bold; font-variant-numeric: tabular-nums; }

  .suriladi { overflow-x: auto; }
  table { width: 100%; min-width: 600px; border-collapse: collapse; }
  caption { text-align: left; font-weight: bold; }
  th, td { padding: 8px; text-align: left; white-space: nowrap; border-bottom: 1px solid #e2e8f0; }
  .son { text-align: right; font-variant-numeric: tabular-nums; }

  @media (min-width: 800px) {
    .panel { grid-template-columns: 200px 1fr; grid-template-rows: auto 1fr; grid-template-areas: "menyu tepa" "menyu asosiy"; min-height: 100vh; }
    .menyu a { display: block; }
  }
</style>

<div class="panel">
  <header class="tepa">Bugungi hisobot</header>
  <nav class="menyu" aria-label="Panel">
    <a href="/panel" aria-current="page">Umumiy</a> <a href="/buyurtmalar">Buyurtmalar</a>
  </nav>
  <main class="asosiy">
    <dl class="korsatkichlar">
      <div><dt>Sotuv</dt><dd>4 250 000</dd></div>
      <div><dt>Buyurtma</dt><dd>38</dd></div>
      <div><dt>Kutmoqda</dt><dd>5</dd></div>
    </dl>
    <div class="suriladi" role="region" aria-labelledby="jadval-nomi" tabindex="0">
      <table>
        <caption id="jadval-nomi">Oxirgi buyurtmalar</caption>
        <thead><tr><th scope="col">Raqam</th><th scope="col">Mijoz</th><th scope="col">Holat</th><th scope="col" class="son">Summa</th></tr></thead>
        <tbody>
          <tr><td>1042</td><td>Aziza</td><td>Yo'lda</td><td class="son">45 000</td></tr>
          <tr><td>1041</td><td>Bekzod</td><td>Kutmoqda</td><td class="son">9 000</td></tr>
        </tbody>
      </table>
    </div>
  </main>
</div>
--- hints
- Skelet: grid-template-areas, 800px da "menyu tepa" "menyu asosiy".
- Sahifa yonga surilsa, .asosiy ga min-width: 0 bering: 1fr ustun jadval eniga cho'zilib ketgan.
- Holat uchun aria-current="page", uslubi .menyu a[aria-current="page"].
