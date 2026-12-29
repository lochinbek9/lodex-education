**Shadow DOM** elementga alohida, yashirin ichki daraxt beradi. Uning ichidagi `id`, klass va uslublar tashqaridan ajratilgan: sahifa CSS'i kirmaydi, ichkarisiniki chiqmaydi.

Brauzer buni o'zi ham ishlatadi: `<input type="range">` surgichi shunday daraxtda. DevTools sozlamalarida «Show user agent shadow DOM» yoqilsa, ko'rinadi.

## Yaratish

Bitta elementda ikki daraxt bo'lishi mumkin: oddiy bolalar (**light DOM**) va soya daraxti. Soya bo'lsa, ekranda **o'sha** ko'rinadi:

```html run height=90
<style> p { color: red; } </style>
<p>Tashqi matn</p>
<div id="uy">Yorug' DOM</div>
<script>
  const soya = uy.attachShadow({ mode: "open" });
  soya.innerHTML = `
    <style> p { color: green; margin: 0; } </style>
    <p>Soyadagi matn</p>
  `;
  console.log(getComputedStyle(soya.querySelector("p")).color); // rgb(0, 128, 0)
  console.log(getComputedStyle(document.querySelector("p")).color); // rgb(255, 0, 0)
  console.log(document.querySelectorAll("p").length); // 1
</script>
```

Bir element — bitta soya ildizi. Uni o'z elementlaringiz va `div`, `span`, `section`, `article` kabi ba'zi teglar qabul qiladi, `img` yoki `input` qabul qilmaydi.

## mode

- `"open"` — tashqaridan `element.shadowRoot` orqali kirish mumkin;
- `"closed"` — `shadowRoot` `null`, faqat `attachShadow` qaytargan havola orqali.

