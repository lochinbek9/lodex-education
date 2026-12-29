Birinchi ishga topshirganda «nima qila olasiz?» degan savolga eng yaxshi javob — **havola**. Bu loyihada quruq matndan shaxsiy sahifa yasaysiz: tuzilish, joylashuv, moslashuv, tungi rejim. Natijani [GitHub Pages](/html-css/github-pages) ga qo'yib, haqiqatan ishlatsangiz bo'ladi.

## Avval mazmun

Portfolioni ochgan odam yarim daqiqa ichida uch narsani bilmoqchi: siz kimsiz, nima qilgansiz, qanday bog'lanadi. Tartib ham shu:

| Qism | Ichida | Teg |
| --- | --- | --- |
| Tepa | Ism va menyu | `header`, `nav` |
| Kirish | Kim ekaningiz, bir gapda | `h1`, `p` |
| Ishlar | 3–5 loyiha: rasm, nima, sizning hissangiz, havola | `section`, `ul`, `h3` |
| Ko'nikmalar | Ro'yxat, foizlarsiz | `section`, `ul` |
| Aloqa | Pochta, Telegram, GitHub | `section` yoki `footer` |

«HTML 85%» degan chiziqlar hech narsani bildirmaydi. O'rniga ish yonida: «Kafe uchun menyu sahifasi: 3 kunda, telefonda 1 soniyada ochiladi».

## Tuzilish: uslubsiz ham o'qilsin

CSS yozishdan oldin sahifani uslubsiz ochib ko'ring. Sarlavhalar tartibi to'g'rimi, havolalar tushunarlimi?

```html run height=400
<header>
  <a href="#ishlar">Ishlar</a> <a href="#aloqa">Aloqa</a>
</header>
<main>
  <h1>Aziza Karimova, veb-dasturchi</h1>
  <section id="ishlar" aria-labelledby="ishlar-s">
    <h2 id="ishlar-s">Ishlar</h2>
    <ul><li><h3>Nonvoyxona sayti</h3><p>Menyu va buyurtma formasi.</p></li></ul>
  </section>
  <section id="aloqa" aria-labelledby="aloqa-s">
    <h2 id="aloqa-s">Aloqa</h2>
    <p><a href="mailto:aziza@example.com">aziza@example.com</a></p>
  </section>
</main>
```

`h1` bitta, bo'limlar `h2`, har ish `h3`. Ekran o'quvchi sarlavhalar bo'ylab sakraydi, qidiruv tizimi esa mazmunni shulardan tushunadi.

## Poydevor: o'zgaruvchi va idish

```css
:root {
  color-scheme: light dark;
  --fon: light-dark(#ffffff, #0f172a);
  --yuza: light-dark(#f1f5f9, #1e293b);
  --matn: light-dark(#0f172a, #e2e8f0);
  --urgu: light-dark(#1d4ed8, #93c5fd);
}
body { margin: 0; background: var(--fon); color: var(--matn); line-height: 1.6; }
.idish { width: min(100% - 2rem, 60rem); margin-inline: auto; }
```

Hamma ranglar shu yerda. Tungi rejim uchun boshqa hech qayerga tegmaysiz.

## Yopishqoq menyu va sakrash

Yopishqoq `header` langarga sakraganda sarlavhani **yopib** qo'yadi. Yechim bitta qator:

```html run height=230
<style>
  html { scroll-padding-top: 60px; }
  header { position: sticky; top: 0; background: #0f172a; padding: 12px; }
  header a { color: white; margin-right: 14px; }
  section { min-height: 260px; }
</style>
<header><a href="#a">Ishlar</a><a href="#b">Aloqa</a></header>
<section id="a"><h2>Ishlar</h2></section>
<section id="b"><h2>Aloqa</h2></section>
```
<!-- sinov: document.querySelectorAll('a')[1].click(); await kut(100); tekshir(document.documentElement.scrollTop > 40, "langar sahifani surmadi"); -->

