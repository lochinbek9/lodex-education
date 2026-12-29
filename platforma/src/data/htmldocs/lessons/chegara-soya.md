Chegara va soya bir vazifani bajaradi: nima nimadan ajralganini ko'rsatadi. Kartochka fondan ko'tarilgan, maydon yozishga tayyor, tugma fokusda. Ularni me'yorida ishlatish sahifani «professional» qiladi.

## border

```html run height=170
<style>
  p { padding: 8px 12px; }
  .a { border: 2px solid #2563eb; }
  .b { border: 2px dashed #64748b; }
  .c { border-left: 5px solid #f59e0b; background: #fffbeb; }
</style>
<p class="a">solid</p>
<p class="b">dashed: fayl tashlanadigan joy</p>
<p class="c">Faqat chapda: izoh</p>
```

Uch qism: qalinlik, uslub, rang. **Uslub shart**: `border: 2px red` ko'rinmaydi, chunki sukut bo'yicha uslub `none`. Rang yozilmasa, matn rangi (`currentColor`) olinadi.

Chegara **joy egallaydi**. `:hover` da birdan 2 piksel chegara qo'shsangiz, element kattalashib, atrofini suradi. Yechim: chegara boshidan bor, faqat shaffof:

```css
.tab { border-bottom: 3px solid transparent; }
.tab:hover { border-bottom-color: #2563eb; }
```

## border-radius

```html run height=130
<style>
  span { display: inline-block; background: #bfdbfe; padding: 12px 18px; margin-right: 6px; }
  .a { border-radius: 8px; }
  .b { border-radius: 999px; }
  .c { border-radius: 50%; width: 60px; height: 60px; padding: 0; vertical-align: middle; }
  .d { border-radius: 16px 16px 0 0; }
</style>
<p><span class="a">8px</span><span class="b">999px</span><span class="c"></span><span class="d">faqat ustki</span></p>
```

- `50%` — kvadratdan doira, to'rtburchakdan ellips.
- `999px` — «kapsula»: brauzer mumkin bo'lgan eng katta yumaloqlikka tushiradi.
- To'rt qiymat: yuqori chapdan boshlab soat strelkasi bo'yicha.
- Ichma-ich qutilarda **ichkisining** radiusi kichikroq bo'lsin: tashqi radius minus oraliq. 16px radius va 8px `padding` bo'lsa, ichkisiga 8px.
- Ichidagi rasm burchakdan chiqib tursa, qutiga `overflow: hidden` (yoki `clip`).

## box-shadow

```html run height=190
<style>
  body { background: #f1f5f9; }
  div { display: inline-block; background: white; padding: 16px; margin: 12px; border-radius: 10px; }
  .kichik { box-shadow: 0 1px 3px rgb(15 23 42 / 20%); }
  .katta { box-shadow: 0 2px 4px rgb(15 23 42 / 10%), 0 12px 28px rgb(15 23 42 / 18%); }
  .ichki { box-shadow: inset 0 2px 5px rgb(15 23 42 / 25%); }
</style>
<div class="kichik">Kartochka</div>
<div class="katta">Ochilgan oyna</div>
<div class="ichki">Bosilgan</div>
```

`box-shadow: x y xiralik kengayish rang`

| Qism | Vazifasi |
| --- | --- |
| `x`, `y` | Siljish. Yorug'lik tepadan tushgani uchun `y` musbat, `x` odatda 0 |
| xiralik | Qancha katta bo'lsa, shuncha yumshoq |
| kengayish | Soyani kattalashtiradi yoki (manfiy) kichraytiradi |
| `inset` | Ichkariga |

Tabiiy soyaning uch siri:

1. Rangi sof qora emas, **shaffof to'q ko'k**: fonga singadi.
2. Ikki qatlam: biri zich va yaqin, biri keng va och.
3. Butun saytda ikki-uch daraja, balandlikni bildiradi: kartochka past, ochilgan oyna baland.

Soya joy **egallamaydi** va hech narsani surmaydi. Shuning uchun u bilan «chegara» ham chiziladi:

```css
.tanlangan { box-shadow: 0 0 0 2px #2563eb; }
```

Tungi rejimda soya deyarli ko'rinmaydi, balandlik u yerda **ochroq fon** bilan beriladi.

Shaffof PNG yoki SVG shaklining o'ziga soya kerak bo'lsa, `filter: drop-shadow(0 4px 6px rgb(0 0 0 / 30%))`: `box-shadow` doim to'rtburchak qutiga chiziladi.

## outline

`outline` chegaraga o'xshaydi, lekin **joy egallamaydi** va qutidan tashqarida chiziladi:

```html run height=110
<style>
  button { padding: 8px 16px; border: 1px solid #94a3b8; border-radius: 8px; background: white; font: inherit; }
  button:focus-visible, .namuna { outline: 3px solid #2563eb; outline-offset: 2px; }
</style>
<button>Tab bilan keling</button> <button class="namuna">Fokus shunday ko'rinadi</button>
```

Uning asosiy vazifasi — **klaviatura fokusi**. `outline: none` yozsangiz, o'rniga boshqa ko'rinadigan belgi berishingiz shart.

`outline-offset` elementdan uzoqlashtiradi: to'q tugmada ramka uning rangi bilan qo'shilib ketmaydi.

