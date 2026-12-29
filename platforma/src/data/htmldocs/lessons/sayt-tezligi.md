Sahifa kompyuteringizda bir zumda ochiladi: fayl yonginangizda, internet tez. Foydalanuvchi esa avtobusda, uch yillik telefonda. Sekin sahifani odam kutib o'tirmaydi, qaytib ketadi. Tezlikning katta qismi esa JavaScript emas, **HTML va CSS** qarorlarida.

## Uch o'lchov

Google saytlarni **Core Web Vitals** bilan baholaydi, ular qidiruv natijasiga ham ta'sir qiladi:

| O'lchov | Savol | Yaxshi |
| --- | --- | --- |
| **LCP** | Eng katta element qachon ko'rindi? | 2,5 soniyagacha |
| **INP** | Bosganda qancha vaqtda javob berdi? | 200 ms gacha |
| **CLS** | Sahifa qancha sakradi? | 0,1 gacha |

Baho sizning kompyuteringizda emas, **haqiqiy** tashriflarning 75 foizida o'lchanadi.

## Brauzer sahifani qanday chizadi

1. HTML keladi va tepadan pastga o'qiladi.
2. `<head>` dagi CSS yuklanguncha **hech narsa chizilmaydi**.
3. Oddiy `<script src>` uchrasa, o'qish to'xtaydi: skript yuklanib, bajarilguncha.
4. Joylashuv hisoblanadi, chiziladi. Rasm va shriftlar keyin kelib qo'shiladi.

Demak ikki savol bor: chizishni nima **ushlab turibdi** va keyin kelgan narsa nimani **surib yuboradi**.

## LCP: katta rasm

Ko'p sahifada eng katta element — yuqoridagi rasm.

```html
<img src="/darslik/tog-800.jpg"
     srcset="/darslik/tog-400.jpg 400w, /darslik/tog-800.jpg 800w, /darslik/tog-1600.jpg 1600w"
     sizes="(width < 700px) 100vw, 700px"
     width="800" height="450" fetchpriority="high" alt="Tog' manzarasi">
```

- `srcset` va `sizes` — telefon 1600 pikselli faylni yuklamaydi;
- `fetchpriority="high"` — «avval shuni»;
- `loading="lazy"` **yo'q**: yuqoridagi rasmga qo'yilsa, u ataylab kechikadi. Bu eng ko'p uchraydigan xato;
- format: WebP yoki AVIF, JPEG'dan odatda 25–50% yengil.

Asosiy rasmni CSS `background-image` qilmang: brauzer uni faqat CSS o'qilgach topadi.

Ekrandan **pastdagi** rasmlar aksincha: `loading="lazy"`.

## CLS: sahifa sakramasin

Havolani bosmoqchi edingiz, tepada rasm yuklandi va reklamani bosib qo'ydingiz. Sababi — brauzer rasm uchun **joy ajratmagan**:

```html run height=330
<style>
  .t { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  img { display: block; width: 100%; height: auto; background: #cbd5e1; }
  p { background: #fde68a; margin: 6px 0; }
</style>
<button id="b">Qaytadan yuklash</button>
<div class="t">
  <div><b>O'lchamsiz</b><img class="r" src="/darslik/tog.jpg" alt="Tog', o'lchamsiz"><p>Matn sakraydi</p></div>
  <div><b>width va height bor</b><img class="r" src="/darslik/tog.jpg" alt="Tog', o'lchamli" width="800" height="450"><p>Matn joyida</p></div>
</div>
<script>
  b.addEventListener("click", () => {
    for (const r of document.querySelectorAll(".r")) { r.removeAttribute("src"); setTimeout(() => { r.src = "/darslik/tog.jpg"; }, 700); }
  });
</script>
```
<!-- sinov: const h = () => [...document.querySelectorAll(".r")].map(r => Math.round(r.getBoundingClientRect().height)); const a = h(); b.click(); await kut(200); const c = h(); tekshir(c[1] === a[1] && c[0] < a[0] / 2, "sakrash ko'rinmadi: " + a + " -> " + c); await kut(900); teng(h(), a, "qaytib yuklandi"); -->

`width` va `height` atributlari piksel o'lchamini emas, **nisbatni** beradi: `height: auto` bilan birga brauzer kerakli bo'yni oldindan biladi.

