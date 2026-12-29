Ko'p hodisalarda brauzer o'zi ham biror ish qiladi: havola bosilsa — sahifaga o'tadi, forma yuborilsa — sahifani yangilaydi, sichqonchaning o'ng tugmasi — menyu ochadi. Bu **standart amal**. Uni bekor qilib, o'rniga o'zimiznikini yozishimiz mumkin.

## Bekor qilish

```html run height=60
<a href="https://uz.wikipedia.org" id="a">Havola (ochilmaydi)</a>
<script>
  document.getElementById("a").addEventListener("click", e => {
    e.preventDefault();
    console.log("o'tish bekor qilindi"); // o'tish bekor qilindi
  });
</script>
```
<!-- sinov: document.getElementById("a").click(); -->

`onclick` xossasida `return false` ham shu ishni qiladi, `addEventListener` da esa qiymat e'tiborsiz qoladi. Bir xil bo'lishi uchun doim `e.preventDefault()` yozing.

`preventDefault` **ko'tarilishni to'xtatmaydi**, `stopPropagation` esa standart amalni bekor qilmaydi. Ular bir-biriga bog'liq emas.

## Nimalarni bekor qilish mumkin

| Hodisa | Standart amal |
| --- | --- |
| `click` (havola) | Manzilga o'tish |
| `click` (belgilash katagi) | Belgini qo'yish |
| `submit` | Formani yuborish |
| `keydown` | Harf yozish, tugma vazifasi |
| `mousedown` | Fokus va matn belgilash |
| `contextmenu` | Brauzer menyusi |
| `wheel`, `touchmove` | Aylantirish |

Ba'zilari zanjirdek: `mousedown` bekor qilinsa, maydonga fokus ham tushmaydi. `scroll` ni esa bekor qilib bo'lmaydi, u allaqachon bo'lib o'tgan. Bekor qilish mumkinligini `e.cancelable` aytadi.

```html run height=70
<input id="i" placeholder="Faqat raqam">
<script>
  document.getElementById("i").addEventListener("beforeinput", e => {
    if (e.data && /\D/.test(e.data)) { e.preventDefault(); console.log("raqam emas:", e.data); }
  });
</script>
```

## passive

`touchmove` va `wheel` da brauzer aylantirishdan oldin ishlovchini kutadi: u `preventDefault` chaqirishi mumkin-ku. Bu telefonda sahifani «tirishtiradi». `{ passive: true }` — «bekor qilmayman» degan va'da:

```js
document.addEventListener("touchmove", kuzat, { passive: true });
```

Chrome va Safari `window`, `document` va `body` dagi `touchstart`, `touchmove` va `wheel` ni sukut bo'yicha `passive` deb oladi. Rostdan bekor qilish kerak bo'lsa, `{ passive: false }` ni aniq yozing.

## defaultPrevented

Hodisa allaqachon ishlanganini otaga bildirishning toza yo'li. Ichki element `preventDefault` qiladi, tashqarisi tekshiradi:

```html run height=90
<div id="d" style="padding: 14px; background: #e2e8f0">Umumiy menyu <button id="b">Tugma menyusi</button></div>
<script>
  document.getElementById("b").oncontextmenu = e => { e.preventDefault(); console.log("tugma menyusi"); }; // tugma menyusi
  document.getElementById("d").oncontextmenu = e => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    console.log("umumiy menyu"); // — tugmada chiqmaydi
  };
</script>
```
<!-- sinov: hodisa(document.getElementById("b"), "contextmenu"); -->

`stopPropagation` dan farqi: boshqa ishlovchilar hodisani ko'rishda davom etadi.

## Ma'noni saqlang

Standart amalni bekor qilib, istalgan elementdan istalgan narsa yasasa bo'ladi: `<a>` dan tugma, `<div>` dan havola. Lekin `<a>` ni yangi oynada ochish, klaviatura bilan bosish va ekran o'quvchi uchun ma'nosi bor. Amal bo'lsa — `<button>`, manzil bo'lsa — `<a href>` yozing.

## Xulosa

- `e.preventDefault()` — brauzer amalini bekor qiladi.
- `e.defaultPrevented` — kimdir allaqachon bekor qilganmi.
- `passive: true` — aylantirish silliq bo'lishi uchun.

--- task
`#matn` ichidagi havolalar bosilganda darhol ochilmasin: `sora(manzil)` funksiyasi `true` qaytarsagina o'tilsin. **Ichki** havolalar (`href` atributi `#` yoki `/` bilan boshlanadi) so'ralmasdan o'tsin. Havola ichida `<i>` ham bo'lishi mumkin. Ctrl yoki Cmd bosib turilganda so'ralmasin: foydalanuvchi yangi oynada ochmoqchi. `sora` ga havolaning `href` atributi berilsin.
--- page
height=130
--- starter
<div id="matn">
  <a href="https://misol.uz/a">Tashqi <i>havola</i></a>,
  <a href="#pastga">ichki</a>,
  <a href="/kurslar">kurslar</a>
</div>

<script>
  let sora = manzil => confirm(`${manzil} ga o'tilsinmi?`);

</script>
--- checks
const a = document.querySelectorAll("#matn a"), iz = [];
let javob = false;
sora = m => { iz.push(m); return javob; };
let bekor = null;
addEventListener("click", e => { bekor = e.defaultPrevented; e.preventDefault(); });
hodisa(a[0].querySelector("i"), "click");
teng([iz.splice(0), bekor], [["https://misol.uz/a"], true], "Rad etilganda: [sora argumentlari, bekor qilindimi]");
javob = true;
hodisa(a[0], "click");
teng([iz.splice(0), bekor], [["https://misol.uz/a"], false], "Rozi bo'lganda");
javob = false;
for (const x of [a[1], a[2]]) { hodisa(x, "click"); teng([iz.splice(0), bekor], [[], false], `Ichki havola ${x.getAttribute("href")}`); }
hodisa(a[0], "click", { ctrlKey: true });
teng([iz.splice(0), bekor], [[], false], "Ctrl bilan bosilganda");
hodisa(a[0], "click", { metaKey: true });
teng([iz.splice(0), bekor], [[], false], "Cmd bilan bosilganda");
hodisa(document.getElementById("matn"), "click");
teng([iz.splice(0), bekor], [[], false], "Havoladan tashqariga bosilganda");
--- solution
<div id="matn">
  <a href="https://misol.uz/a">Tashqi <i>havola</i></a>,
  <a href="#pastga">ichki</a>,
  <a href="/kurslar">kurslar</a>
</div>

<script>
  let sora = manzil => confirm(`${manzil} ga o'tilsinmi?`);

  document.getElementById("matn").addEventListener("click", e => {
    const havola = e.target.closest("a[href]");
    if (!havola || e.ctrlKey || e.metaKey) return;

    const manzil = havola.getAttribute("href");
    if (/^[#/]/.test(manzil)) return;
    if (!sora(manzil)) e.preventDefault();
  });
</script>
--- hints
- #matn ga bitta ishlovchi qo'ying, havolani e.target.closest("a[href]") bilan toping.
- Atributni getAttribute("href") bilan o'qing: a.href doim to'liq manzil qaytaradi.
- e.ctrlKey va e.metaKey — bosib turilgan tugmalar.
