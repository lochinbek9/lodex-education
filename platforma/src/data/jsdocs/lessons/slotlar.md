Ko'p komponent tashqaridan mazmun oladi: dialog — matn, karta — sarlavha va rasm. **Slot** — soya daraxtidagi o'rin, unga elementning oddiy bolalari ko'rinadi.

## Nomli slotlar

```html run height=110
<lodex-karta>
  <span slot="sarlavha">Arduino asoslari</span>
  <p>12 dars, noldan boshlanadi.</p>
</lodex-karta>

<script>
  customElements.define("lodex-karta", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `
        <h3 style="margin:0"><slot name="sarlavha">Nomsiz</slot></h3>
        <div><slot></slot></div>
        <small><slot name="narx">Bepul</slot></small>
      `;
    }
  });
  const k = document.querySelector("lodex-karta");
  console.log(k.children.length, k.shadowRoot.querySelectorAll("slot").length); // 2 3
</script>
```

- `<slot name="sarlavha">` ga `slot="sarlavha"` atributli bolalar tushadi;
- nomsiz `<slot>` — **qolgan** hamma narsa, matn ham;
- slot ichidagi yozuv («Bepul») — zaxira, hech narsa berilmaganda ko'rinadi.

`slot` atributi faqat elementning **bevosita** bolalarida ishlaydi. Bir nomga bir nechta bola berilsa, hammasi ketma-ket tushadi.

## Ko'chmaydi, faqat ko'rinadi

Eng muhim tushuncha: bolalar DOM'da o'z joyida qoladi, brauzer ularni ekranga chizishda slotga **joylaydi**. Bu tekislangan daraxt (flattened tree) deyiladi. Shuning uchun:

- `document.querySelector` ularni topaveradi;
- uslubi **sahifa CSS'idan** keladi, soyadagidan emas;
- hodisalar soya ichidagi slotdan ham ko'tariladi.

## Slotdagi elementlar

```html run height=70
<lodex-menyu><li>Python</li><li>Word</li></lodex-menyu>
<script>
  customElements.define("lodex-menyu", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `<b></b><ul><slot></slot></ul>`;
      const slot = this.shadowRoot.querySelector("slot");
      slot.addEventListener("slotchange", () => {
        const soni = slot.assignedElements().length;
        this.shadowRoot.querySelector("b").textContent = `${soni} ta kurs`;
        console.log("kurslar:", soni); // kurslar: 3
      });
    }
  });
  const m = document.querySelector("lodex-menyu");
  setTimeout(() => m.insertAdjacentHTML("beforeend", "<li>JavaScript</li>"), 20);
</script>
```

- `slot.assignedNodes()` — tugunlar, bo'shliq matnlari ham; `slot.assignedElements()` — faqat elementlar. `{ flatten: true }` bo'lsa, bo'sh slotda zaxira mazmunini beradi.
- `element.assignedSlot` — element qaysi slotda.
- **`slotchange`** — tarkib o'zgarganda, birinchi to'lganda ham. Faqat qo'shilish va olib tashlashni sezadi, bola **ichidagi** o'zgarishni emas (buning uchun `MutationObserver`).

`slotchange` mikrovazifada keladi, ya'ni darhol emas, joriy kod tugagach.

## Slotni o'zgartirish

`element.slot = "narx"` — elementni boshqa o'ringa ko'chiradi. Slotning `name` ini o'zgartirish ham ishlaydi, brauzer qayta taqsimlaydi.

## Xulosa

- `<slot name>` — o'rin, `slot="nom"` — unga tushadigan bola, nomsiz slot — qolgani.
- Elementlar ko'chmaydi, uslubi tashqarida qoladi.
- `slotchange` va `assignedElements()` bilan tarkibni bilib turasiz.

