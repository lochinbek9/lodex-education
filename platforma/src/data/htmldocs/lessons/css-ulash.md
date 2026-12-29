HTML sahifada **nima borligini** aytadi, CSS esa uning **qanday ko'rinishini**. Tili juda oddiy, qoidasi bitta shaklda. Qiyinligi boshqa joyda: xato yozsangiz, CSS **jim turadi**. Shuning uchun birinchi darsdayoq xatoni topishni ham o'rganamiz.

## Qoida

```html run height=130
<style>
  h2 {
    color: crimson;
    font-size: 28px;
  }
</style>
<h2>Bugungi menyu</h2>
<p>Osh, manti, somsa</p>
```

- `h2` — **selektor**: kimga tegishli;
- `{ }` ichi — **e'lonlar bloki**;
- `color` — **xossa**, `crimson` — **qiymat**, orasida ikki nuqta;
- har e'lon **nuqtali vergul** bilan tugaydi.

Oxirgisidan keyin `;` qo'yish shart emas, lekin doim qo'ying: keyin pastiga qator qo'shganda unutib qoldirasiz va ikkala qator ham ishlamay qoladi.

Bir nechta selektorga bir xil qoida vergul bilan beriladi: `h1, h2, h3 { color: navy; }`.

## Ulashning uch yo'li

**1. Alohida fayl** — haqiqiy saytda deyarli doim shu:

```html
<head>
  <link rel="stylesheet" href="/uslub.css">
</head>
```

Bitta fayl hamma sahifaga ishlaydi, brauzer uni keshlaydi, rangni bir joyda almashtirsangiz, butun sayt o'zgaradi.

**2. `<style>` tegi** — `<head>` ichida, faqat shu sahifa uchun. Bu kursdagi misollarda shu usul, chunki hammasi bitta oynada ko'rinadi.

**3. `style` atributi** — bitta elementga:

```html
<p style="color: crimson">Diqqat</p>
```

Uchinchisidan qoching: qoidani qayta ishlatib bo'lmaydi, `:hover` va ekran o'lchamiga moslash ishlamaydi, boshqa qoidalar uni qiyin yengadi. O'rinli joyi — JavaScript hisoblagan qiymat, masalan `style="width: 63%"`.

## Brauzerning o'z uslubi

CSS yozmasangiz ham `<h1>` katta, havola ko'k va tagi chizilgan. Bu — brauzerning ichki uslub fayli. Sizning qoidangiz undan ustun turadi. Shuning uchun CSS ko'pincha «chizish» emas, **tayyorini o'zgartirish**: ro'yxat nuqtasini olib tashlash, `body` atrofidagi 8 piksel oraliqni yo'qotish.

## Xato qator jim tashlanadi

Brauzer tushunmagan e'lonni **o'tkazib yuboradi** va davom etadi. Xabar bermaydi:

```html run bad height=90
<style>
  p {
    colour: red;
    color: 16px;
    font-size: 20;
    background: gold;
  }
</style>
<p>Faqat fon ishladi</p>
<script>
  const u = getComputedStyle(document.querySelector("p"));
  console.log(u.fontSize, u.backgroundColor); // 16px rgb(255, 215, 0)
</script>
```

- `colour` — bunday xossa yo'q;
- `color: 16px` — rang o'rnida o'lchov;
- `font-size: 20` — birlik yo'q. Noldan boshqa har uzunlikka birlik kerak.

Eng yashirin xato — tushib qolgan nuqtali vergul: ikki qator bitta tushunarsiz e'longa aylanadi va **ikkalasi** ham yo'qoladi.

```html run bad height=90
<style>
  p {
    color: red
    background: gold;
    font-weight: bold;
  }
</style>
<p>Rang ham, fon ham yo'q, faqat qalin</p>
```

Bu xususiyat foydali ham: yangi xossani eski brauzer shunchaki o'tkazib yuboradi. Shu sababli avval eskisi, keyin yangisi yoziladi:

```css
.oyna {
  height: 100vh;
  height: 100dvh;
}
```

`dvh` ni tushunmagan brauzer birinchi qator bilan qoladi.

## Qoidam nega ishlamayapti

