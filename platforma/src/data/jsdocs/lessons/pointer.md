Sichqoncha, barmoq va qalam uchun alohida kod yozmaslik uchun **pointer hodisalari** bor. Ular sichqoncha hodisalariga o'xshaydi, lekin qurilma turini biladi va bir nechta barmoqni ajratadi.

## Moslik

| Pointer | Sichqonchadagi o'xshashi |
| --- | --- |
| `pointerdown`, `pointermove`, `pointerup` | `mousedown`, `mousemove`, `mouseup` |
| `pointerover`, `pointerout` | `mouseover`, `mouseout` |
| `pointerenter`, `pointerleave` | `mouseenter`, `mouseleave` |
| `pointercancel` | Yo'q |
| `gotpointercapture`, `lostpointercapture` | Yo'q |

`click` va `contextmenu` ham hozirgi brauzerlarda pointer ma'lumotlari bilan keladi. Yangi kodda `mouse...` ni `pointer...` ga almashtirish odatda xavfsiz, faqat CSS'da `touch-action` ni ham o'ylash kerak.

## Qo'shimcha xossalar

- `pointerId` — ko'rsatkich raqami. Har barmoq o'z raqamiga ega;
- `pointerType` — `"mouse"`, `"touch"` yoki `"pen"`;
- `isPrimary` — birinchi barmoqmi;
- `pressure`, `width`, `height`, `tiltX` — bosim, tegish maydoni, qalam qiyaligi.

```html run height=100
<div id="d" style="padding: 26px; background: #ede9fe; touch-action: none">Bosing yoki barmoq bilan teging</div>
<script>
  document.getElementById("d").addEventListener("pointerdown", e => {
    console.log(e.pointerType, e.pointerId, e.isPrimary); // touch 5 true
  });
</script>
```
<!-- sinov: hodisa(document.getElementById("d"), "pointerdown", { pointerType: "touch", pointerId: 5, isPrimary: true }); -->

## pointercancel

Barmoq bilan sudralayotganda brauzer «bu aylantirish ekan» deb qaror qilsa, hodisalarni to'xtatib, `pointercancel` yuboradi. Keyin `pointermove` ham, `pointerup` ham **kelmaydi**. Sudrash telefonda bir zumda uzilib qolishining sababi shu.

Ikki ish qilinadi:

1. CSS'da `touch-action: none` — bu elementda aylantirish va kattalashtirish yo'q. Faqat gorizontal sudrash kerak bo'lsa, `touch-action: pan-y` vertikal aylantirishni saqlab qoladi.
2. `pointercancel` da ham `pointerup` dagi kabi tozalash. Qo'ng'iroq kelsa yoki ekran aylansa, u baribir keladi.

## Ushlab olish (capture)

Oldingi mavzuda `document` da tinglagan edik. Pointer'da tozaroq yo'li bor: `el.setPointerCapture(id)` shu ko'rsatkichning keyingi **hamma** hodisasini `el` ga yo'naltiradi, ko'rsatkich qayerda bo'lsa ham:

```js
dasta.addEventListener("pointerdown", e => {
  dasta.setPointerCapture(e.pointerId);
  dasta.onpointermove = sur;
});
dasta.addEventListener("lostpointercapture", () => {
  dasta.onpointermove = null;
});
```

Foydasi:

- `document` ga ishlovchi qo'yib, keyin olish shart emas;
- boshqa elementlarda `pointerover` ishlamaydi, sudrash paytida sahifa «miltillamaydi»;
- `pointerup` yoki `pointercancel` da ushlash o'zi tugaydi va `lostpointercapture` keladi. Tozalashni bitta joyga yozish mumkin.

`setPointerCapture` faqat shu paytda **haqiqatan bosilgan** ko'rsatkich raqamini qabul qiladi. Kod yaratgan sun'iy hodisada u `NotFoundError` xatosini beradi.

## Ikki barmoq

Bosilgan barmoqlar `Map` da saqlanadi. Kattalashtirish — ikkita nuqta orasidagi masofaning o'zgarishi:

```html run height=150
<div id="m" style="height: 110px; background: #e0f2fe; touch-action: none">Ikki barmoq bilan cho'zing</div>
<script>
  const m = document.getElementById("m"), barmoq = new Map();
  let bosh = 0;
  const masofa = () => { const [a, b] = [...barmoq.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };

  m.addEventListener("pointerdown", e => {
    barmoq.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (barmoq.size === 2) bosh = masofa();
  });
  m.addEventListener("pointermove", e => {
    if (!barmoq.has(e.pointerId)) return;
    barmoq.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (barmoq.size === 2) console.log("masshtab:", (masofa() / bosh).toFixed(1)); // masshtab: 2.0
  });
  for (const t of ["pointerup", "pointercancel"]) m.addEventListener(t, e => barmoq.delete(e.pointerId));
</script>
```
<!-- sinov: hodisa(m, "pointerdown", { pointerId: 1, clientX: 10, clientY: 10 }); hodisa(m, "pointerdown", { pointerId: 2, clientX: 60, clientY: 10 }); hodisa(m, "pointermove", { pointerId: 2, clientX: 110, clientY: 10 }); -->

## Xulosa

