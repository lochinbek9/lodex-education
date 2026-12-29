Jadvalda 1000 ta katak bor va har biri bosilishi mumkin. Mingta ishlovchi qo'yish shart emas: hodisa ko'tariladi, demak, **bitta** ishlovchini umumiy otaga qo'yib, `target` dan qaysi katak bosilganini bilib olamiz. Bu usul **hodisalarni topshirish** (event delegation) deyiladi.

## Asosiy qolip

```html run height=120
<ul id="r">
  <li data-id="1"><b>Non</b> — 4000</li>
  <li data-id="2"><b>Sut</b> — 12000</li>
</ul>
<script>
  const r = document.getElementById("r");
  r.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li || !r.contains(li)) return;
    console.log("tanlandi:", li.dataset.id); // tanlandi: 2
  });
</script>
```
<!-- sinov: document.querySelectorAll("b")[1].click(); -->

Uch qadam:

1. `closest` — bosilgan joy `<b>` bo'lsa ham kerakli elementni topadi. `e.target.tagName === "LI"` tekshiruvi bu holatda ishlamas edi.
2. `!li` — oraliqdagi bo'sh joy bosilgan.
3. `contains` — topilgani shu ro'yxatnikimi (ro'yxat boshqa `li` ichida turgan bo'lishi mumkin).

## Keyin qo'shilgan elementlar

Eng katta foydasi: yangi elementga alohida ishlovchi kerak emas.

```html run height=110
<div id="d"><button class="x">1</button></div>
<script>
  const d = document.getElementById("d");
  d.addEventListener("click", e => {
    if (e.target.matches(".x")) console.log("bosildi:", e.target.textContent); // bosildi: 2
  });
  d.insertAdjacentHTML("beforeend", ' <button class="x">2</button>');
</script>
```
<!-- sinov: document.querySelectorAll(".x")[1].click(); -->

## data-amal: menyu

Har tugmaga alohida ishlovchi yozish o'rniga, amal nomini HTML'da ko'rsatamiz:

```html run height=80
<div id="menyu">
  <button data-amal="saqla">Saqlash</button>
  <button data-amal="yukla">Yuklash</button>
</div>
<script>
  const amallar = {
    saqla() { console.log("saqlanmoqda"); }, // saqlanmoqda
    yukla() { console.log("yuklanmoqda"); }, // yuklanmoqda
  };
  document.getElementById("menyu").addEventListener("click", e => {
    const nom = e.target.closest("[data-amal]")?.dataset.amal;
    if (Object.hasOwn(amallar, nom ?? "")) amallar[nom]();
  });
</script>
```
<!-- sinov: document.querySelectorAll("button").forEach(b => b.click()); -->

## Xulq-atvor qolipi

Shu g'oyani butun sahifaga yoyish mumkin: atribut elementga tayyor «xulq» beradi, JavaScript yozmaydigan odam ham HTML'da undan foydalanadi:

```html run height=90
<button data-ochyop="tel">Telefon</button>
<p id="tel" hidden>+998 71 200-00-00</p>
<script>
  document.addEventListener("click", e => {
    const id = e.target.closest("[data-ochyop]")?.dataset.ochyop;
    if (!id) return;
    const el = document.getElementById(id);
    el.hidden = !el.hidden;
    console.log("yashirin:", el.hidden); // yashirin: false
  });
</script>
```
<!-- sinov: document.querySelector("button").click(); -->

Bunday umumiy ishlovchini `document` ga faqat `addEventListener` bilan qo'ying: `document.onclick` boshqasini o'chirib yuboradi.

## Cheklovlari

- Hodisa **ko'tarilishi** kerak. `focus` o'rniga `focusin`, `mouseenter` o'rniga `mouseover` olinadi.
- Quyi elementda `stopPropagation` bo'lsa, ota hech narsani bilmaydi.
- `mousemove` kabi tez-tez keladigan hodisada otadagi tekshiruv har safar ishlaydi.

## Xulosa

