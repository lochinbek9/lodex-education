Selektor — «kimga?» degan savolga javob. Yaxshi tanlangan selektor yangi element qo'shilganda ham, HTML biroz o'zgarganda ham ishlayveradi. Yomoni esa bir oydan keyin kutilmagan joyni buzadi.

## Asosiy uchtasi

```html run height=170
<style>
  p { color: #475569; }
  .muhim { color: crimson; font-weight: bold; }
  #jami { background: #fef3c7; }
</style>
<p>Oddiy paragraf</p>
<p class="muhim">Muhim paragraf</p>
<p class="muhim katta" id="jami">Ikki klass va id</p>
```

| Selektor | Kimni tanlaydi |
| --- | --- |
| `p` | Barcha `<p>` |
| `.muhim` | `class` ida `muhim` bor har qanday element |
| `#jami` | `id="jami"` li bitta element |
| `*` | Hammasi |

Bir elementda bir necha klass bo'sh joy bilan yoziladi. Ish vositasi — **klass**. `id` ni uslub uchun ishlatmang: u juda kuchli va keyin uni yengish qiyin ([Kaskad](/html-css/kaskad)).

## Birga yozish va bo'sh joy

Bu ikki yozuvni adashtirish — eng ko'p uchraydigan xato:

```html run height=170
<style>
  p.eslatma { background: #dcfce7; }
  .quti p { border-left: 4px solid #2563eb; padding-left: 8px; }
</style>
<p class="eslatma">p va eslatma — bitta elementda</p>
<div class="quti">
  <p>quti ichidagi p</p>
</div>
<p>Hech qaysisi</p>
```

- `p.eslatma` — **ham** `p`, **ham** `eslatma` klassi bor;
- `.quti p` — `quti` **ichidagi**, istalgan chuqurlikdagi `p`.

`.quti.eslatma` (bitta elementda ikkala klass) va `.quti .eslatma` (biri ikkinchisining ichida) — butunlay boshqa narsalar.

## Qarindoshlik belgilari

| Yozuv | Ma'nosi |
| --- | --- |
| `A B` | A ichidagi har qanday B |
| `A > B` | A ning **bevosita** bolasi B |
| `A + B` | A dan **darhol keyin** turgan B |
| `A ~ B` | A dan keyingi, shu ota ichidagi hamma B |

```html run height=230
<style>
  .menyu > li { font-weight: bold; }
  .menyu li li { font-weight: normal; }
  h3 + p { font-size: 20px; }
</style>
<ul class="menyu">
  <li>Kurslar
    <ul><li>HTML</li><li>CSS</li></ul>
  </li>
</ul>
<h3>Yangilik</h3>
<p>Sarlavhadan keyingi birinchi paragraf kattaroq.</p>
<p>Ikkinchisi oddiy.</p>
```

`+` va `~` faqat **oldinga** qaraydi. Orqaga yoki otaga qarash uchun `:has()` bor, unga 3-bosqichda kelamiz.

`* + *` — «har elementdan keyingi element», ya'ni birinchisidan boshqa hammasi. Oraliq berishda foydali usul:

```css
.matn > * + * { margin-top: 16px; }
```

Birinchi bola ustida ortiqcha joy qolmaydi.

## Atribut bo'yicha

```html run height=150
<style>
  a[href^="https://"] { color: #15803d; }
  a[href$=".pdf"] { color: #b91c1c; }
  input[type="email"] { border: 2px solid #2563eb; }
</style>
<p><a href="/narxlar">Ichki</a>, <a href="https://misol.uz">tashqi</a>, <a href="/dastur.pdf">PDF</a></p>
<p><input type="text" aria-label="Ism" value="matn"> <input type="email" aria-label="Pochta" value="pochta"></p>
```

| Yozuv | Ma'nosi |
| --- | --- |
| `[disabled]` | Atributi bor |
| `[type="email"]` | Aynan shu qiymat |
| `[href^="https"]` | Shunday **boshlanadi** |
| `[href$=".pdf"]` | Shunday **tugaydi** |
| `[class*="tugma"]` | Ichida bor |
| `[lang="uz" i]` | Katta-kichik harf farqsiz |

Foydali odat: ko'rinishni **holat atributiga** bog'lash. `[aria-expanded="true"]` yoki `[aria-current="page"]` ga uslub bersangiz, ko'zga ko'ringan holat va ekran o'quvchi aytgani bir xil bo'lib qoladi.

## Qanday selektor yozish kerak

