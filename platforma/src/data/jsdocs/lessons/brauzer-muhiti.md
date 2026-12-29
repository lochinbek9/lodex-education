JavaScript tilining o'zida sahifa, tugma yoki oyna degan tushuncha yo'q. Ularni til ishlayotgan **muhit** beradi. Brauzer — shunday muhitlardan biri, Node.js — boshqasi: u fayl va server uchun imkoniyat beradi, sahifa uchun emas.

Shu bo'limdan boshlab misollar jonli sahifada ishlaydi: «Ishga tushirish»ni bossangiz, kod ostida sahifa oynasi ochiladi.

## window

Brauzerda eng yuqorida `window` turadi. Uning ikki vazifasi bor:

1. JavaScript uchun **global obyekt**;
2. **brauzer oynasi**: o'lchami, aylantirilishi, dialoglari.

```html run height=0
<script>
  function salom() { return "Salom"; }
  console.log(window.salom === salom); // true
  console.log(typeof window.innerHeight); // number
</script>
```

Brauzer bergan hamma narsa shu `window` ichida, uch guruhga bo'linadi.

## DOM: hujjat

**DOM** (Document Object Model) — sahifa mazmunining obyektlar ko'rinishi. Eshigi — `document`. U orqali sahifadagi istalgan narsani o'qish va o'zgartirish mumkin:

```html run height=90
<h2>Eski sarlavha</h2>
<button>Bo'yash</button>
<script>
  document.querySelector("h2").textContent = "Yangi sarlavha";
  document.querySelector("button").onclick = () => {
    document.body.style.background = "#dbeafe";
  };
  console.log(document.querySelector("h2").textContent); // Yangi sarlavha
</script>
```
<!-- sinov: document.querySelector("button").click(); if (!document.body.style.background) throw new Error("fon o'zgarmadi") -->

CSS uchun alohida CSSOM ham bor: uslub qoidalari ham obyektlar. Amalda unga kam murojaat qilinadi, chunki odatda element klassini almashtirish yetarli.

## BOM: brauzer

**BOM** (Browser Object Model) — hujjatdan tashqari narsalar:

| Obyekt | Nima beradi |
| --- | --- |
| `navigator` | Brauzer va qurilma: `language`, `onLine`, `userAgent` |
| `location` | Joriy manzil, boshqa sahifaga o'tish |
| `history` | Orqaga va oldinga |
| `screen` | Ekran o'lchami |
| `alert`, `prompt`, `confirm` | Dialoglar |

```html run height=0
<script>
  console.log(typeof navigator.language, typeof navigator.onLine); // string boolean
  console.log(typeof location.href); // string
</script>
```

`location.href = "https://..."` yozilsa, brauzer yangi manzilga o'tadi. `userAgent` ga qarab brauzerni aniqlash ishonchsiz: u ko'p narsani yashiradi. Imkoniyatning o'zini tekshiring: `if ("share" in navigator)`.

## Uchinchisi: tilning o'zi

`Array`, `Map`, `Promise` kabilar ham `window` da turadi, lekin ular tilniki va hamma muhitda bir xil.

## Standartlar

- **DOM** — WHATWG ning «DOM Living Standard» hujjati.
- **HTML va BOM** — «HTML Living Standard»: teglar, `window`, taymerlar, hodisalar.
- **CSSOM** — W3C hujjatlari.

Kundalik ishda MDN ma'lumotnomasi qulayroq: «mdn» so'zi va xossa nomi bilan qidiring.

## Xulosa

- `window` — global obyekt va oyna.
- `document` — sahifa mazmuni (DOM), `navigator`, `location` va boshqalar — brauzer (BOM).
- Kod Node.js'da `document is not defined` desa, u brauzer uchun yozilgan.

--- task
Sahifa ostidagi `#til` ichiga brauzer tilini (`navigator.language`), `#holat` ichiga esa internet bor-yo'qligini yozing: `navigator.onLine` rost bo'lsa `onlayn`, aks holda `oflayn`. Tugma bosilganda sahifa foni `rgb(219, 234, 254)` bo'lsin, yana bosilganda dastlabki holatiga qaytsin.
--- page
height=130
--- starter
<p>Til: <b id="til"></b></p>
<p>Holat: <b id="holat"></b></p>
<button id="fon">Fon</button>

<script>
  const til = document.getElementById("til");

</script>
--- checks
const oq = id => document.getElementById(id).textContent.trim();
teng(oq("til"), navigator.language, "#til matni");
teng(oq("holat"), navigator.onLine ? "onlayn" : "oflayn", "#holat matni");
const rang = () => getComputedStyle(document.body).backgroundColor;
const boshi = rang();
document.getElementById("fon").click();
teng(rang(), "rgb(219, 234, 254)", "Bir marta bosilgandan keyingi fon");
document.getElementById("fon").click();
teng(rang(), boshi, "Ikki marta bosilgandan keyingi fon");
--- solution
<p>Til: <b id="til"></b></p>
<p>Holat: <b id="holat"></b></p>
<button id="fon">Fon</button>

<script>
  const til = document.getElementById("til");
  const holat = document.getElementById("holat");
  const uslub = document.body.style;

  til.textContent = navigator.language;
  holat.textContent = navigator.onLine ? "onlayn" : "oflayn";

  document.getElementById("fon").onclick = () => {
    uslub.backgroundColor = uslub.backgroundColor ? "" : "rgb(219, 234, 254)";
  };
</script>
--- hints
- Matn yozish: element.textContent = "...".
- document.body.style.backgroundColor ga bo'sh satr berilsa, element o'z uslubidan qutulib, dastlabki rangiga qaytadi.
