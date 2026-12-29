Brauzer HTML'ni o'qiganda standart **atributlarni** obyekt **xossalariga** aylantiradi: `<input id="a">` da `input.id` paydo bo'ladi. Ko'pincha ular bir xil, lekin farq bor joyda xato chiqadi.

## Ikki alohida dunyo

- **Atribut** — HTML'da yozilgani. Nomi kichik-katta harfni farqlamaydi, qiymati **doim satr**.
- **Xossa** — DOM obyektidagi oddiy xossa. Istalgan turda bo'ladi.

Nostandart atribut xossaga aylanmaydi:

```html run height=40
<div id="d" rang="yashil">Matn</div>
<script>
  const d = document.getElementById("d");
  console.log(d.id, d.rang); // d undefined
  console.log(d.getAttribute("rang")); // yashil
</script>
```

## Atribut metodlari

| Metod | Vazifasi |
| --- | --- |
| `hasAttribute(nom)` | Bormi |
| `getAttribute(nom)` | O'qish, yo'q bo'lsa `null` |
| `setAttribute(nom, qiymat)` | Yozish |
| `removeAttribute(nom)` | O'chirish |
| `toggleAttribute(nom, bor?)` | Almashtirish |
| `attributes` | Hammasi |

## Sinxronlik

Ko'p standart atributlarda biri o'zgarsa, ikkinchisi ham o'zgaradi. **Mashhur istisno — `value`**: atribut boshlang'ich qiymat, xossa esa hozirgisi:

```html run height=50
<input id="i" value="dastlabki">
<script>
  const i = document.getElementById("i");
  i.id = "yangi";
  console.log(i.getAttribute("id")); // yangi
  i.value = "yozildi"; // foydalanuvchi yozgandek
  console.log(i.value, i.getAttribute("value")); // yozildi dastlabki
</script>
```

Bu foydali: formadagi o'zgarishni aniqlash uchun `i.value !== i.defaultValue` deb solishtirasiz.

## Turi har xil

```html run height=60
<input id="c" type="checkbox" checked>
<a id="a" href="#bob" style="color: red">havola</a>
<script>
  const c = document.getElementById("c"), a = document.getElementById("a");
  console.log(c.checked, JSON.stringify(c.getAttribute("checked"))); // true ""
  console.log(typeof a.style, a.getAttribute("style")); // object color: red
  console.log(a.getAttribute("href"), a.href.endsWith("#bob"), a.href === "#bob"); // #bob true false
</script>
```

- `checked`, `disabled`, `hidden` — mantiqiy. Atributning **borligi** muhim, qiymati emas: `disabled="false"` ham o'chirib qo'yadi! `el.disabled = false` yozing.
- `style` xossasi — obyekt.
- `href` xossasi — **to'liq** manzil, atribut esa yozilganicha.

Nomlar ham ba'zan farq qiladi: `class` → `className`, `for` → `htmlFor`.

**Qoida:** odatda xossa bilan ishlang. Atribut nostandart nomda yoki aynan HTML'dagi yozuv kerak bo'lganda.

## data-* atributlari

O'z ma'lumotingizni HTML'ga yozish uchun standart ajratgan joy. Ular `dataset` xossasida ko'rinadi, chiziqchali nom `camelCase` ga aylanadi:

```html run height=60
<li id="m" data-id="42" data-narx-turi="chegirma">Kitob</li>
<style>[data-narx-turi="chegirma"] { color: crimson; }</style>
<script>
  const m = document.getElementById("m");
  console.log(m.dataset.id, typeof m.dataset.id); // 42 string
  console.log(m.dataset.narxTuri); // chegirma
  m.dataset.holat = "yangi";
  console.log(m.getAttribute("data-holat")); // yangi
</script>
```

O'zingiz to'qigan nomdan (`rang`, `narx`) ko'ra `data-` yaxshi: kelajakda standart shunday atribut qo'shsa ham to'qnashmaydi. CSS ham u bilan ishlaydi.

`dataset` ga maxfiy narsa qo'ymang: uni sahifani ochgan har kim ko'radi. Undan o'qilgan son ham satr, `Number(...)` ni unutmang.

## Xulosa

- Atribut — HTML'dagi satr, xossa — DOM obyektidagi qiymat.
- `value` xossasi o'zgarganda atribut o'zgarmaydi.
- O'z ma'lumotingiz uchun `data-*` va `dataset`.

--- task
Sahifadagi **tashqi** havolalarni belgilang. Havola `href` **atributi** `http://` yoki `https://` bilan boshlansa va manzili `lodex.uz` domenida (yoki uning ichki domenida, masalan `blog.lodex.uz`) bo'lmasa, u tashqi. Bunday havolaga `data-tashqi="domen"` atributi, `target="_blank"` va `rel="noopener"` qo'ying. Qolganlariga tegmang.
--- page
height=190
--- starter
<ul>
  <li><a href="/kurslar">Kurslar</a></li>
  <li><a href="https://lodex.uz/haqida">Biz haqimizda</a></li>
  <li><a href="https://blog.lodex.uz">Blog</a></li>
  <li><a href="https://developer.mozilla.org/en-US/">MDN</a></li>
  <li><a href="HTTP://soxta-lodex.uz/kirish">Shubhali</a></li>
  <li><a name="belgi">Langar</a></li>
</ul>
<style>[data-tashqi]::after { content: " ↗ " attr(data-tashqi); color: gray; }</style>

<script>
  for (const a of document.querySelectorAll("a")) {

  }
</script>
--- checks
const a = [...document.querySelectorAll("a")];
teng(a.map(x => x.dataset.tashqi ?? "-"), ["-", "-", "-", "developer.mozilla.org", "soxta-lodex.uz", "-"], "data-tashqi qiymatlari (yo'q bo'lsa -)");
teng(a.map(x => x.getAttribute("target") ?? "-"), ["-", "-", "-", "_blank", "_blank", "-"], "target atributlari");
teng(a.map(x => x.getAttribute("rel") ?? "-"), ["-", "-", "-", "noopener", "noopener", "-"], "rel atributlari");
teng(a[0].getAttribute("href"), "/kurslar", "Ichki havola href atributi o'zgarmasin");
--- solution
<ul>
  <li><a href="/kurslar">Kurslar</a></li>
  <li><a href="https://lodex.uz/haqida">Biz haqimizda</a></li>
  <li><a href="https://blog.lodex.uz">Blog</a></li>
  <li><a href="https://developer.mozilla.org/en-US/">MDN</a></li>
  <li><a href="HTTP://soxta-lodex.uz/kirish">Shubhali</a></li>
  <li><a name="belgi">Langar</a></li>
</ul>
<style>[data-tashqi]::after { content: " ↗ " attr(data-tashqi); color: gray; }</style>

<script>
  for (const a of document.querySelectorAll("a")) {
    const yozilgani = a.getAttribute("href") ?? "";
    if (!/^https?:\/\//i.test(yozilgani)) continue;

    const domen = a.hostname;
    if (domen === "lodex.uz" || domen.endsWith(".lodex.uz")) continue;

    a.dataset.tashqi = domen;
    a.target = "_blank";
    a.rel = "noopener";
  }
</script>
--- hints
- getAttribute("href") yozilganicha qaytaradi va atribut yo'q bo'lsa null. a.href esa doim to'liq manzil.
- Havola elementida hostname xossasi bor: manzilning domen qismi, kichik harflarda.
- "soxta-lodex.uz" ham "lodex.uz" bilan tugaydi. endsWith(".lodex.uz") da nuqta shuning uchun kerak.
