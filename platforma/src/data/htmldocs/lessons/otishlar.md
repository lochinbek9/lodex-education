Tugma ustiga keldingiz, rang birdan sakradi. Yoki 150 millisekundda yumshoq o'zgardi. Farq kichik, lekin ikkinchisida sahifa **javob berayotgani** seziladi. `transition` — bir holatdan ikkinchisiga silliq o'tish.

## Yozilishi

```html run height=100
<style>
  .t { padding: 10px 20px; border: 0; border-radius: 8px; color: white; background: #2563eb; font: inherit; transition: background-color 150ms ease-out, translate 150ms ease-out; }
  .t:hover, .t:focus-visible { background-color: #1e3a8a; translate: 0 -3px; }
</style>
<button class="t">Ustiga keling</button>
```

`transition: xossa davomiylik egri-chiziq kechikish`

- `transition` **asosiy** qoidaga yoziladi, `:hover` ga emas. `:hover` ga yozsangiz, kirishda silliq, chiqishda sakrab qaytadi.
- Birlik shart: `0.15s` yoki `150ms`. Birliksiz `0` ham xato.
- `transition: all` dan qoching: kutilmagan xossalar ham harakatlanadi va sekinlashadi.

Ikki tomonga turlicha tezlik ham mumkin. O'tish **boriladigan** holatdagi yozuvdan olinadi:

```css
.menyu { opacity: 0; transition: opacity 200ms; }
.menyu.ochiq { opacity: 1; transition: opacity 80ms; }
```

Ochilishi tez, yopilishi sokinroq.

## Tezlik egri chizig'i

```html run height=240
<style>
  .y { background: #e2e8f0; margin-bottom: 6px; border-radius: 6px; }
  .y div { width: 120px; padding: 6px 10px; background: #60a5fa; border-radius: 6px; transition: translate 1.2s; }
  .sahna:hover .y div, .sahna.b .y div { translate: 220px 0; }
  .y .l { transition-timing-function: linear; }
  .y .o { transition-timing-function: ease-out; }
  .y .i { transition-timing-function: ease-in; }
  .y .s { transition-timing-function: cubic-bezier(0.3, 1.6, 0.6, 1); }
</style>
<div class="sahna" id="sh">
  <div class="y"><div class="l">linear</div></div>
  <div class="y"><div class="o">ease-out</div></div>
  <div class="y"><div class="i">ease-in</div></div>
  <div class="y"><div class="s">prujina</div></div>
</div>
<button onclick="sh.classList.toggle('b')">Yurgizish</button>
```

| Egri chiziq | Qachon |
| --- | --- |
| `ease-out` | Kirib kelayotgan narsa va deyarli hamma javob: tez boshlanadi, yumshoq to'xtaydi |
| `ease-in` | Ekrandan ketayotgan narsa |
| `ease-in-out` | Bir joydan ikkinchisiga ko'chish |
| `linear` | Rang, shaffoflik, aylanib turuvchi belgi |

`cubic-bezier()` ni qo'lda hisoblamang: DevTools'da egri chiziq belgisini bossangiz, sudrab tanlaysiz.

## Davomiylik

- Tugma, rang, kichik siljish: **100–200 ms**.
- Menyu, oyna ochilishi: **200–300 ms**.
- 400 ms dan ko'pi — odam kutayotganini sezadi.

Kuniga yuz marta ochiladigan menyuda chiroyli bir soniyalik harakat — yuz soniya zerikish.

## Nimani harakatlantirish mumkin

Harakat silliq bo'lishi uchun brauzer soniyasiga 60 kadr chizishi kerak. Har xossaning narxi boshqa:

| Xossa | Brauzer nima qiladi | Baho |
| --- | --- | --- |
| `transform`, `translate`, `scale`, `opacity` | Tayyor qatlamni suradi | Tez |
| `color`, `background-color`, `box-shadow` | Qayta bo'yaydi | Kichik elementda yaxshi |
| `width`, `height`, `top`, `margin`, `padding` | Butun joylashuvni qayta hisoblaydi | Qoching |

`left: 0` dan `left: 200px` ga emas, `translate: 200px 0` ga. Kattalashish uchun `width` emas, `scale`.

Soyani harakatlantirish o'rniga, tayyor soyali `::after` ning `opacity` ini o'zgartirish yengilroq.

## Nega ishlamayapti

