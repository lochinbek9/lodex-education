Sahifani «jonli» qiladigan narsa — elementlarni kod bilan yaratish, qo'shish, ko'chirish va o'chirish.

## Yaratish

```html run height=110
<p>Sahifa mazmuni</p>
<script>
  const xabar = document.createElement("div");
  xabar.className = "xabar";
  xabar.textContent = "Saqlandi!";
  document.body.append(xabar);
  console.log(document.querySelector(".xabar").textContent); // Saqlandi!
</script>
<style>.xabar { padding: 12px; background: #dcfce7; border: 1px solid #86efac; }</style>
```

`createElement` elementni yaratadi, lekin u **hali sahifada emas**. Uni daraxtga qo'yish kerak. Matn tuguni uchun `document.createTextNode("...")` bor.

## Qo'yish metodlari

| Metod | Qayerga |
| --- | --- |
| `el.append(...)` | Ichining oxiriga |
| `el.prepend(...)` | Ichining boshiga |
| `el.before(...)` | O'zidan oldin |
| `el.after(...)` | O'zidan keyin |
| `el.replaceWith(...)` | O'rniga |
| `el.replaceChildren(...)` | Ichidagi hammasining o'rniga |

Hammasi bir necha tugun va **satr** qabul qiladi. Satr matn sifatida qo'yiladi, ya'ni xavfsiz:

```html run height=120
<ol id="r"><li>o'rta</li></ol>
<script>
  const r = document.getElementById("r");
  const li = matn => { const x = document.createElement("li"); x.textContent = matn; return x; };
  r.prepend(li("bosh"));
  r.append(li("oxir"));
  r.before("oldin ");
  r.after("<b>keyin</b>");
  console.log([...r.children].map(x => x.textContent).join(" ")); // bosh o'rta oxir
  console.log(document.querySelector("b")); // null
</script>
```

## HTML bilan qo'yish

HTML satrini aynan bir joyga qo'yish uchun `insertAdjacentHTML(joy, html)`. `innerHTML +=` dan farqi — mavjud elementlarga tegmaydi:

```
beforebegin
<div>
  afterbegin
  ...
  beforeend
</div>
afterend
```

```html run height=80
<ul id="u"><li>1</li></ul>
<script>
  const u = document.getElementById("u");
  u.insertAdjacentHTML("beforeend", "<li><b>2</b></li>");
  console.log(u.innerHTML); // <li>1</li><li><b>2</b></li>
</script>
```

Bu ham `innerHTML` kabi xavfli: foydalanuvchi matnini qo'ymang.

## O'chirish va ko'chirish

`el.remove()` — o'chirish. Ko'chirish uchun o'chirish **shart emas**: element bir vaqtda bir joyda turadi, qo'yish metodi uni eski joyidan o'zi oladi:

```html run height=80
<p id="a">Birinchi</p><p id="b">Ikkinchi</p>
<script>
  const a = document.getElementById("a"), b = document.getElementById("b");
  b.after(a);
  console.log([...document.querySelectorAll("p")].map(x => x.id).join(" ")); // b a
</script>
```

Ro'yxatni saralashda shu qo'l keladi: saralangan elementlarni `append` bilan qayta qo'yish kifoya.

## Nusxalash

`el.cloneNode(true)` — ichi bilan nusxa, `cloneNode(false)` — faqat o'zi. Nusxada `id` ham takrorlanadi, hodisa ishlovchilari esa **ko'chmaydi** (`onclick` atributi bundan mustasno).

## template

Takrorlanadigan qolipni HTML'da `<template>` ichida saqlash qulay. U ekranda ko'rinmaydi:

```html run height=100
<template id="q"><li><b class="ism"></b> — <span class="ball"></span></li></template>
<ul id="r"></ul>
<script>
  const qolip = document.getElementById("q");
  for (const [ism, ball] of [["Aziza", 95], ["Bobur", 88]]) {
    const nusxa = qolip.content.cloneNode(true);
    nusxa.querySelector(".ism").textContent = ism;
    nusxa.querySelector(".ball").textContent = ball;
    document.getElementById("r").append(nusxa);
  }
  console.log(document.querySelectorAll("#r li").length); // 2
</script>
```

`content` — **DocumentFragment**: o'zi yo'q bo'lib, ichidagilari qo'yiladigan «xaltacha».

## Ko'p element qo'shish

Mingta elementni bittalab qo'shgandan ko'ra massivga yig'ib, bir marta qo'ying: `r.append(...elementlar)`. Brauzer o'lchamlarni bir marta hisoblaydi.

## Eski metodlar

