«Div'ni qanday o'rtaga qo'yaman?» — CSS haqidagi eng mashhur savol. Flex bilan javobi ikki qator. Lekin yodlash o'rniga qaysi xossa qaysi o'qda ishlashini tushunsangiz, har qanday tekislashni o'zingiz topasiz.

## Asosiy o'q: justify-content

Bo'sh joy bolalar **atrofida** qanday bo'linsin:

```html run height=290
<style>
  .q { display: flex; background: #e2e8f0; margin-bottom: 8px; }
  .q span { background: #60a5fa; padding: 6px 12px; }
  .b { justify-content: center; }
  .c { justify-content: flex-end; }
  .d { justify-content: space-between; }
  .e { justify-content: space-around; }
  .f { justify-content: space-evenly; }
</style>
<div class="q"><span>flex-start</span><span>B</span><span>C</span></div>
<div class="q b"><span>center</span><span>B</span><span>C</span></div>
<div class="q c"><span>flex-end</span><span>B</span><span>C</span></div>
<div class="q d"><span>space-between</span><span>B</span><span>C</span></div>
<div class="q e"><span>space-around</span><span>B</span><span>C</span></div>
<div class="q f"><span>space-evenly</span><span>B</span><span>C</span></div>
```

- `space-between` — chetlar yopishgan, orasi teng;
- `space-around` — har birining ikki yonida teng, shuning uchun chetda yarim oraliq;
- `space-evenly` — hamma oraliq, chetlari bilan, teng.

**Ishlamasa:** bo'sh joy yo'q. Bolalardan birida `flex: 1` bo'lsa, u hammasini yeb qo'ygan va taqsimlaydigan narsa qolmagan.

## Ko'ndalang o'q: align-items

```html run height=150
<style>
  .q { display: inline-flex; gap: 4px; height: 90px; background: #e2e8f0; margin-right: 10px; }
  .q span { background: #fbbf24; padding: 4px 8px; }
  .katta { font-size: 28px; }
</style>
<div class="q"><span>stretch</span><span class="katta">A</span></div>
<div class="q" style="align-items: center"><span>center</span><span class="katta">A</span></div>
<div class="q" style="align-items: baseline"><span>baseline</span><span class="katta">A</span></div>
```

| Qiymat | Natija |
| --- | --- |
| `stretch` | Butun balandlikka cho'ziladi (sukut bo'yicha) |
| `flex-start`, `flex-end` | Tepaga, pastga |
| `center` | O'rtaga |
| `baseline` | Matnlarning pastki chizig'i bir xil |

