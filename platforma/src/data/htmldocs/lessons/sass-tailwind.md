Ish e'lonlarida «Sass» va «Tailwind» so'zlari ko'p uchraydi. Ikkalasi ham brauzer uchun **oddiy CSS** chiqaradi, lekin yondashuvi qarama-qarshi: Sass CSS yozishni qulaylashtiradi, Tailwind esa CSS fayl yozishdan qutqaradi. CSS'ni bilmasdan turib ikkalasi ham yordam bermaydi: xato chiqqanda baribir natijadagi CSS'ni o'qiysiz.

## Sass nima qiladi

**Sass** — *preprotsessor*: `.scss` faylni kompyuteringizda `.css` ga aylantiradi. Brauzer `.scss` ni tushunmaydi.

```bash
npm install -D sass
npx sass --watch src/uslub.scss css/uslub.css
```

Endi `src/uslub.scss` saqlanishi bilan `css/uslub.css` qayta yoziladi. HTML'ga **ikkinchisi** ulanadi.

```text
// src/uslub.scss
@use "ranglar";

$oraliq: 16px;

@mixin telefon-emas {
  @media (min-width: 640px) { @content; }
}

.karta {
  padding: $oraliq;
  color: ranglar.$matn;

  &__nom { font-weight: bold; }
  &--aksiya { border-color: red; }
  &:hover { background: #f1f5f9; }

  @include telefon-emas { padding: $oraliq * 2; }
}
```

Chiqadigan CSS:

```css
.karta { padding: 16px; color: #0f172a; }
.karta__nom { font-weight: bold; }
.karta--aksiya { border-color: red; }
.karta:hover { background: #f1f5f9; }
@media (min-width: 640px) {
  .karta { padding: 32px; }
}
```

| Sass | Vazifasi |
| --- | --- |
| `$nom` | O'zgaruvchi. Yig'ish paytida qiymatga almashadi va **yo'qoladi** |
| `&` | Tashqi selektor matni: `&__nom` → `.karta__nom` |
| `@mixin`, `@include` | Qayta ishlatiladigan qoidalar bo'lagi |
| `@use` | Boshqa faylni ulash, nomi bilan: `ranglar.$matn` |
| `@each`, `@for`, `@if` | Ko'p o'xshash qoida yaratish |

Eski loyihalarda `@import` uchraydi. U eskirgan deb e'lon qilingan, yangi kodda `@use` yoziladi.

## Sass hali kerakmi

CSS o'zi ko'p narsani o'rgandi:

| Ehtiyoj | Bugungi CSS | Sass'ning ustunligi |
| --- | --- | --- |
| O'zgaruvchi | `--nom`, brauzerda ham o'zgaradi | `@media` shartida ishlaydi |
| Ichma-ich yozish | Bor | `&__nom` bilan nom yasash |
| Rang hisobi | `color-mix()` | Eski brauzerga tayyor qiymat |
| Bo'laklarga ajratish | `@import` (sekin) | Bitta faylga yig'adi |
| Sikl | Yo'q | Bor |

Kichik yangi loyihada Sass'siz ham bemalol yashasa bo'ladi. Mavjud loyihalarda esa u juda ko'p, shuning uchun o'qiy olishingiz shart.

## Tailwind nima qiladi

**Tailwind** — tayyor mayda klasslar to'plami. Har klass bitta ish qiladi va ularni HTML'ning o'zida yig'asiz:

```html
<button class="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
  Saqlash
</button>
```

| Klass | CSS |
| --- | --- |
| `px-4` | `padding-inline: 1rem` (birlik 0,25rem, demak 4 × 0,25) |
| `rounded-lg` | `border-radius: 0.5rem` |
| `bg-blue-600` | Palitradan ko'k rang, 50–950 to'qligi |
| `hover:bg-blue-700` | Faqat `:hover` da |
| `md:flex-row` | 48rem (768px) va undan **keng** ekranda |
| `dark:bg-slate-900` | Tungi rejimda |
| `w-[372px]` | Aniq o'zboshimcha qiymat |

Old qo'shimchasiz klass — hamma ekran uchun, `md:` — kengroq uchun. Ya'ni Tailwind o'zi [mobile-first](/html-css/mobile-first).

O'rnatish (4-versiya):

```bash
npm install tailwindcss @tailwindcss/cli
npx @tailwindcss/cli -i src/uslub.css -o css/uslub.css --watch
```

