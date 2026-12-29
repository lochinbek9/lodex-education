Sahifaning katta qismi — matn, shuning uchun shrift dizaynning yarmi. Lekin shrift — fayl: u yuklanadi, kechikadi, ba'zan `ʻ` harfini bilmaydi. Bu mavzuda chiroyli va tez shrift ulashni ko'ramiz.

## Zaxira ro'yxati

```css
body { font-family: "Inter", "Segoe UI", Arial, sans-serif; }
```

Brauzer chapdan o'ngga qaraydi va **birinchi topilganini** oladi. Aniqrog'i, har **harf** uchun alohida: birinchi shriftda `ғ` bo'lmasa, faqat shu harf keyingisidan olinadi va matn «yamoq» bo'lib ko'rinadi.

- Nomida bo'sh joy bo'lsa, qo'shtirnoqqa olinadi.
- Oxirida doim **umumiy oila** turadi: `serif`, `sans-serif`, `monospace`. Ular qo'shtirnoqsiz.

```html run height=170
<p style="font-family: serif">serif: harf uchlarida chiziqcha, kitob uslubi</p>
<p style="font-family: sans-serif">sans-serif: chiziqchasiz, ekran uchun odatiy</p>
<p style="font-family: monospace">monospace: harflar eni teng, kod uchun</p>
<p style="font-family: system-ui">system-ui: qurilmaning o'z shrifti</p>
```

`system-ui` — yaxshi boshlang'ich tanlov: hech narsa yuklanmaydi, har qurilmada tanish ko'rinadi.

## O'z shriftingiz: @font-face

```css
@font-face {
  font-family: "Inter";
  src: url("/shrift/inter.woff2") format("woff2");
  font-weight: 100 900;
  font-style: normal;
  font-display: swap;
}
```

- `woff2` — bugungi yagona kerakli format: eng kichigi va hamma brauzerda ishlaydi.
- `font-weight: 100 900` — **o'zgaruvchan shrift**: bitta faylda hamma qalinlik. Oddiy shriftda har qalinlik uchun alohida fayl va alohida `@font-face`.

Google Fonts xizmati shu kodni tayyorlab beradi. Faylni o'z saytingizda saqlash esa tezroq: qo'shimcha serverga ulanish kerak bo'lmaydi va foydalanuvchi manzili uchinchi tomonga ketmaydi. Litsenziyasini tekshiring: SIL OFL li shriftlar bepul.

## Yuklanguncha nima ko'rinadi

| `font-display` | Xulqi |
| --- | --- |
| `block` | 3 soniyagacha matn **ko'rinmaydi** |
| `swap` | Darhol zaxira shriftda, kelgach almashadi |
| `optional` | Tez kelsa ishlatadi, kelmasa zaxirada qoladi |

Mazmun uchun `swap` yoki `optional`. `swap` da almashgan payt matn biroz sakraydi, shuning uchun eniga yaqin zaxira tanlang. Birinchi ekrandagi shriftni oldinroq so'rash mumkin:

```html
<link rel="preload" href="/shrift/inter.woff2" as="font" type="font/woff2" crossorigin>
```

`crossorigin` shrift o'z saytingizda bo'lsa ham shart, bo'lmasa fayl ikki marta yuklanadi.

## O'zbekcha uchun tekshiring

Shrift tanlashdan oldin shu qatorni sinang: `Oʻzbek, gʻisht, maʼno — Ўзбек, ғишт, қалам, ҳаво`. Ko'p bezakli shriftlarda `ʻ` va kirillcha `қ ғ ҳ ў` yo'q. `ў ғ қ ҳ` **kengaytirilgan kirill** (`cyrillic-ext`) to'plamida, oddiy `cyrillic` yetmaydi.

## Qalinlik va qiyalik

```html run height=230
<style>
  body { font-family: system-ui, sans-serif; }
</style>
<p style="font-weight: 300">300: ingichka</p>
<p style="font-weight: 400">400: oddiy (normal)</p>
<p style="font-weight: 600">600: yarim qalin</p>
<p style="font-weight: 700">700: qalin (bold)</p>
<p style="font-style: italic">italic: qiya</p>
```

Shriftda so'ralgan qalinlik bo'lmasa, brauzer eng yaqinini oladi yoki harfni **sun'iy** semirtiradi, natija xunuk chiqadi. Shuning uchun faqat ulagan qalinliklaringizni ishlating.

## O'lcham

- Asosiy matn — `1rem` (16px) yoki sal kattaroq. 14 pikseldan maydasi faqat yordamchi yozuv uchun.
- O'lchamlar **zinapoya** bo'lsin: 0.875, 1, 1.25, 1.5, 2, 2.5 rem. Besh-olti o'lcham butun saytga yetadi.
- Sarlavha tor ekranda kichrayishi uchun `clamp()`:

