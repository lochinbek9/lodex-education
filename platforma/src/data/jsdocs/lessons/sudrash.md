Sudrash (drag) — ko'p interfeyslarning asosi: ro'yxat tartibini o'zgartirish, faylni papkaga tashlash, slayder. HTML'da tayyor Drag and Drop bor, lekin uni ko'rinish va harakat jihatidan boshqarish qiyin, telefonda esa cheklangan. Shuning uchun o'zimiz yozishni o'rganamiz.

## Algoritm

1. `pointerdown` — sudrashni boshlash, boshlang'ich siljishni eslab qolish.
2. `pointermove` — elementni surish.
3. `pointerup` — tugatish.

Bu yerda `mouse...` o'rniga `pointer...` ishlatamiz: nomi va mazmuni o'xshash, lekin barmoq bilan ham ishlaydi. Tafsiloti keyingi mavzuda.

```html run height=180
<div id="shar" style="position: absolute; left: 20px; top: 20px; width: 60px; height: 60px; border-radius: 50%; background: #2563eb; touch-action: none; cursor: grab"></div>
<script>
  const shar = document.getElementById("shar");
  shar.addEventListener("pointerdown", e => {
    e.preventDefault();
    const r = shar.getBoundingClientRect();
    const dx = e.clientX - r.left, dy = e.clientY - r.top;

    const sur = e => {
      shar.style.left = `${e.clientX - dx}px`;
      shar.style.top = `${e.clientY - dy}px`;
    };
    document.addEventListener("pointermove", sur);
    document.addEventListener("pointerup", () => {
      document.removeEventListener("pointermove", sur);
      console.log(shar.style.left, shar.style.top); // 120px 50px
    }, { once: true });
  });
</script>
```
<!-- sinov: hodisa(shar, "pointerdown", { clientX: 30, clientY: 30 }); hodisa(document, "pointermove", { clientX: 130, clientY: 60 }); hodisa(document, "pointerup"); -->

Uchta muhim joyi bor.

**Siljish (`dx`, `dy`).** Foydalanuvchi sharni chetidan ushlasa ham, u o'sha joyidan ushlangancha yurishi kerak. Siljishsiz shar birinchi harakatda ko'rsatkich ostiga «sakraydi».

**`document` da tinglash.** Ko'rsatkich tez surilganda shardan chiqib ketadi. Hodisa sharning o'zida tinglansa, u yo'lda qolib ketadi.

**Tozalash.** `pointerup` da `pointermove` olib tashlanadi, aks holda har sudrashda yangi ishlovchi yig'ilib boradi.

`preventDefault` matn belgilanishini to'xtatadi. Rasm sudralganda esa brauzerning o'z Drag and Drop'i ishga tushadi, uni `img.ondragstart = () => false` yoki `draggable="false"` o'chiradi.

## Qayerga tashlandi?

Sudralayotgan element ko'rsatkichning **ostida** turadi, shuning uchun `pointerup` dagi `target` har doim uning o'zi. Ostidagini topish uchun uni bir lahza yashiramiz:

```html run height=140
<style>.quti { display: inline-block; width: 90px; height: 90px; margin-right: 10px; border: 2px dashed #94a3b8; }</style>
<div class="quti" id="a">A</div><div class="quti" id="b">B</div>
<div id="x" style="position: absolute; left: 20px; top: 40px; width: 40px; height: 40px; background: #f59e0b"></div>
<script>
  const x = document.getElementById("x");
  function ostida(e) {
    x.style.visibility = "hidden";
    const el = document.elementFromPoint(e.clientX, e.clientY);
    x.style.visibility = "";
    return el?.closest(".quti") ?? null;
  }
  console.log(ostida({ clientX: 40, clientY: 60 })?.id); // a
  console.log(ostida({ clientX: 40, clientY: 5000 })); // null
</script>
```

