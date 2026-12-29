Tugma ichidagi `<b>` ni bossangiz, tugmaning ishlovchisi ham ishlaydi. Hodisa elementda tugab qolmaydi, u daraxt bo'ylab **yuradi**.

## Ko'tarilish (bubbling)

Hodisa avval eng ichki elementda, keyin otasida, keyin uning otasida ishlaydi va shunday tepagacha, `document` va `window` gacha ko'tariladi:

```html run height=130
<style>.q { padding: 10px; border: 1px solid #60a5fa; }</style>
<form class="q">form <div class="q">div <p class="q">p (bosing)</p></div></form>
<script>
  const iz = [];
  for (const el of document.querySelectorAll(".q")) el.addEventListener("click", () => iz.push(el.tagName));
  document.addEventListener("click", () => { console.log(iz.splice(0).join(" → ")); }); // P → DIV → FORM
</script>
```
<!-- sinov: document.querySelector("p").click(); -->

Deyarli hamma hodisa ko'tariladi. Istisnolar: `focus`, `blur`, `mouseenter`, `mouseleave`, `load` va boshqa bir nechta.

## target va currentTarget

- `e.target` — hodisa **boshlangan**, eng ichki element. Yo'l bo'yi o'zgarmaydi.
- `e.currentTarget` — hozir ishlovchisi bajarilayotgan element (`this`).

```html run height=80
<button id="b">Saqlash <i>(Ctrl+S)</i></button>
<script>
  document.getElementById("b").addEventListener("click", e => {
    console.log(e.target.tagName, e.currentTarget.tagName); // I BUTTON
  });
</script>
```
<!-- sinov: document.querySelector("i").click(); -->

## Ko'tarilishni to'xtatish

`e.stopPropagation()` hodisani otalarga o'tkazmaydi. Shu elementdagi boshqa ishlovchilar baribir ishlaydi; ularni ham to'xtatish uchun `e.stopImmediatePropagation()`.

```html run height=80
<div id="d" style="padding: 12px; background: #e2e8f0">fon <button id="b">tugma</button></div>
<script>
  document.getElementById("d").onclick = () => console.log("div"); // — tugma bosilganda chiqmaydi
  document.getElementById("b").onclick = e => { e.stopPropagation(); console.log("tugma"); }; // tugma
</script>
```
<!-- sinov: document.getElementById("b").click(); -->

**Sababsiz to'xtatmang.** Masalan, statistika yoki «menyu tashqarisiga bosilsa yopilsin» kodi `document` da tinglaydi va sizning qismingiz uning uchun «o'lik zona»ga aylanadi. Ko'pincha yaxshiroq yo'l — hodisani ishlaganini belgilab qo'yish (`e.preventDefault()` va `e.defaultPrevented`) yoki `target` ni tekshirish.

## Cho'kish (capturing)

Aslida hodisa uch bosqichdan o'tadi:

1. **Cho'kish** — `window` dan pastga, nishon tomon;
2. **Nishon** — elementning o'zi;
3. **Ko'tarilish** — yana tepaga.

Oddiy ishlovchilar 1-bosqichni ko'rmaydi. Unda tinglash uchun `{ capture: true }`:

```html run height=80
<div id="d"><button id="b">Bosing</button></div>
<script>
  const iz = [], d = document.getElementById("d"), b = document.getElementById("b");
  d.addEventListener("click", () => iz.push("div cho'kish"), { capture: true });
  d.addEventListener("click", () => { iz.push("div ko'tarilish"); console.log(iz.join(", ")); }); // div cho'kish, tugma, div ko'tarilish
  b.addEventListener("click", () => iz.push("tugma"));
</script>
```
<!-- sinov: document.getElementById("b").click(); -->

Cho'kish kam kerak: hodisani hammadan **oldin** ko'rish yoki ko'tarilmaydigan hodisani (`focus`) otada tutish uchun. Olib tashlashda ham `capture` bir xil bo'lishi shart.

