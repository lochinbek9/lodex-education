Bir elementga uch xil qoida uch xil rang beryapti. Qaysi biri chiqadi? «CSS tasodifiy ishlaydi» degan gap shu savolga javobni bilmaslikdan chiqadi. Aslida brauzer aniq tartib bo'yicha hakamlik qiladi, uning nomi — **kaskad** (CSS dagi birinchi «C»).

## Hakamlik tartibi

Bir xossa uchun bir necha e'lon bo'lsa, brauzer yuqoridan pastga solishtiradi va birinchi farqda to'xtaydi:

1. **Manba va muhimlik.** Sizning CSS'ingiz brauzernikidan ustun. `!important` bo'lsa — yanada yuqori.
2. **Qatlam** (`@layer`), 3-bosqichda ko'ramiz.
3. **Aniqlik** — selektorning kuchi.
4. **Tartib** — hammasi teng bo'lsa, **keyin yozilgani**.

`style` atributi aniqlikdan yuqori turadi: istalgan selektorni yengadi.

## Tartib

```html run height=60
<style>
  p { color: crimson; }
  p { color: green; }
</style>
<p>Yashil: keyingisi yutdi</p>
```

Bu yerda **CSS'dagi** tartib muhim, HTML'dagi klasslar tartibi emas:

```html run height=90
<style>
  .qizil { color: crimson; }
  .yashil { color: green; }
</style>
<p class="yashil qizil">class="yashil qizil"</p>
<p class="qizil yashil">class="qizil yashil"</p>
```

Ikkalasi ham yashil: `.yashil` CSS'da keyin yozilgan.

## Aniqlik: uch xonali hisob

Selektordagi qismlarni uch ustunga sanaymiz:

| Ustun | Nima sanaladi |
| --- | --- |
| **A** | `#id` lar |
| **B** | `.klass`, `[atribut]`, `:psevdoklass` |
| **C** | teglar va `::psevdoelement` |

| Selektor | A | B | C |
| --- | --- | --- | --- |
| `p` | 0 | 0 | 1 |
| `ul li` | 0 | 0 | 2 |
| `.narx` | 0 | 1 | 0 |
| `a:hover` | 0 | 1 | 1 |
| `.kartochka .narx` | 0 | 2 | 0 |
| `#savat` | 1 | 0 | 0 |
| `*`, `>`, `+` | 0 | 0 | 0 |

Solishtirish **chapdan**: avval A, teng bo'lsa B, keyin C. Bu o'nlik son **emas**: o'n ikkita teg ham bitta klassni yenga olmaydi.

```html run height=130
<style>
  #sarlavha { color: crimson; }
  .bolim .kartochka h3.nom { color: green; }
</style>
<div class="bolim"><div class="kartochka">
  <h3 class="nom" id="sarlavha">Bitta id uch klassdan kuchli</h3>
</div></div>
<script>
  console.log(getComputedStyle(sarlavha).color); // rgb(220, 20, 60)
</script>
```

Istisnolar:

- `:not()`, `:is()`, `:has()` ning o'zi sanalmaydi, ichidagi **eng kuchli** selektor sanaladi. `:is(#a, p)` — doim id kuchida, `p` ga mos kelganda ham.
- `:where()` va ichidagilari — nol.

DevTools'da Styles bo'limidagi selektor ustiga sichqonchani olib borsangiz, uning aniqligini ko'rsatadi: `(0, 2, 1)`.

## !important va urush

```html run height=70
<style>
  .t { background: gold !important; }
  #x { background: tomato; }
</style>
<p class="t" id="x" style="background: skyblue">Tilla rang: !important hammasini yengdi</p>
```

`!important` muammoni yechmaydi, kattalashtiradi: keyingi odam uni yengish uchun yana `!important` yozadi. Bir oydan keyin faylda yuzta `!important` va hech kim hech narsani o'zgartira olmaydigan holat.

O'rinli joylari kam:

- tashqi vidjet uslubini o'zgartirish kerak, uning HTML'i sizniki emas;
- hech qachon buzilmasligi shart bo'lgan yordamchi klass: `.yashirin { display: none !important; }`.

## Nega qoidam yutqazdi

DevTools'da ustidan chizilgan qoidani ko'rdingiz. Yechimni shu tartibda qidiring:

1. **Yutgan selektorni soddalashtiring.** Ko'pincha u keragidan kuchli: `#menyu ul li a` o'rniga `.menyu-havola`.
2. Kuchi teng bo'lsa, **keyinroq** yozing.
3. Zarur bo'lsa, o'zingiznikiga **bitta** klass qo'shing: `.kartochka .narx`.
4. `!important` — faqat boshqa yo'l qolmasa.