- Umumiy otaga bitta ishlovchi, ichida `e.target.closest(...)`.
- Yangi elementlar o'zidan-o'zi qamraladi, xotira tejaladi.
- Amal nomini `data-*` da saqlash kodni soddalashtiradi.

--- task
Vazifalar ro'yxatini bitta ishlovchi bilan yozing. `#royxat` ichida: `.ochir` bosilsa, qator o'chsin; qatorning boshqa joyi bosilsa, `tayyor` klassi almashsin. `qosh(matn)` oxiriga xuddi shunday tuzilmali qator qo'shsin (matn xavfsiz). `#qoldi` har doim tayyor bo'lmagan vazifalar sonini ko'rsatsin. Alohida qatorlarga ishlovchi qo'ymang.
--- page
height=190
--- starter
<style>li { cursor: pointer; } .tayyor span { text-decoration: line-through; color: gray; }</style>
<ul id="royxat">
  <li><span>Kitob o'qish</span> <button class="ochir">✕</button></li>
  <li class="tayyor"><span>Dars tayyorlash</span> <button class="ochir">✕</button></li>
</ul>
<p>Qoldi: <b id="qoldi"></b></p>

<script>
  const royxat = document.getElementById("royxat");

  function qosh(matn) {

  }

  qosh("Mashq qilish");
</script>
--- checks
const li = () => [...document.querySelectorAll("#royxat > li")], qoldi = () => document.getElementById("qoldi").textContent.trim();
teng(li().map(x => x.querySelector("span")?.textContent), ["Kitob o'qish", "Dars tayyorlash", "Mashq qilish"], "qosh dan keyingi vazifalar");
teng(qoldi(), "2", "Boshidagi #qoldi");
li()[0].querySelector("span").click();
teng([li()[0].classList.contains("tayyor"), qoldi()], [true, "1"], "Matn bosilgandan keyin: [tayyor, #qoldi]");
li()[1].click();
teng([li()[1].classList.contains("tayyor"), qoldi()], [false, "2"], "Tayyor qator bosilgandan keyin");
li()[2].querySelector(".ochir")?.click();
teng([li().length, qoldi()], [2, "1"], "Yangi qator o'chirilgandan keyin: [soni, #qoldi]");
document.getElementById("royxat").click();
teng([li().length, qoldi()], [2, "1"], "Ro'yxatning bo'sh joyi bosilganda hech narsa o'zgarmasin");
qosh("<img src=x>");
teng([li()[2].querySelector("span").textContent, qoldi()], ["<img src=x>", "2"], "Teg yozilgan vazifa: [matni, #qoldi]");
tekshir((kod.match(/addEventListener|onclick/g) ?? []).length === 1, "Bitta ishlovchi yetadi, uni #royxat ga qo'ying");
--- solution
<style>li { cursor: pointer; } .tayyor span { text-decoration: line-through; color: gray; }</style>
<ul id="royxat">
  <li><span>Kitob o'qish</span> <button class="ochir">✕</button></li>
  <li class="tayyor"><span>Dars tayyorlash</span> <button class="ochir">✕</button></li>
</ul>
<p>Qoldi: <b id="qoldi"></b></p>

<script>
  const royxat = document.getElementById("royxat");

  function sana() {
    document.getElementById("qoldi").textContent =
      royxat.querySelectorAll("li:not(.tayyor)").length;
  }

  function qosh(matn) {
    const li = document.createElement("li");
    li.innerHTML = '<span></span> <button class="ochir">✕</button>';
    li.firstElementChild.textContent = matn;
    royxat.append(li);
    sana();
  }

  royxat.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;
    if (e.target.closest(".ochir")) li.remove();
    else li.classList.toggle("tayyor");
    sana();
  });

  qosh("Mashq qilish");
</script>
--- hints
- Avval e.target.closest("li") ni toping, u null bo'lsa chiqing.
- e.target.closest(".ochir") bor bo'lsa — o'chirish, aks holda — klassni almashtirish.
- Sanoqni alohida funksiyaga chiqaring va har o'zgarishdan keyin chaqiring.
