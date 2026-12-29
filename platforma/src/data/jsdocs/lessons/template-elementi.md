`<template>` — sahifada turadigan, lekin **ishlamaydigan** HTML qolipi: ekranda ko'rinmaydi, ichidagi rasm yuklanmaydi, skript bajarilmaydi, uslub qo'llanmaydi. Undan istalgancha nusxa olib, sahifaga qo'yiladi.

## Ishlatish

```html run height=110
<template id="qolip">
  <li><b></b> <span></span></li>
</template>
<ul id="royxat"></ul>

<script>
  const kitoblar = [{ nomi: "Shum bola", narx: 25000 }, { nomi: "Ikki eshik orasi", narx: 60000 }];

  for (const k of kitoblar) {
    const nusxa = qolip.content.cloneNode(true);
    nusxa.querySelector("b").textContent = k.nomi;
    nusxa.querySelector("span").textContent = `${k.narx} so'm`;
    royxat.append(nusxa);
  }
  console.log(royxat.children.length, document.querySelectorAll("li").length); // 2 2
  console.log(qolip.children.length, qolip.content.children.length); // 0 1
</script>
```

Mazmun tegning bolalari emas, `content` xossasida — bu `DocumentFragment`. Fragment sahifaga qo'shilganda o'zi yo'qoladi, faqat ichidagilar kiradi.

`cloneNode(true)` siz qo'shsangiz, mazmun qolipdan **ko'chib** ketadi va ikkinchi marta bo'sh bo'ladi:

```html run height=40
<div id="joy"></div>
<template id="q"><p>Bir marta</p></template>
<script>
  joy.append(q.content);
  console.log(q.content.children.length); // 0
</script>
```

Nusxa elementlarini qo'shishdan **oldin** o'zgaruvchiga oling: qo'shilgach fragment bo'shaydi.

## Nega innerHTML satri emas

- Xavfsiz: tuzilma qolipda, ma'lumot `textContent` bilan. Foydalanuvchi matni HTML bo'lib ketmaydi.
- Tahrirlovchi HTML'ni taniydi: rang, xato tekshiruvi.
- Tez: HTML bir marta o'qiladi, keyin faqat nusxa.

Bundan tashqari, `<template>` ichida istalgan bo'lak turishi mumkin: `<tr>` ham. `div.innerHTML = "<tr>..."` da esa `tr` tashlab yuboriladi:

```html run height=0
<template id="q"><tr><td>1</td></tr></template>
<script>
  const d = document.createElement("div");
  d.innerHTML = "<tr><td>1</td></tr>";
  console.log(d.innerHTML, q.innerHTML); // 1 <tr><td>1</td></tr>
</script>
```

## Soya daraxti bilan

Komponent qolipini `<template>` ga yozib, konstruktorda nusxalash — odatiy usul:

```html run height=50
<template id="nishon">
  <style> span { color: #7c3aed; font-weight: 600; } </style>
  <span>Yangi dars</span>
</template>
<lodex-yangi></lodex-yangi>
<script>
  customElements.define("lodex-yangi", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).append(nishon.content.cloneNode(true));
    }
  });
  console.log(document.querySelector("lodex-yangi").shadowRoot.querySelector("span").textContent); // Yangi dars
