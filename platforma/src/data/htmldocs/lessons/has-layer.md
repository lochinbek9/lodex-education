CSS so'nggi yillarda bir necha eski muammosini yopdi: otani tanlab bo'lmasligi, tashqi kutubxona uslubi bilan kurash, bir xil selektorni qayta-qayta yozish. Uchala yechim ham hamma zamonaviy brauzerda ishlaydi.

## :has() — ichiga qarab tanlash

Yigirma yil davomida CSS faqat pastga va oldinga qarardi. `:has()` — «ichida shunday narsa **bor** element»:

```html run height=230
<style>
  .karta { padding: 12px; margin-bottom: 10px; border: 2px solid #cbd5e1; border-radius: 10px; }
  .karta:has(.aksiya) { border-color: #dc2626; background: #fef2f2; }
  label:has(:checked) { font-weight: bold; }
</style>
<div class="karta">Kulcha</div>
<div class="karta">Patir <span class="aksiya">Aksiya</span></div>
<label><input type="checkbox"> Yetkazib berish kerak</label>
```

O'qilishi: `.karta:has(.aksiya)` — ichida `.aksiya` bor **karta**. Uslub kartaga beriladi, `.aksiya` ga emas.

Bosh qismida belgi ham turishi mumkin:

| Yozuv | Ma'nosi |
| --- | --- |
| `figure:has(> figcaption)` | Bevosita bolasi izoh |
| `h2:has(+ p)` | Undan **keyin** paragraf kelgan sarlavha |
| `.maydon:has(:user-invalid)` | Ichida xato to'ldirilgan maydon bor |
| `body:has(dialog[open])` | Biror oyna ochiq |
| `ul:not(:has(li))` | Bandsiz ro'yxat |
| `.t:has(> :nth-child(4))` | Kamida to'rt bolasi bor |

Oxirgisi — **mazmun soniga** qarab joylashuv: uchta kartochka bir xil, to'rttadan ko'pi boshqacha.

Forma va filtr uchun JavaScript ko'pincha kerak emas:

```html run height=210
<style>
  .r:has(#onlayn:checked) li:not([data-tur="onlayn"]) { display: none; }
</style>
<div class="r">
  <label><input type="checkbox" id="onlayn"> Faqat onlayn</label>
  <ul>
    <li data-tur="onlayn">HTML, onlayn</li>
    <li data-tur="sinf">Robototexnika, sinfda</li>
    <li data-tur="onlayn">Python, onlayn</li>
  </ul>
</div>
```

`:has()` ning kuchi — ichidagi eng kuchli selektorniki. `body:has(#a)` id kuchini oladi.

## @layer — qatlamli kaskad

[Kaskad](/html-css/kaskad) mavzusida selektor kuchi poygasini ko'rdik. `@layer` bilan qoidalar **qatlamlarga** bo'linadi va qatlam tartibi selektor kuchidan **ustun**:

```html run height=90
<style>
  @layer asos, bloklar;

  @layer bloklar {
    .tugma { background: #16a34a; color: white; }
  }
  @layer asos {
    form #yubor.tugma { background: gray; }
  }
</style>
<form><button class="tugma" id="yubor">Yashil: qatlami yuqori</button></form>
```

`form #yubor.tugma` ancha kuchli selektor, lekin yutqazdi: `asos` qatlami `bloklar` dan pastda. Tartibni **birinchi qator** belgilaydi, bloklarning yozilish joyi emas.

Qoidalari:

- keyin e'lon qilingan qatlam ustun;
- **qatlamsiz** yozilgan qoida hamma qatlamdan ustun;
- `!important` da tartib **teskari**: pastki qatlamdagi `!important` yutadi.

Odatiy tuzilma:

```css
@layer reset, kutubxona, asos, bloklar, yordamchi;
@import url("vidjet.css") layer(kutubxona);

@layer reset { *, *::before, *::after { box-sizing: border-box; } }
@layer yordamchi { .yashirin { display: none; } }
```

Eng katta foydasi — tashqi kutubxona: uni past qatlamga joylasangiz, `#modal .btn.btn-primary` kabi kuchli selektorlarini bitta oddiy klass bilan yengasiz, `!important` siz. Tailwind ham xuddi shunday tuzilgan.

Ehtiyot bo'ling: loyihaga qatlamni **yarmigacha** kiritsangiz, qatlamsiz qolgan eski kod hammasini yengadi.

## Ichma-ich yozish

Sass'dagi qulaylik endi CSS'ning o'zida:

```html run height=130
<style>
  .karta {
    padding: 14px; border-radius: 10px; background: #e0f2fe;

    h3 { margin: 0; }
    &:hover { background: #bae6fd; }
    &.tanlangan { outline: 3px solid #0284c7; }
    @media (width >= 600px) { padding: 24px; }
  }
</style>
<div class="karta tanlangan"><h3>Patir</h3>Kunjutli</div>
```

- `&` — tashqi selektorning o'zi. `&:hover` — `.karta:hover`, `h3` — `.karta h3`.
- `&` siz va bo'sh joysiz `:hover` yozilsa, u `.karta :hover` (ichidagi har narsa) bo'lib qoladi. Farqi bor!
- Sass'dagi `&__nom` qo'shib yozish **ishlamaydi**: `&` matn emas, selektor.
- `@media` va `@container` ham ichida turishi mumkin: elementning hamma holati bir joyda.

