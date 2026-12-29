Butun sahifaning o'lchami va aylantirilishi uchun `document.documentElement` (`<html>` tegi) va `window` ishlatiladi.

## Ko'rinadigan maydon

```html run height=60
<script>
  const html = document.documentElement;
  console.log(html.clientWidth <= window.innerWidth); // true
  console.log(html.clientHeight, typeof window.innerHeight); // 60 number
</script>
```

- `documentElement.clientWidth / clientHeight` — aylantirish chizig'isiz, sahifa uchun foydali joy;
- `window.innerWidth / innerHeight` — chiziq bilan birga.

Hisob uchun birinchisi mos.

`<!DOCTYPE html>` yozilmagan sahifada bu qiymatlar g'alati chiqadi, uni doim yozing.

## Butun hujjat balandligi

Tarixiy sabablarga ko'ra ishonchli yo'li — bir necha xossaning eng kattasi:

```html run height=80
<div style="height: 1500px; background: linear-gradient(#dbeafe, #1d4ed8)"></div>
<script>
  const b = document.body, h = document.documentElement;
  const balandlik = Math.max(b.scrollHeight, h.scrollHeight, b.offsetHeight, h.offsetHeight, b.clientHeight, h.clientHeight);
  console.log(balandlik > 1500); // true
</script>
```

## Qancha aylantirilgan

`window.scrollY` va `window.scrollX` (eski nomlari `pageYOffset`, `pageXOffset`). Faqat o'qiladi.

## Aylantirish

| Metod | Vazifasi |
| --- | --- |
| `scrollTo(x, y)` | Hujjatning shu nuqtasiga |
| `scrollBy(x, y)` | Hozirgi joydan shunchaga |
| `el.scrollIntoView()` | Element ko'rinadigan qilib |

Hammasi sozlama obyektini oladi: `{ top: 0, behavior: "smooth" }` silliq suradi.

```html run height=140
<button id="pastga">3-bo'limga</button>
<div style="height: 400px"></div>
<h3 id="b3">3-bo'lim</h3>
<button id="tepaga">Tepaga</button>
<div style="height: 300px"></div>
<script>
  document.getElementById("pastga").onclick = () => {
    document.getElementById("b3").scrollIntoView({ block: "start" });
    console.log("surildi:", window.scrollY > 300); // surildi: true
  };
  document.getElementById("tepaga").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
</script>
```
<!-- sinov: document.getElementById("pastga").click(); -->

`scrollIntoView` da `block`: `start`, `center`, `end` yoki `nearest` (allaqachon ko'rinib tursa, umuman surmaydi). Tepada yopishib turgan menyu elementni yopib qo'ysa, CSS'da unga `scroll-margin-top` bering.

Skriptdan aylantirish DOM tayyor bo'lgandan keyin ishlaydi: `<head>` dagi skript hali yo'q mazmunni sura olmaydi.

## Aylantirishni to'xtatish

Oyna (modal) ochilganda orqadagi sahifa surilmasligi uchun:

```html run height=120
<button id="t">Qulflash / ochish</button>
<div style="height: 600px; margin-top: 10px; background: linear-gradient(#fef9c3, #f59e0b)"></div>
<script>
  const s = document.documentElement.style;
  document.getElementById("t").onclick = () => {
    const oldin = document.documentElement.clientWidth;
    s.overflow = s.overflow ? "" : "hidden";
    const farq = document.documentElement.clientWidth - oldin;
    document.body.style.paddingRight = s.overflow ? `${Math.max(0, farq)}px` : "";
    console.log("qulf:", s.overflow === "hidden"); // qulf: true
  };
</script>
```
<!-- sinov: document.getElementById("t").click(); -->

Aylantirish chizig'i yo'qolganda mazmun o'ngga «sakraydi». Buni yo'qolgan eni bilan bir xil `padding` to'ldiradi. Tayyor `<dialog>` elementi ham orqa fonni bosishdan himoya qiladi, lekin aylantirishni o'zi to'xtatmaydi.

## Xulosa

- O'lcham: `document.documentElement.clientWidth/Height`.
- Aylantirilgan: `window.scrollY`; surish: `scrollTo`, `scrollBy`, `scrollIntoView`.
- To'xtatish: `overflow: hidden` va chiziq o'rnini to'ldirish.

--- task
O'qish jarayoni chizig'ini yozing. `yangila()` `#chiziq` enini (`style.width`, foizda, butun songa yaxlitlangan) hujjatning necha foizi aylantirilganiga tenglasin: tepada `0%`, eng pastda `100%`. Sahifa aylantirishga yetarli uzun bo'lmasa, `100%`. `#tepaga` tugmasi faqat bir ekrandan ko'proq surilganda ko'rinsin va bosilganda sahifa tepasiga qaytarsin.
--- page
height=220
--- starter
<style>
  body { margin: 0; }
  #chiziq { position: fixed; top: 0; left: 0; height: 6px; width: 0; background: #2563eb; }
  #tepaga { position: fixed; right: 12px; bottom: 12px; }
</style>
<div id="chiziq"></div>
<div id="matn" style="height: 1200px; background: linear-gradient(#f1f5f9, #94a3b8)"></div>
<button id="tepaga" hidden>↑ Tepaga</button>

<script>
  function yangila() {

  }

  window.addEventListener("scroll", yangila);
  yangila();
</script>
--- checks
const eni = () => document.getElementById("chiziq").style.width, t = document.getElementById("tepaga"), h = document.documentElement;
teng([eni(), t.hidden], ["0%", true], "Tepada: [chiziq eni, tugma yashirinmi]");
const yol = h.scrollHeight - h.clientHeight;
scrollTo(0, yol / 4); yangila();
teng(eni(), "25%", "Chorak yo'lda");
scrollTo(0, h.clientHeight + 40); yangila();
teng(t.hidden, false, "Bir ekrandan ko'p surilganda tugma yashirinmi");
scrollTo(0, 99999); yangila();
teng(eni(), "100%", "Eng pastda");
t.click(); await kut(900); yangila();
teng([Math.round(scrollY), eni(), t.hidden], [0, "0%", true], "Tugma bosilgandan keyin: [scrollY, eni, tugma yashirinmi]");
document.getElementById("matn").style.height = "50px"; yangila();
teng(eni(), "100%", "Qisqa sahifada");
--- solution
<style>
  body { margin: 0; }
  #chiziq { position: fixed; top: 0; left: 0; height: 6px; width: 0; background: #2563eb; }
  #tepaga { position: fixed; right: 12px; bottom: 12px; }
</style>
<div id="chiziq"></div>
<div id="matn" style="height: 1200px; background: linear-gradient(#f1f5f9, #94a3b8)"></div>
<button id="tepaga" hidden>↑ Tepaga</button>

<script>
  const chiziq = document.getElementById("chiziq");
  const tepaga = document.getElementById("tepaga");

  function yangila() {
    const html = document.documentElement;
    const yol = html.scrollHeight - html.clientHeight;
    const foiz = yol > 0 ? Math.round((window.scrollY / yol) * 100) : 100;
    chiziq.style.width = `${foiz}%`;
    tepaga.hidden = window.scrollY <= html.clientHeight;
  }

  tepaga.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  window.addEventListener("scroll", yangila);
  yangila();
</script>
--- hints
- Aylantirish mumkin bo'lgan yo'l: scrollHeight - clientHeight (documentElement da).
- Yo'l 0 bo'lsa, nolga bo'lish chiqadi, bu holatni alohida qaytaring.
- Tugma: tepaga.hidden = scrollY <= clientHeight.
