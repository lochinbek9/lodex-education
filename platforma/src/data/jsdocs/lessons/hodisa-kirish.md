**Hodisa** — biror narsa sodir bo'lgani haqidagi xabar: tugma bosildi, matn yozildi, sahifa yuklandi. Kod hodisaga **ishlovchi** (handler) funksiya bog'laydi, brauzer esa vaqti kelganda uni chaqiradi.

Ko'p uchraydiganlari:

| Guruh | Hodisalar |
| --- | --- |
| Sichqoncha | `click`, `dblclick`, `contextmenu`, `mousemove` |
| Klaviatura | `keydown`, `keyup` |
| Forma | `submit`, `input`, `change`, `focus` |
| Hujjat | `DOMContentLoaded`, `load`, `scroll` |
| CSS | `transitionend`, `animationend` |

## 1-yo'l: HTML atributi

```html run height=60
<button onclick="console.log('bosildi', this.tagName)">Bosing</button>
```
<!-- sinov: document.querySelector("button").click(); -->

Tez sinov uchun yetadi, lekin HTML va kod aralashib ketadi. Atributda funksiya **chaqiriladi**: `onclick="salom()"`.

## 2-yo'l: DOM xossasi

```html run height=60
<button id="b">Bosing</button>
<script>
  const b = document.getElementById("b");
  function salom() { console.log("salom"); } // salom
  b.onclick = salom;
</script>
```
<!-- sinov: document.getElementById("b").click(); -->

Bu yerda funksiyaning **o'zi** beriladi. `b.onclick = salom()` yozilsa, u darhol ishlab, natijasi (`undefined`) ishlovchi bo'lib qoladi.

Kamchiligi: xossa bitta, ikkinchi qiymat birinchisini o'chiradi.

## 3-yo'l: addEventListener

Istalgancha ishlovchi qo'yish mumkin bo'lgan asosiy usul:

```html run height=60
<button id="b">Bosing</button>
<script>
  const b = document.getElementById("b");
  const birinchi = () => console.log("birinchi"); // — ikki marta bosilsa ham bir marta chiqadi
  b.addEventListener("click", birinchi);
  b.addEventListener("click", () => console.log("ikkinchi")); // ikkinchi
  b.addEventListener("click", () => b.removeEventListener("click", birinchi));
</script>
```
<!-- sinov: const b = document.getElementById("b"); b.click(); b.click(); -->

