Bitta kartochka asosiy ustunda keng, yon panelda tor turibdi. Ekran bir xil, joy har xil. Media so'rov bu yerda yordam bermaydi: u faqat **ekranni** ko'radi. **Konteyner so'rovi** element turgan **idishning** enini tekshiradi.

## Ikki qadam

```html run height=290 en
<style>
  * { box-sizing: border-box; }
  .joy { container-type: inline-size; margin-bottom: 12px; }
  .tor { max-width: 240px; }
  .karta { display: grid; gap: 10px; padding: 12px; background: #e0f2fe; border-radius: 10px; }
  .karta div { background: #60a5fa; height: 50px; }
  .karta p { margin: 0; }
  @container (min-width: 320px) {
    .karta { grid-template-columns: 120px 1fr; align-items: center; }
  }
</style>
<div class="joy"><div class="karta"><div></div><p>Keng joyda yonma-yon</p></div></div>
<div class="joy tor"><div class="karta"><div></div><p>Tor joyda ustma-ust</p></div></div>
```

1. Idishga: `container-type: inline-size` — «enim kuzatilsin».
2. Ichidagi elementga: `@container (min-width: 320px) { … }`.

Kompyuter enida ham ikkinchi kartochka ustma-ust qoladi: uning **o'z joyi** tor. Kartochkani sahifaning istalgan yeriga qo'ysangiz ham, o'zi moslashadi.

## Eng muhim cheklov

Element **o'zini** so'ray olmaydi, faqat **ota-bobosini**. Shuning uchun idish va o'zgaradigan element — ikki xil element:

```css
/* xato: kartochka o'z eniga qarab o'zini o'zgartira olmaydi */
.karta { container-type: inline-size; }
@container (min-width: 400px) { .karta { display: flex; } }
```

Bu yozuv sintaktik to'g'ri, faqat `.karta` **tashqaridagi** boshqa idishni qidiradi. Topilmasa — qoida jim ishlamaydi. «Konteyner so'rovim ishlamayapti» ning birinchi sababi. Yechim: tashqariga o'rovchi element qo'shish yoki to'rning katagini (`<li>`, `<article>`) idish qilish.

## Nega shunday cheklov bor

`.karta` enini o'zgartirsa va shu en shartni o'zgartirsa, brauzer aylanib qoladi. Shuning uchun `inline-size` idishning eni **mazmunidan mustaqil** hisoblanadi. Oqibati: idish `inline-block`, `width: fit-content` yoki `flex: none` bo'lsa, u mazmunni «ko'rmaydi» va **nolga** siqilib qolishi mumkin. Idish eni tashqaridan kelsin: blok, grid katagi yoki `flex: 1`.

| `container-type` | Nima kuzatiladi |
| --- | --- |
| `inline-size` | Faqat eni. Deyarli doim shu |
| `size` | Eni va bo'yi. Balandlik aniq berilgan bo'lishi kerak |
| `normal` | O'lcham kuzatilmaydi (sukut bo'yicha) |

## Nom berish

Ichma-ich idishlarda **eng yaqini** olinadi. Aniq birini tanlash uchun nom:

```css
.yon { container: yon / inline-size; }
@container yon (width < 300px) {
  .vidjet { font-size: 0.875rem; }
}
```

`container: nom / tur` — qisqa yozuv. Oraliq yozuvi (`width < 300px`) bu yerda ham ishlaydi.

## Konteyner birliklari

`cqi` — idish enining 1% i. Shrift va oraliqni ekranga emas, kartochkaga moslaydi:

```html run height=230 en
<style>
  .joy { container-type: inline-size; margin-bottom: 10px; }
  .tor { max-width: 200px; }
  h3 { font-size: clamp(1rem, 0.6rem + 5cqi, 2.5rem); margin: 0; background: #fde68a; padding: 3cqi; }
</style>
<div class="joy"><h3>Bahor chegirmasi</h3></div>
<div class="joy tor"><h3>Bahor chegirmasi</h3></div>
```

Idish topilmasa, `cqi` ekran enidan hisoblanadi. `vw` haqidagi qoida bu yerda ham kuchda: shriftda yolg'iz `cqi` emas, `rem` bilan birga.

## Media yoki konteyner?

| Vazifa | Qaysi biri |
| --- | --- |
| Sahifa skeleti: yon panel, menyu | `@media` |
| Kartochka, vidjet, forma bloki | `@container` |
| Tungi rejim, chop etish, sichqoncha bormi | `@media` |
| Turli joyda qayta ishlatiladigan har narsa | `@container` |

Ular birga yashaydi: sahifa skeletini media so'rov yig'adi, har blok esa o'ziga tekkan joyga o'zi moslashadi. Bu katta loyihada juda qadrli: kartochka muallifi u qayerga qo'yilishini bilishi shart emas.

## Kartochkalar to'rida

