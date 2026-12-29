Komponent ichida tugma bosildi. Tashqi kod buni ko'rishi kerak, lekin ichki tuzilmani bilmasligi lozim. Shuning uchun hodisa soyadan chiqayotganda brauzer uning `target` ini **almashtiradi**.

## Nishonni almashtirish

```html run height=60
<lodex-tugma></lodex-tugma>
<script>
  customElements.define("lodex-tugma", class extends HTMLElement {
    constructor() {
      super();
      const soya = this.attachShadow({ mode: "open" });
      soya.innerHTML = `<button>Bosing</button>`;
      soya.addEventListener("click", e => console.log("ichkarida:", e.target.tagName)); // ichkarida: BUTTON
    }
  });
  document.addEventListener("click", e => console.log("tashqarida:", e.target.tagName)); // tashqarida: LODEX-TUGMA
</script>
```
<!-- sinov: document.querySelector("lodex-tugma").shadowRoot.querySelector("button").click(); -->

Bu **retargeting** deyiladi. Tashqi kod uchun komponent bitta yaxlit element, ichki tugmani almashtirsangiz ham u buzilmaydi.

Slotdagi elementda bosilsa, nishon almashmaydi: u baribir tashqi daraxtda yashaydi.

## composedPath

To'liq yo'l kerak bo'lsa, `event.composedPath()` — bosilgan elementdan `window` gacha massiv. Soya `open` bo'lsa ichki elementlar ham ko'rinadi, `closed` bo'lsa ro'yxat komponentdan boshlanadi:

```html run height=60
<lodex-ochiq></lodex-ochiq>
<script>
  customElements.define("lodex-ochiq", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `<b>Bosing</b>`;
    }
  });
  document.addEventListener("click", e => {
    console.log(e.composedPath().slice(0, 3).map(x => x.nodeName)); // [ 'B', '#document-fragment', 'LODEX-OCHIQ' ]
  });
</script>
```
<!-- sinov: document.querySelector("lodex-ochiq").shadowRoot.querySelector("b").click(); -->

«Tashqariga bosilganda menyuni yopish» kodida `e.target.closest(...)` o'rniga `e.composedPath().includes(menyu)` ishonchliroq.

## composed

Hodisa soya chegarasidan o'tishi `composed` xossasiga bog'liq:

- **O'tadi**: `click`, `keydown`, `input`, `focus`/`blur`, `pointer...`, `touch...` — foydalanuvchi harakatlari;
- **O'tmaydi**: `change`, `submit`, `load`, `error`, `slotchange`, `mouseenter`, `mouseleave`.

`change` ning o'tmasligi ko'pincha kutilmagan bo'ladi: ichida `<input>` bor komponentdan `change` tashqariga chiqmaydi, uni o'zingiz qayta chiqarasiz.

## O'z hodisalarimiz

`CustomEvent` sukut bo'yicha ko'tarilmaydi ham, chegaradan o'tmaydi ham. Ikki xil yo'l bor:

```js
// 1. Komponentning o'zidan: chegara yo'q, composed shart emas
this.dispatchEvent(new CustomEvent("tanlandi", { bubbles: true, detail: { id: 5 } }));

// 2. Ichki elementdan: ikkalasi ham kerak
tugma.dispatchEvent(new CustomEvent("tanlandi", { bubbles: true, composed: true }));
```

Birinchisi afzal: hodisa komponent nomidan chiqadi. `composed: true` hodisa barcha tashqi soyalardan ham o'tib ketadi, bu ichma-ich komponentlarda ortiqcha shovqin beradi.

Hodisa nomi va `detail` — ochiq API. DOM elementini `detail` ga bermang, ichki tuzilma yana tashqariga chiqadi.

## Xulosa

- Soyadan chiqqan hodisada `target` — komponentning o'zi.
- `composedPath()` — haqiqiy yo'l, `composed` — chegaradan o'tish.
- O'z hodisalaringizni `this.dispatchEvent` bilan chiqaring.

