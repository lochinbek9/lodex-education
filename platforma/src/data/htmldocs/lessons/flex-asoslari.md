Logotip chapda, menyu o'ngda, ikkalasi bir chiziqda. Oddiy oqimda bu qiyin ish edi, **flexbox** bilan — uch qator. Flex elementlarni **bitta yo'nalishda** teradi va ular orasidagi bo'sh joyni o'zi taqsimlaydi.

## Idish va bolalar

```html run height=100
<style>
  .qator { display: flex; gap: 12px; background: #e2e8f0; padding: 8px; }
  .qator div { background: #93c5fd; padding: 10px 16px; }
</style>
<div class="qator">
  <div>Bir</div>
  <div>Ikki</div>
  <div>Uch, matni uzunroq</div>
</div>
```

`display: flex` **otaga** yoziladi va uning **bevosita bolalariga** ta'sir qiladi. Nevaralar oddiy oqimda qoladi. Shuning uchun ko'p uchraydigan savolga javob: «flex berdim, ishlamadi» — ko'pincha noto'g'ri elementga berilgan.

Bitta qatorning o'zi nimalarni o'zgartirdi:

- bolalar yonma-yon turdi, har birining eni **mazmunicha**;
- hammasining bo'yi **eng balandiga** tenglashdi;
- `inline` bolalar ham blokka aylandi, ularga `width` va `margin` ishlaydi;
- `margin` lar birikmaydi, `float` va `vertical-align` ta'sirsiz.

## Ikki o'q

Flex'ning hamma xossasi ikki o'qqa bog'langan:

- **asosiy o'q** — elementlar teriladigan yo'nalish;
- **ko'ndalang o'q** — unga perpendikulyar.

Yo'nalishni `flex-direction` belgilaydi:

| Qiymat | Asosiy o'q |
| --- | --- |
| `row` | Matn yo'nalishida, bizda chapdan o'ngga (sukut bo'yicha) |
| `column` | Yuqoridan pastga |
| `row-reverse`, `column-reverse` | Teskari |

```html run height=190
<style>
  .ustun { display: flex; flex-direction: column; gap: 8px; width: 200px; }
  .ustun div { background: #bbf7d0; padding: 8px 12px; }
</style>
<div class="ustun">
  <div>Bosh sahifa</div>
  <div>Kurslar</div>
  <div>Aloqa</div>
</div>
```

`column` da o'qlar **almashadi**: endi asosiy o'q vertikal. `justify-content` doim asosiy o'q bo'yicha ishlagani uchun u ustunda yuqori-pastni boshqaradi. Ko'p chalkashlik shundan.

## gap

`gap` — bolalar **orasidagi** masofa. Chetlarda ortiqcha joy qolmaydi, birinchi va oxirgi uchun alohida qoida kerak emas.

```css
.a { gap: 12px; }
.b { gap: 8px 20px; }
```

Ikki qiymat bo'lsa: qatorlar orasi, ustunlar orasi. Eski kodda `margin-right` va `:last-child { margin-right: 0 }` juftligi uchraydi, `gap` uni to'liq almashtiradi.

## Sig'masa nima bo'ladi

Sukut bo'yicha flex **bitta qatorda** qoladi: avval bolalar mazmuni sig'adigan eng tor holatgacha siqiladi, keyin toshib chiqadi. `flex-wrap: wrap` yangi qatorga o'tishga ruxsat beradi. Oyna enini o'zgartirib ko'ring:

```html run height=190 en
<style>
  ul { list-style: none; margin: 0 0 14px; padding: 8px; display: flex; gap: 8px; background: #e2e8f0; }
  .wrap { flex-wrap: wrap; }
  li { background: #fde68a; padding: 6px 12px; }
</style>
<ul class="wrap">
  <li>HTML</li><li>CSS</li><li>JavaScript</li><li>Python</li><li>SQL</li><li>Git va GitHub</li><li>Algoritmlar</li>
</ul>
```

Teglar, tugmalar guruhi va menyu uchun `wrap` deyarli doim kerak: telefon tor, foydalanuvchining shrifti esa sizniki bilan bir xil emas.

`wrap` bilan har qator **alohida** hisoblanadi, qatorlar bir-biri bilan ustun bo'lib tekislanmaydi. Ustunlar ham bir chiziqda kerak bo'lsa — bu [grid](/html-css/grid-asoslari) ishi.

## order va teskari tartib

`order: -1` elementni birinchi ko'rsatadi, `row-reverse` hammasini teskari teradi. Lekin ular faqat **ko'rinishni** o'zgartiradi: `Tab` va ekran o'quvchi HTML tartibida yuraveradi. Ekranda o'ngdan chapga sakraydigan fokus odamni adashtiradi.

Qoida: tartib ma'noli bo'lsa, HTML'ni to'g'rilang. `order` — faqat bezak uchun.

## Flex yoki grid?

| Savol | Yechim |
| --- | --- |
| Bir qator yoki bir ustun, o'lchami mazmunga bog'liq | Flex |
| Qator **va** ustun birga tekislanishi kerak | Grid |
| Menyu, tugmalar, ikonka va matn | Flex |
| Sahifa skeleti, kartochkalar to'ri | Grid |

Ular raqib emas: odatda sahifa grid, uning ichidagi menyu va kartochkalar flex bo'ladi.

## DevTools yordami

Elements oynasida `display: flex` li element yonida **flex** yorlig'i chiqadi. Uni bossangiz, sahifada chiziqlar, `gap` va bo'sh joylar bo'yab ko'rsatiladi. Styles'dagi kichik belgi esa tekislashni sichqoncha bilan tanlab ko'rish imkonini beradi.

## Xulosa

- `display: flex` otaga yoziladi, bevosita bolalarga ta'sir qiladi.
- Asosiy o'qni `flex-direction` belgilaydi, `column` da o'qlar almashadi.
- Oraliq — `gap`, sig'masa — `flex-wrap: wrap`.
- `order` ko'rinishni o'zgartiradi, o'qilish tartibini emas.

--- task
Sahifa boshini flex bilan tering, HTML o'zgarmasin:

1. `.bosh` ichidagi logotip va menyu **bir qatorda** tursin, orasi `24px`.
2. `.menyu` bandlari ham bir qatorda, orasi `12px`. Sig'masa, **yangi qatorga** o'tsin.
3. `.yon` ichidagi havolalar **ustma-ust** tursin, orasi `8px` (flex bilan).
4. `.menyu` ning ro'yxat nuqtalari va ichki oralig'i bo'lmasin.
--- page
height=260 en
--- starter
<style>
  .bosh { background: #e2e8f0; padding: 8px; }
  .menyu { margin: 0; }
  .yon { margin-top: 16px; }
</style>

<header class="bosh">
  <strong>Bilim</strong>
  <ul class="menyu">
    <li><a href="/kurslar">Kurslar</a></li>
    <li><a href="/narxlar">Narxlar</a></li>
    <li><a href="/ustozlar">Ustozlar</a></li>
    <li><a href="/aloqa">Aloqa</a></li>
  </ul>
</header>
<nav class="yon" aria-label="Bo'limlar"><a href="/a">HTML</a><a href="/b">CSS</a><a href="/c">JavaScript</a></nav>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s)), r = e => e.getBoundingClientRect();
await oyna({ en: 700 });
const l = q(".bosh strong"), m = q(".menyu"), li = [...m.querySelectorAll("li")], a = [...q(".yon").querySelectorAll("a")];
tekshir(li.length === 4 && a.length === 3, "HTML o'zgarmasin");
teng(g(".bosh").display, "flex", ".bosh display");
teng(Math.round(r(m).left - r(l).right), 24, "Logotip va menyu orasi");
teng(g(".menyu").display, "flex", ".menyu display");
teng([g(".menyu").listStyleType, g(".menyu").paddingLeft], ["none", "0px"], ".menyu list-style va padding-left");
teng([Math.round(r(li[1]).left - r(li[0]).right), Math.round(r(li[1]).top - r(li[0]).top)], [12, 0], "Menyu bandlari orasi va balandlik farqi");
teng([g(".yon").display, g(".yon").flexDirection], ["flex", "column"], ".yon display va flex-direction");
teng([Math.round(r(a[1]).top - r(a[0]).bottom), Math.round(r(a[2]).top - r(a[1]).bottom)], [8, 8], ".yon havolalari orasi");
await oyna({ en: 260 });
tekshir(r(li[3]).top > r(li[0]).top, "Tor oynada (260px) menyu yangi qatorga o'tmadi: flex-wrap");
await oyna();
--- solution
<style>
  .bosh { background: #e2e8f0; padding: 8px; display: flex; gap: 24px; }
  .menyu { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 12px; }
  .yon { margin-top: 16px; display: flex; flex-direction: column; gap: 8px; }
</style>

<header class="bosh">
  <strong>Bilim</strong>
  <ul class="menyu">
    <li><a href="/kurslar">Kurslar</a></li>
    <li><a href="/narxlar">Narxlar</a></li>
    <li><a href="/ustozlar">Ustozlar</a></li>
    <li><a href="/aloqa">Aloqa</a></li>
  </ul>
</header>
<nav class="yon" aria-label="Bo'limlar"><a href="/a">HTML</a><a href="/b">CSS</a><a href="/c">JavaScript</a></nav>
--- hints
- Flex faqat bevosita bolalarga ta'sir qiladi: .bosh ga ham, .menyu ga ham alohida yozing.
- Yangi qatorga o'tish: flex-wrap: wrap.
- Ustma-ust: flex-direction: column.
