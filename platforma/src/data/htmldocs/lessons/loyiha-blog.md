Blog sahifasida bezak kam, **matn** ko'p. Shuning uchun undagi har mayda qaror bilinadi: satr uzunligi, oraliqlar, kod bloki telefonda qanday turadi. Hujjatlar, yangiliklar va darsliklar — hammasi shu sahifaning turlari.

## O'qish qulayligi raqamlarda

| Narsa | Tavsiya | Nega |
| --- | --- | --- |
| Satr uzunligi | 45–75 belgi (`max-width: 65ch`) | Uzun satrda ko'z keyingisini adashtiradi |
| Satr oralig'i | 1,5–1,7 | Zich matn charchatadi |
| Asosiy shrift | 16–20px | Kichigi telefonda o'qilmaydi |
| Sarlavha oralig'i | Tepasi pastidan katta | Sarlavha **o'z** matniga yaqin tursin |

```html run height=300 en
<style>
  .maqola { max-width: 65ch; margin-inline: auto; line-height: 1.65; }
  .maqola > * { margin-block: 0; }
  .maqola > * + * { margin-top: 1em; }
  .maqola > * + h2 { margin-top: 2em; }
  .maqola > h2 + * { margin-top: 0.4em; }
</style>
<article class="maqola">
  <p>Tandir qizigan sari non tezroq pishadi, lekin haddan oshsa, usti kuyib, ichi xom qoladi.</p>
  <h2>Haroratni bilish</h2>
  <p>Nonvoylar buni qo'l bilan sezadi: qo'lni og'ziga tutib, uchgacha sanash mumkin bo'lsa, tandir tayyor.</p>
</article>
```

`* + *` — «o'zidan oldin qo'shnisi bor element». Oraliq faqat **orada** paydo bo'ladi, boshida va oxirida ortiqcha joy qolmaydi. Bitta qoida bilan istalgan mazmun tartibli chiqadi: kontentni muharrir yozadi, siz emas.

`1em` va `2em` sarlavhaning o'z shriftidan hisoblanadi, shuning uchun katta sarlavha ustida joy ham kattaroq.

## Maqola boshi

```html
<article>
  <header>
    <h1>Tandirni qanday tanlash kerak</h1>
    <p>Muallif: <a rel="author" href="/mualliflar/aziza">Aziza Karimova</a>,
       <time datetime="2027-03-14">2027-yil 14-mart</time></p>
  </header>
  <p>…</p>
</article>
```

`<time>` dagi `datetime` ni mashina o'qiydi: qidiruv natijasida sana chiqishi, kalendarga qo'shish. Ko'rinadigan matnni esa istalgancha yozasiz.

## Mundarija

Uzun maqolada `nav` ichida langarlar. Bosilganda sarlavha ko'rinadigan joyda to'xtasin va qaysi bo'limga kelgani bilinsin:

```html run height=250
<style>
  :target { scroll-margin-top: 16px; background: #fef08a; }
  section { min-height: 190px; }
</style>
<nav aria-label="Mundarija"><ol><li><a href="#tur">Turlari</a></li><li><a href="#joy">Joy tanlash</a></li></ol></nav>
<section><h2 id="tur">Turlari</h2><p>Yer, devor va ko'chma tandir.</p></section>
<section><h2 id="joy">Joy tanlash</h2><p>Shamol tomoni hisobga olinadi.</p></section>
```
<!-- sinov: document.querySelectorAll('a')[1].click(); await kut(100); tekshir(document.documentElement.scrollTop > 40, "langar sahifani surmadi"); -->

## Keng narsalar: kod va jadval

Matn bo'linadi, kod bo'linmaydi. Uning **o'zi** surilsin, sahifa emas:

```html run height=190 en
<style>
  pre { overflow-x: auto; padding: 14px; background: #0f172a; color: #e2e8f0; border-radius: 10px; }
  code { font-family: ui-monospace, Menlo, Consolas, monospace; }
  p code { background: #e2e8f0; padding: 2px 5px; border-radius: 5px; }
</style>
<p>Papkada <code>index.html</code> bo'lsin.</p>
<pre tabindex="0"><code>https://ism.github.io/blog/maqolalar/tandirni-qanday-tanlash-kerak.html?manba=telegram</code></pre>
```

`tabindex="0"` surilishi mumkin bo'lgan blokni klaviatura bilan ham surishga ruxsat beradi. Jadval uchun ham shunday: uni `overflow-x: auto` li `<div>` ga o'raysiz.

Uzun havola va so'zlar uchun: `overflow-wrap: break-word`.

## Matndan keng rasm

