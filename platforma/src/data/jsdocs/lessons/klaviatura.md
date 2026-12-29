Klaviatura hodisalari tezkor tugmalar, o'yinlar va menyuda strelka bilan yurish uchun kerak. Matn **kiritilganini** kuzatish uchun esa ular mos emas: matn sichqoncha bilan qo'yilishi, ovoz bilan aytilishi mumkin. Buning uchun `input` hodisasi bor.

## keydown va keyup

`keydown` — tugma bosildi, `keyup` — qo'yib yuborildi. Tugma bosib turilsa, `keydown` takrorlanadi va `e.repeat` `true` bo'ladi.

## key va code

- `e.key` — **belgi**: til va Shift'ga bog'liq (`"z"`, `"Z"`, `"я"`, `"Enter"`);
- `e.code` — klaviaturadagi **joy**: `"KeyZ"`, `"Digit1"`, `"Enter"`, `"ArrowLeft"`.

```html run height=70
<input id="i" placeholder="Shu yerda tugma bosing">
<script>
  document.getElementById("i").addEventListener("keydown", e => {
    console.log(e.key, e.code, e.shiftKey); // Z KeyZ true
  });
</script>
```
<!-- sinov: hodisa(document.getElementById("i"), "keydown", { key: "Z", code: "KeyZ", shiftKey: true }); -->

Qaysi birini tanlash kerak?

| Vazifa | Xossa | Sabab |
| --- | --- | --- |
| Ctrl+Z, Ctrl+S | `code` yoki ikkalasi | Ruscha yoqilganda `key` `"я"` bo'lib qoladi |
| `?`, `+` kabi belgi | `key` | Har klaviaturada joyi boshqa |
| Enter, Escape, strelkalar | `key` | Ikkalasida ham bir xil |
| O'yinda WASD | `code` | Joylashuv muhim |

`code` ning ham kamchiligi bor: nemischa klaviaturada `Z` va `Y` o'rni almashgan, ya'ni `KeyZ` da `y` yozilgan.

## Tezkor tugmalar

```html run height=90
<textarea id="t" rows="2">Matn</textarea>
<script>
  document.addEventListener("keydown", e => {
    const asosiy = e.ctrlKey || e.metaKey;
    if (asosiy && !e.shiftKey && e.code === "KeyS") {
      e.preventDefault(); // brauzerning «Sahifani saqlash» oynasi chiqmasin
      if (!e.repeat) console.log("saqlandi"); // saqlandi
    }
  });
</script>
```
<!-- sinov: hodisa(document.getElementById("t"), "keydown", { code: "KeyS", key: "ы", ctrlKey: true }); -->

