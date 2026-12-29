Element ko'rinishini ikki yo'l bilan o'zgartirish mumkin: CSS **klassini** almashtirish yoki `style` ga to'g'ridan-to'g'ri yozish. Birinchisi deyarli doim yaxshiroq: ko'rinish CSS'da, mantiq JavaScript'da qoladi.

`style` esa qiymat hisoblab topiladigan joyda kerak: `el.style.left = x + "px"`, jarayon chizig'i eni, sudralayotgan element o'rni.

## classList

| Metod | Vazifasi |
| --- | --- |
| `add("a", "b")` | Qo'shish |
| `remove("a")` | Olib tashlash |
| `toggle("a")` | Bor bo'lsa olish, yo'q bo'lsa qo'shish |
| `toggle("a", shart)` | Shartga qarab |
| `contains("a")` | Bormi |
| `replace("a", "b")` | Almashtirish |

```html run height=80
<style>.karta { padding: 10px; border: 1px solid #ccc; } .faol { background: #fef08a; }</style>
<div class="karta" id="k">Bosing</div>
<script>
  const k = document.getElementById("k");
  k.onclick = () => {
    k.classList.toggle("faol");
    console.log(k.className); // karta faol
  };
  console.log(k.classList.contains("faol")); // false
</script>
```
<!-- sinov: document.getElementById("k").click(); -->

`className` — butun satr: unga yozsangiz, hamma klass almashadi. Bittasi bilan ishlash uchun `classList`.

## style

CSS nomi `camelCase` ga aylanadi: `background-color` → `backgroundColor`. O'lchov birligi **shart**:

```html run height=80
<div id="d">Quti</div>
<script>
  const s = document.getElementById("d").style;
  s.width = "120px";
  s.backgroundColor = "#bfdbfe";
  s.padding = 20; // birliksiz — e'tiborsiz qoladi
  console.log(s.width, JSON.stringify(s.padding)); // 120px ""
</script>
```

- Tozalash: `s.width = ""` yoki `s.removeProperty("width")`. Shunda CSS'dagi qoida yana kuchga kiradi.
- Bir nechtasini birga yozish: `s.cssText = "..."`, oldingilarini o'chiradi.
- CSS o'zgaruvchisi: `s.setProperty("--rang", "red")`.
- `!important` ham faqat `setProperty(nom, qiymat, "important")` bilan.

CSS o'zgaruvchisi — yaxshi o'rta yo'l: JavaScript faqat **qiymatni** beradi, uni qanday ishlatishni CSS hal qiladi.

```html run height=60
<style>.jarayon { height: 14px; background: #e2e8f0; } .jarayon::before { content: ""; display: block; height: 100%; width: var(--foiz, 0%); background: #2563eb; transition: width .5s; }</style>
<div class="jarayon"></div>
<script>
  const j = document.querySelector(".jarayon");
  setTimeout(() => j.style.setProperty("--foiz", "70%"), 100);
  console.log(j.style.cssText === ""); // true
</script>
```

## Hisoblangan uslub

`el.style` faqat **`style` atributida** yozilganini ko'radi, CSS qoidalarini emas. Haqiqiy natijani `getComputedStyle` beradi:

```html run height=60
<style>#p { color: green; margin: 10px; font-size: 1.5em; }</style>
<p id="p">Matn</p>
<script>
  const p = document.getElementById("p");
  const h = getComputedStyle(p);
  console.log(JSON.stringify(p.style.color), h.color); // "" rgb(0, 128, 0)
  console.log(h.marginTop, h.fontSize); // 10px 24px
</script>
```

- Natija faqat o'qiladi, o'lchamlar piksellarda, ranglar `rgb(...)` da.
- To'liq nomni so'rang: `marginTop`, `paddingLeft`. Qisqa `margin` ga tayanmang.
- Ikkinchi argument — psevdoelement: `getComputedStyle(el, "::before")`.

## Animatsiyali almashtirish