--- task
`<lodex-baho>` yozing: soya ichida 5 ta `<button>` (matni 1–5). Bosilganda `value` xossasi (son, boshida 0) o'zgarib, komponentdan **ko'tariladigan** `change` hodisasi chiqsin; `detail` — yangi baho. Faol bahoda yana bosilsa, baho 0 ga qaytsin (bunda ham hodisa). `value` ni kod orqali yozish hodisa **chiqarmasin**, lekin ko'rinish yangilansin: `value` gacha bo'lgan tugmalarda `aria-pressed="true"`, qolganida `"false"`. Ichki `click` hodisasi komponentdan tashqariga chiqmasin. Bosishni soya ildizidagi **bitta** ishlovchi tinglasin.
--- page
height=80
--- starter
<lodex-baho id="baho"></lodex-baho>
<p id="holat"></p>

<script>
  class LodexBaho extends HTMLElement {

  }

  customElements.define("lodex-baho", LodexBaho);
  document.addEventListener("change", e => { holat.textContent = `${e.target.id}: ${e.detail}`; });
</script>
--- checks
const B = document.getElementById("baho"), b = [...(B.shadowRoot?.querySelectorAll("button") ?? [])];
teng([b.map(x => x.textContent.trim()).join(""), B.value], ["12345", 0], "[tugmalar, boshlang'ich value]");
const h = [], k = []; const f = e => h.push([e.target.id, e.detail]), g = () => k.push(1);
document.addEventListener("change", f); document.addEventListener("click", g);
const bosilgan = () => b.map(x => x.getAttribute("aria-pressed")).join();
b[2].click(); teng([B.value, h, bosilgan()], [3, [["baho", 3]], "true,true,true,false,false"], "3 bosilganda [value, hodisalar, aria-pressed]");
b[4].click(); b[4].click(); teng([B.value, h.map(x => x[1]), bosilgan()], [0, [3, 5, 0], "false,false,false,false,false"], "5 ikki marta bosilganda [value, hodisalar, aria-pressed]");
B.value = 2; teng([B.value, h.length, bosilgan()], [2, 3, "true,true,false,false,false"], "value = 2 [value, hodisalar soni, aria-pressed]");
teng(k.length, 0, "Tashqariga chiqqan click lar soni");
const y = document.createElement("lodex-baho"); y.value = 4; teng([y.value, B.value], [4, 2], "Ikki element mustaqil"); 
teng((kod.match(/addEventListener\(\s*["']click|onclick/g) ?? []).length, 1, "click ishlovchilari soni (kodda)");
document.removeEventListener("change", f); document.removeEventListener("click", g);
--- solution
<lodex-baho id="baho"></lodex-baho>
<p id="holat"></p>

<script>
  class LodexBaho extends HTMLElement {
    #value = 0;

    constructor() {
      super();
      const soya = this.attachShadow({ mode: "open" });
      soya.innerHTML = [1, 2, 3, 4, 5].map(n => `<button type="button">${n}</button>`).join(" ");
      this.value = 0;

      soya.addEventListener("click", e => {
        e.stopPropagation();
        const tugma = e.target.closest("button");
        if (!tugma) return;
        const son = Number(tugma.textContent);
        this.value = son === this.value ? 0 : son;
        this.dispatchEvent(new CustomEvent("change", { bubbles: true, detail: this.value }));
      });
    }

    get value() {
      return this.#value;
    }

    set value(son) {
      this.#value = son;
      for (const tugma of this.shadowRoot.children) {
        tugma.setAttribute("aria-pressed", Number(tugma.textContent) <= son);
      }
    }
  }

  customElements.define("lodex-baho", LodexBaho);
  document.addEventListener("change", e => { holat.textContent = `${e.target.id}: ${e.detail}`; });
</script>
--- hints
- Soya ildizidagi ishlovchida e.target hali haqiqiy tugma: closest("button") bilan oling.
- e.stopPropagation() soya ildizida chaqirilsa, click tashqariga chiqmaydi.
- Hodisani setter da emas, bosish ishlovchisida chiqaring: this.dispatchEvent(new CustomEvent("change", ...)).