```html run height=110
<style>
  h2 { font-size: clamp(1.25rem, 5vw, 2.5rem); line-height: 1.2; margin: 0; }
</style>
<h2>Kamida 1.25, ko'pi bilan 2.5 rem</h2>
```

Uch son: eng kam, istalgan, eng ko'p.

## Qisqa yozuv

```css
.sarlavha { font: italic 700 1.5rem/1.3 "Inter", sans-serif; }
```

Tartib: uslub, qalinlik, **o'lcham/qator balandligi**, oila. O'lcham va oila shart. Yozilmaganlari boshlang'ich holatga **qaytadi**, shuning uchun `font` ni qisman o'zgartirish uchun ishlatmang.

## Raqamlar

```html run height=180
<style>
  .teng { font-variant-numeric: tabular-nums; }
  p { font-size: 22px; margin: 4px 0; }
</style>
<p>1 111 111<br>9 999 999</p>
<p class="teng">1 111 111<br>9 999 999</p>
```

`tabular-nums` hamma raqamni bir xil enli qiladi: jadval ustunlari va taymer «sakramaydi».

## Nechta shrift kerak

Bitta sayt uchun bitta yoki ikkita: sarlavha va matn. Har fayl 20–100 KB, to'rt oila bilan sahifa ham sekinlashadi, ham tartibsiz ko'rinadi. Bitta yaxshi shriftning ikki qalinligi ko'pincha yetadi.

## Xulosa

- Zaxira ro'yxati umumiy oila bilan tugaydi.
- `woff2`, `font-display: swap`, iloji bo'lsa o'z serveringizda.
- `ʻ`, `ʼ` va `қ ғ ҳ ў` borligini tekshiring.
- O'lcham `rem` da, zinapoya bo'yicha, sonlarga `tabular-nums`.

--- task
Uslubdagi shrift qatorlarini to'g'rilang:

1. `body`: avval `Inter`, keyin `Segoe UI`, oxirida to'g'ri umumiy oila `sans-serif`. Hammasi bitta `font-family` da.
2. `@font-face` ga matn darhol ko'rinishi uchun `font-display: swap` qo'shing.
3. `h2`: o'lchami kamida `1.5rem`, istalgani `4vw`, ko'pi bilan `2.25rem`; qalinligi `600`.
4. `.narx` raqamlari bir xil enli bo'lsin.
--- page
height=170
--- starter
<style>
  @font-face {
    font-family: "Inter";
    src: url("/shrift/inter.woff2") format("woff2");
  }
  body { font-family: Inter; }
  h2 { font-size: 60px; font-weight: 1000; margin: 0; }
  .narx { font-size: 1.25rem; }
</style>

<h2>Oʻzbek nonlari</h2>
<p class="narx">11 100 so'm<br>98 900 so'm</p>
--- checks
const css = kod.replace(/\/\*[\s\S]*?\*\//g, "");
const oila = getComputedStyle(document.body).fontFamily.split(",").map(x => x.trim().replace(/^["']|["']$/g, ""));
teng(oila, ["Inter", "Segoe UI", "sans-serif"], "body font-family");
tekshir(!/["']sans-serif["']/.test(css), "sans-serif umumiy oila, qo'shtirnoqsiz yoziladi");
const f = [...document.styleSheets].flatMap(s => [...s.cssRules]).find(r => r instanceof CSSFontFaceRule);
tekshir(f, "@font-face qolsin");
teng(f.style.getPropertyValue("font-display"), "swap", "@font-face font-display");
const h = css.match(/h2\s*\{[^}]*font-size\s*:\s*clamp\(([^)]*)\)/);
tekshir(h, "h2 o'lchami uchun clamp() ishlating");
teng(h[1].split(",").map(x => x.trim()), ["1.5rem", "4vw", "2.25rem"], "clamp() qiymatlari");
teng(getComputedStyle(document.querySelector("h2")).fontWeight, "600", "h2 font-weight");
teng(getComputedStyle(document.querySelector(".narx")).fontVariantNumeric, "tabular-nums", ".narx font-variant-numeric");
--- solution
<style>
  @font-face {
    font-family: "Inter";
    src: url("/shrift/inter.woff2") format("woff2");
    font-display: swap;
  }
  body { font-family: Inter, "Segoe UI", sans-serif; }
  h2 { font-size: clamp(1.5rem, 4vw, 2.25rem); font-weight: 600; margin: 0; }
  .narx { font-size: 1.25rem; font-variant-numeric: tabular-nums; }
</style>

<h2>Oʻzbek nonlari</h2>
<p class="narx">11 100 so'm<br>98 900 so'm</p>
--- hints
- Nomida bo'sh joy bor shrift qo'shtirnoqda: "Segoe UI".
- clamp(eng kam, istalgan, eng ko'p).
- Raqamlar uchun: font-variant-numeric: tabular-nums.
