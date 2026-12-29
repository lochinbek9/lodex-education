Har DOM tuguni — obyekt, uning xossalari esa klassiga bog'liq: havolada `href`, maydonda `value` bor. Bu mavzuda klasslar qanday bog'langani va eng ko'p ishlatiladigan umumiy xossalar ko'riladi.

## Klasslar iyerarxiyasi

```
EventTarget            — hodisalar
└─ Node                — parentNode, childNodes, nextSibling
   ├─ Text, Comment
   ├─ Document
   └─ Element          — children, querySelector
      ├─ SVGElement
      └─ HTMLElement   — hidden, style, title
         ├─ HTMLInputElement   — value, checked
         ├─ HTMLAnchorElement  — href
         └─ HTMLBodyElement, HTMLDivElement ...
```

Element o'z klassidan boshlab yuqoridagi **hamma** klass imkoniyatini oladi. Bu — oddiy prototip merosi:

```html run height=50
<input id="i" value="Aziza">
<script>
  const i = document.getElementById("i");
  console.log(i.constructor.name); // HTMLInputElement
  console.log(i instanceof HTMLElement, i instanceof Node); // true true
  console.log(i.value); // Aziza
</script>
```

Obyekt qanday xossalarga egaligini `console.dir(element)` ko'rsatadi, `console.log` esa HTML ko'rinishini.

## tagName va nodeName

`tagName` — faqat elementda, `nodeName` — hamma tugunda. HTML'da ikkalasi **katta harfda** qaytadi: `DIV`. Solishtirganda shuni yodda tuting yoki `matches("div")` ishlating.

## innerHTML

Element ichini HTML satr sifatida o'qiydi va yozadi:

```html run height=90
<div id="d"><p>Eski</p></div>
<script>
  const d = document.getElementById("d");
  console.log(d.innerHTML); // <p>Eski</p>
  d.innerHTML = "<b>Yangi</b> <i>matn";
  console.log(d.innerHTML); // <b>Yangi</b> <i>matn</i>
</script>
```

Yopilmagan teg o'zi tuzatildi. Uchta ogohlantirish:

**`+=` qo'shmaydi, qayta yozadi.** `d.innerHTML += "..."` ichidagi hamma narsani o'chirib, yangidan yaratadi: kiritilgan matn, hodisa ishlovchilari va rasmlar yo'qoladi. Qo'shish uchun keyingi mavzulardagi `append` bor.

**Skript ishlamaydi.** `innerHTML` bilan qo'yilgan `<script>` bajarilmaydi.

**Foydalanuvchi matnini qo'ymang.** `<img src=x onerror="...">` kabi satr sahifangizda begona kodni ishga tushiradi. Bu XSS hujumi, vebdagi eng ko'p uchraydigan zaifliklardan biri.

## textContent

Faqat matn, teglarsiz. Yozganda ham matn matnligicha qoladi:

```html run height=80
<div id="a"></div><div id="b"></div>
<script>
  const ism = '<b onclick="alert(1)">Aziza</b>'; // foydalanuvchi yozgan matn
  document.getElementById("a").innerHTML = ism;
  document.getElementById("b").textContent = ism;
  console.log(document.getElementById("a").textContent); // Aziza
  console.log(document.getElementById("b").children.length); // 0
</script>
```

Qoida: **tashqaridan kelgan matn — doim `textContent`**.

`innerText` ham o'xshash, lekin u ekranda ko'rinadigan matnni beradi (yashirinlarni tashlaydi) va shuning uchun sekinroq.

## outerHTML

Elementning o'zi bilan birga HTML'i. Yozish g'alati ishlaydi: element **almashtiriladi**, o'zgaruvchida esa eskisi qoladi:

```html run height=60
<div id="q">eski</div>
<script>
  const q = document.getElementById("q");
  q.outerHTML = "<p>yangi</p>";
  console.log(q.outerHTML, q.isConnected); // <div id="q">eski</div> false
  console.log(document.querySelector("p").textContent); // yangi
</script>
```

## data

Matn va izoh tugunlarining mazmuni: `textNode.data`. `nodeValue` ham deyarli shu.

## hidden

