`float` bir paytlar butun saytlarni ustunlarga bo'lgan. Bugun ustun uchun flex va grid bor, `float` esa o'zining asl ishiga qaytdi: **matn rasm atrofidan aylanib o'tsin**. Uni bilish ikki sabab bilan kerak: shu ishni boshqa hech narsa qila olmaydi va eski loyihalarda u har qadamda uchraydi.

## Matn aylanib o'tadi

```html run height=260
<style>
  .chap { float: left; width: 130px; height: auto; margin: 4px 16px 8px 0; }
</style>
<img class="chap" src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
<p>Chimyon — Toshkent viloyatidagi tog'li hudud. Qishda bu yerga chang'i uchgani, yozda esa salqin havo uchun kelishadi. Matn avval rasmning yonidan, rasm tugagach esa butun kenglik bo'ylab davom etadi. Flex bilan bunday qilib bo'lmaydi: u yerda matn doim o'z ustunida qoladi.</p>
```

Element chap (yoki o'ng) chetga suriladi, keyingi **matn** uning yonidan oqadi.

- `float: left`, `right`, `none`. Yo'nalishga bog'liq bo'lmagan `inline-start` va `inline-end` ham bor.
- HTML'da rasm matndan **oldin** turishi kerak: `float` faqat keyingi mazmunga ta'sir qiladi.
- `margin` ni matn tomonga bering, aks holda harflar rasmga yopishadi.
- Element blokka aylanadi, eni mazmunicha qisqaradi.

## Oqimdan yarim chiqish

`float` elementni oqimdan chiqaradi, lekin g'alati tarzda: **qutilar** uni ko'rmaydi, **matn satrlari** ko'radi.

```html run height=170
<style>
  .f { float: left; width: 110px; height: 90px; background: #fca5a5; margin-right: 12px; }
  .m { background: #dbeafe; }
</style>
<div class="f">float</div>
<div class="m">Ko'k quti float ning <strong>ostidan</strong> boshlanadi, faqat matni chetga suriladi.</div>
```

## Yiqilgan ota

Shundan mashhur muammo kelib chiqadi. Hamma bolasi `float` bo'lsa, otaning balandligi **nol**:

```html run height=230
<style>
  .ota { border: 3px solid #2563eb; margin-bottom: 80px; }
  .ota span { float: left; width: 90px; height: 50px; margin: 6px; background: #fde68a; }
  .togri { display: flow-root; margin-bottom: 0; }
</style>
<div class="ota"><span>1</span><span>2</span></div>
<div class="ota togri"><span>1</span><span>2</span></div>
<script>
  console.log([...document.querySelectorAll(".ota")].map(o => o.clientHeight).join(" ")); // 0 62
</script>
```

Yechim — `display: flow-root`: ota alohida formatlash muhiti yaratadi va `float` bolalarini ham o'z ichiga oladi.

Eski kodda shu ish uchun ikki usul uchraydi:

```css
/* 1. clearfix */
.clearfix::after { content: ""; display: block; clear: both; }

/* 2. overflow */
.ota { overflow: hidden; }
```

Ikkalasini ham `flow-root` ga almashtirsa bo'ladi. `overflow: hidden` chetga chiqqan soyani qirqadi.

## clear

`clear` elementni `float` larning **ostidan** boshlaydi:

```html run height=260
<style>
  img { float: left; width: 130px; height: auto; margin-right: 12px; }
  .pastda { clear: both; }
</style>
<img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
<p>Qisqa matn.</p>
<h3 class="pastda">Keyingi bo'lim rasm ostidan boshlandi</h3>
<p>clear bo'lmasa, sarlavha ham rasmning yoniga chiqib qolardi.</p>
```

Qiymatlari: `left`, `right`, `both`. Maqolada har `h2` ga `clear: both` berish — oddiy va foydali qoida.

## shape-outside: shakl bo'ylab

```html run height=230
<style>
  .doira {
    float: left; width: 130px; height: 130px; margin-right: 14px;
    border-radius: 50%; object-fit: cover;
    shape-outside: circle(50%); shape-margin: 12px;
  }
</style>
<img class="doira" src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
<p>Matn to'rtburchak bo'ylab emas, doiraning o'zi bo'ylab oqadi. Jurnal sahifasidagi bu usul faqat float bilan ishlaydi. Intervyu, muallif haqidagi bo'lim yoki sayohat hikoyasida juda chiroyli ko'rinadi, kod esa bir qator.</p>
```

## Eski ustunlar

2015-yilgacha yozilgan saytlarda shunday kod ko'rasiz:

```css
.yon { float: left; width: 25%; }
.asosiy { float: left; width: 75%; }
```

Kamchiliklari: ustunlar balandligi teng emas, bir piksel ortiqcha chegara ikkinchisini pastga tushiradi, vertikal markazlash yo'q. Yangi sahifada buning o'rni **grid**:

```css
.sahifa { display: grid; grid-template-columns: 1fr 3fr; }
```

Flex yoki grid ichidagi bolaga `float` **ta'sir qilmaydi**, u jim e'tiborsiz qoladi. Shu tufayli eski sahifani bosqichma-bosqich ko'chirish oson: otaga `display: grid` berasiz va eski `float` lar o'zi o'chadi.

## Tor ekran

130 pikselli rasm 320 pikselli telefonda matnga juda tor joy qoldiradi: har qatorda ikki so'z. Tor ekranda `float` ni o'chirish yaxshiroq:

```css
@media (min-width: 600px) {
  .rasm { float: left; width: 40%; }
}
```

Avval oddiy oqim, `float` esa faqat joy yetganda. `@media` ga 3-bosqichda to'liq to'xtalamiz.

## Xulosa

- `float` — matn rasm atrofidan aylanib o'tishi uchun, ustunlar uchun emas.
- Qutilar uni ko'rmaydi, satrlar ko'radi. Ota nolga tushsa — `display: flow-root`.
- `clear: both` keyingi bo'limni pastdan boshlaydi.
- `shape-outside` matnni shakl bo'ylab oqizadi.

--- task
Maqolani tartibga soling, HTML o'zgarmasin:

1. Rasm **o'ngda** tursin, matn chapidan aylanib o'tsin. Rasm eni `120px`, nisbati saqlansin, matn tomonida `16px` oraliq.
2. `h3` rasmning **ostidan** boshlansin.
3. `.teglar` ichidagi `float` bolalarni o'z ichiga olsin: `display: flow-root`.
--- page
height=330
--- starter
<style>
  .teglar { background: #e2e8f0; }
  .teglar span { float: left; background: #bbf7d0; padding: 4px 10px; margin: 6px; }
</style>

<div class="teglar"><span>Tog'</span><span>Sayohat</span></div>
<img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
<p>Yo'l ikki soat davom etadi.</p>
<h3>Nima olish kerak</h3>
<p>Issiq kiyim, suv va qulay poyabzal.</p>
--- checks
await kut(200);
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s)), r = s => q(s).getBoundingClientRect();
tekshir(["right", "inline-end"].includes(g("img").float), "Rasmga float: right bering");
const i = q("img");
teng(i.offsetWidth, 120, "Rasm eni");
tekshir(Math.abs(i.offsetWidth / i.offsetHeight - 800 / 450) < 0.05, "Rasm nisbati buzilgan: height: auto");
teng(g("img").marginLeft, "16px", "Matn tomondagi oraliq (margin-left)");
tekshir(r("p").top < r("img").bottom, "Matn rasmning yonidan boshlansin");
tekshir(["both", "right", "inline-end"].includes(g("h3").clear), "h3 ga clear bering");
tekshir(r("h3").top >= r("img").bottom - 1, "h3 rasm ostidan boshlansin");
teng(g(".teglar").display, "flow-root", ".teglar display");
tekshir(r(".teglar").bottom >= r(".teglar span").bottom, ".teglar bolalarini to'liq o'z ichiga olsin");
--- solution
<style>
  .teglar { background: #e2e8f0; display: flow-root; }
  .teglar span { float: left; background: #bbf7d0; padding: 4px 10px; margin: 6px; }
  img { float: right; width: 120px; height: auto; margin-left: 16px; }
  h3 { clear: both; }
</style>

<div class="teglar"><span>Tog'</span><span>Sayohat</span></div>
<img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
<p>Yo'l ikki soat davom etadi.</p>
<h3>Nima olish kerak</h3>
<p>Issiq kiyim, suv va qulay poyabzal.</p>
--- hints
- Rasm o'ngda bo'lsa, matn uning chapida: oraliq margin-left.
- Rasm ostidan boshlash: clear: both.
- Ota float bolalarni sanashi uchun: display: flow-root.