DevTools'da elementni **Tekshirish** bilan oching va o'ngdagi **Styles** bo'limiga qarang:

| Ko'rganingiz | Ma'nosi |
| --- | --- |
| Qoida umuman yo'q | Selektor mos kelmadi yoki fayl ulanmagan |
| Yonida sariq uchburchak | Xossa yoki qiymat xato |
| Ustidan chizilgan | Boshqa qoida yutgan ([Kaskad](/html-css/kaskad)) |
| Hammasi joyida, natija yo'q | Bu xossa bunday elementga ta'sir qilmaydi |

**Computed** bo'limi har xossaning yakuniy qiymatini ko'rsatadi.

## Izoh

```css
/* Sotuv bo'limi so'ragan rang, 2027-yil mart */
.narx { color: #b91c1c; }
```

CSS'da `//` izoh emas. U keyingi e'lonni buzadi va xato jim qoladi.

## Bir necha fayl

- Fayllar yozilgan **tartibda** o'qiladi, bir xil kuchdagi qoidadan keyingisi yutadi.
- CSS ichidan `@import` bilan boshqa faylni chaqirish mumkin, lekin u sekin: brauzer ikkinchi faylni birinchisi kelgandan keyingina biladi. `<link>` ni afzal ko'ring.
- Uslub fayli kelguncha brauzer sahifani chizmaydi. Shuning uchun CSS kichik bo'lsin va ortiqcha fayl ulanmasin.

## Xulosa

- Qoida: selektor, xossa, qiymat. Har e'lon `;` bilan tugaydi.
- Haqiqiy saytda — alohida fayl va `<link rel="stylesheet">`.
- Xato e'lon xabarsiz tashlanadi, uni DevTools'dagi Styles ko'rsatadi.
- `//` — CSS izohi emas, `/* */` yoziladi.

--- task
Uslub yozilgan, lekin deyarli hech narsa ishlamayapti. To'rtta xatoni toping va tuzating. Natija:

1. Sarlavha rangi `navy`, o'lchami `32px`.
2. Paragraflar foni `gold`, ichki oralig'i (`padding`) `10px`.
3. Izoh to'g'ri yozilsin.
4. `style` atributidagi `green` rangni `<style>` ichiga, `.yangi` klassi qoidasiga ko'chiring.
--- page
height=190
--- starter
<style>
  h2 {
    color: navy
    font-size: 32;
  }

  // Paragraflar
  p {
    backgroud: gold;
    padding: 10px;
  }
</style>

<h2>Non do'koni</h2>
<p>Har kuni soat 6:00 dan ochiq.</p>
<p class="yangi" style="color: green">Yangi: kunjutli patir</p>
--- checks
const u = s => { const e = document.querySelector(s); tekshir(e, `${s} joyida qolsin`); return getComputedStyle(e); };
teng(u("h2").color, "rgb(0, 0, 128)", "h2 rangi (navy)");
teng(u("h2").fontSize, "32px", "h2 o'lchami");
teng(u("p").backgroundColor, "rgb(255, 215, 0)", "Paragraf foni (gold)");
teng(u("p").paddingTop, "10px", "Paragraf ichki oralig'i");
tekshir(!/^\s*\/\//m.test(kod), "CSS izohi /* va */ orasida yoziladi");
tekshir(!document.querySelector("[style]"), "style atributini olib tashlang");
teng(u(".yangi").color, "rgb(0, 128, 0)", ".yangi rangi (green)");
teng(u("p").color, "rgb(15, 23, 42)", "Birinchi paragraf rangi o'zgarmasin");
--- solution
<style>
  h2 {
    color: navy;
    font-size: 32px;
  }

  /* Paragraflar */
  p {
    background: gold;
    padding: 10px;
  }

  .yangi {
    color: green;
  }
</style>

<h2>Non do'koni</h2>
<p>Har kuni soat 6:00 dan ochiq.</p>
<p class="yangi">Yangi: kunjutli patir</p>
--- hints
- Birinchi blokda ikki xato bor: nuqtali vergul va birlik.
- Xossa nomini harfma-harf tekshiring: background.
- Klass selektori nuqtadan boshlanadi: .yangi { ... }
