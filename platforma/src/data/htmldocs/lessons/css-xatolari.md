CSS xatosi **jim** turadi: qizil matn yo'q, konsol toza, sahifa shunchaki noto'g'ri. Ko'pchilik shunda tasodifiy xossalarni qo'shib-olib ko'radi. Professional esa savollarni **tartib bilan** beradi va odatda bir-ikki daqiqada sababni topadi.

## To'rt savol, shu tartibda

Elementni o'ng tugma → **Inspect** bilan oching. Asboblarning o'zi bilan [Dasturchi asboblari](/html-css/dasturchi-asboblari) mavzusida tanishgansiz, bu yerda — ulardan foydalanish tartibi.

**1. Qoida elementga yetib keldimi?** Styles panelida qoidangiz umuman **yo'q** bo'lsa: selektor mos emas, fayl ulanmagan yoki eskisi keshda qolgan.

**2. Yetib kelgan, lekin yutqazdimi?** Ustiga **chizilgan** xossa — boshqasi kuchliroq. Yonida sariq uchburchak bo'lsa, brauzer qatorni **tushunmagan**: imlo xatosi yoki noto'g'ri qiymat.

**3. Ishlayapti, lekin ta'siri yo'qmi?** Xira ko'rsatilgan xossa va «i» belgisi: masalan, `inline` elementga `width`, flex bo'lmagan elementga `gap`. Chrome sababini ham yozadi.

**4. Muammo boshqa elementdami?** Ko'pincha aybdor — **ota**: tor idish, `overflow: hidden`, flex yoki yangi qatlam konteksti. **Computed** bo'limidagi quti chizmasiga va ota elementlarga qarang.

## Birinchi savol: qoida yetib kelmadi

```html run bad height=130
<style>
  .narx { color: green; }
  .chegirma: { color: red; }
  .eslatma { background: #fef08a; }
  /* izoh yopilmagan
  .tugma { color: blue; }
</style>
<p class="narx">Yashil: ishladi</p>
<p class="chegirma">Qizil bo'lishi kerak edi</p>
<p class="tugma">Ko'k bo'lishi kerak edi</p>
```

Ikki klassik sabab:

- selektordagi ortiqcha `:` — butun qoida tashlanadi;
- yopilmagan `/*` — undan keyingi **hamma narsa** izoh.

Yopilmagan `}` ham shunday: keyingi qoidalar oldingisining ichiga «kirib» ketadi. Belgisi: faylning qaysidir joyidan pastda **hech narsa** ishlamaydi. Xatoni o'sha chegaradan qidiring.

Fayl umuman ulanganini tekshirish: `body { outline: 5px solid red }`. Ramka chiqmasa, muammo CSS'da emas, `<link>` yoki keshda (`Ctrl+Shift+R`).

## Ikkinchi savol: qator tushunilmadi

```css
/* xato */ width: calc(100%-20px);
/* xato */ margin: 10 px;
/* xato */ color: #12345;
/* xato */ transition: 0.3;
```

Har birida brauzer faqat **shu qatorni** tashlaydi: `calc` da bo'sh joy yo'q, birlik ajralib qolgan, rang besh belgili, vaqt birliksiz.

Bitta nuqta-vergul unutilsa, **ikki** qator yo'qoladi: `color: red background: blue` — bitta tushunarsiz qiymat.

## Chegaralarni ko'rish

Kim qayerda turganini bilish uchun eng tez usul:

```html run height=190
<style>
  * { outline: 1px solid rgb(220 38 38 / 60%); }
  .q { display: flex; gap: 10px; width: 300px; }
  .q p { margin: 0; flex: 1; }
  .keng { width: 420px; }
</style>
<div class="q"><p>Birinchi</p><p>Ikkinchi</p></div>
<h3>Sarlavha va uning oralig'i</h3>
<div class="keng">Aybdor: idishdan keng element</div>
```

`border` emas, aynan `outline`: u joy egallamaydi va tekshirayotgan narsangizni surib yubormaydi.

## Yonga suriladigan sahifa

Telefonda sahifa yonga surilyapti, lekin qaysi element keng — ko'rinmaydi. Konsolda:

```js
const en = document.documentElement.clientWidth;
for (const e of document.querySelectorAll("*")) {
  if (e.getBoundingClientRect().right > en + 1) console.log(e);
}
```

Odatdagi aybdorlar: `width: 100vw`, qat'iy `width`, uzun bo'linmas so'z, o'lchamsiz rasm, `min-width: 0` siz flex bolasi, manfiy `margin`. `body { overflow-x: hidden }` yozish — tuzatish emas, yashirish: mazmun kesiladi, `position: sticky` esa buziladi.

## Yarmiga bo'lish

Sabab ko'rinmasa, taxmin qilmang, **maydonni toraytiring**:

1. Styles panelida xossalarni bittalab o'chirib ko'ring. Qaysi birida muammo yo'qoldi?
2. Bo'lmasa, HTML'dan yarmini vaqtincha olib tashlang. Muammo qoldimi? Demak u qolgan yarmida.
3. Bir necha qadamda besh-o'n qatorli **eng kichik misol** qoladi. Ko'pincha javob shu yerda o'zi ko'rinadi. Ko'rinmasa — yordam so'rash uchun ham aynan shu misol kerak.

Oldin ishlagan bo'lsa, `git bisect` qaysi commit buzganini o'zi topib beradi.

## Belgidan sababga