--- task
`<lodex-tab>` yozing. Bolalari — bo'limlar: `<section nomi="Haqida">...</section>`. Soya ichida har bo'lim uchun `<button>` (matni — `nomi`) chiqsin, bir vaqtda faqat **bitta** bo'lim ko'rinsin (qolganlari `hidden`), faol tugmada `aria-selected="true"`, boshqalarida `"false"`. Boshida birinchisi faol. Bo'lim qo'shilsa yoki olinsa, tugmalar yangilansin; faol bo'lim saqlansin, olib tashlangan bo'lsa — birinchisiga o'tsin.
--- page
height=130
--- starter
<lodex-tab>
  <section nomi="Haqida">Kurs haqida</section>
  <section nomi="Darslar">12 dars</section>
</lodex-tab>

<script>
  class LodexTab extends HTMLElement {

  }

  customElements.define("lodex-tab", LodexTab);
</script>
--- checks
const T = document.querySelector("lodex-tab"), S = T.shadowRoot;
tekshir(S, "Soya daraxti yo'q");
await kut(20);
const b = () => [...S.querySelectorAll("button")], bol = () => [...T.children];
const holat = () => [b().map(x => x.textContent.trim()), b().map(x => x.getAttribute("aria-selected")), bol().map(x => x.hidden)];
teng(holat(), [["Haqida", "Darslar"], ["true", "false"], [false, true]], "Boshida [tugmalar, aria-selected, hidden]");
b()[1].click(); teng(holat().slice(1), [["false", "true"], [true, false]], "Ikkinchi tugma bosilganda [aria-selected, hidden]");
T.insertAdjacentHTML("afterbegin", '<section nomi="Yangi">Y</section>'); await kut(20);
teng(holat(), [["Yangi", "Haqida", "Darslar"], ["false", "false", "true"], [true, true, false]], "Bo'lim qo'shilganda [tugmalar, aria-selected, hidden]");
T.lastElementChild.remove(); await kut(20);
teng(holat(), [["Yangi", "Haqida"], ["true", "false"], [false, true]], "Faol bo'lim olinganda [tugmalar, aria-selected, hidden]");
tekshir(S.querySelector("slot")?.assignedElements().length === 2, "Bo'limlar slot orqali ko'rsatilsin");
b()[1].click(); teng(holat()[2], [true, false], "Yangilangan tugmalar ishlashi");
const y = document.createElement("lodex-tab"); document.body.append(y); await kut(20); teng(y.shadowRoot.querySelectorAll("button").length, 0, "Bo'sh element"); y.remove();
--- solution
<lodex-tab>
  <section nomi="Haqida">Kurs haqida</section>
  <section nomi="Darslar">12 dars</section>
</lodex-tab>

<script>
  class LodexTab extends HTMLElement {
    #faol = null;
    #panel;
    #slot;

    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `<div></div><slot></slot>`;
      this.#panel = this.shadowRoot.querySelector("div");
      this.#slot = this.shadowRoot.querySelector("slot");
      this.#slot.addEventListener("slotchange", () => this.#chiz());
    }

    #chiz() {
      const bolimlar = this.#slot.assignedElements();
      if (!bolimlar.includes(this.#faol)) this.#faol = bolimlar[0] ?? null;

      this.#panel.replaceChildren(...bolimlar.map(bolim => {
        const tugma = document.createElement("button");
        tugma.textContent = bolim.getAttribute("nomi");
        tugma.setAttribute("aria-selected", bolim === this.#faol);
        tugma.onclick = () => {
          this.#faol = bolim;
          this.#chiz();
        };
        bolim.hidden = bolim !== this.#faol;
        return tugma;
      }));
    }
  }

  customElements.define("lodex-tab", LodexTab);
</script>
--- hints
- Bitta nomsiz slot yetadi: bo'limlarni slot.assignedElements() dan oling, slotchange da qayta chizing.
- Faol bo'limni raqami bilan emas, elementning o'zi bilan eslab qoling: boshiga qo'shilganda raqam suriladi.
- slotchange element birinchi to'lganda ham chiqadi, connectedCallback shart emas.
