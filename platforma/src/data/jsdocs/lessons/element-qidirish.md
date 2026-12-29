Qo'shnilar bo'ylab yurish elementlar yaqin bo'lsa qulay. Sahifaning istalgan joyidagi elementni esa **qidiruv** metodlari topadi.

## getElementById

```html run height=50
<div id="xabar">Salom</div>
<script>
  const xabar = document.getElementById("xabar");
  console.log(xabar.textContent); // Salom
  console.log(document.getElementById("yoq")); // null
</script>
```

`id` sahifada **yagona** bo'lishi kerak. Metod faqat `document` da bor.

`id` li element o'z nomi bilan global o'zgaruvchi ham bo'lib qoladi (`xabar.textContent` e'lonsiz ishlaydi). Bu eski kod uchun qoldirilgan, unga tayanmang: o'zgaruvchi nomi bilan to'qnashadi va qayerdan kelgani ko'rinmaydi.

## querySelector va querySelectorAll

Eng universal juftlik: istalgan **CSS selektori** bilan qidiradi.

```html run height=110
<ul class="menyu">
  <li>Bosh sahifa</li>
  <li class="faol">Kurslar</li>
  <li>Aloqa</li>
</ul>
<script>
  console.log(document.querySelector(".menyu li").textContent); // Bosh sahifa
  console.log(document.querySelectorAll(".menyu li").length); // 3
  const oxirgi = document.querySelector(".menyu > li:last-child");
  console.log(oxirgi.textContent); // Aloqa
  for (const li of document.querySelectorAll("li:not(.faol)")) li.style.color = "gray";
</script>
```

- `querySelector` — birinchisi yoki `null`;
- `querySelectorAll` — hammasi, topilmasa **bo'sh** to'plam (`null` emas).

`document.querySelectorAll(...)[0]` yozmang: bu hammasini topib, birinchisini oladi.

`id` raqam bilan boshlansa yoki ichida nuqta bo'lsa, selektor sinadi. Bunday qiymatni `CSS.escape(id)` dan o'tkazing.

### Element ichidan qidirish

Metodni istalgan elementda chaqirsa bo'ladi, faqat uning avlodlari qaytadi. Lekin selektor **butun hujjatga** nisbatan tekshiriladi, shu joy adashtiradi:

```html run height=50
<div class="a"><p class="ichki"><b>x</b></p></div>
<script>
  const p = document.querySelector(".ichki");
  console.log(p.querySelectorAll(".a b").length); // 1
  console.log(p.querySelectorAll(":scope > b").length); // 1
</script>
```

`.a` `p` dan tashqarida, shunga qaramay topildi. `:scope` — «men chaqirilgan element».

## matches

Qidirmaydi, element selektorga mos keladimi, shuni aytadi:

```html run height=60
<a href="hisobot.pdf">Hisobot</a> <a href="/aloqa">Aloqa</a>
<script>
  for (const a of document.links) {
    console.log(a.textContent, a.matches('a[href$=".pdf"]')); // Aloqa false
  }
</script>
```

## closest

Elementning **o'zidan boshlab yuqoriga** chiqib, birinchi mosini topadi:

```html run height=60
<ul class="kitob"><li class="bob"><b>1-bob</b></li></ul>
<script>
  const b = document.querySelector("b");
  console.log(b.closest(".bob").tagName, b.closest("ul").className); // LI kitob
  console.log(b.closest("h1")); // null
</script>
```

Hodisalar bilan ishlaganda eng ko'p kerak bo'ladigan metod shu.

## contains

