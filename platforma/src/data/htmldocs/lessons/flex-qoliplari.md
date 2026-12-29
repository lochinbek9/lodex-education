Haqiqiy saytlarda flex bir necha takrorlanadigan shaklda uchraydi. Shu mavzuda ularning tayyor va **chidamli** ko'rinishini yig'amiz: matn uzaysa ham, ekran toraysa ham buzilmaydigan. Har birida nega aynan shunday yozilganiga e'tibor bering.

## 1. Sahifa boshi

```html run height=210 en
<style>
  body { margin: 0; }
  .bosh { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 24px; padding: 12px 16px; background: #0f172a; color: white; }
  .bosh a { color: inherit; text-decoration: none; }
  .bosh ul { display: flex; flex-wrap: wrap; gap: 4px 20px; margin: 0; padding: 0; list-style: none; }
  .kirish { margin-left: auto; background: #2563eb; padding: 6px 16px; border-radius: 8px; }
</style>
<header class="bosh">
  <strong>Bilim markazi</strong>
  <nav aria-label="Asosiy"><ul><li><a href="/kurslar">Kurslar</a></li><li><a href="/narxlar">Narxlar</a></li><li><a href="/aloqa">Aloqa</a></li></ul></nav>
  <a class="kirish" href="/kirish">Kirish</a>
</header>
```

Telefon enida menyu o'zi ikkinchi qatorga tushadi. `gap: 8px 24px` — qatorlar orasi kichik, ustunlar orasi katta. Balandlik yozilmagan: mazmun qancha bo'lsa, shuncha.

## 2. Media obyekt

Chapda rasm, o'ngda matn. Izoh, xabar, muallif, qidiruv natijasi — hammasi shu qolip.

```html run height=170
<style>
  .media { display: flex; gap: 14px; align-items: flex-start; max-width: 420px; }
  .media img { flex: none; width: 64px; height: 64px; object-fit: cover; border-radius: 50%; }
  .media div { flex: 1; min-width: 0; overflow-wrap: anywhere; }
  .media p { margin: 0; }
</style>
<article class="media">
  <img src="/darslik/tog.jpg" alt="" width="800" height="450">
  <div>
    <strong>Dilshod</strong>
    <p>Kurs juda tushunarli. Uyga vazifalar soni ham me'yorida, har kuni yarim soat yetdi.</p>
  </div>
</article>
```

To'rtta himoya: rasm ezilmaydi (`flex: none`), cho'zilmaydi (`flex-start` va `object-fit`), matn yorib chiqmaydi (`min-width: 0`), uzun havola bo'linadi (`overflow-wrap`).

## 3. Tugmasi bir chiziqdagi kartochkalar

```html run height=430 en
<style>
  * { box-sizing: border-box; }
  .k { display: flex; flex-wrap: wrap; gap: 14px; }
  .karta { flex: 1 1 200px; display: flex; flex-direction: column; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px; }
  .karta h3, .karta p { margin: 0 0 8px; }
  .karta a { margin-top: auto; align-self: flex-start; }
</style>
<div class="k">
  <article class="karta"><h3>HTML</h3><p>Sahifa tuzilishi.</p><a href="/html">Batafsil</a></article>
  <article class="karta"><h3>CSS</h3><p>Rang, shrift, joylashuv va telefonga moslash. Eng uzun tavsif shu yerda.</p><a href="/css">Batafsil</a></article>
  <article class="karta"><h3>Git</h3><p>Kod tarixi.</p><a href="/git">Batafsil</a></article>
</div>
```

Ikki flex ichma-ich: tashqisi kartochkalarni yonma-yon qo'yadi va `stretch` tufayli bo'yini tenglashtiradi, ichkisi `margin-top: auto` bilan havolani tubga tushiradi.

Kamchiligi: oxirgi qatorda yolg'iz qolgan kartochka butun enga cho'ziladi. Bu yoqmasa, [grid](/html-css/grid-moslashuvchan) ishlating.