Uch qavatdan chuqur tushmang: natijada baribir uzun, kuchli va HTML tuzilishiga bog'langan selektor hosil bo'ladi.

## @scope

Uslubni sahifaning bir bo'lagi bilan chegaralash:

```css
@scope (.maqola) to (.izohlar) {
  a { color: #b91c1c; }
}
```

«`.maqola` ichidagi havolalar, lekin `.izohlar` dan nariga emas.» U hammasidan yangisi (2025-yil oxirida hamma brauzerga yetdi), eski qurilmalar uchun zaxira o'ylang.

## Yangi imkoniyatni qanday qo'llash

1. [caniuse.com](https://caniuse.com) yoki MDN'da **Baseline** belgisiga qarang: «Widely available» — ikki yarim yildan beri hamma joyda.
2. Usiz ham sahifa **ishlashi** kerak, faqat soddaroq ko'rinsin.
3. Zaxira kerak bo'lsa — `@supports`:

```css
@supports not selector(:has(a)) {
  .karta .aksiya { outline: 2px solid #dc2626; }
}
```

Selektorlar ro'yxatida ehtiyot bo'ling: `.a:has(b), .c { … }` da brauzer `:has()` ni bilmasa, `.c` uchun ham **butun qoidani** tashlaydi. Alohida yozing.

## Xulosa

- `:has()` — ichidagi yoki keyingi elementga qarab tanlash.
- `@layer` tartibi selektor kuchidan ustun, qatlamsiz qoida hammasidan ustun.
- Ichma-ich yozishda `&` ni unutmang, uch qavatdan oshmang.
- Yangi imkoniyat — yaxshilash, uningsiz ham sahifa ishlasin.

--- task
HTML va `kutubxona` qatlamidagi qoidalar o'zgarmasin. `!important` va JavaScript ishlatmang:

1. Qatlamlar tartibini e'lon qiling: `kutubxona`, keyin `bizniki`. `bizniki` qatlamida `.btn` foni `green` bo'lsin (bitta klassli selektor bilan).
2. Ichida **belgilangan** katakcha bor `.band` foni `#dcfce7` bo'lsin.
3. `.narx` i yo'q `.karta` **xiralashsin**: `opacity: 0.5`.
--- page
height=270
--- starter
<style>
  @layer kutubxona {
    main #sotib.btn { background: gray; color: white; }
  }

  .btn { }
</style>

<main>
  <label class="band"><input type="checkbox" checked> Patir</label>
  <label class="band"><input type="checkbox"> Kulcha</label>
  <div class="karta">Somsa <span class="narx">8 000</span></div>
  <div class="karta">Norin</div>
  <button class="btn" id="sotib">Olish</button>
</main>
--- checks
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, ""), g = e => getComputedStyle(e);
const b = [...document.querySelectorAll(".band")], k = [...document.querySelectorAll(".karta")], t = document.querySelector("#sotib");
tekshir(b.length === 2 && k.length === 2 && t, "HTML o'zgarmasin");
tekshir(!/!\s*important/.test(css), "!important ishlatmang");
tekshir(!/<script/i.test(kod), "JavaScript kerak emas");
tekshir(/main\s+#sotib\.btn\s*\{\s*background:\s*gray/.test(css), "kutubxona qatlamidagi qoidani o'zgartirmang");
tekshir(/@layer\s+kutubxona\s*,\s*bizniki\s*;/.test(css), "Tartibni e'lon qiling: @layer kutubxona, bizniki;");
const q = [...document.styleSheets].flatMap(s => [...s.cssRules]).filter(r => r instanceof CSSLayerBlockRule && r.name === "bizniki").flatMap(r => [...r.cssRules]);
tekshir(q.some(r => r.selectorText === ".btn" && r.style.backgroundColor === "green"), "@layer bizniki ichida .btn { background: green } bo'lsin");
teng(g(t).backgroundColor, "rgb(0, 128, 0)", "Tugma foni");
const y = "rgb(220, 252, 231)", yoq = "rgba(0, 0, 0, 0)";
teng(b.map(e => g(e).backgroundColor), [y, yoq], ".band fonlari (belgilangan, belgilanmagan)");
b[1].querySelector("input").click();
const fon = g(b[1]).backgroundColor; b[1].querySelector("input").click();
teng(fon, y, "Ikkinchi katakcha belgilangandan keyingi fon");
teng(k.map(e => g(e).opacity), ["1", "0.5"], ".karta opacity (narxi bor, narxi yo'q)");
--- solution
<style>
  @layer kutubxona, bizniki;

  @layer kutubxona {
    main #sotib.btn { background: gray; color: white; }
  }
  @layer bizniki {
    .btn { background: green; }
  }

  .band:has(:checked) { background: #dcfce7; }
  .karta:not(:has(.narx)) { opacity: 0.5; }
</style>

<main>
  <label class="band"><input type="checkbox" checked> Patir</label>
  <label class="band"><input type="checkbox"> Kulcha</label>
  <div class="karta">Somsa <span class="narx">8 000</span></div>
  <div class="karta">Norin</div>
  <button class="btn" id="sotib">Olish</button>
</main>
--- hints
- Birinchi qator: @layer kutubxona, bizniki;
- Otani tanlash: .band:has(:checked).
- Yo'qligini tekshirish: :not(:has(.narx)).
