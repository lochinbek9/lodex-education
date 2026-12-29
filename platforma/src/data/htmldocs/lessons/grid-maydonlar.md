Chiziq raqamlari bilan sahifa yig'sangiz, bir oydan keyin `grid-column: 2 / 4` nima ekanini eslay olmaysiz. **Nomli maydonlar** bilan joylashuv CSS ichida **rasm** bo'lib ko'rinadi: kodni o'qigan odam sahifani ko'radi.

## Sahifani chizib yozish

```html run height=270
<style>
  .sahifa {
    display: grid; gap: 8px;
    grid-template-columns: 150px 1fr;
    grid-template-rows: auto 1fr auto;
    grid-template-areas:
      "bosh  bosh"
      "yon   asosiy"
      "past  past";
    min-height: 240px;
  }
  .sahifa > * { background: #dbeafe; padding: 12px; }
  header { grid-area: bosh; }
  aside { grid-area: yon; }
  main { grid-area: asosiy; }
  footer { grid-area: past; }
</style>
<div class="sahifa">
  <header>Bosh</header>
  <main>Asosiy mazmun</main>
  <aside>Yon panel</aside>
  <footer>Past</footer>
</div>
```

Ikki qadam:

1. Bolaga nom: `grid-area: yon`. Nom **qo'shtirnoqsiz**.
2. Otada xarita: har satr — qator, har so'z — ustun.

HTML'da `main` `aside` dan oldin turibdi, ekranda esa keyin. Ekran o'quvchi va qidiruv tizimi avval asosiy mazmunni oladi, ko'z esa odatdagi joylashuvni ko'radi.

## Xarita qoidalari

- Har satrda so'zlar soni **bir xil** bo'lsin.
- Maydon — faqat **to'g'ri to'rtburchak**: «G» harfi shaklida bo'lmaydi.
- Bitta nom ikki alohida joyda turmaydi.
- Bo'sh katak — nuqta: `.` yoki `...`.

Birorta qoida buzilsa, `grid-template-areas` **butunlay** tashlanadi va hamma narsa o'z holicha joylashadi. DevTools'da qator yonida ogohlantirish turadi.

```css
.a { grid-template-areas: "logo . menyu" "matn matn matn"; }
```

Bo'sh joylar soni ahamiyatsiz, shuning uchun ustunlarni to'g'rilab yozing: xarita xaritadek ko'rinsin.

## Telefonga bir harakatda moslash

Nomli maydonlarning eng katta foydasi shu. Bolalarga tegmaysiz, faqat **xaritani** almashtirasiz. Oyna enini o'zgartiring:

```html run height=330 en
<style>
  .sahifa { display: grid; gap: 8px; grid-template-areas: "bosh" "asosiy" "yon" "past"; }
  @media (min-width: 640px) {
    .sahifa { grid-template-columns: 180px 1fr; grid-template-areas: "bosh bosh" "yon asosiy" "past past"; }
  }
  @media (min-width: 1000px) {
    .sahifa { grid-template-columns: 180px 1fr 200px; grid-template-areas: "bosh bosh bosh" "yon asosiy reklama" "past past past"; }
    .reklama { display: block; }
  }
  .sahifa > * { background: #dcfce7; padding: 12px; }
  .reklama { display: none; grid-area: reklama; }
  header { grid-area: bosh; } main { grid-area: asosiy; } aside.yon { grid-area: yon; } footer { grid-area: past; }
</style>
<div class="sahifa">
  <header>Bosh</header><main>Asosiy mazmun</main><aside class="yon">Yon panel</aside><aside class="reklama">Reklama</aside><footer>Past</footer>
</div>
```

Bu misolda juda oson qilinadigan bir xato **ataylab** qoldirilgan: kompyuter enida reklama ustuni bo'sh. `.reklama { display: none }` `@media` dan **keyin** yozilgan, kuchi teng, shuning uchun u yutadi. `display: none` li qatorni `@media` dan **oldinga** ko'chirib, qayta ishga tushiring: reklama paydo bo'ladi.

## Kartochka ichida ham

Maydonlar faqat sahifa uchun emas:

```html run height=140
<style>
  .karta {
    display: grid; column-gap: 14px; max-width: 420px; align-items: center;
    grid-template-columns: 80px 1fr auto;
    grid-template-areas:
      "rasm nom  narx"
      "rasm izoh narx";
    border: 1px solid #cbd5e1; border-radius: 10px; padding: 10px;
  }
  .karta img { grid-area: rasm; width: 80px; height: 60px; object-fit: cover; border-radius: 6px; }
  .karta h3 { grid-area: nom; margin: 0; align-self: end; }
  .karta p { grid-area: izoh; margin: 0; align-self: start; }
  .karta b { grid-area: narx; }
</style>
<div class="karta">
  <img src="/darslik/tog.jpg" alt="Kunjutli patir" width="800" height="450">
  <h3>Patir</h3><p>Kunjutli, 600 g</p><b>9 000</b>
</div>
```

Rasm ikki qatorni egallagan, ortiqcha o'rovchi `<div>` lar yo'q. Flex bilan bunga ikki qavat o'rovchi kerak bo'lardi.

## Nomli chiziqlar

