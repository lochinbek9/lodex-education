Sichqoncha hodisalari sichqonchadan tashqari sensorli ekrandan ham keladi: telefon ularni moslik uchun yaratadi.

## Turlari va tartibi

| Hodisa | Qachon |
| --- | --- |
| `mousedown`, `mouseup` | Tugma bosildi, qo'yib yuborildi |
| `click` | Chap tugma bir elementda bosilib, qo'yildi |
| `dblclick` | Ikki marta tez bosildi |
| `contextmenu` | O'ng tugma yoki klaviaturadagi menyu tugmasi |
| `mousemove` | Ko'rsatkich surildi |
| `mouseover`, `mouseout`, `mouseenter`, `mouseleave` | Kirdi, chiqdi |

Bitta bosish uch hodisa beradi: `mousedown` → `mouseup` → `click`. Ikki marta bosishda bular ikki marta takrorlanib, oxirida `dblclick` keladi. Shuning uchun bitta elementga ham `click`, ham `dblclick` qo'ysangiz, ikkalasi ham ishlaydi.

## Qaysi tugma

`e.button`: 0 — chap, 1 — o'rta, 2 — o'ng. `click` da u deyarli har doim 0 (o'rta va o'ng tugma `auxclick` va `contextmenu` beradi), `mousedown` da esa tekshirish kerak:

```html run height=70
<button id="b">Istalgan tugma bilan bosing</button>
<script>
  const nomlar = ["chap", "o'rta", "o'ng"];
  document.getElementById("b").addEventListener("mousedown", e => console.log(nomlar[e.button])); // o'ng
</script>
```
<!-- sinov: hodisa(document.getElementById("b"), "mousedown", { button: 2 }); -->