```html run height=520 en
<style>
  * { box-sizing: border-box; }
  .t { display: grid; gap: 12px; padding: 0; margin: 0; list-style: none; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); }
  .t li { container-type: inline-size; }
  .karta { border: 1px solid #cbd5e1; border-radius: 10px; overflow: hidden; }
  .karta img { display: block; width: 100%; height: 110px; object-fit: cover; }
  .karta p { margin: 0; padding: 12px; }
  @container (width >= 420px) {
    .karta { display: flex; align-items: center; }
    .karta img { width: 40%; }
  }
</style>
<ul class="t">
  <li><article class="karta"><img src="/darslik/tog.jpg" alt="Tog', kunduzi" width="800" height="450"><p>Chimyon, bir kun</p></article></li>
  <li><article class="karta"><img src="/darslik/tog-tun.jpg" alt="Tog', kechasi" width="800" height="450"><p>Zomin, ikki kun</p></article></li>
</ul>
```

`<li>` — idish, ichidagi `<article>` esa o'zgaradi. Surgichni torting: oyna **kengayganda** bir joyda kartochkalar ikki ustunga bo'linib, har biri torayadi va yana ustma-ust holatga qaytadi. Media so'rov bilan bunday mantiqni yozish azob.

## Brauzerlar va zaxira

O'lcham bo'yicha konteyner so'rovlari 2023-yildan hamma zamonaviy brauzerda bor. Eski brauzer `@container` blokini o'tkazib yuboradi, shuning uchun asosiy qoida **tor** holat bo'lsin: u hamma joyda yaraydi.

## Xulosa

- `container-type: inline-size` idishga, `@container` qoidasi ichidagi elementga.
- Element o'zini so'ray olmaydi: o'rovchi kerak.
- Idish eni mazmunidan emas, tashqaridan kelsin.
- Sahifa skeleti — `@media`, qayta ishlatiladigan bloklar — `@container`.

--- task
`.karta` sahifada ikki joyda turibdi. HTML o'zgarmasin, `@media` ishlatmang:

1. `.karta` o'z joyi `360px` va undan keng bo'lsa: rasm chapda (`120px`), matn o'ngda. Aks holda ustma-ust.
2. Idish qilib `.asosiy` va `.yon` ni tanlang.
3. Karta sarlavhasi (`h3`) o'lchami joyga qarab o'zgarsin: `clamp(1rem, 0.75rem + 3cqi, 2rem)`.
--- page
height=430 en
--- starter
<style>
  * { box-sizing: border-box; }
  .yon { width: 220px; margin-top: 16px; }
  .karta { background: #e0f2fe; padding: 12px; }
  .karta .rasm { background: #60a5fa; height: 70px; }
  .karta h3 { margin: 8px 0; }

  @media (min-width: 360px) {
    .karta { display: grid; grid-template-columns: 120px 1fr; gap: 12px; }
  }
</style>

<main class="asosiy"><article class="karta"><div class="rasm"></div><h3>Asosiy ustun</h3></article></main>
<aside class="yon"><article class="karta"><div class="rasm"></div><h3>Yon panel</h3></article></aside>
--- checks
const k = [...document.querySelectorAll(".karta")], r = e => e.getBoundingClientRect(), a = document.querySelector(".asosiy"), y = document.querySelector(".yon");
tekshir(k.length === 2 && a && y && k.every(e => e.children.length === 2), "HTML o'zgarmasin");
tekshir(!/@media/.test(kod), "@media o'rniga @container ishlating");
teng([a, y].map(e => getComputedStyle(e).containerType), ["inline-size", "inline-size"], "container-type (.asosiy, .yon)");
const yonma = e => Math.abs(r(e.children[0]).right - r(e.children[1]).left) < 40 && r(e.children[1]).top < r(e.children[0]).bottom;
document.body.style.margin = "0";
const holat = async en => { await oyna({ en }); return k.map(e => (yonma(e) ? "yonma-yon" : "ustma-ust")); };
teng(await holat(700), ["yonma-yon", "ustma-ust"], "700px oynada (asosiy ustun, yon panel)");
teng(Math.round(r(k[0].children[0]).width), 120, "Yonma-yon holatda rasm eni");
teng(await holat(360), ["yonma-yon", "ustma-ust"], "Joy aynan 360px (asosiy ustun, yon panel)");
teng(await holat(350), ["ustma-ust", "ustma-ust"], "Joy 350px (asosiy ustun, yon panel)");
await oyna({ en: 600 });
teng(k.map(e => Math.round(parseFloat(getComputedStyle(e.children[1]).fontSize))), [30, 19], "600px oynada h3 o'lchamlari (cqi bilan)");
document.body.style.margin = ""; await oyna();
--- solution
<style>
  * { box-sizing: border-box; }
  .asosiy, .yon { container-type: inline-size; }
  .yon { width: 220px; margin-top: 16px; }
  .karta { background: #e0f2fe; padding: 12px; }
  .karta .rasm { background: #60a5fa; height: 70px; }
  .karta h3 { margin: 8px 0; font-size: clamp(1rem, 0.75rem + 3cqi, 2rem); }

  @container (min-width: 360px) {
    .karta { display: grid; grid-template-columns: 120px 1fr; gap: 12px; }
  }
</style>

<main class="asosiy"><article class="karta"><div class="rasm"></div><h3>Asosiy ustun</h3></article></main>
<aside class="yon"><article class="karta"><div class="rasm"></div><h3>Yon panel</h3></article></aside>
--- hints
- .asosiy, .yon { container-type: inline-size; }
- @media so'zini @container ga almashtirsangiz, ichidagi qoidalar o'zgarmaydi.
- cqi — idish enining bir foizi, u eng yaqin idishdan hisoblanadi.