`a.contains(b)` — `b` `a` ning ichidami (yoki o'zimi). Menyudan tashqariga bosilganini aniqlashda ishlatiladi.

## Eski metodlar

`getElementsByTagName`, `getElementsByClassName`, `getElementsByName`. Farqi bitta va muhim: birinchi ikkitasi **jonli** to'plam qaytaradi, `querySelectorAll` esa o'zgarmas **surat**:

```html run height=60
<div class="x">1</div>
<script>
  const jonli = document.getElementsByClassName("x");
  const surat = document.querySelectorAll(".x");
  document.body.insertAdjacentHTML("beforeend", '<div class="x">2</div>');
  console.log(jonli.length, surat.length); // 2 1
</script>
```

Siklda element qo'shilsa yoki o'chirilsa, jonli to'plam kutilmagan natija beradi.

## Xulosa

| Metod | Nima bo'yicha | Natija |
| --- | --- | --- |
| `getElementById` | `id` | element yoki `null` |
| `querySelector` | CSS | element yoki `null` |
| `querySelectorAll` | CSS | o'zgarmas to'plam |
| `closest` | CSS, yuqoriga | element yoki `null` |
| `matches` | CSS | `true` / `false` |

--- task
Uchta funksiya yozing. `narxlar()` — `#dokon` dagi **sotuvda bor** (`.tugagan` bo'lmagan) mahsulotlar narxini son qilib, massivda qaytarsin. `bolimi(el)` — berilgan element ichida turgan bo'lim (`section`) ning `h3` matnini, bo'lim bo'lmasa `null` qaytarsin. `bosBolimlar()` — birorta ham `.mahsulot` bo'lmagan bo'limlarning `h3` matnlari massivini qaytarsin.
--- page
height=190
--- starter
<div id="dokon">
  <section><h3>Meva</h3>
    <div class="mahsulot">Olma <span class="narx">12000</span></div>
    <div class="mahsulot tugagan">Nok <span class="narx">18000</span></div>
  </section>
  <section><h3>Sabzavot</h3></section>
  <section><h3>Non</h3>
    <div class="mahsulot">Patir <span class="narx">8000</span></div>
  </section>
</div>
<span class="narx">0</span>

<script>
  function narxlar() {
    return [];
  }
  function bolimi(el) {

  }
  function bosBolimlar() {
    return [];
  }

  console.log(narxlar(), bosBolimlar());
</script>
--- checks
teng(narxlar(), [12000, 8000], "narxlar()");
teng(bolimi(document.querySelectorAll(".narx")[2]), "Non", "Patir narxi turgan bo'lim");
teng(bolimi(document.querySelector("section")), "Meva", "Bo'limning o'zi berilsa");
teng(bolimi(document.body), null, "Bo'limdan tashqaridagi element");
teng(bosBolimlar(), ["Sabzavot"], "bosBolimlar()");
document.querySelectorAll("section")[2].querySelector(".mahsulot").classList.add("tugagan");
teng([narxlar(), bosBolimlar()], [[12000], ["Sabzavot"]], "Patir tugagandan keyin");
--- solution
<div id="dokon">
  <section><h3>Meva</h3>
    <div class="mahsulot">Olma <span class="narx">12000</span></div>
    <div class="mahsulot tugagan">Nok <span class="narx">18000</span></div>
  </section>
  <section><h3>Sabzavot</h3></section>
  <section><h3>Non</h3>
    <div class="mahsulot">Patir <span class="narx">8000</span></div>
  </section>
</div>
<span class="narx">0</span>

<script>
  function narxlar() {
    const topilgan = document.querySelectorAll("#dokon .mahsulot:not(.tugagan) .narx");
    return Array.from(topilgan, x => Number(x.textContent));
  }
  function bolimi(el) {
    return el.closest("section")?.querySelector("h3").textContent ?? null;
  }
  function bosBolimlar() {
    return [...document.querySelectorAll("#dokon section")]
      .filter(b => !b.querySelector(".mahsulot"))
      .map(b => b.querySelector("h3").textContent);
  }

  console.log(narxlar(), bosBolimlar());
</script>
--- hints
- CSS'da inkor :not(.tugagan) bilan yoziladi, u butun shartni bitta selektorga sig'diradi.
- closest o'zidan boshlab yuqoriga qidiradi, topmasa null. ?. bilan davom ettiring.
- querySelectorAll da filter yo'q, avval [...] bilan massivga aylantiring.
