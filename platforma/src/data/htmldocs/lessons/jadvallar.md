Jadval — qator va ustun kesishgan joyda ma'no bo'lgan ma'lumot: narxlar, dars jadvali, solishtirish. Uni bo'sh joy yoki `<div>` lar bilan ham «chizish» mumkin, lekin ekran o'quvchi unda «narx: 4000, mahsulot: non» deb ayta olmaydi.

## To'liq jadval

```html run height=230
<table>
  <caption>Non narxlari, yanvar</caption>
  <thead>
    <tr>
      <th scope="col">Mahsulot</th>
      <th scope="col">Og'irligi</th>
      <th scope="col">Narxi, so'm</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Oq non</th>
      <td>450 g</td>
      <td>4 000</td>
    </tr>
    <tr>
      <th scope="row">Patir</th>
      <td>600 g</td>
      <td>9 000</td>
    </tr>
  </tbody>
</table>
<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 12px; text-align: left; }
</style>
```

| Teg | Vazifasi |
| --- | --- |
| `<table>` | Jadvalning o'zi |
| `<caption>` | Nomi. `<table>` ning **birinchi** bolasi |
| `<thead>`, `<tbody>`, `<tfoot>` | Bosh, asosiy va yakuniy qatorlar |
| `<tr>` | Qator |
| `<th>` | Sarlavha katagi |
| `<td>` | Oddiy katak |

HTML jadvalda **ustun tegi yo'q**: qatorlar yoziladi, ustunlar kataklar tartibidan hosil bo'ladi. Shuning uchun har qatorda kataklar soni teng bo'lsin.

Chegara chiziqlari sukut bo'yicha chiqmaydi, ularni CSS beradi. `border-collapse: collapse` qo'shni chiziqlarni birlashtiradi. Eski qo'llanmalardagi `border="1"`, `cellpadding`, `bgcolor` atributlarini ishlatmang.

## th va scope

`<th>` — qalin matn emas, **sarlavha**. `scope` u nimaning sarlavhasi ekanini aytadi:

- `scope="col"` — shu ustunning;
- `scope="row"` — shu qatorning.

Ekran o'quvchi ikkinchi qator oxiriga borganda «Patir, narxi: 9 000» deydi. Hammasi `<td>` bo'lsa, faqat «9 000» eshitiladi va foydalanuvchi bu nima ekanini eslashga majbur.

## caption yoki sarlavha

`<caption>` jadvalga bog'langan: ekran o'quvchi jadvalga kirishda uni aytadi. Shuning uchun nom jadvalniki bo'lsa — `<caption>`, butun bo'limniki bo'lsa — `<h2>`. Joyini CSS'da `caption-side: bottom` bilan pastga tushirsa bo'ladi.

## Kataklarni birlashtirish

- `colspan="2"` — katak **o'ngga** qarab ikki ustunni egallaydi;
- `rowspan="2"` — **pastga** qarab ikki qatorni egallaydi.

```html run height=230
<table>
  <caption>Dars jadvali</caption>
  <thead>
    <tr><th scope="col">Vaqt</th><th scope="col">Dushanba</th><th scope="col">Seshanba</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">9:00</th><td rowspan="2">HTML</td><td>CSS</td></tr>
    <tr><th scope="row">10:00</th><td>Mashq</td></tr>
    <tr><th scope="row">11:00</th><td colspan="2">Loyiha ustida ish</td></tr>
  </tbody>
</table>
<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 12px; }
</style>
```

Birlashtirilgan katak egallagan joyga **boshqa katak yozilmaydi**. Ikkinchi qatorda `HTML` hali davom etyapti, shuning uchun unda faqat bitta `<td>` bor. Jadval «qiyshayib» ketsa, har qatorni sanang: oddiy katak 1, `colspan="2"` — 2, yuqoridan tushgan `rowspan` ham 1.

Imkon bo'lsa, birlashtirmang: murakkab jadval telefonda ham, ekran o'quvchida ham qiyin. Ikki oddiy jadval ko'pincha yaxshiroq.

## Yakuniy qator

```html run height=190
<table>
  <caption>Buyurtma</caption>
  <tbody>
    <tr><th scope="row">Oq non, 3 ta</th><td>12 000</td></tr>
    <tr><th scope="row">Patir, 1 ta</th><td>9 000</td></tr>
  </tbody>
  <tfoot>
    <tr><th scope="row">Jami</th><td>21 000</td></tr>
  </tfoot>
</table>
<style>
  th, td { padding: 4px 16px 4px 0; text-align: left; }
  td { text-align: right; font-variant-numeric: tabular-nums; }
</style>
```

Sonlar **o'ngga** tekislanadi va raqamlar bir xil enli bo'ladi (`tabular-nums`): shunda birlik birlik ostiga, minglik minglik ostiga tushadi va solishtirish oson.

Uzun jadval chop etilganda `<thead>` har sahifada takrorlanadi. Buning uchun ham qismlarga ajratish foydali.

## Telefonda

Keng jadval telefon ekraniga sig'maydi va butun sahifani yonga surib yuboradi. Eng oddiy yechim — jadvalning **o'zini** suriladigan qutiga solish:

```html run height=130
<div class="siljish" role="region" aria-label="Haftalik savdo" tabindex="0">
  <table>
    <tr><th scope="col">Du</th><th scope="col">Se</th><th scope="col">Cho</th><th scope="col">Pa</th><th scope="col">Ju</th><th scope="col">Sha</th><th scope="col">Yak</th></tr>
    <tr><td>1 200 000</td><td>1 350 000</td><td>980 000</td><td>1 410 000</td><td>1 900 000</td><td>2 450 000</td><td>2 100 000</td></tr>
  </table>
</div>
<style>
  .siljish { overflow-x: auto; max-width: 340px; border: 1px solid #cbd5e1; }
  th, td { padding: 8px 14px; white-space: nowrap; }
</style>
```

`tabindex="0"` klaviatura bilan ishlaydigan odam qutiga kirib, strelkalar bilan sura olishi uchun kerak.

## Jadval nima uchun emas

- **Sahifa joylashuvi uchun emas.** 2000-yillarda menyu va ustunlar jadval bilan yasalgan. Hozir buning uchun CSS Grid va Flexbox bor.
- Bitta ustun — [ro'yxat](/html-css/royxatlar).
- Nom va qiymat juftligi — ko'pincha `<dl>`.

Istisno — elektron xat: pochta dasturlari zamonaviy CSS'ni yomon tushunadi, xat shablonlari hali ham jadvalda.

## Xulosa

- `caption` — nom, `th` va `scope` — sarlavhalar, `td` — ma'lumot.
- `colspan` o'ngga, `rowspan` pastga, egallangan joyga katak yozilmaydi.
- Sonlar o'ngga tekislanadi, keng jadval suriladigan qutida.
- Joylashuv uchun jadval ishlatilmaydi.

--- task
Chiptalar jadvalini to'liq holga keltiring:

1. Birinchi bola — `<caption>`: `Muzey chiptalari`.
2. Birinchi qator `<thead>` da, qolgan uchtasi `<tbody>` da.
3. Ustun sarlavhalari (`Yo'nalish`, `Kattalar`, `Bolalar`) — `<th scope="col">`.
4. Har qatorning birinchi katagi — `<th scope="row">`.
5. Oxirgi qatorda `Kirish bepul` ikki ustunni egallasin, ortiqcha katak qolmasin.
--- page
height=230
--- starter
<table>
  <tr><td><b>Yo'nalish</b></td><td><b>Kattalar</b></td><td><b>Bolalar</b></td></tr>
  <tr><td>Asosiy zal</td><td>30 000</td><td>15 000</td></tr>
  <tr><td>Ko'rgazma</td><td>20 000</td><td>10 000</td></tr>
  <tr><td>Bog'</td><td>Kirish bepul</td><td></td></tr>
</table>

<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 12px; text-align: left; }
</style>
--- checks
const toza = x => x.textContent.trim().replace(/\s+/g, " ").replace(/[’‘ʻ]/g, "'");
const t = document.querySelector("table");
tekshir(t, "<table> joyida qolsin");
tekshir(t.firstElementChild && t.firstElementChild.tagName === "CAPTION", "<table> ning birinchi bolasi <caption> bo'lsin");
teng(toza(t.caption), "Muzey chiptalari", "<caption>");
tekshir(t.tHead, "<thead> kerak");
teng(t.tHead.rows.length, 1, "<thead> dagi qatorlar soni");
tekshir(/<tbody/i.test(kod) && t.tBodies.length === 1, "Bitta <tbody> yozing");
teng(t.tBodies[0].rows.length, 3, "<tbody> dagi qatorlar soni");
teng([...t.tHead.rows[0].cells].map(c => `${c.tagName} ${c.getAttribute("scope")} ${toza(c)}`), ["TH col Yo'nalish", "TH col Kattalar", "TH col Bolalar"], "Ustun sarlavhalari");
teng([...t.tBodies[0].rows].map(r => `${r.cells[0].tagName} ${r.cells[0].getAttribute("scope")} ${toza(r.cells[0])}`), ["TH row Asosiy zal", "TH row Ko'rgazma", "TH row Bog'"], "Qator sarlavhalari");
const o = t.tBodies[0].rows[2];
teng(o.cells.length, 2, "Oxirgi qatordagi kataklar soni");
teng([toza(o.cells[1]), o.cells[1].colSpan], ["Kirish bepul", 2], "Birlashgan katak: matni va colspan");
teng(t.querySelectorAll("b").length, 0, "<b> lar soni (th o'zi qalin)");
teng([toza(t.tBodies[0].rows[0].cells[1]), toza(t.tBodies[0].rows[1].cells[2])], ["30 000", "10 000"], "Narxlar");
--- solution
<table>
  <caption>Muzey chiptalari</caption>
  <thead>
    <tr><th scope="col">Yo'nalish</th><th scope="col">Kattalar</th><th scope="col">Bolalar</th></tr>
  </thead>
  <tbody>
    <tr><th scope="row">Asosiy zal</th><td>30 000</td><td>15 000</td></tr>
    <tr><th scope="row">Ko'rgazma</th><td>20 000</td><td>10 000</td></tr>
    <tr><th scope="row">Bog'</th><td colspan="2">Kirish bepul</td></tr>
  </tbody>
</table>

<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 12px; text-align: left; }
</style>
--- hints
- caption table ochilishi bilan, thead dan oldin yoziladi.
- th ichida b kerak emas: sarlavha o'zi qalin chiqadi.
- colspan="2" qo'ygach, yonidagi bo'sh td ni o'chiring.