Silliq aylantirish esa faqat unga qarshi bo'lmaganlarga: `@media (prefers-reduced-motion: no-preference) { html { scroll-behavior: smooth; } }`.

## Ishlar to'ri

```css
.ishlar {
  display: grid;
  gap: 1.25rem;
  grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
  padding: 0;
  list-style: none;
}
```

Bitta ish yoki yettita ish bo'lsin, telefon yoki monitor — boshqa hech narsa yozilmaydi.

Butun kartochka bosilsin desangiz, uni `<a>` ga o'ramang: ekran o'quvchi hamma matnni bitta uzun havola qilib o'qiydi. Havola sarlavhada qolsin va cho'zilsin:

```html run height=150
<style>
  .karta { position: relative; max-width: 260px; padding: 14px; background: #f1f5f9; border-radius: 12px; }
  .karta h3 { margin: 0; }
  .karta h3 a::after { content: ""; position: absolute; inset: 0; }
  .karta:has(a:focus-visible) { outline: 3px solid #1d4ed8; }
  .karta p { margin: 6px 0 0; }
</style>
<div class="karta"><h3><a href="/nonvoyxona">Nonvoyxona sayti</a></h3><p>Bo'sh joyga bossangiz ham ochiladi.</p></div>
```

## Tekshirish ro'yxati

- 320 pikselda yonga surilmaydi, 200% kattalashtirishda hammasi joyida.
- `Tab` bilan yurganda fokus doim ko'rinadi.
- Ikkala rejimda matn kontrasti kamida 4,5 : 1.
- Har rasmda `alt`, `width`, `height`.
- Do'stingiz ochib, «bu odam nima qiladi?» ga besh soniyada javob berdi.

## Kengaytirish

- har ish uchun alohida sahifa: vazifa, qiyinchilik, natija, nimani o'rgandingiz;
- ustiga kelganda kartochka biroz ko'tarilsin, `(hover: hover)` va kam harakat shartlari bilan;
- chop etish uslubi: sahifa bir varaqli rezyume bo'lib chiqsin;
- rejim tugmasi: [Tungi rejim](/html-css/tungi-rejim).

--- task
Boshlang'ich kodda faqat matn bor. Undan to'liq portfolio sahifasi yasang. Klasslar va ranglarni o'zingiz tanlaysiz.

**Tuzilish**

1. `header` ichida `nav`, unda sahifa bo'limlariga kamida ikki langar havola (`#...`).
2. Bitta `main`, bitta `h1`. Kamida ikki `section`, har birida `h2`. Sarlavhalar daraja sakramasin.
3. Ishlar `ul` ro'yxatida: kamida uchta `li`, har birida `h3`, rasm (`alt`, `width`, `height` bilan) va havola.
4. Aloqada `mailto:` havolasi.

**Ko'rinish**

5. Ishlar `360px` oynada bitta ustun, `1000px` da kamida uch ustun (`main` ning eni shunga yetsin).
6. `320px` da sahifa yonga surilmasin.
7. Tungi rejim: `prefers-color-scheme: dark` bo'lganda `body` foni to'q bo'lsin. Ikkala rejimda matn kontrasti kamida `4.5`.
--- page
height=620 en
--- starter
Aziza Karimova
Ishlar, Aloqa

Veb-dasturchi. Kichik biznes uchun tez va qulay sahifalar yasayman.

Ishlar
Nonvoyxona sayti. Menyu va buyurtma formasi. Rasm: /darslik/tog.jpg
Maktab jadvali. Telefonda ham o'qiladigan dars jadvali. Rasm: /darslik/tog-tun.jpg
Sayohat blogi. Yigirma maqola, bir soniyada ochiladi. Rasm: /darslik/tog-800.jpg