`appendChild`, `insertBefore`, `removeChild`, `replaceChild` eski kodda uchraydi. `document.write` esa sahifa yuklanib bo'lgach chaqirilsa, **butun sahifani o'chirib** yuboradi, ishlatmang.

## Xulosa

- Yaratish — `createElement`, qo'yish — `append`, `prepend`, `before`, `after`, `replaceWith`.
- Ko'chirish uchun shunchaki yangi joyga qo'ying.
- HTML satri — `insertAdjacentHTML`, qolip — `<template>`.

--- task
`#t` jadvalini saralaydigan `sarala(ustun, turi)` ni yozing. `turi` — `"son"` yoki `"matn"` (o'zbekcha tartibda, `localeCompare(..., "uz")`). Faqat `tbody` qatorlari joyini o'zgartirsin, qatorlar **o'sha elementlar** bo'lib qolsin (qayta yaratilmasin), teng qiymatlilar dastlabki tartibini saqlasin. Yana `qosh(ism, ball)` — oxiriga yangi qator qo'shsin va qo'shilgan `tr` ni qaytarsin; ism matn sifatida ko'rinsin.
--- page
height=210
--- starter
<table id="t" border="1" cellpadding="6">
  <thead><tr><th>Ism</th><th>Ball</th></tr></thead>
  <tbody>
    <tr><td>Dilnoza</td><td>100</td></tr>
    <tr><td>Aziza</td><td>95</td></tr>
    <tr><td>Bobur</td><td>9</td></tr>
  </tbody>
</table>
<button onclick="sarala(0, 'matn')">Ism bo'yicha</button>
<button onclick="sarala(1, 'son')">Ball bo'yicha</button>

<script>
  const tana = document.querySelector("#t tbody");

  function sarala(ustun, turi) {

  }

  function qosh(ism, ball) {

  }
</script>
--- checks
const ismlar = () => [...document.querySelectorAll("#t tbody tr")].map(r => r.cells[0].textContent);
const asl = [...document.querySelectorAll("#t tbody tr")];
sarala(1, "son");
teng(ismlar(), ["Bobur", "Aziza", "Dilnoza"], 'sarala(1, "son")');
sarala(0, "matn");
teng(ismlar(), ["Aziza", "Bobur", "Dilnoza"], 'sarala(0, "matn")');
tekshir(asl.every(x => x.isConnected), "Qatorlar qayta yaratilmasin, faqat joyi o'zgarsin");
const yangi = qosh("<i>Umid</i>", 95);
tekshir(yangi instanceof HTMLTableRowElement, "qosh qo'shilgan tr elementini qaytarsin");
teng([ismlar().at(-1), yangi.cells[1]?.textContent, yangi.querySelector("i")], ["<i>Umid</i>", "95", null], "Yangi qator: [ism, ball, i tegi]");
sarala(1, "son");
teng(ismlar(), ["Bobur", "Aziza", "<i>Umid</i>", "Dilnoza"], "Teng ballilar tartibi");
teng(document.querySelectorAll("#t thead tr").length, 1, "Sarlavha qatori joyida qolsin");
--- solution
<table id="t" border="1" cellpadding="6">
  <thead><tr><th>Ism</th><th>Ball</th></tr></thead>
  <tbody>
    <tr><td>Dilnoza</td><td>100</td></tr>
    <tr><td>Aziza</td><td>95</td></tr>
    <tr><td>Bobur</td><td>9</td></tr>
  </tbody>
</table>
<button onclick="sarala(0, 'matn')">Ism bo'yicha</button>
<button onclick="sarala(1, 'son')">Ball bo'yicha</button>

<script>
  const tana = document.querySelector("#t tbody");

  function sarala(ustun, turi) {
    const qiymat = qator => qator.cells[ustun].textContent;
    const solishtir = {
      son: (a, b) => Number(qiymat(a)) - Number(qiymat(b)),
      matn: (a, b) => qiymat(a).localeCompare(qiymat(b), "uz"),
    };
    tana.append(...[...tana.rows].sort(solishtir[turi]));
  }

  function qosh(ism, ball) {
    const qator = document.createElement("tr");
    for (const matn of [ism, ball]) {
      const katak = document.createElement("td");
      katak.textContent = matn;
      qator.append(katak);
    }
    tana.append(qator);
    return qator;
  }
</script>
--- hints
- [...tana.rows].sort(...) saralangan massiv beradi, tana.append(...massiv) esa elementlarni yangi tartibda qayta joylaydi.
- "9" va "100" ni satr sifatida solishtirsangiz, "100" kichik chiqadi: Number ga aylantiring.
- Yangi qator: createElement("tr"), ichiga ikki td, matni textContent bilan.