Turli o'lchamdagi **matnlar** yonma-yon bo'lsa (narx va «so'm», sarlavha va sana), `center` emas, `baseline` chiroyli chiqadi.

`stretch` tufayli rasm flex ichida cho'zilib ketishi mumkin: rasmga `align-self: flex-start` yoki otaga `align-items: center`.

## O'rtaga qo'yish

```html run height=190
<style>
  .sahna { display: flex; justify-content: center; align-items: center; height: 160px; background: #e2e8f0; }
  .quti { background: white; padding: 16px 24px; border-radius: 10px; }
</style>
<div class="sahna"><div class="quti">Aynan o'rtada, o'lchami noma'lum bo'lsa ham</div></div>
```

Vertikal markaz uchun otaning **balandligi** bo'lishi shart. Bo'lmasa, ota mazmuniga teng va «o'rta» degan joyning o'zi yo'q. Butun ekran uchun: `min-height: 100dvh`.

Grid'da bu yana ham qisqa: `display: grid; place-items: center`.

## Bitta bolani ajratish: align-self

```css
.yopish { align-self: flex-start; }
```

`align-self` faqat shu bolaga, faqat **ko'ndalang** o'qda. `justify-self` esa flex'da **ishlamaydi**: asosiy o'qda joy hammaga umumiy. Uning o'rnida — `margin: auto`.

## margin: auto — yashirin qurol

Flex ichida `auto` `margin` o'sha tomondagi **hamma bo'sh joyni** yutadi:

```html run height=90
<style>
  .menyu { display: flex; gap: 16px; align-items: center; background: #0f172a; color: white; padding: 10px 16px; }
  .kirish { margin-left: auto; }
</style>
<div class="menyu"><strong>Bilim</strong><span>Kurslar</span><span>Narxlar</span><span class="kirish">Kirish</span></div>
```

`space-between` bu yerda yaramaydi: u to'rttasini ham sochib yuboradi. `margin-left: auto` esa «shu yerdan boshlab o'ngga sur» degani.

Ustun yo'nalishida `margin-top: auto` tugmani kartochkaning **tubiga** tushiradi. Matnlari har xil uzunlikdagi kartochkalarda tugmalar shu bilan bir chiziqda turadi.

## Ko'p qatorli flex: align-content

`flex-wrap: wrap` bilan bir necha qator hosil bo'lsa va idish balandroq bo'lsa, **qatorlar guruhini** `align-content` joylashtiradi. Bir qatorli flex'da unga ko'pincha hojat yo'q. Amalda `gap` va `align-items` yetadi.

## column da o'qlar almashadi

```html run height=200
<style>
  .u { display: flex; flex-direction: column; height: 170px; background: #e2e8f0; justify-content: space-between; align-items: center; }
  .u span { background: #86efac; padding: 6px 12px; }
</style>
<div class="u"><span>Tepada</span><span>Pastda</span></div>
```

Endi `justify-content` — vertikal, `align-items` — gorizontal. Eslab qolish: **justify — terilish yo'nalishi bo'yicha, align — unga ko'ndalang**.

## Toshganda xavfsizlik

`justify-content: center` da bolalar sig'masa, **ikkala** tomondan chiqadi va chap tomoniga aylantirib borib bo'lmaydi: mazmun yo'qoladi. Suriladigan menyularda `safe center` yozing: sig'masa, boshidan tekislaydi.

```css
.surma { display: flex; overflow-x: auto; justify-content: safe center; }
```

## Xulosa

- `justify-content` — asosiy o'q, `align-items` — ko'ndalang.
- O'rtaga: ikkalasi `center`, otada balandlik bo'lsin.
- Bittasini chetga surish — `margin-left: auto` yoki `margin-top: auto`.
- Har xil o'lchamli matnlarga `baseline`.

--- task
HTML'ga tegmay tekislang:

1. `.bosh`: hammasi vertikal o'rtada, `.savat` esa **o'ng chetda**. Logotip va «Kurslar» chapda, yonma-yon qolsin.
2. `.oyna` ichidagi `.xabar` ikkala yo'nalishda **aynan o'rtada**.
3. `.narx`: katta son va kichik «so'm» bir **harf asosida** (`baseline`).
4. `.kartochka` ning tugmasi pastki chetga tushsin (ichki oraliqqacha), matn tepada qolsin.
--- page
height=430
--- starter
<style>
  * { box-sizing: border-box; }
  .bosh { display: flex; gap: 16px; background: #e2e8f0; height: 60px; }
  .oyna { height: 100px; background: #dbeafe; margin: 10px 0; }
  .narx { display: flex; gap: 6px; }
  .narx b { font-size: 36px; line-height: 1; }
  .kartochka { display: flex; flex-direction: column; width: 200px; height: 150px; padding: 12px; border: 1px solid #94a3b8; }
  .kartochka p { margin: 0; }
</style>

<header class="bosh"><strong>Bilim</strong><span>Kurslar</span><span class="savat">Savat: 2</span></header>
<div class="oyna"><div class="xabar">Savat bo'sh</div></div>
<div class="narx"><b>9 000</b><span>so'm</span></div>
<div class="kartochka"><p>Kunjutli patir</p><button>Olish</button></div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, r = s => q(s).getBoundingClientRect(), o = x => (x.top + x.bottom) / 2, v = x => (x.left + x.right) / 2;
const b = r(".bosh"), s = r(".savat"), l = r(".bosh strong"), k = r(".bosh span");
tekshir(Math.abs(o(s) - o(b)) <= 1 && Math.abs(o(l) - o(b)) <= 1 && s.height < 40, ".bosh bandlari vertikal o'rtada tursin: align-items");
teng(Math.round(b.right - s.right), 0, ".savat ning o'ng chetdan uzoqligi");
teng([Math.round(l.left - b.left), Math.round(k.left - l.right)], [0, 16], "Logotip chapda, \"Kurslar\" undan uzoqligi");
const x = r(".xabar"), w = r(".oyna");
tekshir(x.height < 90 && x.width < w.width - 50, ".xabar cho'zilmasin, o'z o'lchamida qolsin");
teng([Math.abs(o(x) - o(w)) <= 1, Math.abs(v(x) - v(w)) <= 1], [true, true], ".xabar vertikal va gorizontal o'rtada");
teng(getComputedStyle(q(".narx")).alignItems.replace("first ", ""), "baseline", ".narx align-items");
const c = r(".kartochka"), t = r(".kartochka button"), p = r(".kartochka p");
teng(Math.round(c.bottom - t.bottom), 13, "Tugmaning kartochka tubidan uzoqligi (12px + 1px chegara)");
teng(Math.round(p.top - c.top), 13, "Matnning kartochka tepasidan uzoqligi");
tekshir(t.height < 60, "Tugma cho'zilmasin");
--- solution
<style>
  * { box-sizing: border-box; }
  .bosh { display: flex; align-items: center; gap: 16px; background: #e2e8f0; height: 60px; }
  .savat { margin-left: auto; }
  .oyna { display: flex; justify-content: center; align-items: center; height: 100px; background: #dbeafe; margin: 10px 0; }
  .narx { display: flex; align-items: baseline; gap: 6px; }
  .narx b { font-size: 36px; line-height: 1; }
  .kartochka { display: flex; flex-direction: column; width: 200px; height: 150px; padding: 12px; border: 1px solid #94a3b8; }
  .kartochka p { margin: 0; }
  .kartochka button { margin-top: auto; }
</style>

<header class="bosh"><strong>Bilim</strong><span>Kurslar</span><span class="savat">Savat: 2</span></header>
<div class="oyna"><div class="xabar">Savat bo'sh</div></div>
<div class="narx"><b>9 000</b><span>so'm</span></div>
<div class="kartochka"><p>Kunjutli patir</p><button>Olish</button></div>
--- hints
- Bittasini o'ngga surish: margin-left: auto.
- O'rtaga: display: flex, justify-content va align-items center.
- Ustunda pastga surish: margin-top: auto.
