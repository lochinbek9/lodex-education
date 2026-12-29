CSS uchun sahifadagi har narsa — to'rtburchak **quti**: sarlavha, havola, hatto bitta qalin so'z. «Nega bu blok sig'mayapti», «bu oraliq qayerdan chiqdi» degan savollarning javobi shu qutining to'rt qatlamida.

## To'rt qatlam

```html run height=170
<style>
  .quti {
    width: 200px;
    padding: 20px;
    border: 6px solid #2563eb;
    margin: 24px;
    background: #dbeafe;
  }
</style>
<div class="quti">Mazmun</div>
<script>
  console.log(document.querySelector(".quti").offsetWidth); // 252
</script>
```

Ichkaridan tashqariga:

1. **content** — mazmun joyi;
2. **padding** — mazmun bilan chegara orasi. Fon **shu yerga ham** bo'yaladi;
3. **border** — chegara;
4. **margin** — boshqa qutilargacha oraliq. Doim **shaffof**.

`width: 200px` yozdik, ekranda esa 252 piksel chiqdi: 200 + 20 + 20 + 6 + 6. Chunki sukut bo'yicha `width` — faqat **mazmun** kengligi.

## box-sizing: border-box

Bu hisob noqulay: `width: 100%` li maydonga `padding` qo'shsangiz, u otasidan chiqib ketadi.

```html run height=170
<style>
  .ota { width: 300px; background: #e2e8f0; padding: 6px 0; }
  .ota input { width: 100%; padding: 8px 16px; border: 2px solid #475569; margin: 4px 0; box-sizing: content-box; }
  .ota .togri { box-sizing: border-box; }
</style>
<div class="ota">
  <input value="Chiqib ketdi" aria-label="content-box">
  <input class="togri" value="Joyida" aria-label="border-box">
</div>
```

`border-box` da `width` — chegaradan chegaragacha: `padding` va `border` ichkaridan joy oladi. Deyarli har loyiha shu qator bilan boshlanadi:

```css
*, *::before, *::after { box-sizing: border-box; }
```

`margin` ikkala holatda ham kenglikka **kirmaydi**.

## Qisqa yozuv

| Yozuv | Tomonlar |
| --- | --- |
| `padding: 10px` | To'rttasi |
| `padding: 10px 20px` | Yuqori-past, yonlar |
| `padding: 10px 20px 30px` | Yuqori, yonlar, past |
| `padding: 10px 20px 30px 40px` | Yuqori, o'ng, past, chap: soat strelkasi bo'yicha |

Bitta tomon: `padding-left`, `margin-top`. Yangi nomlari yo'nalishga bog'liq emas:

- `padding-inline` — matn yo'nalishidagi ikki tomon (bizda chap va o'ng);
- `margin-block` — yuqori va past.

Arabcha kabi o'ngdan yoziladigan tillarda `margin-inline-start` o'zi o'ng tomonga o'tadi. Markazga qo'yish uchun `margin-inline: auto` ham qulay: yuqori va pastki oraliqqa tegmaydi.

## padding yoki margin?

- Fon shu joyga bo'yalsinmi, bosilsinmi? — `padding`.
- Boshqa elementdan uzoqlashsinmi? — `margin`.

Havola yoki tugmani kattaroq qilish uchun — `padding`: `margin` bosilmaydi.

`margin` **manfiy** bo'lishi mumkin (elementni tortadi), `padding` esa yo'q.

## Balandlik

Balandlikni mazmunga qoldiring. `height: 200px` yozsangiz, matn ko'payganda yoki shrift kattalashganda toshib chiqadi:

```html run height=230
<style>
  .qattiq { height: 50px; background: #fecaca; width: 220px; margin-bottom: 60px; }
  .yumshoq { min-height: 50px; background: #bbf7d0; width: 220px; }
</style>
<div class="qattiq">height: matn uzun bo'lsa, qutidan chiqib, pastdagini bosib qoladi</div>
<div class="yumshoq">min-height: matn uzun bo'lsa, quti o'zi cho'ziladi</div>
```

Kamida shuncha bo'lsin desangiz — `min-height`.

## Satr ichidagi qutilar

`<a>`, `<span>`, `<strong>` ham quti, lekin qoidasi boshqa: `width` va `height` ta'sir qilmaydi, yuqori va pastki `padding` ko'rinadi-yu, qatorlarni surmaydi. Sababi va yechimi [display](/html-css/display) mavzusida.

## Qutini ko'rish

