Soya daraxti uslubni ajratadi, lekin komponentni butunlay yopib qo'yib ham bo'lmaydi: mavzu rangi, o'lcham tashqaridan o'zgarishi kerak. Buning uchun bir nechta rasmiy «eshik» bor.

## :host

Soya ichidan komponentning **o'ziga** (egasiga) murojaat:

```html run height=80
<style> lodex-quti { border-color: red; } </style>
<lodex-quti>Oddiy</lodex-quti>
<lodex-quti faol>Faol</lodex-quti>
<script>
  customElements.define("lodex-quti", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `
        <style>
          :host { display: inline-block; padding: 6px 12px; border: 2px solid gray; }
          :host([faol]) { background: #dcfce7; }
          :host([hidden]) { display: none; }
        </style>
        <slot></slot>
      `;
    }
  });
  const q = document.querySelector("lodex-quti");
  const u = getComputedStyle(q);
  console.log(u.display, u.borderTopColor); // inline-block rgb(255, 0, 0)
</script>
```

- O'z elementi sukut bo'yicha `inline`, shuning uchun `:host { display: block }` deyarli doim kerak. `display` berilsa, `hidden` atributi ishlamay qoladi: uni alohida yozing.
- **Tashqi uslub ustun**: sahifa `lodex-quti { ... }` deb yozsa, `:host` dagisini yengadi. Bu ataylab: `:host` — sukut qiymatlar.
- `:host(selektor)` — egasi shu selektorga mos bo'lsa.

## Slotdagi mazmun

Slotga tushgan elementlar tashqarida yashaydi, uslubi ham tashqaridan. Soya ichidan ularga `::slotted(selektor)` bilan ta'sir qilinadi, faqat **bevosita** bolalarga: `::slotted(p)` bo'ladi, `::slotted(p b)` bo'lmaydi. Bunda ham tashqi uslub ustun.

Yana bir yo'l — meros: `slot { font-weight: 600 }` yoki o'rab turgan elementga berilgan `color` slotdagi matnga ham o'tadi.

## CSS o'zgaruvchilari

Asosiy usul. O'zgaruvchilar soyadan **o'tadi**:

```html run height=70
<style> .tungi { --tugma-rang: rgb(124, 58, 237); } </style>
<div class="tungi"><lodex-tugma>Saqlash</lodex-tugma></div>
<script>
  customElements.define("lodex-tugma", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `
        <style>
          button { background: var(--tugma-rang, rgb(37, 99, 235)); color: white; border: 0; padding: 8px 14px; border-radius: 8px; }
        </style>
        <button><slot></slot></button>
      `;
    }
  });
  const b = document.querySelector("lodex-tugma").shadowRoot.querySelector("button");
  console.log(getComputedStyle(b).backgroundColor); // rgb(124, 58, 237)
</script>
```

Komponent hujjatida o'zgaruvchilar ro'yxati — uning ochiq API'si. `var()` da sukut qiymatni unutmang.

## ::part

O'zgaruvchi yetmasa, ichki elementga nom beriladi: `<button part="tugma">`. Sahifa uni to'liq bezay oladi:

```css
lodex-tugma::part(tugma) { text-transform: uppercase; }
lodex-tugma::part(tugma):hover { opacity: 0.8; }
```

Qism ichidagi elementlarga o'tib bo'lmaydi. Ichma-ich komponentlarda `exportparts` kerak.

## Umumiy uslublar

Yuzta komponentda bir xil `<style>` matnini takrorlamaslik uchun:

```js
const uslub = new CSSStyleSheet();
uslub.replaceSync("button { font: inherit; }");
soya.adoptedStyleSheets = [uslub]; // bitta obyekt, ko'p soya
```

## Xulosa

- `:host` — egasi, tashqi uslub undan ustun.
- `::slotted()` — faqat bevosita bolalar.
- Tashqaridan sozlash: avval CSS o'zgaruvchilari, keyin `::part`.

--- task
`<lodex-jarayon qiymat="40">` yozing. Soya ichida `part="yol"` li tashqi va uning ichida `part="tola"` li ichki `div`; tola eni `qiymat` foiz (0–100 ga siqiladi, son bo'lmasa 0), atribut o'zgarganda yangilansin. Element `block` bo'lsin, `hidden` atributi ishlasin. Tola rangi `--jarayon-rang` o'zgaruvchisidan, sukutda `rgb(37, 99, 235)`; `qiymat` 100 ga yetsa, elementda `tugadi` atributi paydo bo'lib (kamaysa yo'qoladi), rang `--jarayon-tugadi` dan, sukutda `rgb(22, 163, 74)`. Yo'l balandligi 10px. Ekran o'quvchilar uchun elementda `role="progressbar"` va `aria-valuenow`.
--- page
height=90
--- starter
<lodex-jarayon qiymat="40"></lodex-jarayon>
<br>
<lodex-jarayon qiymat="100"></lodex-jarayon>

<script>
  class LodexJarayon extends HTMLElement {

  }

  customElements.define("lodex-jarayon", LodexJarayon);
</script>
--- checks
const d = document.createElement("div"); d.style.width = "200px"; d.innerHTML = '<lodex-jarayon qiymat="40"></lodex-jarayon>'; document.body.append(d);
const e = d.firstChild, yol = e.shadowRoot?.querySelector('[part~="yol"]'), tola = yol?.querySelector('[part~="tola"]');
tekshir(yol && tola, 'Soya ichida part="yol" va uning ichida part="tola" bo\'lishi kerak');
const rang = () => getComputedStyle(tola).backgroundColor, eni = () => Math.round(tola.getBoundingClientRect().width / yol.clientWidth * 100);
teng([getComputedStyle(e).display, Math.round(yol.getBoundingClientRect().height), Math.round(e.getBoundingClientRect().width)], ["block", 10, 200], "[display, yo'l balandligi, eni]");
teng([eni(), rang(), e.getAttribute("role"), e.getAttribute("aria-valuenow"), e.hasAttribute("tugadi")], [40, "rgb(37, 99, 235)", "progressbar", "40", false], "40 da [eni %, rang, role, aria-valuenow, tugadi]");
e.setAttribute("qiymat", "150"); teng([eni(), rang(), e.getAttribute("aria-valuenow"), e.hasAttribute("tugadi")], [100, "rgb(22, 163, 74)", "100", true], "150 da [eni %, rang, aria-valuenow, tugadi]");
e.setAttribute("qiymat", "-5"); teng([eni(), e.hasAttribute("tugadi")], [0, false], "-5 da [eni %, tugadi]");
e.setAttribute("qiymat", "abc"); teng([eni(), e.getAttribute("aria-valuenow")], [0, "0"], "abc da [eni %, aria-valuenow]");
d.style.setProperty("--jarayon-rang", "rgb(1, 2, 3)"); d.style.setProperty("--jarayon-tugadi", "rgb(4, 5, 6)");
e.setAttribute("qiymat", "30"); const r1 = rang(); e.setAttribute("qiymat", "100"); teng([r1, rang()], ["rgb(1, 2, 3)", "rgb(4, 5, 6)"], "O'zgaruvchilardagi ranglar [oddiy, tugagan]");
e.hidden = true; teng(getComputedStyle(e).display, "none", "hidden atributi"); d.remove();
const y = document.createElement("lodex-jarayon"); document.body.append(y); teng(y.getAttribute("aria-valuenow"), "0", "Atributsiz element aria-valuenow"); y.remove();
--- solution
<lodex-jarayon qiymat="40"></lodex-jarayon>
<br>
<lodex-jarayon qiymat="100"></lodex-jarayon>

<script>
  class LodexJarayon extends HTMLElement {
    static observedAttributes = ["qiymat"];
    #tola;

    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `
        <style>
          :host { display: block; }
          :host([hidden]) { display: none; }
          [part="yol"] { height: 10px; background: #e2e8f0; border-radius: 99px; overflow: hidden; }
          [part="tola"] { height: 100%; width: 0; background: var(--jarayon-rang, rgb(37, 99, 235)); }
          :host([tugadi]) [part="tola"] { background: var(--jarayon-tugadi, rgb(22, 163, 74)); }
        </style>
        <div part="yol"><div part="tola"></div></div>
      `;
      this.#tola = this.shadowRoot.querySelector('[part="tola"]');
    }

    connectedCallback() {
      this.setAttribute("role", "progressbar");
      this.#yangila();
    }

    attributeChangedCallback() {
      if (this.isConnected) this.#yangila();
    }

    #yangila() {
      const son = Number(this.getAttribute("qiymat")) || 0;
      const foiz = Math.min(100, Math.max(0, son));
      this.#tola.style.width = `${foiz}%`;
      this.setAttribute("aria-valuenow", foiz);
      this.toggleAttribute("tugadi", foiz === 100);
    }
  }

  customElements.define("lodex-jarayon", LodexJarayon);
</script>
--- hints
- :host { display: block } hidden ni bekor qiladi, shuning uchun :host([hidden]) { display: none } ham yozing.
- Holatni atributda saqlasangiz, uslub :host([tugadi]) [part="tola"] bilan o'zi almashadi.
- Number("abc") || 0 — son bo'lmaganda nol. Atributlarni constructor da emas, connectedCallback da qo'ying.