Yana kim suradi:

- keyin keladigan blok (reklama, xarita, vidjet): idishiga `min-height`;
- tepadan qo'shiladigan e'lon: ustiga `position: fixed` yoki joyini oldindan qoldirish;
- shrift almashishi: quyida.

## Shrift

```css
@font-face {
  font-family: "Matn";
  src: url("/shrift/matn.woff2") format("woff2");
  font-weight: 400 700;
  font-display: swap;
}
```

- faqat **woff2**, ikki-uch faylgacha. O'zgaruvchan (*variable*) shrift hamma qalinlikni bitta faylda beradi;
- `font-display: swap` — shrift kelguncha matn tizim shriftida ko'rinadi. Usiz 3 soniyagacha **ko'rinmas** matn;
- muhim shriftni oldindan so'rash: `<link rel="preload" href="/shrift/matn.woff2" as="font" type="font/woff2" crossorigin>`;
- kerakli belgilar qoldirilgan (*subset*) fayl bir necha barobar kichik. O'zbekcha uchun `oʻ`, `gʻ` belgilari qolganini tekshiring;
- eng tezi — `font-family: system-ui`: hech narsa yuklanmaydi.

## Skript

| Yozuv | Qachon bajariladi |
| --- | --- |
| `<script src>` | Darhol, sahifani to'xtatib |
| `<script defer src>` | HTML o'qib bo'lingach, tartib bilan |
| `<script async src>` | Yuklangan zahoti, tartibsiz (hisoblagich uchun) |
| `<script type="module" src>` | `defer` kabi |

Deyarli har doim `defer`. INP yomon bo'lsa, sababi odatda uzoq ishlaydigan JavaScript: ishni bo'laklash [Hodisalar sikli](/javascript/hodisalar-sikli) mavzusida.

## CSS'ning o'zi