Rasm matndan kengroq tursa, sahifa jonlanadi. [Grid'dagi nomli chiziqlar](/html-css/grid-maydonlar) bilan:

```css
.maqola {
  display: grid;
  grid-template-columns: [butun-start] minmax(1rem, 1fr) [matn-start] minmax(0, 65ch) [matn-end] minmax(1rem, 1fr) [butun-end];
}
.maqola > * { grid-column: matn; }
.maqola > .keng { grid-column: butun; }
```

Chetdagi `minmax(1rem, 1fr)` telefonda ham ikki yonda bir oz joy qoldiradi. `minmax(0, 65ch)` dagi nol muhim: usiz uzun kod bloki ustunni cho'zib yuboradi.

Diqqat: grid ichida `margin` lar birikmaydi. `* + *` usuli bunga ham to'g'ri keladi, chunki oraliq faqat bir tomondan beriladi.

## Iqtibos va izohli rasm

`<figure>` rasm bilan izohini bog'laydi, `<blockquote>` esa boshqaning so'zini bildiradi. Matnni shunchaki ichkariga surish uchun `blockquote` ishlatmang.

## Tungi rejimda o'qish

Uzoq o'qiladigan matnda sof oq harf charchatadi: `#e2e8f0` yoki xiraroq. Havola rangini ham alohida tanlang va tagidagi chiziqni **qoldiring**: matn ichida faqat rang bilan ajratilgan havolani hamma ham ko'rmaydi.

## Kengaytirish

- maqolalar ro'yxati: har biri `article`, sarlavhasi `h2`, qisqa matni [uch satrda kesilgan](/html-css/brauzer-mosligi);
- `@media print`: menyu yo'q, havola manzillari ko'rinadi;
- `lang` atributi: maqola ichidagi inglizcha iqtibosga `lang="en"`;
- o'qish chizig'i: aylantirishga bog'langan animatsiya.

--- task
Maqola sahifasini yasang. Boshlang'ich kodda belgilash noto'g'ri, uslub yo'q. Matnlar qolsin.

**Tuzilish**

1. Hammasi bitta `article` ichida: `h1`, sana `time` da (`datetime="2027-03-14"`), ikki bo'lim sarlavhasi `h2`.
2. `article` ichida `nav` mundarija (nomi `aria-label` bilan), ikkala `h2` ga ishlaydigan langar.
3. Rasm `figure` ichida `figcaption` bilan, manzil esa `pre` ichidagi `code` da.

**Ko'rinish**

4. Paragraflar eni keng oynada ham `65ch` dan oshmasin, `line-height` kamida `1.5`.
5. Sarlavhaning tepasidagi oraliq pastidagidan **katta** bo'lsin.
6. `pre` ning o'zi surilsin: `360px` oynada sahifa yonga surilmasin.
7. Rasm keng oynada (`1000px`) paragrafdan **kengroq** tursin.
--- page
height=640 en
--- starter
<style>
  .katta { font-size: 28px; }
</style>

<div class="katta">Tandirni qanday tanlash kerak</div>
<div>2027-yil 14-mart</div>
<div>Turlari, Joy tanlash</div>
<div class="katta">Turlari</div>
<p>Yer tandiri issiqni uzoq saqlaydi, lekin uni ko'chirib bo'lmaydi. Ko'chma tandir yengil, hovlisi kichik uylar uchun qulay, ammo tezroq soviydi va ko'proq o'tin talab qiladi.</p>
<img src="/darslik/tog.jpg" alt="Hovlidagi tandir" width="800" height="450">
<div>Qo'ldan yasalgan tandir</div>
<div class="katta">Joy tanlash</div>
<p>Shamol qaysi tomondan esishini kuzating: tutun uyga kirmasligi kerak. Atrofida ikki metrgacha yonadigan narsa turmasin.</p>
<div>https://ism.github.io/blog/maqolalar/tandirni-qanday-tanlash-kerak.html?manba=telegram</div>
--- checks
await kut(150);
const hamma = (s, x = document) => [...x.querySelectorAll(s)], r = e => e.getBoundingClientRect(), g = e => getComputedStyle(e);
const a = hamma("article"); teng(a.length, 1, "article soni"); const A = a[0];
teng([hamma("h1", A).length, hamma("h1").length], [1, 1], "article ichidagi va butun sahifadagi h1 soni");
const t = A.querySelector("time"); tekshir(t, "Sana time ichida bo'lsin"); teng(t.getAttribute("datetime"), "2027-03-14", "time datetime");
const h = hamma("h2", A); teng(h.map(x => x.textContent.trim()), ["Turlari", "Joy tanlash"], "h2 sarlavhalar");
const nav = A.querySelector("nav"); tekshir(nav && (nav.getAttribute("aria-label") || nav.getAttribute("aria-labelledby")), "article ichida nav bo'lsin, aria-label bilan");
teng(hamma('a[href^="#"]', nav).map(x => { const e = document.getElementById(x.getAttribute("href").slice(1)); return e ? h.findIndex(y => e === y || e.contains(y)) : "id yo'q"; }), [0, 1], "Mundarija havolalari qaysi h2 ga boradi");
const fig = A.querySelector("figure"); tekshir(fig && fig.querySelector("img") && fig.querySelector("figcaption")?.textContent.trim(), "Rasm figure ichida, figcaption bilan bo'lsin");
const pre = A.querySelector("pre"); tekshir(pre && pre.querySelector("code")?.textContent.includes("https://ism.github.io"), "Manzil pre ichidagi code da bo'lsin");
const p = hamma("p", A).filter(x => x.textContent.length > 100); tekshir(p.length === 2, "Ikkala uzun paragraf article ichida qolsin");
await oyna({ en: 1000 });
const o = document.createElement("span"); o.style.cssText = "position:absolute;visibility:hidden;width:65ch"; p[0].append(o); const ch = r(o).width; o.remove();
tekshir(p.every(x => r(x).width <= ch + 2), `1000px oynada paragraf eni ${Math.round(r(p[0]).width)}px, 65ch esa ${Math.round(ch)}px`);
tekshir(p.every(x => parseFloat(g(x).lineHeight) / parseFloat(g(x).fontSize) >= 1.5), "line-height kamida 1.5 bo'lsin");
const im = fig.querySelector("img");
tekshir(r(im).width >= r(p[0]).width + 40, `1000px oynada rasm (${Math.round(r(im).width)}px) paragrafdan (${Math.round(r(p[0]).width)}px) kengroq bo'lsin`);
tekshir(Math.abs(r(im).width / r(im).height - 800 / 450) < 0.03, "Rasm nisbati buzilmasin");
for (const x of h) { const old = x.previousElementSibling || x.parentElement.previousElementSibling, key = x.nextElementSibling; const tepa = r(x).top - r(old).bottom, past = r(key).top - r(x).bottom; tekshir(tepa > past + 4, `«${x.textContent.trim()}»: tepasida ${Math.round(tepa)}px, pastida ${Math.round(past)}px. Tepasi katta bo'lsin`); }
await oyna({ en: 360 });
tekshir(pre.scrollWidth > pre.clientWidth && ["auto", "scroll"].includes(g(pre).overflowX), "360px oynada pre ning o'zi surilsin: overflow-x: auto");
teng(hamma("body *").filter(e => !pre.contains(e) && r(e).right > 361).map(e => e.tagName.toLowerCase()).slice(0, 3), [], "360px oynadan chiqib ketgan elementlar");
tekshir(r(pre).right <= 361, "360px oynada pre bloki oynadan chiqmasin");
await oyna();
--- solution
<style>
  body { margin: 0; }
  .maqola {
    display: grid; line-height: 1.65; padding-block: 1.5rem;
    grid-template-columns: [butun-start] minmax(1rem, 1fr) [matn-start] minmax(0, 65ch) [matn-end] minmax(1rem, 1fr) [butun-end];
  }
  .maqola > * { grid-column: matn; margin: 0; }
  .maqola > * + * { margin-top: 1em; }
  .maqola > * + h2 { margin-top: 2em; }
  .maqola > h2 + * { margin-top: 0.4em; }
  .maqola > .keng { grid-column: butun; }
  h1, h2 { line-height: 1.2; }
  h2 { scroll-margin-top: 1rem; }
  time { color: #475569; }
  img { display: block; width: 100%; height: auto; }
  figcaption { padding: 0.5rem 1rem; text-align: center; color: #475569; }
  pre { overflow-x: auto; padding: 1rem; background: #0f172a; color: #e2e8f0; border-radius: 10px; }
</style>

<article class="maqola">
  <h1>Tandirni qanday tanlash kerak</h1>
  <p><time datetime="2027-03-14">2027-yil 14-mart</time></p>
  <nav aria-label="Mundarija"><ol><li><a href="#turlari">Turlari</a></li><li><a href="#joy">Joy tanlash</a></li></ol></nav>
  <h2 id="turlari">Turlari</h2>
  <p>Yer tandiri issiqni uzoq saqlaydi, lekin uni ko'chirib bo'lmaydi. Ko'chma tandir yengil, hovlisi kichik uylar uchun qulay, ammo tezroq soviydi va ko'proq o'tin talab qiladi.</p>
  <figure class="keng">
    <img src="/darslik/tog.jpg" alt="Hovlidagi tandir" width="800" height="450">
    <figcaption>Qo'ldan yasalgan tandir</figcaption>
  </figure>
  <h2 id="joy">Joy tanlash</h2>
  <p>Shamol qaysi tomondan esishini kuzating: tutun uyga kirmasligi kerak. Atrofida ikki metrgacha yonadigan narsa turmasin.</p>
  <pre tabindex="0"><code>https://ism.github.io/blog/maqolalar/tandirni-qanday-tanlash-kerak.html?manba=telegram</code></pre>
</article>
--- hints
- Avval teglar: article, h1, time, nav, h2 (id bilan), figure, figcaption, pre va code.
- Oraliqlar: .maqola > * + * va .maqola > * + h2 qoidalari.
- Kenglik: uch ustunli grid, hammasi o'rta ustunda, .keng esa 1 / -1 da. O'rta ustun minmax(0, 65ch).