`src/uslub.css` ichida bitta qator yetadi: `@import "tailwindcss";`. Dizayn qiymatlari shu yerda, `@theme { --color-asosiy: #1d4ed8; }` ko'rinishida beriladi va `bg-asosiy` klassi paydo bo'ladi.

## Tailwind ichkarida qanday ishlaydi

U fayllaringizni **matn** sifatida o'qiydi, topgan klasslari uchungina CSS yozadi. Shu sababli natija kichik chiqadi. Oqibati ham shundan:

```js
const klass = "bg-" + rang + "-600";
```

`bg-red-600` degan so'z faylda **yo'q**, demak CSS'i ham yaratilmaydi. To'liq nomlar yozilishi kerak: `{ xato: "bg-red-600", yaxshi: "bg-green-600" }[holat]`.

Klass nomidagi ikki nuqta CSS'da maxsus belgi, u teskari chiziq bilan yoziladi. Tailwind yaratadigan qoida mana bunday:

```html run height=110
<style>
  .p-4 { padding: 1rem; }
  .bg-blue { background: #2563eb; }
  .text-white { color: white; }
  .hover\:bg-dark:hover { background: #1e3a8a; }
</style>
<button class="p-4 bg-blue text-white hover:bg-dark">Ustiga keling</button>
```

## Foyda va narx

**Yaxshi tomoni:** nom o'ylash kerak emas, HTML'ni o'chirsangiz uslubi ham ketadi, hamma bir xil o'lchamlardan foydalanadi, CSS fayl loyiha bilan birga o'smaydi.

**Narxi:** HTML uzun va o'qilishi og'irroq, takrorlash ko'p. Shuning uchun u **komponentli** loyihada (React, Vue) yaxshi: tugma bir marta yoziladi va `<Tugma>` bo'lib ishlatiladi. Oddiy yigirma HTML sahifada bir xil klasslar yigirma marta ko'chiriladi, u yerda BEM qulayroq.

`@apply` bilan klasslarni qayta CSS'ga yig'ish mumkin, lekin buni ko'p qilsangiz, Tailwind'ning ma'nosi yo'qoladi.

## Tanlash

| Holat | Tanlov |
| --- | --- |
| O'rganyapsiz, bir necha sahifa | Oddiy CSS |
| React, Vue va tez o'sadigan loyiha | Tailwind yoki CSS modullari |
| WordPress, eski katta loyiha | Sass, ko'pincha BEM bilan |
| Tayyor loyihaga qo'shildingiz | U yerda nima bo'lsa, o'sha |

## Xulosa

- Ikkalasi ham oddiy CSS chiqaradi, brauzerga shu yetib boradi.
- Sass o'zgaruvchisi yig'ishda yo'qoladi, CSS o'zgaruvchisi brauzerda yashaydi.
- Tailwind'da `md:` — «shu endan keng», klass nomi kodda to'liq yozilgan bo'lsin.
- Asbobni loyiha tanlaydi, CSS bilimi esa hammasida bir xil kerak.

--- task
Siz — preprotsessor. Shu Sass kodi chiqaradigan **oddiy CSS** ni yozing:

```text
$urgu: #1d4ed8;
$o: 8px;

.tugma {
  padding: $o ($o * 2);
  background: $urgu;
  color: white;

  &--chiziqli { background: white; color: $urgu; }
  &__belgi { margin-right: $o; }

  @media (min-width: 640px) { padding: $o * 2; }
}
```

Natijada `$`, `&` va ichma-ich yozilgan qoida bo'lmasin. HTML o'zgarmasin.
--- page
height=180 en
--- starter
<style>
  .tugma {
    padding: $o ($o * 2);
    background: $urgu;
    color: white;

    &__belgi { margin-right: $o; }
  }
</style>