`elementFromPoint` oyna tashqarisidagi nuqtada `null` beradi. `document.elementsFromPoint` (ko'plikda) esa nuqtadagi **hamma** elementni qaytaradi, u bilan yashirish ham shart emas.

## Chegaralash

Element konteynerdan chiqmasligi uchun natija qisiladi:

```js
const chekla = (n, min, max) => Math.max(min, Math.min(n, max));
el.style.left = `${chekla(yangi, 0, ota.clientWidth - el.offsetWidth)}px`;
```

## Klaviatura ham kerak

Sudrash — faqat sichqoncha va barmoq uchun. Ro'yxatni tartiblashda «yuqoriga / pastga» tugmalarini, slayderda strelkalarni ham qo'shing. Tayyor `<input type="range">` bularning hammasini o'zi biladi, ko'rinishini CSS bilan o'zgartirib bo'lsa, uni tanlang.

## Xulosa

- `pointerdown` da siljishni eslang, `document` da `pointermove` va `pointerup` ni tinglang.
- Ostidagi element — `elementFromPoint`, oldin sudralayotganini yashirib.
- Oxirida ishlovchilarni olib tashlang.

--- task
Slayder yozing. `#dasta` ni `#yolak` bo'ylab faqat **gorizontal** sudrab bo'lsin: ushlangan joyi saqlansin, yo'lakdan chiqmasin, ko'rsatkich dastadan chetga chiqsa ham sudrash davom etsin. Har surilishda `#qiymat` da 0 dan 100 gacha **butun** foiz ko'rinsin. Qo'yib yuborilgandan keyingi harakatlar ta'sir qilmasin. Dasta o'rni `style.left` da, pikselda bo'lsin.
--- page
height=130
--- starter
<style>
  #yolak { position: relative; width: 220px; height: 10px; margin: 20px 10px; background: #cbd5e1; border-radius: 5px; }
  #dasta { position: absolute; left: 0; top: -7px; width: 20px; height: 24px; background: #2563eb; border-radius: 4px; cursor: grab; touch-action: none; }
</style>
<div id="yolak"><div id="dasta"></div></div>
<p>Qiymat: <b id="qiymat">0</b>%</p>

<script>
  const yolak = document.getElementById("yolak");
  const dasta = document.getElementById("dasta");

</script>
--- checks
const el = id => document.getElementById(id), x0 = el("yolak").getBoundingClientRect().left, y = el("yolak").getBoundingClientRect().top;
const h = (joy, tur, x, y2 = y) => hodisa(joy, tur, { clientX: x0 + x, clientY: y2, pointerId: 1, button: 0 });
const hol = () => [Math.round(parseFloat(el("dasta").style.left || 0)), el("qiymat").textContent.trim()];
h(document, "pointermove", 90);
teng(hol(), [0, "0"], "Bosmasdan yurgizilganda: [left, foiz]");
h(el("dasta"), "pointerdown", 15);
h(document, "pointermove", 65);
teng(hol(), [50, "25"], "Dastaning 15-pikselidan ushlab, 50 px surilganda");
h(document, "pointermove", 115, y + 300);
teng(hol(), [100, "50"], "Ko'rsatkich pastga chiqib ketganda");
h(document, "pointermove", 900);
teng(hol(), [200, "100"], "O'ng chetdan chiqqanda");
h(document, "pointermove", -900);
teng(hol(), [0, "0"], "Chap chetdan chiqqanda");
h(document, "pointermove", 81);
teng(hol(), [66, "33"], "Yana ichkariga qaytganda");
h(document, "pointerup", 81);
h(document, "pointermove", 150);
teng(hol(), [66, "33"], "Qo'yib yuborilgandan keyin");
h(el("dasta"), "pointerdown", 70); h(document, "pointermove", 80); h(document, "pointerup", 80);
teng(hol(), [76, "38"], "Ikkinchi marta sudralganda");
--- solution
<style>
  #yolak { position: relative; width: 220px; height: 10px; margin: 20px 10px; background: #cbd5e1; border-radius: 5px; }
  #dasta { position: absolute; left: 0; top: -7px; width: 20px; height: 24px; background: #2563eb; border-radius: 4px; cursor: grab; touch-action: none; }
</style>
<div id="yolak"><div id="dasta"></div></div>
<p>Qiymat: <b id="qiymat">0</b>%</p>

<script>
  const yolak = document.getElementById("yolak");
  const dasta = document.getElementById("dasta");

  dasta.addEventListener("pointerdown", e => {
    e.preventDefault();
    const siljish = e.clientX - dasta.getBoundingClientRect().left;
    const eng = yolak.clientWidth - dasta.offsetWidth;

    function sur(e) {
      const joy = e.clientX - siljish - yolak.getBoundingClientRect().left;
      const left = Math.max(0, Math.min(joy, eng));
      dasta.style.left = `${left}px`;
      document.getElementById("qiymat").textContent = Math.round((left / eng) * 100);
    }

    document.addEventListener("pointermove", sur);
    document.addEventListener("pointerup", () => {
      document.removeEventListener("pointermove", sur);
    }, { once: true });
  });
</script>
--- hints
- Siljish: e.clientX - dasta.getBoundingClientRect().left. Uni pointerdown da bir marta hisoblang.
- Yangi o'rin yo'lakka nisbatan: e.clientX - siljish - yolakning left qiymati.
- Eng katta o'rin: yolak.clientWidth - dasta.offsetWidth. Foiz ham shunga nisbatan.
