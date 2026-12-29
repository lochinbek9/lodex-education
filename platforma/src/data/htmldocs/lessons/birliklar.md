`16px`, `1rem`, `1.5em`, `50%`, `80vw`, `60ch`. Hammasi uzunlik, lekin har biri boshqa narsaga tayanadi. To'g'ri birlik tanlansa, sahifa foydalanuvchi shriftni kattalashtirganda ham, telefon yon tomonga burilganda ham o'zi moslashadi.

## px

CSS pikseli — ekrandagi haqiqiy nuqta emas, taxminan 1/96 dyuymga teng shartli o'lchov. Zich ekranda bitta CSS pikselga bir necha nuqta to'g'ri keladi.

Qachon yaxshi: ingichka chiziq (`1px`), soya, burchak yumaloqligi, ya'ni matn o'lchamiga **bog'liq bo'lmagan** mayda narsalar.

## rem: sahifa asosidan

`1rem` — `<html>` elementining shrift o'lchami. Sukut bo'yicha 16 piksel, lekin foydalanuvchi buni **brauzer sozlamasida** o'zgartirishi mumkin. Ko'zi zaif odam 24 qo'ysa:

- `font-size: 1rem` — 24 piksel bo'ladi;
- `font-size: 16px` — 16 ligicha qoladi, sozlama e'tiborsiz qoldiriladi.

Shuning uchun **matn o'lchami — `rem` da**. Hisob oson: `1.5rem` = 24, `0.875rem` = 14, `2rem` = 32.

Ba'zi loyihalarda hisobni osonlashtirish uchun `html { font-size: 62.5%; }` yoziladi (1rem = 10px). Foizda bo'lsa foydalanuvchi sozlamasi saqlanadi, lekin tashqi vidjetlar kichrayib qoladi, `html { font-size: 10px; }` esa sozlamani butunlay o'ldiradi.

## em: o'z shriftidan

`1em` — **shu elementning** shrift o'lchami. Elementga bog'liq oraliqlar uchun qulay:

```html run height=130
<style>
  .t { font-size: 1rem; padding: 0.5em 1em; border-radius: 0.4em; border: 0; background: #2563eb; color: white; }
  .katta { font-size: 1.75rem; }
</style>
<button class="t">Oddiy</button>
<button class="t katta">Katta</button>
```

Ikkinchisida faqat shrift o'zgardi, oraliq va burchak o'zi mos keldi.

**Tuzoq:** `font-size` ning o'zida `em` **otaning** shriftiga nisbatan hisoblanadi va ichma-ich ko'payib boradi:

```html run height=170
<style>
  .em li { font-size: 1.25em; }
</style>
<ul class="em"><li>Birinchi daraja
  <ul><li>Ikkinchi daraja
    <ul><li>Uchinchi daraja</li></ul></li></ul></li></ul>
<script>
  console.log([...document.querySelectorAll("li")].map(l => getComputedStyle(l).fontSize).join(" ")); // 20px 25px 31.25px
</script>
```

`rem` da bunday bo'lmaydi. Qoida: **shrift — `rem`, shriftga bog'liq oraliq — `em`**.

## Foiz: nimaning foizi?

Bu xossaga bog'liq:

| Xossa | 100% nima |
| --- | --- |
| `width` | Otaning ichki kengligi |
| `height` | Otaning balandligi, agar u **aniq berilgan** bo'lsa |
| `padding`, `margin` (yuqori va pastki ham!) | Otaning **kengligi** |
| `font-size` | Otaning shrifti |
| `line-height` | O'z shrifti |

`height: 100%` ishlamayotganining sababi jadvalning ikkinchi qatorida: otaning balandligi mazmuniga qarab chiqadi, ya'ni oldindan noma'lum.

## Ekranga nisbatan

| Birlik | Ma'nosi |
| --- | --- |
| `1vw` | Ekran kengligining 1% i |
| `1vh` | Ekran balandligining 1% i |
| `1dvh` | **Hozirgi** balandlikning 1% i, telefondagi manzil satri hisobga olinadi |
| `1svh`, `1lvh` | Eng kichik va eng katta holat |

Telefonda manzil satri paydo bo'lib yo'qoladi. `100vh` — satrsiz, katta holat, shuning uchun pastdagi tugma ekrandan chiqib ketadi. To'liq ekranli bo'lim uchun `min-height: 100dvh` yozing.

`100vw` esa yonidagi aylantirish chizig'ini ham o'z ichiga oladi va kompyuterda sahifani bir necha piksel yonga surib yuboradi. Butun kenglik kerak bo'lsa — `100%`, yoki blok elementga umuman hech narsa yozmang.

Shriftni faqat `vw` da bermang: telefonda mayda, monitorda ulkan bo'ladi va foydalanuvchi uni kattalashtira olmaydi.

## ch: matn kengligi

`1ch` — shu shriftdagi `0` belgisining eni. O'qish uchun qulay qator 45–75 belgi:

```html run height=190
<style>
  .qulay { max-width: 45ch; background: #ecfeff; }
</style>
<p>Bu paragraf oynaning butun eniga yoyiladi. Keng monitorda ko'z qator oxiridan keyingi qator boshiga qaytayotib adashadi, shuning uchun uzun matn charchatadi.</p>
<p class="qulay">Bu paragraf esa 45 belgidan oshmaydi. Shrift kattalashsa, kengligi ham o'zi kattalashadi.</p>
```