O'tish uchun **ikki son** kerak, orasini to'ldiradigan. Shuning uchun:

- `display: none` dan `block` ga — oraliq qiymat yo'q;
- `height: 0` dan `height: auto` ga — `auto` son emas;
- `background-image` (gradient) — almashadi, silliq emas;
- element sahifaga **endigina** qo'shilgan bo'lsa — boshlang'ich holati yo'q.

### Ko'rinish va yo'qolish

```html run height=170
<style>
  .m { width: 220px; padding: 12px; background: #1e293b; color: white; border-radius: 10px; opacity: 0; visibility: hidden; translate: 0 -8px; transition: opacity 180ms ease-out, translate 180ms ease-out, visibility 180ms; }
  .m.ochiq { opacity: 1; visibility: visible; translate: 0; }
</style>
<button id="b" aria-expanded="false" aria-controls="m">Menyu</button>
<div class="m" id="m">Kurslar, narxlar, aloqa</div>
<script>
  b.addEventListener("click", () => b.setAttribute("aria-expanded", m.classList.toggle("ochiq")));
</script>
```

`visibility` ham vaqtli xossa: yopilishda u oxirigacha kutib, keyin yashiradi. Yolg'iz `opacity: 0` bo'lsa, ko'rinmas havolalar `Tab` bilan bosilaverardi.

### Balandlikni ochish

`height: auto` ga silliq o'tishning ishonchli usuli — grid:

```html run height=210
<style>
  .y { display: grid; grid-template-rows: 0fr; transition: grid-template-rows 250ms ease-out; }
  .y.ochiq { grid-template-rows: 1fr; }
  .y > div { overflow: hidden; }
</style>
<button id="t">Javobni ko'rsatish</button>
<div class="y" id="j"><div><p>Mazmun qancha bo'lsa, balandlik shuncha bo'ladi. Hech qanday son yozilmagan.</p></div></div>
<script>
  t.addEventListener("click", () => j.classList.toggle("ochiq"));
</script>
```

Yangi brauzerlarda `interpolate-size: allow-keywords` bilan `height: auto` ning o'zi ham ishlaydi, `display` uchun esa `transition-behavior: allow-discrete` va `@starting-style` bor. Hozircha ular zaxirali bezak sifatida yaxshi: qo'llamagan brauzerda element shunchaki birdan chiqadi.

## Harakatni yoqtirmaydiganlar

Ayrim odamlarda katta harakat bosh aylanishi va ko'ngil aynishini keltiradi. Tizimda «harakatni kamaytirish» sozlamasi bor va uni hurmat qilish kerak:

```css
@media (prefers-reduced-motion: reduce) {
  .karta, .menyu { transition: opacity 150ms; }
}
```

Siljish va kattalashishni olib tashlang, rang va shaffoflikni qoldirsa bo'ladi.

## Xulosa

- `transition` asosiy holatga yoziladi, xossalar nomma-nom.
- 100–300 ms, odatda `ease-out`.
- `transform` va `opacity` tez, `width`, `top`, `margin` sekin.
- `auto` va `display` ga silliq o'tilmaydi: grid qatori va `visibility` yordam beradi.

--- task
Uch elementning o'tishlarini to'g'rilang, HTML o'zgarmasin:

1. `.t`: fon rangi `150ms` da, `ease-out` bilan, kirishda ham, **chiqishda ham** silliq. `all` ishlatmang.
2. `.karta:hover` yuqoriga `6px` ko'tarilsin, lekin joylashuvni qayta hisoblatmasin: `top` o'rniga `translate` (yoki `transform`), `200ms`.
3. `.menyu` yopiq holatda klaviatura bilan ham borib bo'lmaydigan bo'lsin (`visibility`), `ochiq` klassida silliq paydo bo'lsin (`opacity`, `200ms`).
4. Kam harakat so'ralganda kartochka **siljimasin**.
--- page
height=270
--- starter
<style>
  .t { background: #2563eb; color: white; border: 0; padding: 10px 18px; }
  .t:hover { background: #1e3a8a; transition: all 1s; }
  .karta { position: relative; top: 0; width: 160px; margin: 16px 0; padding: 16px; background: #fde68a; transition: top 0.2s; }
  .karta:hover { top: -6px; }
  .menyu { opacity: 0; background: #e2e8f0; padding: 10px; }
  .menyu.ochiq { opacity: 1; }
</style>

<button class="t">Saqlash</button>
<div class="karta">Patir</div>
<div class="menyu"><a href="/a">Kurslar</a></div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s));
const vaqt = s => (/ms$/.test(s) ? parseFloat(s) : parseFloat(s) * 1000);
const royxat = s => { const c = g(s), p = c.transitionProperty.split(", "), d = c.transitionDuration.split(", ").map(vaqt), f = c.transitionTimingFunction.split(/,\s*(?![^(]*\))/); return Object.fromEntries(p.map((k, i) => [k, [d[i % d.length], f[i % f.length]]])); };
const qoidalar = (r = document.styleSheets, on = true) => [...r].flatMap(x => (x.cssRules && !x.selectorText ? (x instanceof CSSMediaRule && x.media.mediaText === "not all" ? [] : qoidalar(x.cssRules)) : x.selectorText ? [x] : []));
const css = kod.replace(/\/\*[\s\S]*?\*\//g, "");
await oyna({ harakatKam: false });
const t = royxat(".t");
tekshir(!/transition[^;}]*\ball\b/.test(css) && !t.all?.[0], "transition: all ishlatmang, xossani nomma-nom yozing");
const f = t["background-color"] || t.background;
tekshir(f, ".t ning asosiy qoidasiga background-color uchun transition yozing (:hover ga emas)");
teng(f, [150, "ease-out"], ".t o'tishi: davomiylik (ms) va egri chiziq");
const k = royxat(".karta"), x = k.translate || k.transform;
tekshir(!/\.karta:hover[^{]*\{[^}]*\b(top|margin)/.test(css), ".karta:hover da top yoki margin emas, translate ishlating");
tekshir(x, ".karta ga translate (yoki transform) uchun transition yozing");
teng(x[0], 200, ".karta o'tishi davomiyligi (ms)");
const siljish = () => { const e = q(".karta"), s = e.getAttribute("style"); for (const r of qoidalar()) if (/\.karta:hover/.test(r.selectorText)) e.style.cssText += ";" + r.style.cssText; e.style.transition = "none"; const c = getComputedStyle(e), y = (c.translate === "none" ? 0 : parseFloat(c.translate.split(" ")[1] || 0)) + (c.transform === "none" ? 0 : new DOMMatrix(c.transform).f); s === null ? e.removeAttribute("style") : e.setAttribute("style", s); return y; };
teng(siljish(), -6, ".karta:hover siljishi (px, yuqoriga manfiy)");
await oyna({ harakatKam: true });
teng(siljish() + 0, 0, "Kam harakat so'ralganda .karta:hover siljishi");
await oyna({ harakatKam: false });
const m = q(".menyu");
teng([g(".menyu").visibility, g(".menyu").opacity], ["hidden", "0"], "Yopiq .menyu: visibility va opacity");
const mt = royxat(".menyu");
teng([mt.opacity?.[0], mt.visibility?.[0]], [200, 200], ".menyu o'tishi: opacity va visibility davomiyligi (ms)");
m.classList.add("ochiq"); await kut(350); const o = [g(".menyu").visibility, g(".menyu").opacity]; m.classList.remove("ochiq");
teng(o, ["visible", "1"], "Ochiq .menyu: visibility va opacity");
await oyna();
--- solution
<style>
  .t { background: #2563eb; color: white; border: 0; padding: 10px 18px; transition: background-color 150ms ease-out; }
  .t:hover { background: #1e3a8a; }
  .karta { width: 160px; margin: 16px 0; padding: 16px; background: #fde68a; transition: translate 200ms ease-out; }
  .karta:hover { translate: 0 -6px; }
  .menyu { opacity: 0; visibility: hidden; background: #e2e8f0; padding: 10px; transition: opacity 200ms, visibility 200ms; }
  .menyu.ochiq { opacity: 1; visibility: visible; }

  @media (prefers-reduced-motion: reduce) {
    .karta:hover { translate: none; }
  }
</style>

<button class="t">Saqlash</button>
<div class="karta">Patir</div>
<div class="menyu"><a href="/a">Kurslar</a></div>
--- hints
- transition doim asosiy qoidada: shunda qaytish ham silliq bo'ladi.
- .menyu da ikki xossa: opacity 200ms, visibility 200ms.
- Kam harakat: @media (prefers-reduced-motion: reduce) ichida .karta:hover { translate: none; }.
