Hech qanday joylashtirish yozmasangiz ham sahifa tartibli turadi: bloklar ustma-ust, matn satr-satr. Bu — **oddiy oqim**. Flex, grid va `position` shu oqimga kiritilgan o'zgartirishlar, shuning uchun avval oqimning o'zi qanday ishlashini bilish kerak.

## Ikki yo'nalish

```html run height=170
<style>
  p { background: #dbeafe; margin: 0 0 8px; }
  strong { background: #fde68a; }
</style>
<p>Birinchi blok: butun kenglikni oladi.</p>
<p>Ikkinchi blok ichida <strong>satr elementi</strong> matn bilan birga oqadi.</p>
<p>Uchinchi blok pastda.</p>
```

- **Bloklar** — yuqoridan pastga, har biri yangi satrdan.
- **Satr ichidagilar** — chapdan o'ngga, joy tugasa keyingi qatorga o'tadi.

Tartib HTML'dagi tartib bilan bir xil. Ekran o'quvchi va `Tab` ham shu tartibda yuradi, demak HTML'ni **o'qilish tartibida** yozish — joylashuvning birinchi qadami.

## Kenglik tashqaridan, balandlik ichkaridan

Oqimdagi blokning eng muhim qoidasi:

- **kengligi** — otasidan keladi: bor joyni to'ldiradi;
- **balandligi** — bolalaridan keladi: mazmun qancha bo'lsa, shuncha.

Shuning uchun `height: 50%` ko'pincha ishlamaydi. Ota balandligi bolaga qaraydi, bola otaga: aylana. Brauzer uni uzib, foizni e'tiborsiz qoldiradi.

```html run height=190
<style>
  .ota { background: #e2e8f0; margin-bottom: 8px; }
  .ota div { height: 50%; background: #93c5fd; }
  .aniq { height: 100px; }
</style>
<div class="ota"><div>Ota balandligi noma'lum</div></div>
<div class="ota aniq"><div>Ota 100px, bola 50px</div></div>
<script>
  console.log([...document.querySelectorAll(".ota div")].map(d => d.offsetHeight).join(" ")); // 24 50
</script>
```

## width: auto va width: 100%

Ular bir xil emas:

```html run height=150
<style>
  .ota { width: 260px; background: #e2e8f0; padding: 6px 0; }
  .ota p { margin: 6px 20px; background: #bbf7d0; }
  .ota .yuz { width: 100%; background: #fecaca; }
</style>
<div class="ota">
  <p>auto: margin hisobga olinadi</p>
  <p class="yuz">100%: chetga chiqib ketadi</p>
</div>
```

`auto` — «margin, border va padding'dan **qolgan** joyni ol». `100%` — «otaning kengligi bilan teng bo'l», `margin` esa unga **qo'shiladi**. Blokka `width: 100%` yozish deyarli hech qachon kerak emas.

## max-width: moslashuvchan kenglik

`width: 800px` telefonda sahifani yonga suradi. `max-width: 800px` esa «800 gacha, joy kam bo'lsa torroq» degani:

```html run height=150
<style>
  .qattiq { width: 1200px; background: #fecaca; }
  .yumshoq { max-width: 1200px; background: #bbf7d0; }
</style>
<div class="qattiq">width: 1200px, yonga suring</div>
<p></p>
<div class="yumshoq">max-width: 1200px, oynaga sig'di</div>
```

Uchalasi berilsa, tartib shunday: `min-width` eng kuchli, keyin `max-width`, oxirida `width`.

Mazmunga qarab o'lchash uchun kalit so'zlar ham bor:

| Qiymat | Ma'nosi |
| --- | --- |
| `fit-content` | Mazmunicha, lekin joydan oshmaydi |
| `max-content` | Satrga bo'linmagandagi eni |
| `min-content` | Eng uzun so'zning eni |

`width: fit-content` — blok bo'lib qolgan holda matn eniga siqilish: belgi va yorliqlar uchun qulay.

## Markazga qo'yish

Gorizontal: kenglik cheklangan bo'lsin va ikki yon `margin` — `auto`:

```html run height=130
<style>
  .markaz { max-width: 260px; margin-inline: auto; background: #ddd6fe; padding: 8px; }
</style>
<div class="markaz">Blok markazda, matni esa chapdan boshlanadi</div>
```

Bo'sh joy ikki tomonga teng bo'linadi. Kenglik cheklanmagan bo'lsa, bo'sh joyning o'zi yo'q, shuning uchun hech narsa o'zgarmaydi. `margin: auto` **vertikal** markazlashtirmaydi: oqimda yuqori-pastki `auto` nolga teng.

| Nimani | Qanday |
| --- | --- |
| Blokni gorizontal | `max-width` va `margin-inline: auto` |
| Matnni, rasmni satrda | Otasiga `text-align: center` |
| Blokni vertikal | Otasiga `display: grid; place-items: center` |

Butun sayt shu qolipda turadi:

```css
.idish {
  max-width: 1100px;
  margin-inline: auto;
  padding-inline: 16px;
}
```

`padding-inline` telefonda matn ekran chetiga yopishmasligi uchun.

## Satr ichida tekislash

Bir qatordagi narsalar sukut bo'yicha **harf asosi** (baseline) bo'yicha turadi. Kichik ikonka shuning uchun biroz yuqorida ko'rinadi. `vertical-align` uni to'g'rilaydi:

```html run height=130
<style>
  img { width: 40px; height: 40px; }
  .o { vertical-align: middle; }
</style>
<p><img src="/darslik/belgi.svg" alt="" width="40" height="40"> baseline</p>
<p><img class="o" src="/darslik/belgi.svg" alt="" width="40" height="40"> middle</p>
```

`vertical-align` faqat **satr ichidagi** elementlarga va jadval kataklariga ta'sir qiladi. Blokni otasi ichida o'rtaga qo'ymaydi, eng ko'p uchraydigan noto'g'ri kutish shu.

## Oqimdan chiqish

Ba'zi xossalar elementni oqimdan **chiqaradi**: qolganlar u yo'qdek joylashadi, ota esa balandligini hisoblashda uni sanamaydi.

- `position: absolute` va `fixed` ([position](/html-css/position));
- `float` ([float](/html-css/float)).

«Otaning balandligi nega nol?» degan savolning javobi odatda shu: hamma bolasi oqimdan chiqib ketgan.

`position: relative` va `transform` esa chiqarmaydi: element boshqa joyda **ko'rinadi**, lekin o'rni saqlanadi.

## Avval oqim

Yangi sahifani shu tartibda quring:

1. HTML'ni o'qilish tartibida yozing, CSS'siz ham tushunarli bo'lsin.
2. `max-width`, `margin`, `padding` bilan ustun yasang. Telefon ko'rinishi ko'pincha shu yerda tayyor.
3. Yonma-yon kerak bo'lgan joyga flex yoki grid.
4. Ustma-ust tushadigan ikki-uch elementga `position`.

Hamma narsani `position: absolute` bilan joylashtirish boshlovchining odatiy xatosi: matn uzaysa yoki ekran toraysa, hammasi bir-birining ustiga chiqadi.

## Xulosa

- Blok kengligi otadan, balandligi mazmundan.
- `width: 100%` emas, `auto`. `width` emas, `max-width`.
- Gorizontal markaz: `max-width` va `margin-inline: auto`.
- `absolute`, `fixed` va `float` oqimdan chiqaradi.

--- task
Maqola sahifasini oqim qoidalari bilan tartibga soling, HTML o'zgarmasin:

1. `.idish` kengligi `360px` dan oshmasin, tor ekranda torayadigan bo'lsin va o'rtada tursin. Yonlarida `16px` ichki oraliq.
2. `.xabar` idishdan chiqib ketmasin: ortiqcha kenglikni olib tashlang, yon `margin` i `10px` ligicha qolsin.
3. `.belgi` blok bo'lib qolsin, lekin eni matnicha bo'lsin (`fit-content`).
4. `.rasm` ichidagi belgi gorizontal o'rtada tursin (`text-align`).
--- page
height=270
--- starter
<style>
  * { box-sizing: border-box; }
  .idish { width: 900px; background: #f1f5f9; }
  .xabar { width: 100%; margin: 10px; background: #fde68a; }
  .belgi { background: #bbf7d0; }
  .rasm { background: #dbeafe; }
</style>

<div class="idish">
  <div class="belgi">Yangi</div>
  <p class="xabar">Kurslar 5-yanvardan boshlanadi.</p>
  <div class="rasm"><img src="/darslik/belgi.svg" alt="Kurs belgisi" width="60" height="60"></div>
</div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; };
const g = s => getComputedStyle(q(s)), r = s => q(s).getBoundingClientRect(), i = q(".idish");
teng(g(".idish").maxWidth, "360px", ".idish max-width");
document.body.style.width = "700px";
teng(Math.round(r(".idish").width), 360, "Keng joyda .idish kengligi");
teng(Math.round(r(".idish").left - document.body.getBoundingClientRect().left), 170, ".idish o'rtada: chapdagi bo'sh joy (700px lik oynada)");
teng([g(".idish").paddingLeft, g(".idish").paddingRight], ["16px", "16px"], ".idish yon padding");
const ichki = r(".idish").right - 16;
teng(Math.round(ichki - r(".xabar").right), 10, ".xabar o'ng tomonidagi oraliq");
teng(Math.round(r(".xabar").left - r(".idish").left - 16), 10, ".xabar chap tomonidagi oraliq");
const b = q(".belgi");
teng(g(".belgi").display, "block", ".belgi display");
tekshir(b.offsetWidth < 120, ".belgi eni matnicha bo'lsin: width: fit-content");
const m = r(".rasm"), s = r(".rasm img");
teng(Math.abs(Math.round((m.left + m.right) / 2 - (s.left + s.right) / 2)) <= 1, true, "Belgi .rasm o'rtasida");
document.body.style.width = "240px";
teng(Math.round(r(".idish").width), 240, "Tor joyda .idish kengligi");
document.body.style.width = "";
--- solution
<style>
  * { box-sizing: border-box; }
  .idish { max-width: 360px; margin-inline: auto; padding-inline: 16px; background: #f1f5f9; }
  .xabar { margin: 10px; background: #fde68a; }
  .belgi { width: fit-content; background: #bbf7d0; }
  .rasm { background: #dbeafe; text-align: center; }
</style>

<div class="idish">
  <div class="belgi">Yangi</div>
  <p class="xabar">Kurslar 5-yanvardan boshlanadi.</p>
  <div class="rasm"><img src="/darslik/belgi.svg" alt="Kurs belgisi" width="60" height="60"></div>
</div>
--- hints
- width o'rniga max-width, yoniga margin-inline: auto.
- .xabar dan width: 100% ni olib tashlang: blok qolgan joyni o'zi to'ldiradi.
- Rasm satr ichidagi element, uni otasidagi text-align o'rtaga qo'yadi.