`e.buttons` esa hozir bosib **turilgan** tugmalarni bit niqobida beradi (1 — chap, 2 — o'ng, 3 — ikkalasi). `mousemove` da shu kerak.

## Modifikatorlar

`e.shiftKey`, `e.ctrlKey`, `e.altKey`, `e.metaKey` (Mac'da Cmd):

```html run height=70
<button id="b">Ctrl / Cmd bilan bosing</button>
<script>
  document.getElementById("b").onclick = e => {
    if (e.ctrlKey || e.metaKey) console.log("maxsus amal"); // maxsus amal
    else console.log("oddiy bosish"); // oddiy bosish
  };
</script>
```
<!-- sinov: const b = document.getElementById("b"); hodisa(b, "click"); hodisa(b, "click", { metaKey: true }); -->

Mac'da Ctrl + bosish — o'ng tugma. Shuning uchun «Ctrl» amallarida `metaKey` ni ham tekshiring. Telefonda modifikator umuman yo'q: muhim amal faqat shunga bog'lanib qolmasin.

## Koordinatalar

- `clientX`, `clientY` — oynaga nisbatan;
- `pageX`, `pageY` — hujjatga nisbatan;
- `offsetX`, `offsetY` — nishon elementning ichida.

```html run height=130
<div id="m" style="height: 90px; background: #e0f2fe; position: relative">Istalgan joyni bosing</div>
<script>
  const m = document.getElementById("m");
  m.onclick = e => {
    const r = m.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    m.insertAdjacentHTML("beforeend", `<i style="position:absolute; left:${x - 4}px; top:${y - 4}px; width:8px; height:8px; border-radius:50%; background:#dc2626"></i>`);
    console.log(Math.round(x), Math.round(y)); // 50 30
  };
</script>
```
<!-- sinov: const r = m.getBoundingClientRect(); hodisa(m, "click", { clientX: r.left + 50, clientY: r.top + 30 }); -->

`offsetX` bola element ustiga bosilganda **bolaga** nisbatan hisoblanadi, shuning uchun misoldagi ayirish ishonchliroq.

## Matn belgilanib qolishi

Ikki marta bosilganda matn belgilanadi. Tugma vazifasidagi elementda bu xalaqit beradi:

- CSS: `user-select: none` — umuman belgilanmaydi;
- `mousedown` da `e.preventDefault()` — bosishdan belgilash boshlanmaydi (lekin fokus ham tushmaydi).

Nusxalashni butunlay taqiqlash (`oncopy`) foydasiz: matn baribir sahifa kodida bor, halol foydalanuvchini esa asabiylashtiradi.

## Xulosa

- `mousedown` → `mouseup` → `click`.
- `button` — qaysi biri, `ctrlKey || metaKey` — ikkala tizim uchun.
- Koordinata: oynada `clientX`, hujjatda `pageX`.

--- task
Fayl menejeridagi kabi tanlash. `#fayllar` ichidagi `li` oddiy bosilganda faqat **shu** tanlansin (`tanlangan` klassi); `Ctrl`/`Cmd` bilan bosilganda shuning tanlovi almashsin, qolganlari o'zgarmasin; `Shift` bilan bosilganda oxirgi Shift'siz bosilgan elementdan shu elementgacha **oraliq** tanlansin, qolganlari bekor bo'lsin. Hali hech narsa bosilmagan bo'lsa, Shift oraliqni birinchi elementdan boshlasin. Matn belgilanib qolmasin.
--- page
height=190
--- starter
<style>li { cursor: pointer; } .tanlangan { background: #bfdbfe; }</style>
<ul id="fayllar">
  <li>hisobot.docx</li>
  <li><b>rasm</b>.png</li>
  <li>jadval.xlsx</li>
  <li>taqdimot.pptx</li>
  <li>kod.js</li>
</ul>

<script>
  const fayllar = document.getElementById("fayllar");

</script>
--- checks
const li = [...document.querySelectorAll("#fayllar li")];
const hol = () => li.map(x => +x.classList.contains("tanlangan")).join("");
const bos = (i, x) => { hodisa(li[i], "mousedown", x); hodisa(li[i], "click", x); return hol(); };
teng(bos(1, { shiftKey: true }), "11000", "Hech narsa bosilmasdan Shift bilan 2-fayl");
teng(bos(3), "00010", "Oddiy bosish");
hodisa(li[1].querySelector("b"), "click", { ctrlKey: true });
teng(hol(), "01010", "Ctrl bilan (ichidagi b bosildi)");
teng(bos(4, { shiftKey: true }), "01111", "Shift: oxirgi Shift'siz bosilgan (2) dan 5 gacha");
teng(bos(0, { shiftKey: true }), "11000", "Shift bilan teskari tomonga, langar o'zgarmaydi");
teng(bos(0, { metaKey: true }), "01000", "Cmd bilan tanlovni olib tashlash");
hodisa(document.getElementById("fayllar"), "click");
teng(hol(), "01000", "Bo'sh joy bosilganda o'zgarmasin");
const e = new MouseEvent("mousedown", { bubbles: true, cancelable: true }); li[0].dispatchEvent(e);
tekshir(e.defaultPrevented || getComputedStyle(li[0]).userSelect === "none", "Matn belgilanmasin: user-select: none yoki mousedown da preventDefault");
--- solution
<style>li { cursor: pointer; user-select: none; } .tanlangan { background: #bfdbfe; }</style>
<ul id="fayllar">
  <li>hisobot.docx</li>
  <li><b>rasm</b>.png</li>
  <li>jadval.xlsx</li>
  <li>taqdimot.pptx</li>
  <li>kod.js</li>
</ul>

<script>
  const fayllar = document.getElementById("fayllar");
  let langar = 0;

  fayllar.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;
    const hammasi = [...fayllar.children];
    const joy = hammasi.indexOf(li);

    if (e.shiftKey) {
      const [bosh, oxir] = [Math.min(langar, joy), Math.max(langar, joy)];
      hammasi.forEach((x, i) => x.classList.toggle("tanlangan", i >= bosh && i <= oxir));
      return;
    }

    if (e.ctrlKey || e.metaKey) li.classList.toggle("tanlangan");
    else hammasi.forEach(x => x.classList.toggle("tanlangan", x === li));
    langar = joy;
  });
</script>
--- hints
- Oxirgi Shift'siz bosilgan element raqamini o'zgaruvchida saqlang (boshida 0). Shift uni o'zgartirmaydi.
- classList.toggle(klass, shart) qolganlarini tozalash va yangisini belgilashni bitta siklda bajaradi.
- Oraliq ikki tomonga bo'lishi mumkin: Math.min va Math.max.
