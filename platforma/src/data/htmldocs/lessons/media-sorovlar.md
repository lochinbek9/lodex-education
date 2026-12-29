Ba'zan o'zi moslashadigan to'r yetmaydi: monitorda yon panel kerak, telefonda esa u pastga tushishi lozim. **Media so'rov** — «agar ekran shunday bo'lsa» degan shart. Ichidagi qoidalar faqat shart bajarilganda ishlaydi.

## Yozilishi

```html run height=130 en
<style>
  .q { padding: 16px; background: #fecaca; }
  .q::after { content: "Tor: 600px dan kam"; }
  @media (min-width: 600px) {
    .q { background: #bbf7d0; }
    .q::after { content: "Keng: 600px va undan ko'p"; }
  }
</style>
<div class="q"></div>
```

- `min-width: 600px` — eni **600 va undan katta**;
- `max-width: 600px` — eni **600 va undan kichik**.

Nom chalg'itadi: `min-width` — «kamida shuncha bo'lsa», ya'ni **keng** ekranlar.

`@media` aniqlikni (kuchni) **oshirmaydi**. Ichidagi qoida tashqaridagi bilan teng, shuning uchun odatdagi tartib qoidasi ishlaydi: `@media` bloki asosiy qoidadan **keyin** tursin.

## Oraliq yozuvi

Yangi yozuv matematikadagidek va tushunarliroq:

| Eski | Yangi |
| --- | --- |
| `(min-width: 600px)` | `(width >= 600px)` |
| `(max-width: 599.98px)` | `(width < 600px)` |
| `(min-width: 600px) and (max-width: 899.98px)` | `(600px <= width < 900px)` |

Eskisida `min-width: 600px` va `max-width: 600px` ikkalasi aynan 600 da **birga** ishlab qoladi, `599.98` degan g'alati son shundan. Yangisida `<` bunga yo'l qo'ymaydi. 2023-yildan hamma brauzerda bor.

## Shartlarni birlashtirish

```css
@media (width >= 600px) and (orientation: landscape) { .a { padding: 24px; } }
@media (width < 600px), print { .yon { display: none; } }
@media not (hover: hover) { .maslahat { display: block; } }
```

`and` — ikkalasi, vergul — **yoki**, `not` — inkor.

## Endan boshqa shartlar

| Shart | Savol |
| --- | --- |
| `(hover: hover)` | Asosiy qurilma ustiga kela oladimi (sichqoncha)? |
| `(pointer: coarse)` | Ko'rsatkich qo'polmi (barmoq)? |
| `(orientation: landscape)` | Yonga burilganmi? |
| `(height < 500px)` | Bo'yi pastmi (yonga burilgan telefon)? |
| `(prefers-color-scheme: dark)` | [Tungi rejim](/html-css/tungi-rejim) tanlanganmi? |
| `(prefers-reduced-motion: reduce)` | [Kam harakat](/html-css/animatsiya) so'ralganmi? |
| `(prefers-contrast: more)` | Kuchli kontrast kerakmi? |
| `print` | Chop etilyaptimi? |

Eng foydali ikkitasi:

```css
@media (hover: hover) {
  .karta:hover { box-shadow: 0 8px 24px rgb(0 0 0 / 20%); }
}
@media (pointer: coarse) {
  .menyu a { padding-block: 12px; }
}
```

Telefonda `:hover` bosilgandan keyin **yopishib qoladi**: tugma bosilgan rangda turaveradi. `(hover: hover)` buni oldini oladi.

Ekran enidan qurilma turini **taxmin qilmang**: 1200 pikselli oyna sensorli planshet ham bo'lishi mumkin.

## Chop etish

Chek, jadval, retsept, bilet — odamlar ularni hali ham chop etadi:

```css
@media print {
  nav, .reklama, video, button { display: none; }
  body { color: black; background: white; font-size: 11pt; }
  a[href^="https"]::after { content: " (" attr(href) ")"; }
  .karta { break-inside: avoid; }
}
```

`break-inside: avoid` kartochkani ikki varaqqa bo'lib yubormaydi. DevTools'da ko'rish: **Rendering → Emulate CSS media type → print**.

## Media so'rov nimani ko'rmaydi

- `var(--en)` shart ichida **ishlamaydi**: `@media (width >= var(--katta))` xato. Sonlar qo'lda yoziladi.
- Undagi `rem` va `em` `<html>` ning shriftiga emas, **brauzer sozlamasidagi** shriftga qarab hisoblanadi. `(width >= 40rem)` — sukut bo'yicha 640 piksel, shriftni kattalashtirgan odamda esa ko'proq: unga telefon ko'rinishi uzoqroq qoladi, bu yaxshi.
- Element o'z otasining enini bilolmaydi. Buning uchun [konteyner so'rovlari](/html-css/konteyner-sorovlari).

## JavaScript'dan

