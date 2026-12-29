`customElements.define` bilan o'z HTML tegingizni yaratasiz. Brauzer uni oddiy teg kabi taniydi: HTML'da yozish, `createElement` bilan yaratish, CSS bilan bezash mumkin.

## Yaratish

```html run height=60
<lodex-salom ism="Aziza"></lodex-salom>
<script>
  class LodexSalom extends HTMLElement {
    connectedCallback() {
      this.textContent = `Salom, ${this.getAttribute("ism") ?? "mehmon"}!`;
    }
  }
  customElements.define("lodex-salom", LodexSalom);
  console.log(document.querySelector("lodex-salom").textContent); // Salom, Aziza!
</script>
```

Nomda **chiziqcha bo'lishi shart**: shunda kelajakdagi HTML teglari bilan to'qnashmaydi. `<lodex-salom />` deb yopib bo'lmaydi, yopuvchi teg kerak.

Teg `define` dan oldin uchrasa, brauzer uni noma'lum element deb qo'yadi, `define` dan keyin esa **yangilaydi**. Orada bezaksiz ko'rinmasligi uchun CSS: `lodex-salom:not(:defined) { visibility: hidden }`. Kutish — `customElements.whenDefined("lodex-salom")`.

## Hayot davri

```js
class Element extends HTMLElement {
  constructor() { super(); }         // yaratildi
  connectedCallback() {}             // sahifaga qo'shildi
  disconnectedCallback() {}          // sahifadan olindi
  static observedAttributes = ["ism"];
  attributeChangedCallback(nom, eski, yangi) {} // kuzatilgan atribut o'zgardi
}
```

**`constructor` da DOM bilan ishlamang**: atributlar hali yo'q bo'lishi mumkin, bolalar qo'shish esa `createElement` da xato beradi. U yerda faqat boshlang'ich qiymatlar.

**`connectedCallback` bir necha marta** ishlashi mumkin: element boshqa joyga ko'chirilsa, `disconnected` va yana `connected` chaqiriladi. Taymer, tashqi hodisa kabilarni shu yerda yoqib, `disconnectedCallback` da **o'chiring**, aks holda xotira oqadi.

**HTML o'qilayotganda bolalar hali yo'q.** `connectedCallback` ochuvchi teg o'qilganda chaqiriladi, shuning uchun `this.innerHTML` bo'sh bo'lishi mumkin. Skript `type="module"` yoki `defer` bo'lsa, bu muammo chiqmaydi: hamma teglar o'qib bo'lingan bo'ladi.

## Atributlarni kuzatish

```html run height=60
<lodex-ball son="3"></lodex-ball>
<script>
  class LodexBall extends HTMLElement {
    static observedAttributes = ["son"];

    get son() { return Number(this.getAttribute("son")); }
    set son(x) { this.setAttribute("son", x); }

    attributeChangedCallback() {
      this.textContent = "★".repeat(this.son);
    }
  }
  customElements.define("lodex-ball", LodexBall);

  const el = document.querySelector("lodex-ball");
  el.son = 5;
  console.log(el.textContent, el.outerHTML.includes('son="5"')); // ★★★★★ true
</script>
```

Kelishuv: atribut va xossa bir-birini aks ettiradi. Atribut doim **satr**, xossa kerakli turda. Obyekt va massivlarni atributga emas, xossaga bering.

`attributeChangedCallback` boshlang'ich atributlar uchun ham, `connectedCallback` dan **oldin** chaqiriladi.

## Tayyor tegni kengaytirish

`class X extends HTMLButtonElement` va `<button is="...">` usuli ham bor, lekin Safari uni qo'llamaydi. Yaxshisi — ichida oddiy `<button>` bo'lgan o'z elementingiz: klaviatura va ekran o'quvchi dasturlar u bilan tayyor ishlaydi.

## Xulosa

- `class ... extends HTMLElement` va `customElements.define("nom-chiziqcha", ...)`.
- Yoqish `connectedCallback` da, o'chirish `disconnectedCallback` da.
- `observedAttributes` — kuzatiladigan atributlar.