## Xulosa

- Hodisa ichkaridan tashqariga ko'tariladi.
- `target` — boshlangan joyi, `currentTarget` — ishlovchi egasi.
- `stopPropagation` ni faqat aniq sabab bilan ishlating.

--- task
Ochiladigan menyu yozing. `#ochish` bosilganda `#menyu` ochilsin yoki yopilsin (`hidden`). Menyu **tashqarisiga** bosilganda yopilsin, ichiga bosilganda ochiq qolsin, `.tanlov` bosilganda esa yopilib, matni `#natija` ga yozilsin. `stopPropagation` ishlatmang: `#jurnal` hamma bosishlarni sanab turishi kerak.
--- page
height=190
--- starter
<button id="ochish"><span>Menyu ▾</span></button>
<div id="menyu" hidden style="border: 1px solid #94a3b8; padding: 8px; width: 160px">
  <div class="sarlavha">Amalni tanlang</div>
  <button class="tanlov">Nusxalash</button>
  <button class="tanlov">O'chirish</button>
</div>
<p>Tanlandi: <b id="natija">—</b></p>
<p>Bosishlar: <span id="jurnal">0</span></p>

<script>
  document.addEventListener("click", () => {
    const j = document.getElementById("jurnal");
    j.textContent = Number(j.textContent) + 1;
  });

</script>
--- checks
const q = s => document.querySelector(s), yopiq = () => q("#menyu").hidden;
q("#ochish span").click();
teng(yopiq(), false, "Tugma ichidagi yozuv bosilganda menyu.hidden");
q(".sarlavha").click();
teng(yopiq(), false, "Menyu ichiga bosilganda menyu.hidden");
document.body.click();
teng(yopiq(), true, "Tashqariga bosilganda menyu.hidden");
document.body.click();
teng(yopiq(), true, "Yopiq paytda tashqariga bosilganda menyu.hidden");
q("#ochish").click(); q("#ochish").click();
teng(yopiq(), true, "Tugma ikki marta bosilganda menyu.hidden");
q("#ochish").click();
document.querySelectorAll(".tanlov")[1].click();
teng([yopiq(), q("#natija").textContent], [true, "O'chirish"], "Tanlangandan keyin: [menyu.hidden, #natija]");
teng(q("#jurnal").textContent, "8", "Jurnal hamma bosishni sanashi");
tekshir(!/stopPropagation|stopImmediate/.test(kod), "stopPropagation ishlatmang");
--- solution
<button id="ochish"><span>Menyu ▾</span></button>
<div id="menyu" hidden style="border: 1px solid #94a3b8; padding: 8px; width: 160px">
  <div class="sarlavha">Amalni tanlang</div>
  <button class="tanlov">Nusxalash</button>
  <button class="tanlov">O'chirish</button>
</div>
<p>Tanlandi: <b id="natija">—</b></p>
<p>Bosishlar: <span id="jurnal">0</span></p>

<script>
  document.addEventListener("click", () => {
    const j = document.getElementById("jurnal");
    j.textContent = Number(j.textContent) + 1;
  });

  const ochish = document.getElementById("ochish");
  const menyu = document.getElementById("menyu");

  document.addEventListener("click", e => {
    if (ochish.contains(e.target)) {
      menyu.hidden = !menyu.hidden;
      return;
    }
    const tanlov = e.target.closest(".tanlov");
    if (tanlov) document.getElementById("natija").textContent = tanlov.textContent;
    if (tanlov || !menyu.contains(e.target)) menyu.hidden = true;
  });
</script>
--- hints
- Bitta ishlovchini document ga qo'ying va e.target qayerdaligini tekshiring.
- ochish.contains(e.target) — tugma yoki uning ichidagi yozuv bosilganini bildiradi.
- menyu.contains(e.target) yolg'on bo'lsa, tashqariga bosilgan.