Maydon nomi chiziqlarga ham nom beradi: `yon` maydoni `yon-start` va `yon-end` chiziqlarini yaratadi. Shu sababli `grid-column: yon-start / asosiy-end` yozish mumkin. Chiziqqa o'zingiz ham nom bera olasiz:

```css
.maqola { display: grid; grid-template-columns: [butun-start] 1fr [matn-start] min(65ch, 100%) [matn-end] 1fr [butun-end]; }
.maqola > * { grid-column: matn; }
.maqola > .keng { grid-column: butun; }
```

`-start` va `-end` juftligi yana maydonga aylanadi, shuning uchun qisqa `grid-column: matn` ishlaydi.

## Ko'p uchraydigan xatolar

| Belgi | Sabab |
| --- | --- |
| Hamma narsa bitta ustunda qoldi | Xarita xato: so'zlar soni har xil yoki maydon to'rtburchak emas |
| Element g'alati burchakda, ortiqcha ustun paydo bo'ldi | `grid-area` nomi xaritada yo'q (harf xatosi) |
| Bo'sh ustun qoldi | `display: none` bo'lgan element maydoni xaritada qolgan |

## Xulosa

- Bolaga `grid-area: nom`, otaga `grid-template-areas` xaritasi.
- Xarita to'rtburchaklardan iborat, bo'sh joy — nuqta.
- Boshqa ekran — boshqa xarita, bolalarga tegilmaydi.
- `@media` dan keyin turgan teng kuchli qoida uni yengadi.

--- task
Sahifani nomli maydonlar bilan yig'ing, HTML o'zgarmasin. Maydon nomlari: `bosh`, `menyu`, `asosiy`, `past`.

1. Telefonda bitta ustun, tartibi: bosh, menyu, asosiy, past.
2. `700px` dan (`min-width`) boshlab ikki ustun: chapda `menyu` (`200px`), o'ngda `asosiy` (qolgan joy). `bosh` va `past` butun enda.
3. Oraliq doim `10px`.

`grid-column` va `grid-row` ishlatmang.
--- page
height=330 en
--- starter
<style>
  .sahifa > * { background: #dbeafe; padding: 12px; }
</style>

<div class="sahifa">
  <header>Bosh</header>
  <main>Asosiy mazmun</main>
  <nav aria-label="Bo'limlar">Menyu</nav>
  <footer>Past</footer>
</div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, r = s => q(s).getBoundingClientRect(), S = q(".sahifa");
const css = kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "";
teng(getComputedStyle(S).display, "grid", ".sahifa display");
tekshir(/grid-template-areas/.test(css), "grid-template-areas ishlating");
tekshir(!/grid-(column|row)\s*:/.test(css), "grid-column va grid-row ishlatmang");
const nom = ["header", "nav", "main", "footer"], uzbek = ["bosh", "menyu", "asosiy", "past"];
teng(nom.map(s => getComputedStyle(q(s)).gridRowStart), uzbek, "Maydon nomlari (header, nav, main, footer)");
await oyna({ en: 400 });
const t = nom.map(s => r(s));
tekshir(t.every(x => Math.abs(x.width - S.clientWidth) < 2), "Telefonda (400px) hammasi bitta ustunda, butun enda bo'lsin");
teng([1, 2, 3].map(i => Math.round(t[i].top - t[i - 1].bottom)), [10, 10, 10], "Telefonda tartib va oraliq: bosh, menyu, asosiy, past");
await oyna({ en: 699 });
tekshir(Math.abs(r("nav").width - S.clientWidth) < 2, "699px da hali bitta ustun bo'lsin");
await oyna({ en: 900 });
const [b, m, a, p] = nom.map(s => r(s)), R = r(".sahifa");
teng(Math.round(m.width), 200, "Keng oynada menyu eni");
teng([Math.round(a.left - m.right), Math.round(a.top - m.top), Math.round(R.right - a.right)], [10, 0, 0], "Asosiy: menyudan oraliq, balandlik farqi, o'ng chetgacha");
teng([Math.round(b.width - R.width), Math.round(p.width - R.width)], [0, 0], "Bosh va past butun enda");
tekshir(b.bottom < m.top && p.top > a.bottom, "Bosh tepada, past pastda bo'lsin");
await oyna();
--- solution
<style>
  .sahifa { display: grid; gap: 10px; grid-template-areas: "bosh" "menyu" "asosiy" "past"; }
  .sahifa > * { background: #dbeafe; padding: 12px; }
  header { grid-area: bosh; }
  nav { grid-area: menyu; }
  main { grid-area: asosiy; }
  footer { grid-area: past; }

  @media (min-width: 700px) {
    .sahifa {
      grid-template-columns: 200px 1fr;
      grid-template-areas:
        "bosh  bosh"
        "menyu asosiy"
        "past  past";
    }
  }
</style>

<div class="sahifa">
  <header>Bosh</header>
  <main>Asosiy mazmun</main>
  <nav aria-label="Bo'limlar">Menyu</nav>
  <footer>Past</footer>
</div>
--- hints
- Bolaga grid-area: menyu (qo'shtirnoqsiz), otaga "menyu asosiy" (qo'shtirnoqda).
- Bitta ustunli xarita: "bosh" "menyu" "asosiy" "past".
- @media (min-width: 700px) ichida faqat .sahifa ning ustunlari va xaritasi o'zgaradi.
