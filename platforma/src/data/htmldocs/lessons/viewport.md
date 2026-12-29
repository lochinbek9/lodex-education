O'zbekistonda saytga kiruvchilarning ko'pi telefondan kiradi. Shunday bo'lsa ham sahifa ko'pincha monitorda yasaladi va telefonda bir marta ko'rib qo'yiladi. Moslashuvchan dizayn — alohida «mobil sayt» emas: **bitta** HTML har qanday enga o'zi moslashadi.

## Viewport tegi

Birinchi shart — HTML'dagi bitta qator:

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

U bo'lmasa, telefon sahifani 980 pikselli monitor deb o'ylab chizadi va kichraytirib ko'rsatadi. Harflar mayda, `@media` lar esa ishlamaydi: brauzerning o'zi «enim 980» deb turibdi. «Telefonda media so'rov ishlamayapti» degan shikoyatning birinchi sababi shu.

- `width=device-width` — sahifa eni qurilma eniga teng;
- `initial-scale=1` — boshlang'ich kattalik.

**Yozmang:** `maximum-scale=1` va `user-scalable=no`. Ular barmoq bilan kattalashtirishni taqiqlaydi, ko'zi zaif odam matnni o'qiy olmaydi.

## Viewport nima

Viewport — sahifa ko'rinib turgan oyna. Uning eni **CSS pikselida** o'lchanadi, bu ekranning haqiqiy nuqtalari emas:

| Qurilma | Haqiqiy nuqtalar | CSS eni |
| --- | --- | --- |
| Oddiy telefon | 1080 | 360 |
| iPhone | 1179 | 393 |
| Planshet | 1640 | 820 |
| Noutbuk | 1920 | 1280–1920 |

Haqiqiy nuqtalar CSS pikseliga nisbati **zichlik** (`devicePixelRatio`) deyiladi. Zichlik 3 bo'lsa, 100 CSS pikselli rasm aniq ko'rinishi uchun fayl 300 piksel bo'lishi kerak. Buni `srcset` hal qiladi: [Moslashuvchan rasm](/html-css/moslashuvchan-rasm).

```html run height=110 en
<p id="n">...</p>
<script>
  const yoz = () => { n.textContent = `Oyna eni: ${innerWidth} CSS piksel, zichlik: ${devicePixelRatio}`; };
  yoz();
  addEventListener("resize", yoz);
</script>
```

Oyna ustidagi tugmalarni bosib ko'ring. Shu bo'limdagi misollarda enni shunday o'zgartirasiz.

## HTML o'zi moslashuvchan

CSS'siz sahifa **har qanday** ekranga sig'adi: matn bo'linadi, bloklar torayadi. Moslashuvchanlikni biz **buzamiz**:

- `width: 1000px`;
- o'lchami cheklanmagan rasm;
- qat'iy balandlik;
- `white-space: nowrap`.

Demak birinchi ish — qo'shish emas, **buzmaslik**.

## To'rt daraja

Moslashtirish vositalarini shu tartibda qo'llang. Har keyingisi murakkabroq, kerak bo'lsagina o'ting:

1. **Tabiiy:** `max-width`, `%`, `fr`, `rem`. Qat'iy en yo'q.
2. **O'zi hal qiladigan:** `flex-wrap`, `auto-fill`, `clamp()`. Shart yozilmaydi, brauzer hisoblaydi.
3. **Media so'rov:** ekran enga qarab joylashuv keskin o'zgaradi.
4. **Konteyner so'rovi:** element o'zi turgan joyga qarab o'zgaradi.

```html run height=330 en
<style>
  * { box-sizing: border-box; }
  .idish { max-width: 900px; margin-inline: auto; }
  img { max-width: 100%; height: auto; }
  .juft { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
  .juft > * { flex: 1 1 260px; min-width: 0; }
  h2 { font-size: clamp(1.4rem, 1rem + 2vw, 2.2rem); margin: 0; }
</style>
<div class="idish juft">
  <div><h2>Tog' safari</h2><p>Bir kunlik sayohat, tushlik narxga kirgan.</p></div>
  <div><img src="/darslik/tog-400.jpg" alt="Tog' manzarasi" width="400" height="225"></div>
</div>
```

Bitta ham `@media` yo'q, uch xil ekranda uch xil va to'g'ri ko'rinish.

## Telefon — kichik monitor emas

En yagona farq emas:

| Farq | Oqibati |
| --- | --- |
| Barmoq sichqonchadan yo'g'on | Bosiladigan joy kamida 44×44 piksel, orasi ochiq |
| `:hover` yo'q | Muhim narsa faqat ustiga kelganda chiqmasin |
| Klaviatura ekranning yarmini oladi | Forma qisqa, tugma ko'rinadigan joyda |
| Quyoshda, yo'lda, bir qo'lda | Kontrast va shrift kattaligi |
| Mobil internet | Rasmlar kichik, ortiqcha skript yo'q |

Kontentni telefonda **yashirmang**. «Telefonda bu bo'lim kerak emas» desangiz, balki u kompyuterda ham kerak emasdir.

## Qanday sinash

1. **DevTools → qurilma rejimi** (`Ctrl+Shift+M`): enni sudrab, 320 dan 1400 gacha **sekin** o'ting. Tayyor modellar emas, oraliqdagi g'alati joylar muhim.
2. **Haqiqiy telefon.** Kompyuter bilan bitta tarmoqda bo'lsa, lokal serverni manzili orqali ochish mumkin. Klaviatura, aylantirish va barmoqni faqat shunda sezasiz.
3. **Yonga burilgan** telefon: eni 800, bo'yi atigi 360 piksel.
4. Brauzerda 200% va 400% kattalashtirish: 1280 pikselli oynada 400% — bu 320 pikselli telefon degani.

## Xulosa

- `<meta name="viewport">` siz moslashuv ishlamaydi.
- CSS pikseli — ekran nuqtasi emas, telefon eni odatda 360–430.
- Avval buzmang, keyin o'zi moslashadigan vositalar, oxirida `@media`.
- 320 pikseldan boshlab sekin kengaytirib sinang.

--- task
Sahifa telefonda yonga suriladi. To'rtta sababni tuzating:

1. `viewport` tegi kattalashtirishni taqiqlayapti. `content` ni to'g'ri ko'rinishga keltiring.
2. `.idish` keng ekranda `800px` dan oshmasin, torida torayib, o'rtada tursin.
3. Rasm idishdan chiqmasin, nisbati saqlansin.
4. `.havola` barmoq uchun kichik: balandligi va eni kamida `44px` bo'lsin (`inline-flex` yoki `inline-block`).
--- page
height=360 en
--- starter
<meta name="viewport" content="width=1000, user-scalable=no">
<style>
  .idish { width: 800px; background: #f1f5f9; }
  .havola { background: #2563eb; color: white; }
</style>

<div class="idish">
  <h2>Tog' safari</h2>
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <p><a class="havola" href="/2">2</a></p>
</div>
--- checks
await kut(200);
const q = s => { const e = document.querySelector(s); tekshir(e, `Element topilmadi: ${s}`); return e; }, r = s => q(s).getBoundingClientRect();
const v = q('meta[name="viewport"]').content.replace(/\s/g, "").toLowerCase().split(",");
tekshir(v.includes("width=device-width"), "viewport: width=device-width bo'lsin");
tekshir(v.some(x => /^initial-scale=1(\.0)?$/.test(x)), "viewport: initial-scale=1 bo'lsin");
tekshir(!v.some(x => /user-scalable|maximum-scale/.test(x)), "viewport: kattalashtirishni taqiqlamang");
document.body.style.margin = "0";
await oyna({ en: 340 });
tekshir(r(".idish").width <= 340, "340px oynada .idish chiqib ketdi: max-width");
tekshir(r("img").right <= r(".idish").right + 1, "340px oynada rasm idishdan chiqib ketdi");
tekshir(Math.abs(r("img").width / r("img").height - 800 / 450) < 0.03, "Rasm nisbati buzilgan: height: auto");
const h = r(".havola");
tekshir(h.width >= 44 && h.height >= 44, `.havola o'lchami ${Math.round(h.width)}×${Math.round(h.height)}, kamida 44×44 kerak`);
await oyna({ en: 1200 });
teng([Math.round(r(".idish").width), Math.round(r(".idish").left)], [800, 200], "1200px oynada .idish eni va chap tomonidagi bo'sh joy");
document.body.style.margin = ""; await oyna();
--- solution
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>
  .idish { max-width: 800px; margin-inline: auto; background: #f1f5f9; }
  img { max-width: 100%; height: auto; }
  .havola { display: inline-flex; align-items: center; justify-content: center; min-width: 44px; min-height: 44px; background: #2563eb; color: white; }
</style>

<div class="idish">
  <h2>Tog' safari</h2>
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <p><a class="havola" href="/2">2</a></p>
</div>
--- hints
- Viewport: width=device-width, initial-scale=1. Boshqa hech narsa.
- width o'rniga max-width va margin-inline: auto.
- Havola satr elementi: avval display, keyin min-width va min-height.