Element endigina qo'shilgan bo'lsa, klass darhol qo'shilganda `transition` ishlamaydi: brauzer boshlang'ich holatni chizib ulgurmagan. Orada o'lchamni o'qish (`el.offsetWidth`) yoki `requestAnimationFrame` kerak bo'ladi.

## Xulosa

- Avval `classList`, `style` — hisoblanadigan qiymatlar uchun.
- `style` ga birlik bilan yozing, bo'sh satr tozalaydi.
- Haqiqiy ko'rinish — `getComputedStyle`.

--- task
`xabarnoma({ matn, turi, ms })` funksiyasini yozing: `#joy` ichiga `<div class="xabar turi">` qo'shsin (turi berilmasa `info`), matn xavfsiz ko'rinsin. Xabar `ms` (standart 1500) dan keyin o'zi yo'qolsin, bosilsa darhol yo'qolsin. Yangi xabar **tepada** tursin va bir vaqtda ko'pi bilan **3 ta** xabar ko'rinsin: ortiqcha bo'lsa, eng eskisi olib tashlansin.
--- page
height=230
--- starter
<style>
  .xabar { padding: 8px 12px; margin-bottom: 6px; border-radius: 6px; cursor: pointer; }
  .info { background: #dbeafe; }
  .xato { background: #fecaca; }
</style>
<button onclick="xabarnoma({ matn: 'Saqlandi' })">Info</button>
<button onclick="xabarnoma({ matn: 'Tarmoq yo\'q', turi: 'xato' })">Xato</button>
<div id="joy"></div>

<script>
  function xabarnoma({ matn, turi, ms }) {

  }

  xabarnoma({ matn: "Xush kelibsiz" });
</script>
--- checks
const joy = document.getElementById("joy");
const bor = () => [...joy.children].map(x => x.textContent);
joy.replaceChildren();
xabarnoma({ matn: "<b>1</b>", ms: 5000 });
teng(bor(), ["<b>1</b>"], "Birinchi xabar matni");
teng([...(joy.firstElementChild?.classList ?? [])].sort(), ["info", "xabar"], "turi berilmagandagi klasslar");
xabarnoma({ matn: "2", turi: "xato", ms: 5000 });
teng(joy.firstElementChild?.classList.contains("xato"), true, "turi: 'xato' klassi");
xabarnoma({ matn: "3", ms: 60 });
teng(bor(), ["3", "2", "<b>1</b>"], "Yangisi tepada");
xabarnoma({ matn: "4", ms: 5000 });
teng(bor(), ["4", "3", "2"], "Ko'pi bilan 3 ta");
await kut(200);
teng(bor(), ["4", "2"], "Vaqti tugagan xabar yo'qolishi");
joy.lastElementChild.click();
teng(bor(), ["4"], "Bosilgan xabar yo'qolishi");
--- solution
<style>
  .xabar { padding: 8px 12px; margin-bottom: 6px; border-radius: 6px; cursor: pointer; }
  .info { background: #dbeafe; }
  .xato { background: #fecaca; }
</style>
<button onclick="xabarnoma({ matn: 'Saqlandi' })">Info</button>
<button onclick="xabarnoma({ matn: 'Tarmoq yo\'q', turi: 'xato' })">Xato</button>
<div id="joy"></div>

<script>
  function xabarnoma({ matn, turi = "info", ms = 1500 }) {
    const joy = document.getElementById("joy");
    const xabar = document.createElement("div");
    xabar.classList.add("xabar", turi);
    xabar.textContent = matn;
    xabar.onclick = () => xabar.remove();

    joy.prepend(xabar);
    while (joy.children.length > 3) joy.lastElementChild.remove();
    setTimeout(() => xabar.remove(), ms);
  }

  xabarnoma({ matn: "Xush kelibsiz" });
</script>
--- hints
- Parametrlarga standart qiymatni destrukturizatsiyada bering: { matn, turi = "info", ms = 1500 }.
- prepend yangi xabarni tepaga qo'yadi, eng eskisi esa lastElementChild bo'ladi.
- Allaqachon olib tashlangan elementda remove() ni yana chaqirish xavfsiz.