`element.hidden = true` elementni yashiradi (`display: none` kabi). CSS'da elementga `display: flex` berilgan bo'lsa, u `hidden` ni yengadi: `[hidden] { display: none !important }` qoidasi yordam beradi.

```html run height=80
<button id="t">Tafsilot</button>
<p id="m" hidden>Yetkazish 2 kun ichida.</p>
<script>
  const m = document.getElementById("m");
  document.getElementById("t").onclick = () => {
    m.hidden = !m.hidden;
    console.log("yashirin:", m.hidden); // yashirin: false
  };
</script>
```
<!-- sinov: document.getElementById("t").click(); -->

## Xulosa

- Xossalar klasslar zanjiridan keladi, `instanceof` ishlaydi.
- `innerHTML` — HTML, `textContent` — xavfsiz matn, `hidden` — yashirish.
- Foydalanuvchi matni hech qachon `innerHTML` ga tushmasin.

--- task
Izohlar ro'yxatini chiqaradigan `chiqar(izohlar)` funksiyasi `innerHTML` bilan yozilgan va xavfli: izohdagi teglar sahifada ishlab ketadi. Uni xavfsiz qiling: har izoh uchun `<li><b>muallif</b>: matn</li>` tuzilmasi saqlansin, lekin muallif va matn **aynan yozilganidek** ko'rinsin. Har chaqiruvda ro'yxat yangilansin; izoh bo'lmasa, `#bosh` xabari ko'rinsin, bo'lsa yashirinsin.
--- page
height=170
--- starter
<ul id="royxat"></ul>
<p id="bosh">Hali izoh yo'q</p>

<script>
  const royxat = document.getElementById("royxat");
  const bosh = document.getElementById("bosh");

  function chiqar(izohlar) {
    royxat.innerHTML = izohlar
      .map(x => `<li><b>${x.muallif}</b>: ${x.matn}</li>`)
      .join("");
  }

  chiqar([
    { muallif: "Aziza", matn: "a < b bo'lsa-chi?" },
    { muallif: "Bobur", matn: "<i>zo'r</i> dars" },
  ]);
</script>
--- checks
const li = () => [...document.querySelectorAll("#royxat > li")];
teng(li().map(x => x.textContent), ["Aziza: a < b bo'lsa-chi?", "Bobur: <i>zo'r</i> dars"], "Ko'rinadigan matnlar");
teng(li().map(x => [...x.children].map(c => c.tagName).join()), ["B", "B"], "Har li ichidagi teglar (faqat bitta b)");
teng(document.getElementById("bosh").hidden, true, "Izoh bor paytda #bosh.hidden");
chiqar([{ muallif: '<img src=x onerror="globalThis.buzildi=1">', matn: "&lt;b&gt;" }]);
await kut(80);
teng(li().map(x => x.textContent), ['<img src=x onerror="globalThis.buzildi=1">: &lt;b&gt;'], "Teg yozilgan muallif nomi");
tekshir(!globalThis.buzildi, "Muallif nomidagi kod ishlab ketdi");
chiqar([]);
teng([li().length, document.getElementById("bosh").hidden], [0, false], "Bo'sh ro'yxat: [li soni, #bosh.hidden]");
--- solution
<ul id="royxat"></ul>
<p id="bosh">Hali izoh yo'q</p>

<script>
  const royxat = document.getElementById("royxat");
  const bosh = document.getElementById("bosh");

  function chiqar(izohlar) {
    royxat.innerHTML = "<li><b></b>: </li>".repeat(izohlar.length);
    izohlar.forEach((x, i) => {
      const li = royxat.children[i];
      li.firstChild.textContent = x.muallif;
      li.lastChild.data += x.matn;
    });
    bosh.hidden = izohlar.length > 0;
  }

  chiqar([
    { muallif: "Aziza", matn: "a < b bo'lsa-chi?" },
    { muallif: "Bobur", matn: "<i>zo'r</i> dars" },
  ]);
</script>
--- hints
- Avval bo'sh qolip yarating: har izoh uchun <li><b></b>: </li>. Unda foydalanuvchi matni yo'q, shuning uchun innerHTML xavfsiz.
- Keyin b ga textContent bilan muallifni, li oxiridagi matn tuguniga data += bilan izohni yozing.
- bosh.hidden = izohlar.length > 0.
