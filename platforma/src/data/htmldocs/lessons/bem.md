Kichik sahifada `.karta h3` yozish qulay. Yuzta sahifali loyihada esa shu qator boshqa birovning sarlavhasini ham bo'yab yuboradi, uni o'chirishga esa hech kim jur'at qilolmaydi: qayerda ishlatilgani noma'lum. CSS'ning qiyin joyi xossalar emas, **tartib**. BEM — eng keng tarqalgan nomlash kelishuvi.

## Muammo: CSS hammaga tegadi

CSS'da «shu fayl uchun» degan chegara yo'q. Har qoida butun sahifaga ta'sir qiladi:

```html run height=170
<style>
  .karta h3 { color: #b91c1c; }
  .karta .nom { font-weight: normal; }
</style>
<div class="karta">
  <h3>Patir</h3>
  <div class="sharhlar">
    <h3>Sharhlar</h3>
    <p class="nom">Aziza</p>
  </div>
</div>
```

`.sharhlar` boshqa dasturchi yozgan alohida qism. Lekin kartochka ichiga qo'yilishi bilan sarlavhasi qizarib ketdi. Uni tuzatish uchun u kuchliroq selektor yozadi, keyin siz undan kuchlirog'ini... Oxiri `!important` bilan tugaydi.

## Blok, element, modifikator

**BEM** (*Block, Element, Modifier*) har klass nomida uning **kimga tegishli** ekanini yozadi:

| Qism | Yozilishi | Ma'nosi |
| --- | --- | --- |
| Blok | `karta` | Mustaqil qism, boshqa joyga ko'chirsa bo'ladi |
| Element | `karta__nom` | Blokning bo'lagi, undan tashqarida ma'nosi yo'q |
| Modifikator | `karta--aksiya` | Blokning boshqacha turi yoki holati |
| Element modifikatori | `karta__tugma--katta` | Bo'lakning boshqacha turi |

Element ikki pastki chiziq, modifikator ikki chiziqcha bilan ajraladi.

```html run height=230
<style>
  .karta { max-width: 260px; padding: 14px; margin-bottom: 10px; border: 2px solid #cbd5e1; border-radius: 10px; }
  .karta__nom { margin: 0 0 6px; }
  .karta__narx { font-weight: bold; }
  .karta--aksiya { border-color: #dc2626; }
  .karta__narx--eski { font-weight: normal; text-decoration: line-through; }
</style>
<article class="karta">
  <h3 class="karta__nom">Kulcha</h3>
  <span class="karta__narx">4 000</span>
</article>
<article class="karta karta--aksiya">
  <h3 class="karta__nom">Patir</h3>
  <span class="karta__narx karta__narx--eski">9 000</span> <span class="karta__narx">7 000</span>
</article>
```

Nima yutdik:

- har selektor **bitta klass**: kuchi bir xil, poyga yo'q;
- `h3` ni `h2` ga almashtirsangiz, CSS o'zgarmaydi;
- `karta__narx` ni qidirib, u ishlatilgan hamma joyni topasiz. Topilmasa — bemalol o'chirasiz.

## Qoidalar

**Modifikator yolg'iz yozilmaydi.** `class="karta--aksiya"` da asosiy uslub yo'q. Har doim `class="karta karta--aksiya"`.

**Element ichida element bo'lmaydi.** `karta__matn__nom` emas, `karta__nom`. Nom HTML tuzilishini emas, **egasini** bildiradi: ichkarida nechta `<div>` bo'lishining ahamiyati yo'q.

**Blok o'zining tashqi joyini bilmaydi.** `.karta { margin-left: 40px }` yozilsa, uni boshqa joyga qo'yib bo'lmaydi. Oraliqni ota beradi: `gap` yoki otaning elementi.

```html
<div class="katalog">
  <article class="katalog__band karta">…</article>
</div>
```

Bitta elementda ikki rol: `karta` — o'zi nima, `katalog__band` — bu yerda qayerda turadi. Buni *mix* deyishadi.

**Nom ko'rinishni emas, vazifani aytadi.** `tugma--qizil` ertaga yashil bo'lsa, nom yolg'on gapiradi. `tugma--xavfli` esa rang o'zgarganda ham to'g'ri qoladi.

## Holat: klassmi, atributmi

Ochiq, tanlangan, o'chiq kabi holatlar ko'pincha HTML'ning o'zida bor. Ularni takrorlamang:

```css
.menyu__havola[aria-current="page"] { font-weight: bold; }
.tugma:disabled { opacity: 0.5; }
.savol__tugma[aria-expanded="true"] .savol__belgi { rotate: 180deg; }
```

Shunda ko'rinish bilan ekran o'quvchi eshitadigan holat hech qachon bir-biridan ajralmaydi.

## Fayllarni tartiblash

```text
css/
  asos.css        o'zgaruvchilar, reset, body, havolalar
  tuzilma.css     sahifa skeleti, idish
  bloklar/
    karta.css
    menyu.css
    tugma.css
  yordamchi.css   .yashirin va shunga o'xshash bitta vazifali klasslar
```