| Belgi | Birinchi tekshiriladigan narsa |
| --- | --- |
| `z-index: 9999` ham yordam bermadi | Otada `transform`, `opacity` yoki `z-index`: [Qatlamlar](/html-css/qatlamlar) |
| `position: sticky` yopishmayapti | Otada `overflow`, `top` yozilmagan |
| `height: 100%` ishlamayapti | Otaning balandligi berilmagan |
| Rasm tagida ingichka oraliq | Rasm satrda turibdi: `display: block` |
| Tepada kutilmagan bo'shliq | Bolaning `margin` i chiqib ketgan: [Margin birikishi](/html-css/margin-birikishi) |
| Flex bolasi torayishni istamayapti | `min-width: 0` |
| `@media` ishlamayapti | `viewport` tegi, qoidalar tartibi |
| `:hover` telefonda yopishib qoldi | `@media (hover: hover)` |
| Faqat Safari'da buzilgan | [Brauzer mosligi](/html-css/brauzer-mosligi) |

## Mashina topsin

- **HTML validator** ([validator.w3.org](https://validator.w3.org)): yopilmagan teg CSS xatosiga juda o'xshaydi. `<p>` ichiga `<div>` qo'ysangiz, brauzer uni jimgina tashqariga chiqaradi va selektoringiz ishlamay qoladi.
- **Stylelint** — CSS uchun tekshiruvchi: noma'lum xossa, takror qoida, xato rang. VS Code'da yozayotganingizda chizib turadi.
- **Prettier** — kodni bir xil ko'rinishga keltiradi: yopilmagan qavs darhol ko'zga tashlanadi.

## Xulosa

- Tartib: yetib keldimi, yutdimi, ta'siri bormi, ota nima qilyapti.
- Bir joydan pastda hammasi ishlamasa — yopilmagan `}` yoki `/*`.
- `outline` chegarani ko'rsatadi, joylashuvni buzmaydi.
- Topilmasa, yarmiga bo'lib, eng kichik misolgacha toraytiring.

--- task
Sahifada **olti** xato bor. Kutilgan ko'rinish:

1. `h2` rangi `rgb(29, 78, 216)`.
2. `.xabar` foni `#fef9c3`, ichki oralig'i `12px`.
3. `.panel` eni idishdan `40px` tor.
4. `.belgi` 40×40 pikselli doira.
5. `.menyu` bandlari orasi `16px`.
6. `.ogohlik` matni qizil (`rgb(185, 28, 28)`).

Faqat CSS'ni tuzating, `!important` ishlatmang.
--- page
height=330
--- starter
<style>
  h2 { color: 1d4ed8; }
  .xabar { background: #fef9c3 padding: 12px; }
  .panel { width: calc(100%-40px); background: #e2e8f0; }
  .belgi { width: 40px; height: 40px; border-radius: 50%; background: #16a34a; }
  .menyu { gap: 16px; padding: 0; list-style: none; }
  .menyu li { display: inline-block; }
  p .ogohlik { color: rgb(185, 28, 28); }
</style>

<h2>Buyurtma</h2>
<p class="xabar">Yetkazib berish bepul.</p>
<div class="panel">Panel</div>
<span class="belgi"></span>
<ul class="menyu"><li>Non</li><li>Choy</li><li>Holva</li></ul>
<p class="ogohlik">Bugun soat oltigacha.</p>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s)), r = s => q(s).getBoundingClientRect(), li = [...document.querySelectorAll(".menyu li")];
tekshir(li.length === 3, "HTML o'zgarmasin: .menyu li");
for (const s of ["h2", ".xabar", ".panel", ".belgi", ".ogohlik"]) q(s);
tekshir(!/!\s*important|\sstyle=/.test(kod), "!important va style atributi ishlatmang");
teng(g("h2").color, "rgb(29, 78, 216)", "1. h2 rangi");
teng([g(".xabar").backgroundColor, g(".xabar").paddingTop], ["rgb(254, 249, 195)", "12px"], "2. .xabar foni va padding");
teng(Math.round(q(".panel").parentElement.clientWidth - parseFloat(getComputedStyle(q(".panel").parentElement).paddingLeft) * 2 - r(".panel").width), 40, "3. .panel idishdan necha piksel tor");
teng([Math.round(r(".belgi").width), Math.round(r(".belgi").height), g(".belgi").borderTopLeftRadius], [40, 40, "50%"], "4. .belgi eni, bo'yi, radiusi");
teng([Math.round(li[1].getBoundingClientRect().left - li[0].getBoundingClientRect().right), Math.round(li[1].getBoundingClientRect().top - li[0].getBoundingClientRect().top)], [16, 0], "5. .menyu bandlari orasi va balandlik farqi");
teng(g(".ogohlik").color, "rgb(185, 28, 28)", "6. .ogohlik rangi");
--- solution
<style>
  h2 { color: #1d4ed8; }
  .xabar { background: #fef9c3; padding: 12px; }
  .panel { width: calc(100% - 40px); background: #e2e8f0; }
  .belgi { display: block; width: 40px; height: 40px; border-radius: 50%; background: #16a34a; }
  .menyu { display: flex; gap: 16px; padding: 0; list-style: none; }
  .ogohlik { color: rgb(185, 28, 28); }
</style>

<h2>Buyurtma</h2>
<p class="xabar">Yetkazib berish bepul.</p>
<div class="panel">Panel</div>
<span class="belgi"></span>
<ul class="menyu"><li>Non</li><li>Choy</li><li>Holva</li></ul>
<p class="ogohlik">Bugun soat oltigacha.</p>
--- hints
- Birinchi uchtasida qator tushunilmagan: #, nuqta-vergul, calc ichidagi bo'sh joy.
- span satr elementi: width va height unga ta'sir qilmaydi. gap esa faqat flex va grid'da ishlaydi.
- p .ogohlik — «p ichidagi .ogohlik». Bu yerda p ning o'zi .ogohlik.