- `pointer...` — sichqoncha, barmoq va qalam uchun bitta kod.
- Barmoq bilan sudrashga `touch-action` va `pointercancel` kerak.
- `setPointerCapture` hodisalarni elementga bog'lab turadi.

--- task
Rasm chizish maydonini yozing. Har ko'rsatkich (barmoq, sichqoncha) o'z chizig'ini chizsin: `pointerdown` da `chiziqlar` massiviga yangi `{ id, turi, nuqtalar: [[x, y]] }` qo'shilsin (`turi` — `pointerType`), `pointermove` da **o'sha** barmoqning chizig'iga nuqta qo'shilsin. Nuqtalar maydonning chap yuqori burchagiga nisbatan, butun songa yaxlitlangan bo'lsin. `pointerup` da chizish tugasin; `pointercancel` da esa bu chiziq massivdan **o'chirilsin**. Har o'zgarishdan keyin `chiz()` chaqirilsin.
--- page
height=230
--- starter
<canvas id="maydon" width="280" height="170" style="background: #f8fafc; outline: 1px solid #94a3b8"></canvas>

<script>
  const maydon = document.getElementById("maydon");
  const chiziqlar = [];

  function chiz() {
    const c = maydon.getContext("2d");
    c.clearRect(0, 0, maydon.width, maydon.height);
    c.lineWidth = 3;
    for (const { nuqtalar } of chiziqlar) {
      c.beginPath();
      for (const [x, y] of nuqtalar) c.lineTo(x, y);
      c.stroke();
    }
  }

</script>
--- checks
const m = document.getElementById("maydon"), r = m.getBoundingClientRect();
const h = (tur, id, x, y, pointerType = "touch") => hodisa(m, tur, { pointerId: id, pointerType, clientX: r.left + x, clientY: r.top + y });
const hol = () => chiziqlar.map(c => [c.id, c.turi, c.nuqtalar]);
h("pointermove", 1, 5, 5);
teng(hol(), [], "Bosmasdan yurgizilganda");
h("pointerdown", 1, 10, 10); h("pointerdown", 2, 100, 50); h("pointermove", 1, 20, 12.4); h("pointermove", 2, 110, 60);
teng(hol(), [[1, "touch", [[10, 10], [20, 12]]], [2, "touch", [[100, 50], [110, 60]]]], "Ikki barmoq bilan chizilganda");
h("pointerup", 1, 20, 12); h("pointermove", 1, 90, 90);
teng(chiziqlar[0].nuqtalar.length, 2, "Qo'yilgan barmoqning keyingi harakati qo'shilmasin");
h("pointercancel", 2, 0, 0);
teng(hol().map(x => x[0]), [1], "pointercancel dan keyin qolgan chiziqlar");
h("pointerdown", 1, 30, 30, "mouse"); h("pointermove", 1, 40, 40, "mouse"); h("pointerup", 1, 40, 40, "mouse");
teng(hol(), [[1, "touch", [[10, 10], [20, 12]]], [1, "mouse", [[30, 30], [40, 40]]]], "Raqami takrorlangan yangi chiziq");
tekshir(getComputedStyle(m).touchAction === "none", "Barmoq bilan chizish uzilmasligi uchun maydonga touch-action: none bering");
--- solution
<canvas id="maydon" width="280" height="170" style="background: #f8fafc; outline: 1px solid #94a3b8; touch-action: none"></canvas>

<script>
  const maydon = document.getElementById("maydon");
  const chiziqlar = [];

  function chiz() {
    const c = maydon.getContext("2d");
    c.clearRect(0, 0, maydon.width, maydon.height);
    c.lineWidth = 3;
    for (const { nuqtalar } of chiziqlar) {
      c.beginPath();
      for (const [x, y] of nuqtalar) c.lineTo(x, y);
      c.stroke();
    }
  }

  const faol = new Map();

  function nuqta(e) {
    const r = maydon.getBoundingClientRect();
    return [Math.round(e.clientX - r.left), Math.round(e.clientY - r.top)];
  }

  maydon.addEventListener("pointerdown", e => {
    const chiziq = { id: e.pointerId, turi: e.pointerType, nuqtalar: [nuqta(e)] };
    faol.set(e.pointerId, chiziq);
    chiziqlar.push(chiziq);
    chiz();
  });

  maydon.addEventListener("pointermove", e => {
    const chiziq = faol.get(e.pointerId);
    if (!chiziq) return;
    chiziq.nuqtalar.push(nuqta(e));
    chiz();
  });

  maydon.addEventListener("pointerup", e => faol.delete(e.pointerId));

  maydon.addEventListener("pointercancel", e => {
    const chiziq = faol.get(e.pointerId);
    if (!chiziq) return;
    faol.delete(e.pointerId);
    chiziqlar.splice(chiziqlar.indexOf(chiziq), 1);
    chiz();
  });
</script>
--- hints
- Hozir bosilib turgan ko'rsatkichlarni Map da saqlang: kaliti pointerId, qiymati uning chizig'i.
- pointerId keyin yana ishlatilishi mumkin, shuning uchun chiziqni massivdan id bo'yicha emas, Map orqali toping.
- touch-action: none ni canvas ning style atributiga qo'shing.
