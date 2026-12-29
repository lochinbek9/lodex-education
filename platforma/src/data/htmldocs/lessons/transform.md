`transform` elementni suradi, buradi, kattalashtiradi, lekin sahifadagi **o'rniga tegmaydi**: qo'shnilar hech narsani sezmaydi. Shuning uchun u animatsiyaning asosiy quroli: joylashuv qayta hisoblanmaydi va harakat silliq chiqadi.

## To'rtta asosiy amal

```html run height=150
<style>
  .q { display: flex; gap: 50px; padding: 25px; }
  .q div { width: 70px; height: 70px; background: #93c5fd; display: grid; place-items: center; font-size: 14px; }
  .a { transform: translate(10px, 15px); }
  .b { transform: rotate(20deg); }
  .c { transform: scale(1.3); }
  .d { transform: skewX(-15deg); }
</style>
<div class="q"><div class="a">translate</div><div class="b">rotate</div><div class="c">scale</div><div class="d">skew</div></div>
```

| Funksiya | Ma'nosi |
| --- | --- |
| `translate(x, y)` | Surish. Foiz — **elementning o'z** o'lchamidan |
| `rotate(20deg)` | Burish, soat strelkasi bo'yicha. `0.5turn` — yarim aylana |
| `scale(1.3)` | Kattalashtirish. `scale(-1, 1)` — ko'zgudagi aks |
| `skewX(-15deg)` | Qiyshaytirish |

`translate` dagi foiz juda foydali: `translate(-50%, -50%)` elementni o'z o'lchamining yarmiga qaytaradi, `translateX(-100%)` esa menyuni aynan o'z eniga yashiradi, eni noma'lum bo'lsa ham.

## O'rni o'zgarmaydi

```html run height=170
<style>
  p { background: #fde68a; margin: 0 0 8px; padding: 6px; }
  .s { transform: translate(60px, 30px) rotate(-3deg); background: #fca5a5; }
</style>
<p>Birinchi</p>
<p class="s">Surilgan: o'rni bo'sh qoldi</p>
<p>Uchinchi joyidan qimirlamadi</p>
<script>
  console.log(document.querySelector(".s").offsetTop < 60); // true
</script>
```

`offsetTop` **asl** joyni aytadi, `getBoundingClientRect()` esa ko'rinayotganini. Kattalashgan element qo'shnilarni surmaydi, ustiga chiqadi.

## Tartib muhim

Funksiyalar o'ngdan chapga qo'llanadi, buni boshqacha tasavvur qilish osonroq: har funksiya elementning **koordinata o'qlarini** o'zgartiradi, keyingisi yangi o'qlarda ishlaydi.

```html run height=170
<style>
  .m { position: relative; height: 140px; }
  .m div { position: absolute; left: 60px; top: 20px; width: 60px; height: 40px; }
  .asl { border: 2px dashed #64748b; }
  .bir { background: #60a5fa; transform: translateX(120px) rotate(45deg); }
  .ikki { background: #f87171; transform: rotate(45deg) translateX(120px); }
</style>
<div class="m"><div class="asl"></div><div class="bir">sur, bur</div><div class="ikki">bur, sur</div></div>
```

Ko'k avval o'ngga surildi, joyida burildi. Qizil avval burildi, keyin **burilgan** yo'nalishda surildi.

## Alohida xossalar

Zamonaviy CSS'da uchtasi mustaqil yoziladi:

```css
.karta { translate: 0 -4px; rotate: 2deg; scale: 1.05; }
```

Afzalligi: `:hover` da faqat `scale` ni o'zgartirsangiz, burilish joyida qoladi. `transform` da esa bitta funksiyani yozsangiz, qolganlari **yo'qoladi**:

```css
.karta { transform: rotate(2deg); }
.karta:hover { transform: scale(1.05); }
```

Bu yerda ustiga kelganda kartochka to'g'rilanib ham qoladi. Bu ko'p uchraydigan xato.

## Aylanish nuqtasi

`transform-origin` — amallar qaysi nuqta atrofida bajariladi. Sukut bo'yicha markaz:

```html run height=130
<style>
  .o { display: flex; gap: 90px; padding: 20px 30px; }
  .o div { width: 80px; height: 20px; background: #a78bfa; rotate: 30deg; }
  .chap { transform-origin: left center; }
</style>
<div class="o"><div></div><div class="chap"></div></div>
```

Soat strelkasi, ochiladigan eshik, chapdan o'suvchi chiziq (`scaleX` va `transform-origin: left`) uchun kerak.

## 3D

```html run height=230
<style>
  .sahna { perspective: 600px; width: 200px; }
  .varaq { position: relative; height: 130px; transform-style: preserve-3d; transition: transform 0.6s; }
  .sahna:hover .varaq, .sahna:focus-within .varaq { transform: rotateY(180deg); }
  .varaq div { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 12px; backface-visibility: hidden; }
  .old { background: #bfdbfe; }
  .orqa { background: #fde68a; transform: rotateY(180deg); }
</style>
<div class="sahna">
  <div class="varaq"><div class="old">apple</div><div class="orqa">olma</div></div>
  <button>Aylantirish</button>
</div>
```

- `perspective` — ko'zdan uzoqlik, **otaga** yoziladi. Kichik son — kuchli effekt;
- `transform-style: preserve-3d` — bolalar bitta fazoda;
- `backface-visibility: hidden` — orqasi ko'rinmasin.

So'z yodlash kartochkalari shunday yasaladi.

## Yon ta'sirlari