</script>
```

Qolipdagi `<style>` va `<script>` nusxa sahifaga qo'shilgandagina ishlaydi.

## Imkoniyat chegarasi

`<template>` da sikl, shart yoki `{{ism}}` kabi o'rinlar yo'q. To'ldirishni o'zingiz yozasiz yoki kutubxona ishlatasiz.

## Xulosa

- `<template>` — ishlamaydigan qolip, mazmuni `content` da.
- `content.cloneNode(true)` — nusxa, keyin to'ldirish va qo'shish.
- Jadval qatorlari kabi bo'laklar uchun ham yaraydi.

--- task
`toldir(qolip, malumot)` ni yozing: `<template>` dan nusxa olib, `data-matn="kalit"` li elementlarga `textContent`, `data-atr="href:havola title:nomi"` li elementlarga atribut qo'ysin (`atribut:kalit`, bo'shliq bilan bir nechta). Kalitda nuqta bo'lishi mumkin (`muallif.ism`). Qiymat `undefined` yoki `null` bo'lsa, matn bo'sh, atribut esa **qo'yilmasin**. `data-agar="kalit"` li element, qiymat yolg'on bo'lsa, olib tashlansin. `DocumentFragment` qaytarsin, qolip o'zgarmasin. `data-` atributlari natijada qolishi mumkin.
--- page
height=130
--- starter
<template id="karta">
  <article>
    <a data-matn="nomi" data-atr="href:havola title:izoh"></a>
    <i data-matn="muallif.ism"></i>
    <mark data-agar="yangi">Yangi</mark>
  </article>
</template>
<div id="joy"></div>

<script>
  function toldir(qolip, malumot) {

  }

  const natija = toldir(karta, { nomi: "Shum bola", havola: "#1", muallif: { ism: "G'afur G'ulom" }, yangi: true });
  if (natija) joy.append(natija);
</script>
--- checks
const oldin = karta.innerHTML;
const f = toldir(karta, { nomi: "<b>x</b>", havola: "#7", izoh: "Iz", muallif: { ism: "M" }, yangi: false });
tekshir(f instanceof DocumentFragment, "toldir DocumentFragment qaytarmadi");
const a = f.querySelector("a");
teng([a.textContent, a.children.length, a.getAttribute("href"), a.title], ["<b>x</b>", 0, "#7", "Iz"], "Havola [matn, ichki teglar, href, title]");
teng([f.querySelector("i").textContent, f.querySelector("mark")], ["M", null], "[muallif.ism, yangi: false bo'lgandagi mark]");
const g = toldir(karta, { nomi: 0, yangi: 1 });
teng([g.querySelector("a").textContent, g.querySelector("a").hasAttribute("href"), g.querySelector("i").textContent, !!g.querySelector("mark")], ["0", false, "", true], "Yetishmagan ma'lumot [matn 0, href bormi, muallif, mark]");
teng(karta.innerHTML, oldin, "Qolip o'zgarmasin");
const t = document.createElement("template"); t.innerHTML = '<tr data-agar="a.b"><td data-matn="n"></td></tr>';
teng([toldir(t, { a: { b: 1 }, n: "ha" }).querySelector("td")?.textContent, toldir(t, {}).children.length], ["ha", 0], "Jadval qatori [bor, yo'q]");
teng(joy.querySelector("a")?.textContent, "Shum bola", "Sahifadagi karta");
--- solution
<template id="karta">
  <article>
    <a data-matn="nomi" data-atr="href:havola title:izoh"></a>
    <i data-matn="muallif.ism"></i>
    <mark data-agar="yangi">Yangi</mark>
  </article>
</template>
<div id="joy"></div>

<script>
  function toldir(qolip, malumot) {
    const ol = kalit => kalit.split(".").reduce((x, k) => x?.[k], malumot);
    const nusxa = qolip.content.cloneNode(true);

    for (const el of nusxa.querySelectorAll("[data-agar]")) {
      if (!ol(el.dataset.agar)) el.remove();
    }
    for (const el of nusxa.querySelectorAll("[data-matn]")) {
      el.textContent = ol(el.dataset.matn) ?? "";
    }
    for (const el of nusxa.querySelectorAll("[data-atr]")) {
      for (const juft of el.dataset.atr.trim().split(/\s+/)) {
        const [atribut, kalit] = juft.split(":");
        const qiymat = ol(kalit);
        if (qiymat !== undefined && qiymat !== null) el.setAttribute(atribut, qiymat);
      }
    }
    return nusxa;
  }

  const natija = toldir(karta, { nomi: "Shum bola", havola: "#1", muallif: { ism: "G'afur G'ulom" }, yangi: true });
  if (natija) joy.append(natija);
</script>
--- hints
- Avval cloneNode(true), keyin nusxa ichida querySelectorAll("[data-matn]") kabi qidiruv.
- "muallif.ism" uchun: kalit.split(".").reduce((x, k) => x?.[k], malumot).
- 0 matn bo'lib chiqishi kerak: || emas, ?? ishlating.