`closed` himoya emas (kod baribir aylanib o'tishi mumkin), test yozishni esa qiyinlashtiradi. Odatda `open`.

## O'z elementimizda

```html run height=70
<lodex-nishon>Yangi</lodex-nishon>
<script>
  customElements.define("lodex-nishon", class extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({ mode: "open" }).innerHTML = `
        <style> span { background: #fde68a; padding: 2px 8px; border-radius: 99px; } </style>
        <span><slot></slot></span>
      `;
    }
  });
  const n = document.querySelector("lodex-nishon");
  console.log(n.textContent, n.shadowRoot.querySelector("span") !== null); // Yangi true
</script>
```

Soya daraxtini **konstruktorda** yaratish mumkin va to'g'ri: u elementning bolalari emas. `<slot>` tashqi mazmun o'rnini belgilaydi, keyingi mavzulardan birida batafsil.

## Nima ajratiladi

- **Uslub**: tashqi selektorlar ichkariga tushmaydi va aksincha. Lekin `color`, `font` kabi **meros** xossalar va CSS o'zgaruvchilari kiradi.
- **`id`**: soya ichida alohida, sahifadagi bilan to'qnashmaydi. `document.getElementById` uni topmaydi.
- **Qidiruv**: `document.querySelector` ichkariga kirmaydi, `soya.querySelector` kerak.

Ajratilmaydi: JavaScript o'zgaruvchilari va ko'pchilik hodisalar (alohida mavzu).

## Daraxtlar orasida

`soya.host` — egasi, `el.getRootNode()` — element turgan ildiz (`document` yoki soya), `soya.activeElement` — ichkaridagi fokus.

## Serverdan tayyor

HTML'ning o'zida ham yozish mumkin, JavaScript'siz ko'rinadi: `<div><template shadowrootmode="open">...</template></div>`.

## Xulosa

- `attachShadow({ mode: "open" })` — ajratilgan ichki daraxt.
- Uslub, `id` va qidiruv ajraladi, meros xossalar va CSS o'zgaruvchilari o'tadi.
- O'z elementida konstruktorda yaratiladi.

--- task
`<lodex-parol>` elementini yozing: soya ichida `<input type="password">` va «Ko'rsatish» tugmasi. Tugma bosilganda maydon turi `text` ga, matni «Yashirish» ga o'tsin va aksincha; `aria-pressed` ham mos `"true"`/`"false"` bo'lsin. Elementda `value` (o'qish va yozish) xossasi va `focus()` metodi bo'lsin: ichki maydonga tegishli. `placeholder` atributi ichki maydonga ko'chsin, keyin o'zgarsa ham. Sahifadagi CSS ichki tugmani buzmasin. Element sahifada ko'chirilsa, yozilgan qiymat yo'qolmasin.
--- page
height=80
--- starter
<style> button { display: none; } </style>
<lodex-parol placeholder="Parolingiz"></lodex-parol>

<script>
  class LodexParol extends HTMLElement {

  }

  customElements.define("lodex-parol", LodexParol);
</script>
--- checks
const p = document.querySelector("lodex-parol"), s = p.shadowRoot;
tekshir(s, "Soya daraxti yo'q (mode: \"open\")");
const i = s.querySelector("input"), b = s.querySelector("button");
tekshir(i && b, "Soya ichida input va button bo'lishi kerak");
teng([i.type, b.textContent.trim(), b.getAttribute("aria-pressed"), i.placeholder], ["password", "Ko'rsatish", "false", "Parolingiz"], "Boshida [tur, tugma, aria-pressed, placeholder]");
tekshir(getComputedStyle(b).display !== "none", "Tugma ko'rinmayapti");
b.click(); teng([i.type, b.textContent.trim(), b.getAttribute("aria-pressed")], ["text", "Yashirish", "true"], "Bosilganda");
b.click(); teng([i.type, b.textContent.trim(), b.getAttribute("aria-pressed")], ["password", "Ko'rsatish", "false"], "Yana bosilganda");
i.value = "abc"; teng(p.value, "abc", "value o'qish"); p.value = "xyz"; teng(i.value, "xyz", "value yozish");
p.setAttribute("placeholder", "Yangi parol"); teng(i.placeholder, "Yangi parol", "placeholder o'zgarganda");
const d = document.createElement("div"); document.body.append(d); d.append(p);
teng([p.value, p.shadowRoot.querySelectorAll("input").length], ["xyz", 1], "Ko'chirilgandan keyin [value, maydonlar soni]");
p.focus(); teng(p.shadowRoot.activeElement?.tagName, "INPUT", "focus() dan keyin fokusdagi element");
const y = document.createElement("lodex-parol"); teng([y.value, y.children.length], ["", 0], "createElement bilan yaratilganda [value, bolalar]");
--- solution
<style> button { display: none; } </style>
<lodex-parol placeholder="Parolingiz"></lodex-parol>

<script>
  class LodexParol extends HTMLElement {
    static observedAttributes = ["placeholder"];
    #maydon;
    #tugma;

    constructor() {
      super();
      const soya = this.attachShadow({ mode: "open" });
      soya.innerHTML = `<input type="password"> <button type="button"></button>`;
      this.#maydon = soya.querySelector("input");
      this.#tugma = soya.querySelector("button");
      this.#tugma.onclick = () => this.#korsat(this.#maydon.type === "password");
      this.#korsat(false);
    }

    #korsat(ochiq) {
      this.#maydon.type = ochiq ? "text" : "password";
      this.#tugma.textContent = ochiq ? "Yashirish" : "Ko'rsatish";
      this.#tugma.setAttribute("aria-pressed", ochiq);
    }

    attributeChangedCallback(nom, eski, yangi) {
      this.#maydon.placeholder = yangi ?? "";
    }

    get value() {
      return this.#maydon.value;
    }

    set value(x) {
      this.#maydon.value = x;
    }

    focus() {
      this.#maydon.focus();
    }
  }

  customElements.define("lodex-parol", LodexParol);
</script>
--- hints
- Soyani constructor da bir marta yarating. connectedCallback da yaratilsa, ko'chirilganda qayta ishlaydi.
- Ichki maydon va tugmani yopiq (#) xossalarda saqlang, value va focus ularga murojaat qilsin.
- Sahifadagi button { display: none } soyaga kirmaydi, alohida ish kerak emas.