## calc(): birliklarni aralashtirish

```html run height=110
<style>
  .asosiy { width: calc(100% - 120px); background: #bfdbfe; padding: 8px 0; }
</style>
<div class="asosiy">Butun kenglik, minus 120 piksel</div>
```

- `+` va `-` atrofida **bo'sh joy shart**: `calc(100% -120px)` xato.
- Ko'paytirishda bitta tomoni birliksiz son: `calc(1rem * 1.5)`.
- Yonida yana uchtasi bor: `min()`, `max()` va `clamp()`. Masalan, `width: min(100%, 600px)` — «600 gacha, lekin sig'masa torroq».

## Birliksiz sonlar

`line-height: 1.5`, `opacity: 0.8`, `z-index: 10`, `font-weight: 700` — bularda birlik yo'q. Nol ham birliksiz yoziladi: `margin: 0`.

## Qaysi birini tanlash

| Nima | Birlik |
| --- | --- |
| Matn o'lchami | `rem` |
| Tugma ichki oralig'i | `em` |
| Bo'limlar orasi | `rem` |
| Ustun kengligi | `%`, `max-width` bilan |
| Matn ustuni | `ch` |
| To'liq ekran | `dvh` |
| Chegara, soya | `px` |

Tekshirish: brauzer sozlamasida shriftni kattalashtiring va saytga qarang. Matn o'smasa, joyida `px` qolgan.

## Xulosa

- Shrift — `rem`, unga bog'liq oraliq — `em`.
- `%` nimaning foizi ekani xossaga bog'liq, `height: 100%` uchun otaning balandligi kerak.
- `100dvh` telefonda `100vh` dan to'g'ri, `100vw` o'rniga `100%`.
- `calc()` da `+` va `-` atrofida bo'sh joy.

--- task
Maqola uslubidagi birliklarni almashtiring. 1rem = 16px deb hisoblang, ko'rinish deyarli o'zgarmasin:

1. `h2` — `28px` o'rniga `rem` da, `p` — `18px` o'rniga `rem` da.
2. Maqola kengligi `60ch` dan oshmasin (`max-width`), aniq `width` yozilmasin.
3. Tugma ichki oralig'i `em` da: yuqori-past `0.5em`, yonlari `1em`. Shrifti `1.25rem`.
4. Yon ustun: butun kenglikdan `200px` kam (`calc`).
--- page
height=330
--- starter
<style>
  article { width: 700px; }
  h2 { font-size: 28px; }
  p { font-size: 18px; }
  .t { font-size: 20px; padding: 10px 20px; }
  .yon { background: #e2e8f0; width: 400px; }
</style>

<article>
  <h2>Tuproq tanlash</h2>
  <p>Lola yengil, suvni yaxshi o'tkazadigan tuproqni yoqtiradi. Og'ir loyga qum qo'shing.</p>
  <button class="t">Davomi</button>
</article>
<div class="yon">Yon ustun</div>
--- checks
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, "");
const q = s => { const r = [...document.styleSheets].flatMap(x => [...x.cssRules]).filter(r => r.selectorText === s).at(-1); tekshir(r, `${s} { ... } qoidasi qolsin`); return r.style; };
teng(q("h2").fontSize, "1.75rem", "h2 font-size (28 / 16)");
teng(q("p").fontSize, "1.125rem", "p font-size (18 / 16)");
teng(q("article").maxWidth, "60ch", "article max-width");
tekshir(!q("article").width, "article da aniq width kerak emas: tor ekranda sig'maydi");
teng(q(".t").fontSize, "1.25rem", ".t font-size");
teng([q(".t").paddingTop, q(".t").paddingRight, q(".t").paddingBottom, q(".t").paddingLeft], ["0.5em", "1em", "0.5em", "1em"], ".t padding");
const y = document.querySelector(".yon");
tekshir(y, ".yon elementi qolsin");
tekshir(/calc\(/.test(css), ".yon kengligi uchun calc() ishlating. + va - atrofida bo'sh joy bormi?");
teng(Math.round(y.parentElement.clientWidth - y.offsetWidth), 200, ".yon butun kenglikdan necha piksel kam");
--- solution
<style>
  article { max-width: 60ch; }
  h2 { font-size: 1.75rem; }
  p { font-size: 1.125rem; }
  .t { font-size: 1.25rem; padding: 0.5em 1em; }
  .yon { background: #e2e8f0; width: calc(100% - 200px); }
</style>

<article>
  <h2>Tuproq tanlash</h2>
  <p>Lola yengil, suvni yaxshi o'tkazadigan tuproqni yoqtiradi. Og'ir loyga qum qo'shing.</p>
  <button class="t">Davomi</button>
</article>
<div class="yon">Yon ustun</div>
--- hints
- Pikselni 16 ga bo'ling: 28 / 16 = 1.75.
- max-width kerak, width ni butunlay olib tashlang.
- calc(100% - 200px): minusning ikki tomonida bo'sh joy bo'lsin.