<button class="tugma"><span class="tugma__belgi">+</span>Qo'shish</button>
<button class="tugma tugma--chiziqli">Bekor qilish</button>
--- checks
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, ""), b = [...document.querySelectorAll(".tugma")], s = document.querySelector(".tugma__belgi"), g = e => getComputedStyle(e);
tekshir(b.length === 2 && s, "HTML o'zgarmasin");
tekshir(!/[$&]|@(mixin|include|use)/.test(css), "Natijada $, & va boshqa Sass belgilari qolmasin");
const qoidalar = [...document.styleSheets].flatMap(x => [...x.cssRules]);
tekshir(!qoidalar.some(r => r instanceof CSSStyleRule && r.cssRules.length), "Ichma-ich qoida bo'lmasin, har selektorni alohida yozing");
await oyna({ en: 400 });
teng([g(b[0]).padding, g(b[0]).backgroundColor, g(b[0]).color], ["8px 16px", "rgb(29, 78, 216)", "rgb(255, 255, 255)"], ".tugma: padding, fon, rang (400px)");
teng([g(b[1]).padding, g(b[1]).backgroundColor, g(b[1]).color], ["8px 16px", "rgb(255, 255, 255)", "rgb(29, 78, 216)"], ".tugma--chiziqli: padding, fon, rang");
teng(g(s).marginRight, "8px", ".tugma__belgi margin-right");
await oyna({ en: 800 });
teng(b.map(e => g(e).padding), ["16px", "16px"], "800px oynada padding");
await oyna();
--- solution
<style>
  .tugma { padding: 8px 16px; background: #1d4ed8; color: white; }
  .tugma--chiziqli { background: white; color: #1d4ed8; }
  .tugma__belgi { margin-right: 8px; }

  @media (min-width: 640px) {
    .tugma { padding: 16px; }
  }
</style>

<button class="tugma"><span class="tugma__belgi">+</span>Qo'shish</button>
<button class="tugma tugma--chiziqli">Bekor qilish</button>
--- hints
- O'zgaruvchi o'rniga qiymatini qo'ying: $o * 2 — 16px.
- &--chiziqli matn sifatida qo'shiladi: .tugma--chiziqli.
- Ichkaridagi @media tashqariga chiqadi, ichiga .tugma yoziladi.

--- task
Endi siz — Tailwind. HTML'dagi har klass uchun qoida yozing, HTML o'zgarmasin:

| Klass | Vazifasi |
| --- | --- |
| `flex` | `display: flex` |
| `flex-col` | Ustun yo'nalishi |
| `gap-3` | Oraliq (birlik `0.25rem`) |
| `p-5` | Ichki oraliq |
| `md:flex-row` | `48rem` dan boshlab qator |
| `hover:underline` | Ustiga kelganda tagiga chizish |
--- page
height=200 en
--- starter
<style>
  .flex { display: flex; }
</style>

<div class="flex flex-col gap-3 p-5 md:flex-row">
  <a class="hover:underline" href="/a">Kurslar</a>
  <a class="hover:underline" href="/b">Narxlar</a>
</div>
--- checks
const d = document.querySelector(".flex"), a = [...document.querySelectorAll("a")], g = e => getComputedStyle(e);
tekshir(d && a.length === 2 && d.className === "flex flex-col gap-3 p-5 md:flex-row", "HTML o'zgarmasin");
const yig = r => [...r].flatMap(x => (x.selectorText ? [x] : x.cssRules ? yig(x.cssRules) : []));
const sel = [...document.styleSheets].flatMap(s => yig(s.cssRules)).map(r => r.selectorText);
await oyna({ en: 500 });
teng([g(d).display, g(d).flexDirection, g(d).rowGap, g(d).paddingTop], ["flex", "column", "12px", "20px"], "500px oynada: display, yo'nalish, gap, padding");
await oyna({ en: 767 });
teng(g(d).flexDirection, "column", "767px oynada yo'nalish");
await oyna({ en: 768 });
teng(g(d).flexDirection, "row", "768px oynada yo'nalish");
await oyna();
tekshir(sel.includes(".md\\:flex-row"), "Selektor .md\\:flex-row bo'lsin: ikki nuqta oldiga teskari chiziq");
tekshir(sel.includes(".hover\\:underline:hover"), "Selektor .hover\\:underline:hover bo'lsin");
const h = [...document.styleSheets].flatMap(s => yig(s.cssRules)).find(r => r.selectorText === ".hover\\:underline:hover");
tekshir(/underline/.test(h.style.textDecoration + h.style.textDecorationLine), "hover:underline tagiga chizsin: text-decoration: underline");
--- solution
<style>
  .flex { display: flex; }
  .flex-col { flex-direction: column; }
  .gap-3 { gap: 0.75rem; }
  .p-5 { padding: 1.25rem; }
  .hover\:underline:hover { text-decoration: underline; }

  @media (min-width: 48rem) {
    .md\:flex-row { flex-direction: row; }
  }
</style>

<div class="flex flex-col gap-3 p-5 md:flex-row">
  <a class="hover:underline" href="/a">Kurslar</a>
  <a class="hover:underline" href="/b">Narxlar</a>
</div>
--- hints
- gap-3 — 3 × 0.25rem.
- Klass nomidagi ikki nuqta: .md\:flex-row.
- hover: klassi — .hover\:underline:hover, birinchi ikki nuqta nomda, ikkinchisi psevdoklass.