- Mac'da Ctrl o'rnida Cmd, shuning uchun `metaKey` ham tekshiriladi.
- Harfli tezkor tugma (Ctrl'siz) matn maydonida ishlamasligi kerak: `e.target.closest("input, textarea, [contenteditable]")` bo'lsa, chiqib keting.
- Ctrl+W, Ctrl+T kabi ba'zi birikmalarni brauzer bermaydi.

## Standart amallar

`keydown` ni bekor qilsangiz, harf yozilmaydi, strelka aylantirmaydi, Tab fokusni o'tkazmaydi. Ehtiyot bo'ling: kiritishni cheklash uchun «faqat raqam» degan `keydown` ishlovchisi Backspace, strelka va Ctrl+V ni ham o'ldirib qo'yadi. Bunday cheklov uchun `beforeinput` yoki `input` to'g'riroq.

Telefon klaviaturasida `keydown` ko'pincha `key: "Unidentified"` bilan keladi, `keyCode` 229 bo'ladi. Unga tayanmang.

## Bosilgan tugmalar to'plami

O'yinda bir vaqtda bir necha tugma bosiladi. `keydown` takrorlanishiga tayanish o'rniga holatni saqlaymiz:

```html run height=60
<p>Strelkalarni bosing</p>
<script>
  const bosilgan = new Set();
  document.addEventListener("keydown", e => bosilgan.add(e.code));
  document.addEventListener("keyup", e => bosilgan.delete(e.code));
  window.addEventListener("blur", () => bosilgan.clear());

  const yonalish = () => bosilgan.has("ArrowRight") - bosilgan.has("ArrowLeft");
  console.log(yonalish()); // 0
</script>
```

`blur` muhim: foydalanuvchi tugmani bosib turib boshqa oynaga o'tsa, `keyup` kelmaydi va o'yin «yugurib ketaveradi».

## Eskirganlari

`keypress`, `e.keyCode`, `e.which`, `e.charCode` eski kodda uchraydi. Yangi kodda `key` va `code` yetadi.

## Xulosa

- `key` — nima yozilgani, `code` — qaysi joydagi tugma.
- Matn kiritilishini `input` bilan kuzating, `keydown` bilan emas.
- Tezkor tugmada `ctrlKey || metaKey` va `preventDefault`.

--- task
Klaviatura bilan yuriladigan ro'yxat yozing. `#quti` fokusda turganda: `ArrowDown` / `ArrowUp` tanlangan elementni (`faol` klassi, boshida birinchisi) keyingisiga suradi va chegarada **aylanib** o'tadi; `Home` va `End` — boshi va oxiri; `Enter` — `#natija` ga matnini yozadi; `Escape` — `#natija` ni tozalaydi. Shu tugmalarda sahifa surilmasin (standart amal bekor qilinsin), boshqa tugmalarga, masalan Tab'ga, tegilmasin. Ctrl, Alt yoki Cmd bilan bosilganda hech narsa bo'lmasin.
--- page
height=200
--- starter
<style>.faol { background: #bfdbfe; }</style>
<ul id="quti" tabindex="0">
  <li class="faol">Toshkent</li>
  <li>Samarqand</li>
  <li>Buxoro</li>
  <li>Xiva</li>
</ul>
<p>Tanlandi: <b id="natija"></b></p>

<script>
  const quti = document.getElementById("quti");

</script>
--- checks
const q = document.getElementById("quti"), nat = () => document.getElementById("natija").textContent;
const bos = (key, x = {}) => { const e = new KeyboardEvent("keydown", { key, code: key, bubbles: true, cancelable: true, ...x }); q.dispatchEvent(e); return [[...q.querySelectorAll(".faol")].map(l => l.textContent).join("+"), e.defaultPrevented]; };
teng(bos("ArrowDown"), ["Samarqand", true], "ArrowDown: [faol element, bekor qilindimi]");
teng(bos("ArrowUp"), ["Toshkent", true], "ArrowUp");
teng(bos("ArrowUp"), ["Xiva", true], "Birinchisida ArrowUp");
teng(bos("ArrowDown"), ["Toshkent", true], "Oxirgisida ArrowDown");
teng(bos("End"), ["Xiva", true], "End");
bos("Enter");
teng(nat(), "Xiva", "Enter dan keyin #natija");
teng(bos("Home"), ["Toshkent", true], "Home");
bos("Escape");
teng(nat(), "", "Escape dan keyin #natija");
teng(bos("Tab"), ["Toshkent", false], "Tab ga tegilmasin");
teng(bos("ArrowDown", { altKey: true }), ["Toshkent", false], "Alt + ArrowDown");
teng(bos("ArrowDown", { metaKey: true }), ["Toshkent", false], "Cmd + ArrowDown");
--- solution
<style>.faol { background: #bfdbfe; }</style>
<ul id="quti" tabindex="0">
  <li class="faol">Toshkent</li>
  <li>Samarqand</li>
  <li>Buxoro</li>
  <li>Xiva</li>
</ul>
<p>Tanlandi: <b id="natija"></b></p>

<script>
  const quti = document.getElementById("quti");
  const natija = document.getElementById("natija");
  const bandlar = [...quti.children];
  let joy = 0;

  function ot(yangi) {
    joy = (yangi + bandlar.length) % bandlar.length;
    bandlar.forEach((li, i) => li.classList.toggle("faol", i === joy));
  }

  const amallar = {
    ArrowDown: () => ot(joy + 1),
    ArrowUp: () => ot(joy - 1),
    Home: () => ot(0),
    End: () => ot(bandlar.length - 1),
    Enter: () => { natija.textContent = bandlar[joy].textContent; },
    Escape: () => { natija.textContent = ""; },
  };

  quti.addEventListener("keydown", e => {
    if (e.ctrlKey || e.altKey || e.metaKey) return;
    if (!Object.hasOwn(amallar, e.key)) return;
    e.preventDefault();
    amallar[e.key]();
  });
</script>
--- hints
- Tanlangan element raqamini saqlang. Aylanish: (yangi + soni) % soni.
- Tugma nomidan funksiyaga obyekt tuzing: { ArrowDown: ..., Home: ... }.
- preventDefault ni faqat obyektda bor tugmalar uchun chaqiring.