Aloqa
aziza@example.com
--- checks
await kut(150);
const hamma = s => [...document.querySelectorAll(s)], bitta = (s, n) => { const e = hamma(s); tekshir(e.length === 1, `${n || s} bitta bo'lsin, hozir ${e.length} ta`); return e[0]; };
const m = bitta("main"); bitta("h1");
tekshir(hamma("header nav").length, "header ichida nav bo'lsin");
const l = hamma('header nav a[href^="#"]').map(a => a.getAttribute("href").slice(1)).filter(Boolean);
tekshir(l.length >= 2, "Menyuda bo'limlarga kamida ikki langar havola (#...) bo'lsin");
const yoq = l.filter(id => !document.getElementById(id));
teng(yoq, [], "Menyudagi havolalar uchun topilmagan id lar");
const sec = hamma("main section, footer section, section");
tekshir(sec.length >= 2 && sec.every(s => s.querySelector("h2")), "Kamida ikki section bo'lsin, har birida h2");
const h = hamma("h1,h2,h3,h4,h5,h6").map(e => +e.tagName[1]);
tekshir(h[0] === 1 && h.every((x, i) => !i || x <= h[i - 1] + 1), `Sarlavhalar h1 dan boshlansin va daraja sakramasin: ${h.map(x => "h" + x).join(", ")}`);
const ul = hamma("ul").find(u => [...u.children].filter(x => x.querySelector("h3")).length >= 3);
tekshir(ul, "Ishlar ul ro'yxatida bo'lsin: kamida uchta li, har birida h3");
const li = [...ul.children];
tekshir(li.every(x => x.querySelector("h3") && x.querySelector("img") && x.querySelector("a[href]")), "Har li da h3, rasm va havola bo'lsin");
tekshir(hamma("img").every(i => i.alt.trim() && i.getAttribute("width") && i.getAttribute("height")), "Har rasmda alt, width va height bo'lsin");
tekshir(hamma('a[href^="mailto:"]').length, "Aloqada mailto: havolasi bo'lsin");
tekshir(hamma("a").every(a => a.textContent.trim() || a.getAttribute("aria-label")), "Matnsiz havola bor");
const ustun = () => new Set(li.slice(0, 3).map(x => Math.round(x.getBoundingClientRect().left))).size;
await oyna({ en: 360 }); teng(ustun(), 1, "360px oynada ishlar ustuni");
await oyna({ en: 1000 }); tekshir(ustun() >= 3, `1000px oynada uch ustun kerak, hozir ${ustun()}`);
await oyna({ en: 320 });
const keng = hamma("body *").filter(e => e.getBoundingClientRect().right > 321).map(e => e.tagName.toLowerCase() + (e.className ? "." + e.className : ""));
teng(keng.slice(0, 3), [], "320px oynadan chiqib ketgan elementlar");
const c = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
const rgb = x => { c.clearRect(0, 0, 1, 1); c.fillStyle = x; c.fillRect(0, 0, 1, 1); return [...c.getImageData(0, 0, 1, 1).data]; };
const yor = x => { const [r, g, b] = rgb(x).map(v => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const kontrast = (a, b) => { const [x, y] = [yor(a), yor(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const ildiz = document.documentElement, asl2 = ildiz.style.colorScheme;
for (const tungi of [false, true]) {
  await oyna({ tungi });
  if (/dark/.test(getComputedStyle(ildiz).colorScheme) && /light-dark\(/.test(kod)) ildiz.style.colorScheme = tungi ? "dark" : "light";
  const s = getComputedStyle(document.body), nom = tungi ? "Tungi" : "Kunduzgi", fon = rgb(s.backgroundColor)[3] ? s.backgroundColor : "white", f = yor(fon), k = kontrast(s.color, fon);
  ildiz.style.colorScheme = asl2;
  tekshir(tungi ? f < 0.1 : f > 0.5, `${nom} rejimda body foni ${tungi ? "to'q" : "yorug'"} bo'lsin, hozir ${fon}`);
  tekshir(k >= 4.5, `${nom} rejimda matn kontrasti ${k.toFixed(1)}, kamida 4.5 kerak`);
}
await oyna();
--- solution
<style>
  :root { color-scheme: light dark; --fon: #ffffff; --yuza: #f1f5f9; --matn: #0f172a; --urgu: #1d4ed8; }
  @media (prefers-color-scheme: dark) {
    :root { --fon: #0f172a; --yuza: #1e293b; --matn: #e2e8f0; --urgu: #93c5fd; }
  }
  *, *::before, *::after { box-sizing: border-box; }
  html { scroll-padding-top: 4rem; }
  body { margin: 0; background: var(--fon); color: var(--matn); line-height: 1.6; }
  a { color: var(--urgu); }
  :focus-visible { outline: 3px solid var(--urgu); outline-offset: 2px; }
  img { display: block; max-width: 100%; height: auto; }
  .idish { width: min(100% - 2rem, 60rem); margin-inline: auto; }

  .tepa { position: sticky; top: 0; z-index: 1; background: var(--yuza); }
  .tepa .idish { display: flex; flex-wrap: wrap; gap: 0.5rem 1.25rem; align-items: center; padding-block: 0.75rem; }
  .tepa nav { display: flex; gap: 1.25rem; margin-left: auto; }

  h1 { font-size: clamp(1.75rem, 1.2rem + 2.5vw, 3rem); line-height: 1.15; margin-block: 2rem 0.5rem; }
  .ishlar { display: grid; gap: 1.25rem; grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr)); padding: 0; list-style: none; }
  .ish { background: var(--yuza); border-radius: 0.75rem; overflow: hidden; }
  .ish__rasm { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; }
  .ish__matn { padding: 1rem; }
  .ish__matn > * { margin: 0; }
</style>

<header class="tepa">
  <div class="idish">
    <strong>Aziza Karimova</strong>
    <nav aria-label="Asosiy"><a href="#ishlar">Ishlar</a><a href="#aloqa">Aloqa</a></nav>
  </div>
</header>
<main class="idish">
  <h1>Veb-dasturchi Aziza Karimova</h1>
  <p>Kichik biznes uchun tez va qulay sahifalar yasayman.</p>
  <section id="ishlar" aria-labelledby="ishlar-s">
    <h2 id="ishlar-s">Ishlar</h2>
    <ul class="ishlar">
      <li class="ish"><img class="ish__rasm" src="/darslik/tog.jpg" alt="Nonvoyxona saytining bosh sahifasi" width="800" height="450"><div class="ish__matn"><h3><a href="/nonvoyxona">Nonvoyxona sayti</a></h3><p>Menyu va buyurtma formasi.</p></div></li>
      <li class="ish"><img class="ish__rasm" src="/darslik/tog-tun.jpg" alt="Dars jadvali sahifasi" width="800" height="450"><div class="ish__matn"><h3><a href="/jadval">Maktab jadvali</a></h3><p>Telefonda ham o'qiladigan dars jadvali.</p></div></li>
      <li class="ish"><img class="ish__rasm" src="/darslik/tog-800.jpg" alt="Sayohat blogidagi tog' surati" width="800" height="450"><div class="ish__matn"><h3><a href="/blog">Sayohat blogi</a></h3><p>Yigirma maqola, bir soniyada ochiladi.</p></div></li>
    </ul>
  </section>
  <section id="aloqa" aria-labelledby="aloqa-s">
    <h2 id="aloqa-s">Aloqa</h2>
    <p><a href="mailto:aziza@example.com">aziza@example.com</a></p>
  </section>
</main>
--- hints
- Avval CSS'siz tuzilish: header, nav, main, h1, ikkita section, ul. Tekshiring, keyin uslubga o'ting.
- To'r: repeat(auto-fill, minmax(min(16rem, 100%), 1fr)), idish: width: min(100% - 2rem, 60rem).
- Ranglarni :root dagi o'zgaruvchilarga oling, @media (prefers-color-scheme: dark) da faqat ularni almashtiring.