```js
const keng = matchMedia("(width >= 900px)");
keng.addEventListener("change", e => console.log(e.matches ? "keng" : "tor"));
```

`innerWidth` ni `resize` da solishtirishdan afzal: faqat chegara kesilganda ishga tushadi va shart CSS'dagi bilan aynan bir xil.

Lekin avval o'ylang: ko'rinishni o'zgartirish uchun JavaScript kerak emas.

## Xulosa

- `min-width` — kengroq ekranlar, blok asosiy qoidadan keyin.
- Zamonaviy yozuv: `(width >= 600px)`, `(600px <= width < 900px)`.
- `:hover` effektlari `(hover: hover)` ichida.
- `print` ni unutmang, shart ichida `var()` ishlamaydi.

--- task
Uslublarni yozing, HTML o'zgarmasin:

1. `.eslatma` faqat `700px` dan **tor** oynada ko'rinsin, `700px` va undan kengda yashirinsin.
2. `.t` tor oynada bitta ustun, `700px` dan boshlab **ikki teng** ustun.
3. `900px` dan boshlab `h2` o'lchami `40px`, undan torda `24px`.
4. `.karta:hover` soyasi `(hover: hover)` sharti ichida bo'lsin.
5. Chop etishda `nav` ko'rinmasin.
--- page
height=300 en
--- starter
<style>
  @media (max-width: 700px) {
    .t { display: grid; }
  }
  .t { gap: 10px; }
  .karta { background: #dbeafe; padding: 12px; }
  .karta:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 30%); }
</style>

<nav aria-label="Asosiy"><a href="/">Bosh sahifa</a></nav>
<h2>Kurslar</h2>
<p class="eslatma">Jadvalni ko'rish uchun telefonni yonga buring.</p>
<div class="t"><div class="karta">HTML</div><div class="karta">CSS</div></div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s)), k = [...document.querySelectorAll(".karta")];
tekshir(k.length === 2, "HTML o'zgarmasin");
const ustun = () => g(".t").display === "grid" && Math.abs(k[0].getBoundingClientRect().top - k[1].getBoundingClientRect().top) < 1 ? 2 : 1;
const holat = async en => { await oyna({ en }); return [g(".eslatma").display !== "none", ustun(), g("h2").fontSize]; };
teng(await holat(400), [true, 1, "24px"], "400px oynada: eslatma ko'rinadimi, ustunlar, h2 o'lchami");
teng(await holat(699), [true, 1, "24px"], "699px oynada: eslatma ko'rinadimi, ustunlar, h2 o'lchami");
teng(await holat(700), [false, 2, "24px"], "700px oynada: eslatma ko'rinadimi, ustunlar, h2 o'lchami");
tekshir(Math.abs(k[0].offsetWidth - k[1].offsetWidth) <= 1, "Ustunlar teng bo'lsin");
teng(await holat(900), [false, 2, "40px"], "900px oynada: eslatma ko'rinadimi, ustunlar, h2 o'lchami");
await oyna();
const css = kod.replace(/\/\*[\s\S]*?\*\//g, ""), blok = shart => { const i = css.search(shart); if (i < 0) return ""; let d = 0, j = css.indexOf("{", i); const b = j; for (; j < css.length; j++) { if (css[j] === "{") d++; if (css[j] === "}" && !--d) break; } return css.slice(b + 1, j); };
tekshir(/\.karta:hover/.test(blok(/@media[^{]*\(\s*hover\s*:\s*hover\s*\)/)), ".karta:hover ni @media (hover: hover) ichiga ko'chiring");
teng((css.match(/\.karta:hover/g) || []).length, 1, ".karta:hover necha marta yozilgan");
tekshir(/nav[^{}]*\{[^}]*display\s*:\s*none/.test(blok(/@media[^{]*\bprint\b/)), "@media print ichida nav yashirinsin");
--- solution
<style>
  h2 { font-size: 24px; }
  .t { display: grid; gap: 10px; }
  .karta { background: #dbeafe; padding: 12px; }

  @media (width >= 700px) {
    .eslatma { display: none; }
    .t { grid-template-columns: 1fr 1fr; }
  }
  @media (width >= 900px) {
    h2 { font-size: 40px; }
  }
  @media (hover: hover) {
    .karta:hover { box-shadow: 0 4px 12px rgb(0 0 0 / 30%); }
  }
  @media print {
    nav { display: none; }
  }
</style>

<nav aria-label="Asosiy"><a href="/">Bosh sahifa</a></nav>
<h2>Kurslar</h2>
<p class="eslatma">Jadvalni ko'rish uchun telefonni yonga buring.</p>
<div class="t"><div class="karta">HTML</div><div class="karta">CSS</div></div>
--- hints
- 700px ning o'zi keng hisoblanadi: (width >= 700px).
- Asosiy qoidalar tor oyna uchun, @media bloklari ulardan keyin.
- Chop etish: @media print { nav { display: none; } }
