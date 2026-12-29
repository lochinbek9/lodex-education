Telefonda bitta ustun, planshetda ikkita, monitorda to'rtta. Buning uchun uchta media so'rov yozish mumkin. Yoki **bitta qator** CSS, u har qanday ekranda, hatto siz bilmagan o'lchamda ham to'g'ri ishlaydi.

## Bir qatorli to'r

```html run height=480 en
<style>
  .t { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
  .t div { background: #bfdbfe; padding: 20px; }
</style>
<div class="t">
  <div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>
</div>
```

O'qilishi: «har ustun **kamida 200 piksel** bo'lsin, sig'gancha ustun qo'y, ortgan joyni teng bo'l».

Hisob: idish 640 piksel, oraliq 12. Uch ustunga `200 × 3 + 12 × 2 = 624` kerak, sig'di. To'rtinchisiga 836 kerak edi, sig'maydi. Demak uch ustun, har biri ortgan joy bilan 205 pikseldan.

## auto-fit va auto-fill

Farq faqat elementlar **kam** bo'lganda ko'rinadi:

```html run height=190
<style>
  .t { display: grid; gap: 10px; margin-bottom: 14px; background: #e2e8f0; }
  .fit { grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); }
  .fill { grid-template-columns: repeat(auto-fill, minmax(110px, 1fr)); }
  .t div { background: #fbbf24; padding: 14px; }
</style>
<div class="t fit"><div>auto-fit</div><div>cho'ziladi</div></div>
<div class="t fill"><div>auto-fill</div><div>o'z enida</div></div>
```

- `auto-fit` — bo'sh ustunlarni **yig'ib tashlaydi**, borlari cho'ziladi;
- `auto-fill` — bo'sh ustunlarni **saqlaydi**, elementlar o'z enida qoladi.

Mahsulotlar ro'yxatida `auto-fill` ko'proq mos: qidiruv bitta natija bersa, u butun ekranga cho'zilib ketmaydi.

## Tor ekrandagi tuzoq

`minmax(300px, 1fr)` — ustun **hech qachon** 300 dan tor bo'lmaydi. 280 pikselli idishda u toshib chiqadi va sahifa yonga suriladi. Yechim — chegarani idishdan oshirmaslik:

```html run height=230
<style>
  .idish { width: 220px; border: 2px dashed #64748b; margin-bottom: 12px; }
  .t { display: grid; gap: 10px; }
  .xato { grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); }
  .togri { grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr)); }
  .t div { background: #fecaca; padding: 14px; }
  .togri div { background: #bbf7d0; }
</style>
<div class="idish"><div class="t xato"><div>300px, chiqib ketdi</div></div></div>
<div class="idish"><div class="t togri"><div>min(300px, 100%)</div></div></div>
```

`min(300px, 100%)` — «300, lekin idishdan keng emas». Bu qatorni eslab qoling, u haqiqiy loyihalarda eng ko'p nusxalanadigan yozuvlardan biri:

```css
.kartalar {
  display: grid;
  gap: 1rem;
  grid-template-columns: repeat(auto-fill, minmax(min(16rem, 100%), 1fr));
}
```

## Ustunlar sonini cheklash

Keng monitorda sakkiz ustun bo'lib ketmasin. Eng oddiy yo'l — idishga `max-width`:

```css
.idish { max-width: 1100px; margin-inline: auto; }
```

1100 pikselda 256 pikselli ustundan to'rttadan ko'pi sig'maydi. Alohida hisob kerak emas.

## Teng balandlik va ichki tartib

Bir qatordagi kartochkalar bo'yi o'zi tenglashadi (`stretch`). Ichida tugmani tubga tushirish — kartochkani flex ustun qilib, `margin-top: auto`. Ya'ni **tashqarida grid, ichkarida flex**:

```html run height=670 en
<style>
  * { box-sizing: border-box; }
  .t { display: grid; gap: 14px; grid-template-columns: repeat(auto-fill, minmax(min(220px, 100%), 1fr)); }
  .karta { display: flex; flex-direction: column; border: 1px solid #cbd5e1; border-radius: 12px; overflow: hidden; }
  .karta img { width: 100%; aspect-ratio: 16 / 9; height: auto; object-fit: cover; }
  .karta h3, .karta p { margin: 10px 12px 0; }
  .karta a { margin: auto 12px 12px; padding-top: 10px; }
</style>
<div class="t">
  <article class="karta"><img src="/darslik/tog.jpg" alt="Tog', kunduzi" width="800" height="450"><h3>Chimyon</h3><p>Bir kunlik.</p><a href="/1">Batafsil</a></article>
  <article class="karta"><img src="/darslik/tog-tun.jpg" alt="Tog', kechasi" width="800" height="450"><h3>Zomin</h3><p>Ikki kun, tunash chodirda, issiq ovqat narxga kirgan.</p><a href="/2">Batafsil</a></article>
</div>
```

`aspect-ratio: 16 / 9` — rasm bo'yini eniga qarab ushlaydi, asl nisbati boshqacha bo'lsa ham hamma kartochkada rasmlar bir xil.

## Qachon media so'rov baribir kerak