Har blok — bitta fayl. Tartibni [`@layer`](/html-css/has-layer) bilan mustahkamlash mumkin. Bitta sahifali saytda buning hammasi ortiqcha: bitta fayl, ichida izohlar bilan ajratilgan bo'limlar yetadi.

## BEM shartmi

Yo'q. React va Vue'da **CSS modullari** klass nomini o'zi noyob qiladi, Tailwind'da nom umuman o'ylanmaydi. Lekin deyarli har bir eski loyihada, WordPress mavzularida va dizayn tizimlarida BEM yoki uning ukasi bor. Muhimi — kelishuvning **bittaligi**: loyihada boshqa uslub qabul qilingan bo'lsa, o'shani davom ettiring.

## Xulosa

- `blok__element--modifikator`: nom kimga tegishli ekanini aytadi.
- Har qoida bitta klass, teg va `id` bo'yicha tanlanmaydi.
- Modifikator asosiy klass bilan birga, blok tashqi oraliqni bilmaydi.
- Holat uchun avval atributga qarang: `aria-current`, `disabled`.

--- task
Kartochkani BEM'ga o'tkazing. Ko'rinishi **o'zgarmasin**, matn va teglar qolsin.

1. Blok: `karta`. Elementlari: `karta__nom` (`h3`), `karta__narx` (`span`), `karta__tugma` (`a`).
2. Aksiyadagi kartochka: `karta karta--aksiya`.
3. CSS'da har selektor bitta klassdan iborat bo'lsin (oxirida `:hover` bo'lishi mumkin). Teg, `id` va `!important` qolmasin.
--- page
height=270
--- starter
<style>
  div#mahsulot, .box { border: 2px solid #94a3b8; padding: 12px; margin-bottom: 10px; }
  .box h3 { margin: 0; color: #1e3a8a; }
  div .box span, #mahsulot span { font-weight: bold; }
  #mahsulot { border-color: #dc2626 !important; }
  .box a { background: #2563eb; color: white; padding: 4px 10px; }
  .box a:hover { background: #1e3a8a; }
</style>

<div class="box"><h3>Kulcha</h3><span>4 000</span> <a href="/kulcha">Olish</a></div>
<div class="box" id="mahsulot"><h3>Patir</h3><span>7 000</span> <a href="/patir">Olish</a></div>
--- checks
const k = [...document.querySelectorAll(".karta")], g = e => getComputedStyle(e);
teng(k.length, 2, "karta klassli bloklar soni");
for (const [t, n] of [["h3", "karta__nom"], ["span", "karta__narx"], ["a", "karta__tugma"]]) tekshir(k.every(e => e.querySelector(t)?.classList.contains(n)), `Har kartochkada ${t} ga ${n} klassi bering`);
teng(k.map(e => e.classList.contains("karta--aksiya")), [false, true], "karta--aksiya faqat ikkinchi kartochkada");
teng(document.querySelectorAll("[id], .box").length, 0, "id va eski box klassi qolgan elementlar");
const sel = [...document.styleSheets].flatMap(s => [...s.cssRules]).flatMap(r => (r.selectorText || "").split(",").map(x => x.trim())).filter(x => /karta|box|mahsulot|h3|span|div|\ba\b/.test(x));
const xato = sel.filter(x => !/^\.karta(__[a-z]+)?(--[a-z]+)?(:[a-z-]+)?$/.test(x));
teng(xato, [], "Bitta BEM klassidan iborat bo'lmagan selektorlar");
tekshir(!/!\s*important/.test(kod), "!important kerak emas");
teng(k.map(e => g(e).borderTopColor), ["rgb(148, 163, 184)", "rgb(220, 38, 38)"], "Chegara ranglari");
teng(k.map(e => [g(e).paddingTop, g(e.querySelector("h3")).color, g(e.querySelector("h3")).marginTop, +g(e.querySelector("span")).fontWeight, g(e.querySelector("a")).backgroundColor].join(" ")), Array(2).fill("12px rgb(30, 58, 138) 0px 700 rgb(37, 99, 235)"), "Ko'rinish o'zgarmasin (padding, h3 rangi va margin, narx qalinligi, tugma foni)");
tekshir(sel.includes(".karta__tugma:hover"), "Tugmaning :hover qoidasi qolsin");
--- solution
<style>
  .karta { border: 2px solid #94a3b8; padding: 12px; margin-bottom: 10px; }
  .karta--aksiya { border-color: #dc2626; }
  .karta__nom { margin: 0; color: #1e3a8a; }
  .karta__narx { font-weight: bold; }
  .karta__tugma { background: #2563eb; color: white; padding: 4px 10px; }
  .karta__tugma:hover { background: #1e3a8a; }
</style>

<div class="karta"><h3 class="karta__nom">Kulcha</h3><span class="karta__narx">4 000</span> <a class="karta__tugma" href="/kulcha">Olish</a></div>
<div class="karta karta--aksiya"><h3 class="karta__nom">Patir</h3><span class="karta__narx">7 000</span> <a class="karta__tugma" href="/patir">Olish</a></div>
--- hints
- Modifikator asosiy klassdan keyin yozilsa, kuchi teng bo'lsa ham yutadi: !important kerak emas.
- Har teg selektori o'rniga elementga klass bering.
- class="karta karta--aksiya": ikkalasi birga.