DevTools'da elementni tanlang: **Computed** bo'limida quti chizmasi, sahifada esa mazmun ko'k, `padding` yashil, `margin` to'q sariq bo'yaladi. «Bu oraliq kimniki?» degan savolga javob shu yerda.

Hammasini birdan ko'rish uchun vaqtincha:

```css
* { outline: 1px solid tomato; }
```

`outline` joy egallamaydi, shuning uchun joylashuv o'zgarmaydi. `border` bilan qilsangiz, hammasi surilib ketadi.

JavaScript'da `offsetWidth` chegara bilan, `clientWidth` chegarasiz o'lchaydi: [Element o'lchami](/javascript/element-olchami).

## Xulosa

- content, padding, border, margin. Fon padding'gacha, margin shaffof.
- `box-sizing: border-box` — hammasiga, loyiha boshida.
- To'rt qiymat soat strelkasi bo'yicha: yuqori, o'ng, past, chap.
- `height` o'rniga `min-height`.

--- task
Ikki ustun yonma-yon turishi kerak edi, lekin ikkinchisi pastga tushib ketdi: 50% + 50% ga `padding` va `border` qo'shilyapti.

1. **Hamma** elementga `border-box` bering (`*` selektori bilan), ustunlar yonma-yon tursin.
2. `.ustun` ning ichki oralig'i: yuqori-past `12px`, yonlari `24px`, bitta qisqa yozuvda.
3. `.izoh` dagi qat'iy `height` o'rniga eng kam balandlik `60px` bo'lsin.
4. `.izoh` ustunlardan `16px` pastda tursin (`margin-top`).
--- page
height=260
--- starter
<style>
  .qator { font-size: 0; }
  .ustun { display: inline-block; width: 50%; font-size: 16px; padding: 20px; border: 3px solid #2563eb; background: #dbeafe; }
  .izoh { height: 20px; background: #fef3c7; padding: 10px; }
</style>

<div class="qator">
  <div class="ustun">Birinchi ustun</div><div class="ustun">Ikkinchi ustun</div>
</div>
<div class="izoh">Izoh matni uzun bo'lishi mumkin, shuning uchun qutining balandligi o'zi moslashsin. Yana bir gap qo'shamiz.</div>
--- checks
const u = [...document.querySelectorAll(".ustun")], i = document.querySelector(".izoh");
tekshir(u.length === 2 && i, "HTML o'zgarmasin");
const g = (e, k) => getComputedStyle(e)[k];
teng([g(u[0], "boxSizing"), g(i, "boxSizing"), g(document.querySelector(".qator"), "boxSizing")], ["border-box", "border-box", "border-box"], "box-sizing (.ustun, .izoh, .qator)");
teng(u[0].getBoundingClientRect().top, u[1].getBoundingClientRect().top, "Ustunlarning yuqori chegarasi (yonma-yon)");
teng([g(u[0], "paddingTop"), g(u[0], "paddingRight"), g(u[0], "paddingBottom"), g(u[0], "paddingLeft")], ["12px", "24px", "12px", "24px"], ".ustun padding");
tekshir(/padding\s*:\s*12px\s+24px\s*[;}]/.test(kod), "Oraliqni qisqa yozuvda bering: padding: 12px 24px");
teng(g(i, "minHeight"), "60px", ".izoh min-height");
const q = [...document.styleSheets].flatMap(x => [...x.cssRules]).filter(r => r.selectorText === ".izoh");
tekshir(q.every(r => !r.style.height), ".izoh da height qolmasin");
teng(g(i, "marginTop"), "16px", ".izoh margin-top");
--- solution
<style>
  * { box-sizing: border-box; }
  .qator { font-size: 0; }
  .ustun { display: inline-block; width: 50%; font-size: 16px; padding: 12px 24px; border: 3px solid #2563eb; background: #dbeafe; }
  .izoh { min-height: 60px; margin-top: 16px; background: #fef3c7; padding: 10px; }
</style>

<div class="qator">
  <div class="ustun">Birinchi ustun</div><div class="ustun">Ikkinchi ustun</div>
</div>
<div class="izoh">Izoh matni uzun bo'lishi mumkin, shuning uchun qutining balandligi o'zi moslashsin. Yana bir gap qo'shamiz.</div>
--- hints
- * { box-sizing: border-box; } eng yuqorida tursin.
- Ikki qiymatli yozuvda birinchisi yuqori-past, ikkinchisi yonlar.
- height ni min-height ga almashtiring.