Kuchaytirish poygasi doim yomon tugaydi. Yaxshi CSS'da deyarli hamma selektor bitta klassdan iborat: aniqligi bir xil, faqat tartib hal qiladi va natijani oldindan aytish oson.

## Xossalar alohida raqobatlashadi

Qoida butunligicha yutmaydi ham, yutqazmaydi ham. Har **xossa** alohida hal bo'ladi:

```html run height=70
<style>
  p.izoh { color: crimson; }
  p { color: green; font-style: italic; }
</style>
<p class="izoh">Rangi birinchisidan, qiyaligi ikkinchisidan</p>
```

Qisqa yozuvda ehtiyot bo'ling: `background: gold` nafaqat rangni, `background-image`, `background-size` va qolganlarini ham boshlang'ich holatga **qaytaradi**. Keyinroq yozilgan `background`, `font` yoki `border` oldingi alohida qatorni o'chirib yuboradi.

## Xulosa

- Tartib: muhimlik, `style` atributi, aniqlik, keyin yozilgani.
- Aniqlik: id, klass, teg ustunlari, chapdan solishtiriladi.
- `!important` — oxirgi chora.
- Selektorlarni teng va past kuchda saqlang: bitta klass.

--- task
Dizayner uch narsani so'radi, lekin yozilgan qoidalar yutqazyapti. Tuzating:

- tugma foni `green`;
- narx rangi `crimson`;
- menyudagi faol havola (`.faol`) qalin.

Shartlar: `!important` va `style` atributi bo'lmasin, selektorlarda `#` ishlatilmasin, HTML o'zgarmasin. Yangi qoida qo'shmang, borlarini soddalashtiring yoki joyini almashtiring.
--- page
height=170
--- starter
<style>
  .tugma-yashil { background: green; }
  .tugma { background: gray; color: white; padding: 8px 16px; border: 0; }

  #savat .qator .narx { color: black; }
  .narx { color: crimson; }

  nav ul li a.havola { font-weight: normal; }
  .faol { font-weight: bold; }
</style>

<nav><ul><li><a class="havola faol" href="/a">Kurslar</a></li><li><a class="havola" href="/b">Narxlar</a></li></ul></nav>
<div id="savat"><p class="qator"><span class="narx">9 000</span> <button class="tugma tugma-yashil">Olish</button></p></div>
--- checks
const g = (s, k) => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return getComputedStyle(e)[k]; };
const css = kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "";
tekshir(css.trim(), "<style> bloki qolsin");
tekshir(!/!\s*important/i.test(css), "!important ishlatmang");
tekshir(!document.querySelector("[style]"), "style atributi ishlatmang");
tekshir(!/#[a-z_-][\w-]*[^{};]*\{/i.test(css), "Selektorda # ishlatmang: #savat ni soddalashtiring");
teng([g("#savat .narx", "color"), g(".tugma-yashil", "backgroundColor"), g(".faol", "fontWeight")], ["rgb(220, 20, 60)", "rgb(0, 128, 0)", "700"], "narx rangi, tugma foni, faol havola qalinligi");
teng([g(".tugma", "color"), g(".tugma", "paddingLeft")], ["rgb(255, 255, 255)", "16px"], "Tugma matni rangi va oralig'i saqlansin");
teng(getComputedStyle(document.querySelectorAll("nav a")[1]).fontWeight, "400", "Oddiy havola qalinligi");
tekshir((css.match(/\{/g) || []).length <= 6, "Yangi qoida qo'shmang, borlarini tuzating");
--- solution
<style>
  .tugma { background: gray; color: white; padding: 8px 16px; border: 0; }
  .tugma-yashil { background: green; }

  .narx { color: crimson; }

  .havola { font-weight: normal; }
  .faol { font-weight: bold; }
</style>

<nav><ul><li><a class="havola faol" href="/a">Kurslar</a></li><li><a class="havola" href="/b">Narxlar</a></li></ul></nav>
<div id="savat"><p class="qator"><span class="narx">9 000</span> <button class="tugma tugma-yashil">Olish</button></p></div>
--- hints
- Tugma klasslarining kuchi teng, demak tartib hal qiladi: aniqrog'i pastda tursin.
- #savat .qator .narx qora rang beryapti. U umuman kerakmi?
- nav ul li a.havola ni bitta .havola ga aylantiring, shunda pastdagi .faol yutadi.