## Ajratishning yengilroq yo'llari

Hamma narsani ramkaga solish sahifani og'irlashtiradi. Chegaradan oldin shularni sinang:

1. **Oraliq** — ko'pincha faqat bo'sh joy yetadi;
2. **Fon** — biroz ochroq yoki to'qroq;
3. **Bitta chiziq** — to'rt tomon emas, faqat ostida;
4. Soya yoki chegara, **ikkalasi birga emas**.

```html run height=170
<style>
  .r { list-style: none; padding: 0; margin: 0; max-width: 320px; }
  .r li { padding: 10px 0; }
  .r li + li { border-top: 1px solid #e2e8f0; }
</style>
<ul class="r"><li>Oq non</li><li>Patir</li><li>Kulcha</li></ul>
```

`li + li` — chiziq faqat orasida, birinchisining ustida ortiqcha chiziq yo'q.

## Xulosa

- `border` da uslub shart, u joy egallaydi.
- `50%` doira, `999px` kapsula, ichki radius tashqisidan kichik.
- Soya: ozgina pastga, xira, shaffof, ikki qatlam.
- `outline` — fokus uchun, joy egallamaydi.

--- task
Kartochka va tugmani yakunlang:

1. `.kartochka`: chegara `1px`, uzluksiz, `#e2e8f0`; burchaklari `12px`; soyasi `0 4px 12px` va rangi `rgb(0 0 0 / 15%)`. Rasm burchakdan chiqmasin.
2. `.rasmcha` — to'liq doira.
3. `.tab` ustiga kelganda **surilmasin**: pastki chegarasi boshidan `3px solid transparent`, `:hover` da faqat rangi `#2563eb`.
4. Tugma `:focus-visible` da `3px solid orange` ramka olsin, undan `2px` uzoqda.
--- page
height=310
--- starter
<style>
  body { background: #f8fafc; }
  .kartochka { width: 220px; background: white; border: 1px #e2e8f0; }
  .kartochka img { display: block; width: 220px; height: auto; }
  .rasmcha { width: 48px; height: 48px; background: #bfdbfe; }
  .tab { padding: 8px; }
  .tab:hover { border-bottom: 3px solid #2563eb; }
  button { outline: none; }
</style>

<div class="kartochka"><img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450"></div>
<div class="rasmcha"></div>
<p><span class="tab">Tavsif</span><span class="tab">Izohlar</span> <button>Saqlash</button></p>
--- checks
const g = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return getComputedStyle(e); };
const k = g(".kartochka");
teng([k.borderTopWidth, k.borderTopStyle, k.borderTopColor], ["1px", "solid", "rgb(226, 232, 240)"], ".kartochka chegarasi: qalinlik, uslub, rang");
teng(k.borderTopLeftRadius, "12px", ".kartochka border-radius");
teng(k.boxShadow, "rgba(0, 0, 0, 0.15) 0px 4px 12px 0px", ".kartochka box-shadow");
tekshir(["hidden", "clip"].includes(k.overflowX), "Rasm burchakdan chiqmasin: overflow: hidden");
const r = g(".rasmcha");
tekshir(r.borderTopLeftRadius === "50%" || parseFloat(r.borderTopLeftRadius) >= 24, ".rasmcha doira bo'lsin: border-radius: 50%");
const t = g(".tab");
teng([t.borderBottomWidth, t.borderBottomStyle, t.borderBottomColor], ["3px", "solid", "rgba(0, 0, 0, 0)"], ".tab ning boshlang'ich pastki chegarasi");
const q = s => [...document.styleSheets].flatMap(x => [...x.cssRules]).filter(x => x.selectorText === s).at(-1);
const h = q(".tab:hover");
tekshir(h, ".tab:hover qoidasi qolsin");
teng(h.style.borderBottomColor, "rgb(37, 99, 235)", ".tab:hover chegara rangi");
const f = q("button:focus-visible") || q(":focus-visible");
tekshir(f, "button:focus-visible qoidasini yozing");
teng([f.style.outlineWidth, f.style.outlineStyle, f.style.outlineColor, f.style.outlineOffset], ["3px", "solid", "orange", "2px"], "Fokus ramkasi: qalinlik, uslub, rang, uzoqlik");
--- solution
<style>
  body { background: #f8fafc; }
  .kartochka { width: 220px; background: white; border: 1px solid #e2e8f0; border-radius: 12px; box-shadow: 0 4px 12px rgb(0 0 0 / 15%); overflow: hidden; }
  .kartochka img { display: block; width: 220px; height: auto; }
  .rasmcha { width: 48px; height: 48px; background: #bfdbfe; border-radius: 50%; }
  .tab { padding: 8px; border-bottom: 3px solid transparent; }
  .tab:hover { border-bottom-color: #2563eb; }
  button:focus-visible { outline: 3px solid orange; outline-offset: 2px; }
</style>

<div class="kartochka"><img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450"></div>
<div class="rasmcha"></div>
<p><span class="tab">Tavsif</span><span class="tab">Izohlar</span> <button>Saqlash</button></p>
--- hints
- Chegara ko'rinmayotganining sababi: uslub (solid) yozilmagan.
- Rasmni burchakdan qirqadigan xossa — overflow: hidden.
- :hover da faqat border-bottom-color o'zgarsin.