- Bir-ikki fayl, kichraytirilgan (*minify*). Fayl ichida `@import url(...)` yozmang: har biri zanjir bo'lib yangi kutish qo'shadi.
- Ishlatilmaydigan CSS: DevTools → **Coverage** nechta foizi keraksizligini ko'rsatadi.
- Animatsiya faqat `transform` va `opacity`: [O'tishlar](/html-css/otishlar).
- Juda uzun sahifada pastdagi bo'limlar uchun:

```css
.bolim { content-visibility: auto; contain-intrinsic-size: auto 600px; }
```

Ekranga yaqinlashmaguncha brauzer bu bo'limni chizmaydi, balandligini esa 600 deb turadi.

Selektorlarni «tezlashtirish»ga vaqt sarflamang: farqi sezilmaydi, bitta siqilmagan rasm esa hammasidan og'ir.

## O'lchash

1. **Lighthouse** (DevTools ichida): baho va aniq maslahatlar. Yashirin oynada ishga tushiring, kengaytmalar natijani buzadi.
2. **Network** paneli: **Slow 4G** tanlab, sahifani qayta yuklang. Eng foydali besh daqiqa shu.
3. **Performance** paneli: LCP elementi qaysi, nima sakradi.
4. **PageSpeed Insights** — jonli sayt uchun, haqiqiy tashriflar ma'lumoti bilan.

Avval **o'lchang**, keyin tuzating. Odatda uch narsa natijaning ko'p qismini beradi: rasmlarni kichraytirish, o'lchamlarini yozish, skriptga `defer`.

## Xulosa

- LCP 2,5 s, INP 200 ms, CLS 0,1.
- Yuqoridagi rasm: `srcset`, `fetchpriority="high"`, `lazy` siz. Pastdagilar: `lazy`.
- Har rasmda `width` va `height`, keyin keladigan blokka joy.
- `font-display: swap`, skriptga `defer`, avval o'lchash.

--- task
Sahifani tezlashtiring, matn va elementlar tartibi qolsin:

1. Birinchi rasm (`.bosh`): `fetchpriority="high"`, `loading="lazy"` bo'lmasin. `srcset` da uch fayl: `/darslik/tog-400.jpg`, `/darslik/tog-800.jpg`, `/darslik/tog-1600.jpg` (`400w`, `800w`, `1600w`) va `sizes`.
2. **Hamma** rasmda `width` va `height` (nisbati 800×450), pastdagi ikkitasida `loading="lazy"`.
3. Shrift yuklanguncha matn ko'rinib tursin.
4. `.reklama` keyin to'ladi: unga oldindan `120px` joy ajrating.
--- page
height=420
--- starter
<style>
  @font-face { font-family: "Matn"; src: url("/shrift/matn.woff2") format("woff2"); }
  body { font-family: "Matn", system-ui, sans-serif; }
  img { max-width: 100%; }
  .kichik { width: 140px; }
</style>

<h1>Tog' safari</h1>
<img class="bosh" src="/darslik/tog-1600.jpg" alt="Tog' manzarasi" loading="lazy">
<div class="reklama"></div>
<p>Bir kunlik sayohat.</p>
<img class="kichik" src="/darslik/tog.jpg" alt="Kunduzi">
<img class="kichik" src="/darslik/tog-tun.jpg" alt="Kechasi">
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `Element topilmadi: ${s}`); return e; }, b = q(".bosh"), k = [...document.querySelectorAll(".kichik")], r = q(".reklama");
tekshir(k.length === 2, "Ikkala kichik rasm qolsin");
teng(b.getAttribute("fetchpriority"), "high", ".bosh fetchpriority");
tekshir(b.getAttribute("loading") !== "lazy", ".bosh da loading=\"lazy\" bo'lmasin: yuqoridagi rasm kechikadi");
teng((b.getAttribute("srcset") || "").split(",").map(x => x.trim().replace(/\s+/g, " ")).sort(), ["/darslik/tog-1600.jpg 1600w", "/darslik/tog-400.jpg 400w", "/darslik/tog-800.jpg 800w"], ".bosh srcset");
tekshir((b.getAttribute("sizes") || "").trim(), ".bosh ga sizes yozing, masalan sizes=\"100vw\"");
for (const i of [b, ...k]) tekshir(Math.abs(i.getAttribute("width") / i.getAttribute("height") - 800 / 450) < 0.02, `«${i.alt}» rasmiga width va height yozing (nisbati 800×450)`);
teng(k.map(i => i.getAttribute("loading")), ["lazy", "lazy"], "Pastdagi rasmlarda loading");
await kut(200);
for (const i of [b, k[0]]) { const e = i.getBoundingClientRect(); tekshir(Math.abs(e.width / e.height - 800 / 450) < 0.05, `«${i.alt}» cho'zilib ketdi: CSS'da height: auto`); }
const f = [...document.styleSheets].flatMap(s => [...s.cssRules]).find(x => x instanceof CSSFontFaceRule);
tekshir(f, "@font-face qolsin");
tekshir(/font-display\s*:\s*(swap|fallback|optional)/.test(f.cssText), "@font-face ga font-display: swap qo'shing");
tekshir(r.offsetHeight >= 120, `.reklama balandligi ${r.offsetHeight}px: min-height: 120px bering`);
r.innerHTML = "<div style='height:300px'></div>"; const h = r.offsetHeight; r.innerHTML = "";
tekshir(h >= 300, ".reklama uzunroq mazmunda o'sa olsin: height emas, min-height");
--- solution
<style>
  @font-face { font-family: "Matn"; src: url("/shrift/matn.woff2") format("woff2"); font-display: swap; }
  body { font-family: "Matn", system-ui, sans-serif; }
  img { max-width: 100%; height: auto; }
  .kichik { width: 140px; }
  .reklama { min-height: 120px; }
</style>

<h1>Tog' safari</h1>
<img class="bosh" src="/darslik/tog-800.jpg"
     srcset="/darslik/tog-400.jpg 400w, /darslik/tog-800.jpg 800w, /darslik/tog-1600.jpg 1600w"
     sizes="100vw" width="800" height="450" fetchpriority="high" alt="Tog' manzarasi">
<div class="reklama"></div>
<p>Bir kunlik sayohat.</p>
<img class="kichik" src="/darslik/tog.jpg" alt="Kunduzi" width="800" height="450" loading="lazy">
<img class="kichik" src="/darslik/tog-tun.jpg" alt="Kechasi" width="800" height="450" loading="lazy">
--- hints
- width va height atributlari yozilgach, CSS'da height: auto kerak, aks holda rasm cho'ziladi.
- srcset: "fayl 400w, fayl 800w, fayl 1600w".
- Shrift: font-display: swap. Joy: min-height.