--- task
`<lodex-taymer soniya="3">` elementini yozing. Sahifada turganda har `qadam` ms da (atribut, sukutda 1000) qoldiq bittaga kamayib, `textContent` `M:SS` ko'rinishida yangilansin; boshlanishida darhol ko'rsatilsin. Nolga yetganda to'xtab, `tugadi` hodisasi (ko'tariladigan) **bir marta** chiqsin. `soniya` atributi o'zgarsa, sanash yangi qiymatdan qaytadan boshlansin. Sahifadan olinsa — to'xtasin, qaytarilsa — **qolgan joyidan** davom etsin. O'qiladigan `qoldiq` xossasi bo'lsin.
--- page
height=70
--- starter
<lodex-taymer soniya="65"></lodex-taymer>

<script>
  class LodexTaymer extends HTMLElement {

  }

  customElements.define("lodex-taymer", LodexTaymer);
</script>
--- checks
const t = document.createElement("lodex-taymer"); let n = 0; const f = () => n++; document.addEventListener("tugadi", f);
t.setAttribute("soniya", "62"); t.setAttribute("qadam", "50");
await kut(120); teng(t.qoldiq, 62, "Sahifaga qo'shilmagan element sanamasin (qoldiq)");
document.body.append(t); teng([t.textContent, t.qoldiq], ["1:02", 62], "Qo'shilgan zahoti [matn, qoldiq]");
await kut(130); const q = t.qoldiq; tekshir(q <= 61 && q >= 58, `130 ms dan keyin qoldiq 60 atrofida bo'lishi kerak, ${q} chiqdi`);
t.remove(); await kut(150); teng(t.qoldiq, q, "Sahifadan olinganda qoldiq o'zgarmasin");
document.body.append(t); teng(t.qoldiq, q, "Qaytarilganda qolgan joyidan");
await kut(80); tekshir(t.qoldiq < q, "Qaytarilgandan keyin sanash davom etmadi");
t.setAttribute("soniya", "2"); teng([t.qoldiq, t.textContent], [2, "0:02"], "soniya o'zgarganda [qoldiq, matn]");
await kut(300); teng([t.qoldiq, t.textContent, n], [0, "0:00", 1], "Tugaganda [qoldiq, matn, hodisalar]");
t.remove(); document.body.append(t); await kut(120); teng([t.qoldiq, n], [0, 1], "Tugagandan keyin qayta qo'shilsa [qoldiq, hodisalar]");
t.setAttribute("soniya", "1"); await kut(150); teng(n, 2, "Qayta boshlangach yana bir hodisa");
t.remove(); document.removeEventListener("tugadi", f);
teng(document.querySelector("lodex-taymer")?.textContent.startsWith("1:0"), true, "Sahifadagi taymer matni");
--- solution
<lodex-taymer soniya="65"></lodex-taymer>

<script>
  class LodexTaymer extends HTMLElement {
    static observedAttributes = ["soniya"];
    #qoldiq = 0;
    #id = null;

    get qoldiq() {
      return this.#qoldiq;
    }

    attributeChangedCallback() {
      this.#qoldiq = Number(this.getAttribute("soniya"));
      if (this.isConnected) this.#boshla();
    }

    connectedCallback() {
      this.#boshla();
    }

    disconnectedCallback() {
      clearInterval(this.#id);
    }

    #boshla() {
      clearInterval(this.#id);
      this.#chiz();
      if (this.#qoldiq <= 0) return;
      this.#id = setInterval(() => {
        this.#qoldiq--;
        this.#chiz();
        if (this.#qoldiq > 0) return;
        clearInterval(this.#id);
        this.dispatchEvent(new CustomEvent("tugadi", { bubbles: true }));
      }, Number(this.getAttribute("qadam") ?? 1000));
    }

    #chiz() {
      const soniya = String(this.#qoldiq % 60).padStart(2, "0");
      this.textContent = `${Math.floor(this.#qoldiq / 60)}:${soniya}`;
    }
  }

  customElements.define("lodex-taymer", LodexTaymer);
</script>
--- hints
- Qoldiqni attributeChangedCallback da o'rnating: u connectedCallback dan oldin ham chaqiriladi. connectedCallback esa faqat davom ettirsin.
- Boshlash har safar clearInterval bilan boshlansin, shunda ikki taymer birga ishlab qolmaydi.
- createElement dagi element uchun attributeChangedCallback ichida DOM yozmang: isConnected ni tekshiring.