## 4. Yopishqoq footer

Mazmun oz bo'lsa ham footer ekranning tubida tursin, ko'p bo'lsa pastga surilsin:

```html run height=250
<style>
  body { margin: 0; min-height: 100dvh; display: flex; flex-direction: column; }
  main { flex: 1; padding: 16px; }
  header, footer { background: #e2e8f0; padding: 12px 16px; }
</style>
<header>Bosh</header>
<main>Mazmun juda qisqa.</main>
<footer>Footer baribir tubda</footer>
```

`position: fixed` bilan qilinsa, footer doim mazmunni to'sib turardi.

## 5. Yorliqlar va suriladigan menyu

Bir qatorga sig'magan yorliqlarni ikki yo'l bilan ko'rsatish mumkin: `wrap` (hammasi ko'rinadi) yoki surish:

```html run height=100 en
<style>
  .surma { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 8px; }
  .surma a { flex: none; padding: 6px 14px; border-radius: 99px; background: #e0e7ff; color: #3730a3; text-decoration: none; }
</style>
<nav class="surma" aria-label="Bo'limlar">
  <a href="/1">Hammasi</a><a href="/2">Dasturlash</a><a href="/3">Robototexnika</a><a href="/4">Sun'iy intellekt</a><a href="/5">Ofis dasturlari</a><a href="/6">Dizayn</a>
</nav>
```

`flex: none` bo'lmasa, yorliqlar siqilib, matni ikki qatorga bo'linib ketadi.

## 6. Ikonka va matn

```css
.tugma { display: inline-flex; align-items: center; gap: 8px; }
.tugma svg { flex: none; width: 1.25em; height: 1.25em; }
```

`inline-flex` — tugma o'zi satr ichida qoladi. Ikonka o'lchami `em` da, shrift bilan birga o'sadi. `vertical-align` bilan kurashish shart emas.

## Chidamlilik sinovi

Har qolipdan keyin shu to'rtini tekshiring:

1. **Matnni uch barobar uzaytiring** — sarlavha ham, tugma ham.
2. **Matnni o'chiring** — bo'sh joyda g'alati oraliq qolmaydimi?
3. **320 pikselga toraytiring** va sahifani 200% kattalashtiring.
4. **Bandlar sonini o'zgartiring**: bitta, uchta, o'nta.

Dizayn faqat bitta ideal matn bilan chizilgan bo'ladi, hayotda esa matn doim boshqacha.

## Xulosa

- Sahifa boshi: `wrap`, `align-items: center`, `margin-left: auto`.
- Media obyekt: rasmga `flex: none`, matnga `flex: 1; min-width: 0`.
- Kartochka tugmasi: ichki `column` va `margin-top: auto`.
- Footer: `body` ustun, `main` ga `flex: 1`.

--- task
Kurslar sahifasini yig'ing, HTML o'zgarmasin:

1. Sahifa ustun bo'lsin: `footer` mazmun oz bo'lsa ham oynaning **tubida** tursin (`min-height: 100dvh`).
2. `.kartalar` ichida kartochkalar yonma-yon, orasi `12px`. Har biri `flex: 1 1 200px`, sig'masa yangi qatorga.
3. Kartochkalarning havolalari **bir chiziqda**, tubida tursin.
4. `.muallif`: rasm `48px` li bo'lib ezilmasin, matn qolgan joyni olsin, orasi `10px`.
--- page
height=520 en
--- starter
<style>
  * { box-sizing: border-box; }
  body { margin: 0; }
  main { padding: 12px; }
  footer { background: #e2e8f0; padding: 12px; }
  .karta { border: 1px solid #cbd5e1; padding: 12px; }
  .karta p { margin: 0 0 8px; }
  .muallif img { width: 48px; height: 48px; object-fit: cover; }
</style>

<main>
  <div class="muallif">
    <img src="/darslik/tog.jpg" alt="" width="800" height="450">
    <div>Kurslarni amaliyotchi dasturchilar olib boradi, har dars yozib olinadi.</div>
  </div>
  <div class="kartalar">
    <article class="karta"><p>HTML asoslari</p><a href="/html">Ochish</a></article>
    <article class="karta"><p>CSS: rang, shrift, joylashuv, moslashuvchan dizayn va animatsiya, jami oltmish dars</p><a href="/css">Ochish</a></article>
  </div>
</main>
<footer>Bilim markazi</footer>
--- checks
const q = (s, n = 1) => { const e = [...document.querySelectorAll(s)]; tekshir(e.length === n, `HTML o'zgarmasin: ${s}`); return n === 1 ? e[0] : e; }, r = e => e.getBoundingClientRect(), g = e => getComputedStyle(e);
const k = q(".karta", 2), a = q(".karta a", 2), f = q("footer"), i = q(".muallif img"), d = q(".muallif div");
await oyna({ en: 700 });
teng(Math.round(r(f).bottom - innerHeight), 0, "Footer oynaning tubidan uzoqligi");
tekshir(f.offsetHeight < 100, "Footer cho'zilmasin, joyni main olsin: flex: 1");
teng([Math.round(r(k[1]).left - r(k[0]).right), Math.round(r(k[1]).top - r(k[0]).top)], [12, 0], "Keng oynada kartochkalar orasi va balandlik farqi");
teng([g(k[0]).flexGrow, g(k[0]).flexShrink, g(k[0]).flexBasis], ["1", "1", "200px"], ".karta flex");
teng([Math.round(r(k[0]).bottom - r(a[0]).bottom) < 20, Math.abs(Math.round(r(a[0]).bottom - r(a[1]).bottom)) <= 1], [true, true], "Havolalar tubda va bir chiziqda");
tekshir(r(a[1]).top >= r(q(".karta p", 2)[1]).bottom - 1, "Havola matndan pastda tursin");
await oyna({ en: 340 });
teng([Math.round(r(i).width), Math.round(r(d).left - r(i).right)], [48, 10], "Tor oynada rasm eni va matngacha oraliq");
teng(Math.round(r(d).right - r(d.parentElement).right), 0, "Muallif matni qolgan joyni olishi");
tekshir(r(k[1]).top >= r(k[0]).bottom, "Tor oynada (340px) kartochkalar ustma-ust tushsin: flex-wrap");
await oyna();
--- solution
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100dvh; display: flex; flex-direction: column; }
  main { flex: 1; padding: 12px; }
  footer { background: #e2e8f0; padding: 12px; }
  .kartalar { display: flex; flex-wrap: wrap; gap: 12px; }
  .karta { flex: 1 1 200px; display: flex; flex-direction: column; border: 1px solid #cbd5e1; padding: 12px; }
  .karta p { margin: 0 0 8px; }
  .karta a { margin-top: auto; }
  .muallif { display: flex; gap: 10px; }
  .muallif img { flex: none; width: 48px; height: 48px; object-fit: cover; }
  .muallif div { flex: 1; min-width: 0; }
</style>

<main>
  <div class="muallif">
    <img src="/darslik/tog.jpg" alt="" width="800" height="450">
    <div>Kurslarni amaliyotchi dasturchilar olib boradi, har dars yozib olinadi.</div>
  </div>
  <div class="kartalar">
    <article class="karta"><p>HTML asoslari</p><a href="/html">Ochish</a></article>
    <article class="karta"><p>CSS: rang, shrift, joylashuv, moslashuvchan dizayn va animatsiya, jami oltmish dars</p><a href="/css">Ochish</a></article>
  </div>
</main>
<footer>Bilim markazi</footer>
--- hints
- body: min-height: 100dvh, display: flex, flex-direction: column. main ga flex: 1.
- Kartochkaning o'zi ham flex ustun bo'lsin, havolaga margin-top: auto.
- Rasm: flex: none, matn: flex: 1.
