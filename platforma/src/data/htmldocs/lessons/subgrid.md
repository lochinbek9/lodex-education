Uchta kartochka yonma-yon. Birida sarlavha bir qator, boshqasida ikki qator, natijada narxlar va tavsiflar har xil balandlikda «sakrab» turibdi. Kartochkalar to'rda, lekin ularning **ichi** bir-birini ko'rmaydi. **Subgrid** ichki qismlarni ham tashqi to'rga ulaydi.

## Muammo

```html run height=290
<style>
  .t { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .k { border: 1px solid #cbd5e1; padding: 10px; }
  .k h3 { margin: 0; background: #fde68a; font-size: 18px; }
  .k p { margin: 6px 0; background: #dbeafe; }
</style>
<div class="t">
  <article class="k"><h3>HTML</h3><p>Sahifa tuzilishi</p><b>20 dars</b></article>
  <article class="k"><h3>CSS va moslashuvchan dizayn asoslari</h3><p>Ko'rinish</p><b>40 dars</b></article>
  <article class="k"><h3>Git</h3><p>Kod tarixi, shoxlar, birgalikda ishlash va xatoni qaytarish</p><b>12 dars</b></article>
</div>
```

Ko'k qatorlar uch xil balandlikdan boshlanadi. Grid faqat **bevosita** bolalarni ko'radi, sarlavha esa nevara.

## Yechim

```html run height=290
<style>
  .t { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .k { grid-row: span 3; display: grid; grid-template-rows: subgrid; row-gap: 6px; border: 1px solid #cbd5e1; padding: 10px; }
  .k h3 { margin: 0; background: #fde68a; font-size: 18px; }
  .k p { margin: 0; background: #dbeafe; }
</style>
<div class="t">
  <article class="k"><h3>HTML</h3><p>Sahifa tuzilishi</p><b>20 dars</b></article>
  <article class="k"><h3>CSS va moslashuvchan dizayn asoslari</h3><p>Ko'rinish</p><b>40 dars</b></article>
  <article class="k"><h3>Git</h3><p>Kod tarixi, shoxlar, birgalikda ishlash va xatoni qaytarish</p><b>12 dars</b></article>
</div>
```

Uch qadam, **uchalasi** ham shart:

1. Kartochka tashqi to'rda uch qatorni egallaydi: `grid-row: span 3`. Son — ichidagi qismlar soni.
2. Kartochkaning o'zi ham to'r: `display: grid`.
3. Qatorlarini o'zi yaratmaydi, otasinikini oladi: `grid-template-rows: subgrid`.

Endi birinchi kartochkaning sarlavhasi balandligini **ikkinchisining** sarlavhasi belgilaydi: ular bitta qatorda.

## span unutilsa

`grid-row: span 3` bo'lmasa, kartochka tashqarida **bitta** qator oladi, `subgrid` ham bitta qatorli bo'ladi va hamma qism shu qatorga ustma-ust tushib qoladi. Mazmun bir joyga yig'ilib qolganini ko'rsangiz, birinchi shuni tekshiring.

Teskarisi ham bor: `span 4` yozib, ichida uchta element bo'lsa, to'rtinchi bo'sh qator va ortiqcha `gap` qoladi. Qismlar soni **har kartochkada bir xil** bo'lishi kerak. Biror qism ixtiyoriy bo'lsa, bo'sh element qoldiring yoki qolganlariga `grid-row` ni aniq yozing.

## Oraliq

Subgrid otasining `gap` ini meros oladi, lekin o'zinikini berishi mumkin. Yuqoridagi misolda kartochkalar orasi 12, ichidagi qismlar orasi 6 piksel. Shu farq kerak: aks holda kartochka ichi sochilib ketadi.

Kartochkaning `padding` va `border` i hisobga olinadi: birinchi va oxirgi qator o'shancha kattalashadi, chiziqlar esa tekis qoladi.

## Ustunlar bo'yicha

`subgrid` ustunlarga ham ishlaydi. Har biri alohida ramkali qatorlardan iborat ro'yxatda ustunlar bir chiziqda turadi:

```html run height=210
<style>
  .r { display: grid; grid-template-columns: max-content 1fr max-content; gap: 8px 16px; padding: 0; margin: 0; list-style: none; }
  .r li { grid-column: 1 / -1; display: grid; grid-template-columns: subgrid; padding: 10px; border: 1px solid #cbd5e1; border-radius: 8px; }
</style>
<ul class="r">
  <li><b>Patir</b><span>Kunjutli</span><span>9 000</span></li>
  <li><b>Buxoro noni</b><span>Sutli, yupqa</span><span>12 500</span></li>
  <li><b>Kulcha</b><span>Oddiy</span><span>4 000</span></li>
</ul>
```

Birinchi ustun enini **eng uzun nom** belgilayapti, garchi u boshqa `<li>` ichida bo'lsa ham. Forma qatorlari, buyurtmalar ro'yxati, izohli sozlamalar uchun juda qulay. Haqiqiy jadval ma'lumoti bo'lsa esa, `<table>` ishlating.

## Yashirin muqobillar

Subgrid'dan oldin odamlar nima qilgan:

- `height: 60px` bilan sarlavhani qotirish: matn uzaysa toshadi;
- JavaScript bilan balandliklarni o'lchab tenglashtirish: sekin va sakraydi;
- `display: contents` bilan kartochka qutisini yo'q qilish: qismlar tashqi to'rga tushadi, lekin kartochkaning foni, chegarasi va `padding` i ham yo'qoladi.

## Brauzerlar

Subgrid hamma zamonaviy brauzerda bor: Firefox 2019, Safari 2022, Chrome 2023-yildan. Eski brauzer uchun zaxira oson, chunki subgridsiz ham sahifa **buzilmaydi**, faqat qismlar tekis turmaydi:

```css
.k { display: flex; flex-direction: column; }
@supports (grid-template-rows: subgrid) {
  .k { display: grid; grid-row: span 3; grid-template-rows: subgrid; }
}
```

## Xulosa

- Subgrid ichki to'rni tashqi to'r chiziqlariga ulaydi.
- Uchtasi birga: `grid-row: span N`, `display: grid`, `grid-template-rows: subgrid`.
- `N` — kartochka ichidagi qismlar soni, hammasida bir xil.
- O'z `gap` ini berish mumkin.

--- task
Uch kartochkaning qismlarini bir chiziqqa keltiring, HTML o'zgarmasin:

1. `.karta` da to'rt qism bor: `h3`, `p`, `b`, `button`. Uchala kartochkada bir xil qismlar bir balandlikdan boshlansin (`subgrid`).
2. Kartochka ichidagi qismlar orasi `4px`, kartochkalar orasi `16px` ligicha qolsin.
3. Tugmalar cho'zilmasin: qatorining tepasida, o'z balandligida (`align-self` yoki `align-items`).

Hech qayerda qat'iy `height` yozmang.
--- page
height=330
--- starter
<style>
  .t { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .karta { border: 1px solid #cbd5e1; padding: 8px; }
  .karta h3, .karta p { margin: 0; }
</style>

<div class="t">
  <article class="karta"><h3>Boshlang'ich</h3><p>Uch oy</p><b>400 000</b><button>Tanlash</button></article>
  <article class="karta"><h3>Mustaqil o'rganuvchilar uchun to'liq kurs</h3><p>Olti oy</p><b>650 000</b><button>Tanlash</button></article>
  <article class="karta"><h3>Guruh</h3><p>Olti oy, haftada uch marta, ustoz va amaliyot bilan</p><b>900 000</b><button>Tanlash</button></article>
</div>
--- checks
await oyna({ en: 560 });
const k = [...document.querySelectorAll(".karta")], r = e => e.getBoundingClientRect();
tekshir(k.length === 3 && k.every(e => e.children.length === 4), "HTML o'zgarmasin");
tekshir(!/[^-]height\s*:/.test(kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || ""), "Qat'iy height yozmang");
const nom = ["h3", "p", "b", "button"];
nom.forEach((n, i) => { const t = k.map(e => Math.round(r(e.children[i]).top)); teng(t.map(x => x - t[0]), [0, 0, 0], `${n} larning yuqori chegarasi farqi`); });
tekshir(k.every(e => [1, 2, 3].every(i => r(e.children[i]).top >= r(e.children[i - 1]).bottom - 1)), "Qismlar ustma-ust tushib qolgan: grid-row: span 4 yozilganmi?");
tekshir(k.every(e => getComputedStyle(e).gridTemplateRows.startsWith("subgrid")), ".karta ga grid-template-rows: subgrid bering");
teng(Math.round(r(k[1]).left - r(k[0]).right), 16, "Kartochkalar orasi");
teng(Math.round(r(k[1].children[1]).top - Math.max(...k.map(e => r(e.children[0]).bottom))), 4, "Qismlar orasi (sarlavha va tavsif)");
tekshir(k.every(e => r(e.children[3]).height < 40), "Tugma cho'zilib ketgan: align-self: start");
teng(k.map(e => Math.round(r(e).bottom - r(e.children[3]).bottom)), [9, 9, 9], "Tugmadan kartochka tubigacha (8px + 1px chegara): span sonini tekshiring");
await oyna();
--- solution
<style>
  .t { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .karta { grid-row: span 4; display: grid; grid-template-rows: subgrid; row-gap: 4px; border: 1px solid #cbd5e1; padding: 8px; }
  .karta h3, .karta p { margin: 0; }
  .karta button { align-self: start; }
</style>

<div class="t">
  <article class="karta"><h3>Boshlang'ich</h3><p>Uch oy</p><b>400 000</b><button>Tanlash</button></article>
  <article class="karta"><h3>Mustaqil o'rganuvchilar uchun to'liq kurs</h3><p>Olti oy</p><b>650 000</b><button>Tanlash</button></article>
  <article class="karta"><h3>Guruh</h3><p>Olti oy, haftada uch marta, ustoz va amaliyot bilan</p><b>900 000</b><button>Tanlash</button></article>
</div>
--- hints
- Uchtasi birga: grid-row: span 4, display: grid, grid-template-rows: subgrid.
- Ichki oraliq: row-gap: 4px.
- Tugma: align-self: start.