- **Bitta klass — eng yaxshi selektor.** `.kartochka-narxi` tushunarli va engil almashtiriladi.
- Tuzilmaga bog'lanib qolmang: `main div > ul > li:first-child a span` HTML'da bitta `<div>` qo'shilsa buziladi.
- Klass nomi **vazifani** aytsin, ko'rinishni emas: `.xato`, `.qizil` emas. Ertaga xato rangi to'q sariq bo'lsa, `.qizil` yolg'on bo'lib qoladi.
- Teg selektorini umumiy asos uchun ishlating: `body`, `a`, `h1`–`h3`.
- Klass nomida katta-kichik harf farqlanadi: `.Narx` va `.narx` — ikki xil. Raqamdan boshlanmaydi.

## Mos kelganini tekshirish

DevTools konsolida `$$(".quti > p")` yozing: topilgan elementlar ro'yxati chiqadi. Elements oynasida `Ctrl+F` ham selektorni qabul qiladi. JavaScript'dagi `querySelector` ham aynan shu tilda: [Elementlarni izlash](/javascript/element-qidirish).

## Xulosa

- Teg, `.klass`, `#id`, `[atribut]`.
- Bo'sh joysiz — bitta elementda, bo'sh joy bilan — ichida.
- `>` bola, `+` darhol keyingi, `~` keyingi hammasi.
- Klass ishlating, nomi vazifasini aytsin, zanjir qisqa bo'lsin.

--- task
HTML'ni **o'zgartirmang**, faqat selektorlarni yozing. Har blokdagi `?` o'rniga bittadan selektor:

1. `kartochka` ning **bevosita** bolasi bo'lgan `h3` — `navy`. Izoh ichidagi `h3` o'zgarmasin.
2. `h3` dan **darhol keyin** turgan `p` — qalin.
3. Ham `narx`, ham `arzon` klassi bor element — `green`.
4. Manzili `.pdf` bilan **tugaydigan** havola — `crimson`.
--- page
height=330
--- starter
<style>
  ?1 { color: navy; }
  ?2 { font-weight: bold; }
  ?3 { color: green; }
  ?4 { color: crimson; }
</style>

<div class="kartochka">
  <h3>Patir</h3>
  <p>Kunjutli, issiq</p>
  <p>Og'irligi 600 g</p>
  <p class="narx">9 000 so'm</p>
  <p class="narx arzon">Ertalab 7 000 so'm</p>
  <p><a href="/tarkibi.pdf">Tarkibi</a> <a href="/pdf-haqida">Fayl haqida</a></p>
  <div class="izoh">
    <h3>Izoh</h3>
    <span class="arzon">Arzon ekan</span>
  </div>
</div>
--- checks
tekshir(!/\?\d/.test(kod), "? belgilari o'rniga selektor yozing");
const q = s => { const e = document.querySelectorAll(s); tekshir(e.length, `HTML o'zgarmasin: ${s} topilmadi`); return [...e]; };
const r = (e, k) => getComputedStyle(e)[k];
const h = q(".kartochka h3"), p = q(".kartochka > p");
tekshir(h.length === 2 && p.length === 5, "HTML o'zgarmasin");
teng(h.map(e => r(e, "color")), ["rgb(0, 0, 128)", "rgb(15, 23, 42)"], "Ikki h3 rangi (faqat birinchisi navy)");
teng(p.map(e => r(e, "fontWeight")), ["700", "400", "400", "400", "400"], "Paragraflar qalinligi (faqat birinchisi)");
teng([r(p[2], "color"), r(p[3], "color"), r(q(".izoh .arzon")[0], "color")], ["rgb(15, 23, 42)", "rgb(0, 128, 0)", "rgb(15, 23, 42)"], "narx, narx arzon va izohdagi arzon rangi");
const a = q(".kartochka a").map(e => r(e, "color"));
teng(a[0], "rgb(220, 20, 60)", "PDF havola rangi");
tekshir(a[1] !== a[0], "\"Fayl haqida\" havolasi o'zgarmasin: manzilida pdf bor, lekin .pdf bilan tugamaydi");
--- solution
<style>
  .kartochka > h3 { color: navy; }
  h3 + p { font-weight: bold; }
  .narx.arzon { color: green; }
  a[href$=".pdf"] { color: crimson; }
</style>

<div class="kartochka">
  <h3>Patir</h3>
  <p>Kunjutli, issiq</p>
  <p>Og'irligi 600 g</p>
  <p class="narx">9 000 so'm</p>
  <p class="narx arzon">Ertalab 7 000 so'm</p>
  <p><a href="/tarkibi.pdf">Tarkibi</a> <a href="/pdf-haqida">Fayl haqida</a></p>
  <div class="izoh">
    <h3>Izoh</h3>
    <span class="arzon">Arzon ekan</span>
  </div>
</div>
--- hints
- Bevosita bola > belgisi bilan, darhol keyingisi + belgisi bilan yoziladi.
- Ikki klass bitta elementda bo'lsa, orasida bo'sh joy bo'lmaydi.
- "Shunday tugaydi" — $= belgisi: [href$="..."].