| Vazifa | Yechim |
| --- | --- |
| Bir xil kartochkalar to'ri | `auto-fill` va `minmax` |
| Ustunlar **har xil** (yon panel va asosiy) | Media so'rov yoki maydonlar |
| Ikki blok: yonma-yon yoki ustma-ust | Flex: `wrap` va `flex: 1 1 300px` |
| Tartib yoki ko'rinish butunlay o'zgaradi | Media yoki konteyner so'rovi |

`auto-fit` va `auto-fill` ichida `1fr` ni **yolg'iz** yozib bo'lmaydi: brauzer nechta ustun sig'ishini hisoblashi uchun aniq eng kam o'lcham kerak.

## Xulosa

- `repeat(auto-fill, minmax(min(16rem, 100%), 1fr))` — media so'rovsiz to'r.
- `auto-fit` cho'zadi, `auto-fill` o'z enida qoldiradi.
- `min(…, 100%)` tor ekranda toshishdan saqlaydi.
- Tashqarida grid, kartochka ichida flex.

--- task
Mahsulotlar to'rini yozing, HTML o'zgarmasin va `@media` ishlatmang:

1. Ustunlar soni o'zi aniqlansin, har biri kamida `180px`, orasi `12px`.
2. Mahsulot bitta qolsa ham butun enga **cho'zilib ketmasin**.
3. Oyna `180px` dan tor bo'lsa ham to'r toshmasin.
4. Rasmlar katak enini to'ldirsin, nisbati `4 / 3`, cho'zilmasin.
--- page
height=620 en
--- starter
<style>
  .mahsulot { background: #f1f5f9; }
  .mahsulot p { margin: 0; padding: 8px; }
</style>

<div class="royxat">
  <article class="mahsulot"><img src="/darslik/tog.jpg" alt="Patir" width="800" height="450"><p>Patir</p></article>
  <article class="mahsulot"><img src="/darslik/tog-tik.jpg" alt="Kulcha" width="400" height="500"><p>Kulcha</p></article>
  <article class="mahsulot"><img src="/darslik/tog-tun.jpg" alt="Somsa" width="800" height="450"><p>Somsa</p></article>
</div>
--- checks
await kut(200);
const t = document.querySelector(".royxat"), m = [...document.querySelectorAll(".mahsulot")], img = [...document.querySelectorAll(".mahsulot img")];
tekshir(t && m.length === 3 && img.length === 3, "HTML o'zgarmasin");
tekshir(!/@media/.test(kod), "@media ishlatmang");
teng(getComputedStyle(t).display, "grid", ".royxat display");
document.body.style.margin = "0";
const qator = () => m.filter(e => Math.abs(e.getBoundingClientRect().top - m[0].getBoundingClientRect().top) < 2).length;
const olcha = async en => { await oyna({ en }); return qator(); };
teng([await olcha(300), await olcha(400), await olcha(600)], [1, 2, 3], "300, 400 va 600px oynada bir qatordagi mahsulotlar soni");
teng(Math.round(m[1].getBoundingClientRect().left - m[0].getBoundingClientRect().right), 12, "Ustunlar orasi");
m[1].style.display = m[2].style.display = "none";
const en = m[0].offsetWidth; m[1].style.display = m[2].style.display = "";
tekshir(en < 300, `Bitta mahsulot 600px oynada ${en}px ga cho'zilib ketdi: auto-fit emas, auto-fill`);
await oyna({ en: 150 });
tekshir(t.scrollWidth <= 151 && m[0].offsetWidth <= 151, "150px oynada to'r toshib chiqdi: min(180px, 100%)");
await oyna({ en: 400 });
teng(img.map(i => Math.abs(i.offsetWidth - m[0].clientWidth) <= 1), [true, true, true], "Rasmlar katak enini to'ldirishi");
tekshir(img.every(i => Math.abs(i.offsetWidth / i.offsetHeight - 4 / 3) < 0.03), "Rasm nisbati 4 / 3 bo'lsin: aspect-ratio va height: auto");
tekshir(img.every(i => getComputedStyle(i).objectFit === "cover"), "Rasm cho'zilmasin: object-fit: cover");
document.body.style.margin = ""; await oyna();
--- solution
<style>
  .royxat { display: grid; gap: 12px; grid-template-columns: repeat(auto-fill, minmax(min(180px, 100%), 1fr)); }
  .mahsulot { background: #f1f5f9; }
  .mahsulot img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; }
  .mahsulot p { margin: 0; padding: 8px; }
</style>

<div class="royxat">
  <article class="mahsulot"><img src="/darslik/tog.jpg" alt="Patir" width="800" height="450"><p>Patir</p></article>
  <article class="mahsulot"><img src="/darslik/tog-tik.jpg" alt="Kulcha" width="400" height="500"><p>Kulcha</p></article>
  <article class="mahsulot"><img src="/darslik/tog-tun.jpg" alt="Somsa" width="800" height="450"><p>Somsa</p></article>
</div>
--- hints
- repeat(auto-fill, minmax(..., 1fr)).
- Toshmasligi uchun eng kam o'lcham: min(180px, 100%).
- Rasm: width: 100%, height: auto, aspect-ratio: 4 / 3, object-fit: cover.