Uchinchi argument — sozlamalar: `once: true` (bir marta ishlab, o'zi olinadi), `capture`, `passive`, `signal`.

**Olib tashlash uchun aynan o'sha funksiya kerak.** Bu ishlamaydi, chunki ikki strelka — ikki xil obyekt:

```js
b.addEventListener("click", () => salom());
b.removeEventListener("click", () => salom()); // hech narsa o'chirmaydi
```

Bir guruh ishlovchini birdan olish uchun `AbortController` qulay:

```html run height=60
<button id="b">Bosing</button>
<script>
  const b = document.getElementById("b"), nazorat = new AbortController();
  b.addEventListener("click", () => console.log("ishladi"), { signal: nazorat.signal });
  b.click();
  nazorat.abort();
  b.click();
  console.log("oxiri"); // oxiri
</script>
```

Ba'zi hodisalar (`DOMContentLoaded`, `transitionend`) faqat `addEventListener` bilan ishonchli ishlaydi.

## Hodisa obyekti

Ishlovchi birinchi argumentda hodisa tafsilotini oladi:

```html run height=70
<button id="b">Bosing</button>
<script>
  document.getElementById("b").addEventListener("click", e => {
    console.log(e.type, e.currentTarget.id); // click b
    console.log(typeof e.clientX, typeof e.timeStamp); // number number
  });
</script>
```
<!-- sinov: document.getElementById("b").click(); -->

- `type` — turi, `currentTarget` — ishlovchi qo'yilgan element, `target` — hodisa boshlangan element;
- qolgani turiga qarab: sichqonchada koordinatalar, klaviaturada tugma.

Oddiy funksiyada `this` ham `currentTarget` ga teng, strelkada esa yo'q.

`currentTarget` faqat ishlovchi bajarilayotganda bor. `await` yoki taymerdan keyin u `null` bo'ladi, kerak bo'lsa oldindan o'zgaruvchiga oling.

## Ishlovchi — obyekt

`handleEvent` metodi bor obyekt ham bo'ladi. Klass bilan yozganda `bind` kerak emas:

```html run height=60
<button id="b">Bosing</button>
<script>
  class Sanagich {
    n = 0;
    handleEvent(e) { console.log(e.type, ++this.n); } // click 2
  }
  document.getElementById("b").addEventListener("click", new Sanagich());
</script>
```
<!-- sinov: const b = document.getElementById("b"); b.click(); b.click(); -->

## Xulosa

- Asosiy usul — `addEventListener(tur, funksiya, sozlama)`.
- Funksiyani bering, chaqirmang.
- O'chirish uchun o'sha funksiya yoki `signal`.

--- task
Rasm o'rniga rangli kartalar aylanadigan «karusel» yozing. `#oldinga` bosilganda ro'yxat (`#lenta`) `transform: translateX(...)` bilan 100 pikselga chapga, `#orqaga` da o'ngga surilsin. Ko'rinadigan maydonga 2 ta karta sig'adi, kartalar 5 ta: chegarada **to'xtasin** va shu tomonga yurib bo'lmaydigan tugma `disabled` bo'lsin (boshida `#orqaga` ham). `#holat` da ko'rinib turgan kartalar yozilsin: `1–2 / 5`.
--- page
height=170
--- starter
<style>
  #oyna { width: 200px; overflow: hidden; }
  #lenta { display: flex; transition: transform .2s; }
  .karta { flex: 0 0 100px; height: 60px; line-height: 60px; text-align: center; background: #bfdbfe; outline: 1px solid #fff; }
</style>
<div id="oyna"><div id="lenta">
  <div class="karta">1</div><div class="karta">2</div><div class="karta">3</div><div class="karta">4</div><div class="karta">5</div>
</div></div>
<button id="orqaga">←</button> <span id="holat"></span> <button id="oldinga">→</button>

<script>
  const lenta = document.getElementById("lenta");

</script>
--- checks
const el = id => document.getElementById(id);
const surilgan = () => Math.round(new DOMMatrix(el("lenta").style.transform || "none").m41) + 0;
const hol = () => [surilgan(), el("holat").textContent.trim(), el("orqaga").disabled, el("oldinga").disabled];
teng(hol(), [0, "1–2 / 5", true, false], "Boshida: [surilish, #holat, orqaga.disabled, oldinga.disabled]");
el("oldinga").click();
teng(hol(), [-100, "2–3 / 5", false, false], "Bir marta oldinga");
el("oldinga").click(); el("oldinga").click();
teng(hol(), [-300, "4–5 / 5", false, true], "Uch marta oldinga");
el("oldinga").click();
teng(surilgan(), -300, "Chegarada to'xtashi");
el("orqaga").click();
teng(hol(), [-200, "3–4 / 5", false, false], "Bir marta orqaga");
--- solution
<style>
  #oyna { width: 200px; overflow: hidden; }
  #lenta { display: flex; transition: transform .2s; }
  .karta { flex: 0 0 100px; height: 60px; line-height: 60px; text-align: center; background: #bfdbfe; outline: 1px solid #fff; }
</style>
<div id="oyna"><div id="lenta">
  <div class="karta">1</div><div class="karta">2</div><div class="karta">3</div><div class="karta">4</div><div class="karta">5</div>
</div></div>
<button id="orqaga">←</button> <span id="holat"></span> <button id="oldinga">→</button>

<script>
  const lenta = document.getElementById("lenta");
  const orqaga = document.getElementById("orqaga");
  const oldinga = document.getElementById("oldinga");
  const holat = document.getElementById("holat");

  const ENI = 100, SIGADI = 2;
  const jami = lenta.children.length;
  let joy = 0;

  function sur(qadam) {
    joy = Math.max(0, Math.min(joy + qadam, jami - SIGADI));
    lenta.style.transform = `translateX(${-joy * ENI}px)`;
    holat.textContent = `${joy + 1}–${joy + SIGADI} / ${jami}`;
    orqaga.disabled = joy === 0;
    oldinga.disabled = joy === jami - SIGADI;
  }

  oldinga.addEventListener("click", () => sur(1));
  orqaga.addEventListener("click", () => sur(-1));
  sur(0);
</script>
--- hints
- Bitta holat yetadi: chapdagi birinchi karta raqami (joy). Qolgan hammasi undan hisoblanadi.
- Chegara: Math.max(0, Math.min(joy + qadam, jami - 2)).
- Bitta sur(qadam) funksiyasi ekranni yangilasin, boshida sur(0) ni chaqiring.