- `transform` li element **yangi qatlam konteksti** yaratadi: ichidagi `z-index` tashqariga chiqmaydi ([Qatlamlar](/html-css/qatlamlar)).
- Ichidagi `position: fixed` ekranga emas, **shu elementga** bog'lanadi.
- `inline` elementga (`<span>`) ta'sir qilmaydi, `inline-block` kerak.
- Kasr pikselga surilgan matn biroz xiralashishi mumkin.
- Ekrandan chiqarilgan element sahifani yonga surishi mumkin: otasiga `overflow: clip`.

## Qachon transform, qachon joylashuv

Element **doimiy** boshqa joyda tursa — grid, flex, `margin`. Holat o'zgarganda (`:hover`, ochilish, sudrash) **ko'rinishi** siljisa — `transform`. Doimiy joylashuvni `translate` bilan qilsangiz, eski o'rnida teshik qoladi.

## Xulosa

- `translate`, `rotate`, `scale` — ko'rinishni o'zgartiradi, o'rinni emas.
- `translate` dagi foiz elementning o'zidan.
- `transform` da tartib muhim va yangi yozuv eskisini butunlay almashtiradi. Alohida xossalar buni yechadi.
- Yangi qatlam konteksti yaratadi, `fixed` ni o'ziga bog'laydi.

--- task
HTML'ga tegmay bajaring:

1. `.oyna` (o'lchami noma'lum) `.sahna` ning aynan **o'rtasida**: `position: absolute`, `top` va `left` `50%`, qolgani `translate` bilan.
2. `.strelka` `180` daraja burilsin.
3. `.karta` `3deg` burilgan. `:hover` da `1.1` barobar kattalashsin, lekin **burilishi saqlansin**.
4. `.chiziq` ning `40%` i ko'rinsin: `scaleX(0.4)`, chap chetidan boshlansin.
--- page
height=350
--- starter
<style>
  .sahna { position: relative; height: 140px; background: #e2e8f0; }
  .oyna { background: white; padding: 10px 18px; }
  .strelka { font-size: 24px; }
  .karta { width: 100px; margin: 12px; padding: 14px; background: #fde68a; transform: rotate(3deg); }
  .karta:hover { transform: scale(1.1); }
  .chiziq { height: 12px; background: #16a34a; }
</style>

<div class="sahna"><div class="oyna">Saqlandi</div></div>
<span class="strelka">▼</span>
<div class="karta">Patir</div>
<div class="chiziq"></div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, r = s => q(s).getBoundingClientRect(), g = s => getComputedStyle(q(s));
const matn = m => (m && m !== "none" ? new DOMMatrix(m) : new DOMMatrix());
const jami = s => { const m = new DOMMatrix(), t = s.rotate && s.rotate !== "none" ? parseFloat(s.rotate) : 0, k = s.scale && s.scale !== "none" ? s.scale.split(" ").map(Number) : [1]; return m.rotate(t).scale(k[0], k[1] ?? k[0]).multiply(matn(s.transform)); };
const burchak = m => Math.round(Math.atan2(m.b, m.a) * 180 / Math.PI), olcham = m => Math.round(Math.hypot(m.a, m.b) * 100) / 100;
const S = r(".sahna"), o = r(".oyna");
teng(g(".oyna").position, "absolute", ".oyna position");
teng([Math.abs(S.left + S.right - o.left - o.right) <= 2, Math.abs(S.top + S.bottom - o.top - o.bottom) <= 2], [true, true], ".oyna gorizontal va vertikal o'rtada");
q(".oyna").textContent = "Ancha uzunroq xabar matni"; const o2 = r(".oyna"); q(".oyna").textContent = "Saqlandi";
tekshir(Math.abs(S.left + S.right - o2.left - o2.right) <= 2, "Matn uzaysa ham o'rtada qolsin: translate da foiz ishlating");
tekshir(g(".strelka").display !== "inline", ".strelka satr elementi: transform ishlashi uchun display: inline-block");
teng(Math.abs(burchak(jami(g(".strelka")))), 180, ".strelka burchagi");
teng(burchak(jami(g(".karta"))), 3, ".karta burchagi");
const h = [...document.styleSheets].flatMap(s => [...s.cssRules]).filter(x => x.selectorText === ".karta:hover").at(-1);
tekshir(h, ".karta:hover qoidasi qolsin");
const k = q(".karta"), eski = k.getAttribute("style"); k.style.cssText += ";transition:none;" + h.style.cssText;
const m = jami(getComputedStyle(k)); eski === null ? k.removeAttribute("style") : k.setAttribute("style", eski);
teng([burchak(m), olcham(m)], [3, 1.1], ":hover da burchak va kattalik");
const c = r(".chiziq");
teng([Math.round(c.width / q(".chiziq").offsetWidth * 100), Math.round(c.left - S.left)], [40, 0], ".chiziq: ko'ringan foizi va chap chetdan uzoqligi");
--- solution
<style>
  .sahna { position: relative; height: 140px; background: #e2e8f0; }
  .oyna { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: white; padding: 10px 18px; }
  .strelka { display: inline-block; font-size: 24px; transform: rotate(180deg); }
  .karta { width: 100px; margin: 12px; padding: 14px; background: #fde68a; rotate: 3deg; }
  .karta:hover { scale: 1.1; }
  .chiziq { height: 12px; background: #16a34a; transform: scaleX(0.4); transform-origin: left; }
</style>

<div class="sahna"><div class="oyna">Saqlandi</div></div>
<span class="strelka">▼</span>
<div class="karta">Patir</div>
<div class="chiziq"></div>
--- hints
- translate(-50%, -50%): foiz elementning o'z o'lchamidan.
- span satr elementi, unga inline-block kerak.
- :hover da burilish yo'qolmasligi uchun rotate va scale ni alohida xossa qilib yozing.
