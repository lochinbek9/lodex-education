Fon — elementning orqa pardasi: bitta rang, rasm, gradient yoki shularning bir necha qatlami. Eng ko'p muammo rasmda chiqadi: u cho'ziladi, takrorlanadi yoki ustidagi matn o'qilmay qoladi.

## Rasm fon

```html run height=190
<style>
  .banner {
    height: 150px;
    background-image: url("/darslik/tog.jpg");
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    background-color: #5b7fa6;
  }
</style>
<div class="banner"></div>
```

| Xossa | Sukut bo'yicha | Vazifasi |
| --- | --- | --- |
| `background-size` | `auto` | O'lchami |
| `background-position` | `0% 0%` | Qaysi joyi ko'rinsin |
| `background-repeat` | `repeat` | Takrorlansinmi |
| `background-color` | `transparent` | Rasm ostidagi rang |

`background-color` ni **doim** bering: rasm yuklanguncha yoki yuklanmasa, ustidagi oq matn oq fonda yo'qolib qolmaydi.

`url()` dagi nisbiy yo'l HTML'ga emas, **CSS fayli turgan joyga** nisbatan hisoblanadi.

## cover va contain

```html run height=190
<style>
  .q { display: inline-block; width: 150px; height: 150px; background: #e2e8f0 url("/darslik/tog.jpg") center no-repeat; }
  .cover { background-size: cover; }
  .contain { background-size: contain; }
  .choz { background-size: 100% 100%; }
</style>
<div class="q cover"></div>
<div class="q contain"></div>
<div class="q choz"></div>
```

- `cover` — butun joyni to'ldiradi, ortig'i **qirqiladi**. Banner uchun.
- `contain` — rasm to'liq ko'rinadi, bo'sh joy qolishi mumkin. Logotip uchun.
- `100% 100%` — nisbat buziladi, deyarli hech qachon kerak emas.

`cover` da muhim joy qirqilib qolsa, `background-position: 70% 30%` bilan kerakli nuqtani ko'rsating.

HTML'dagi `<img>` uchun ham xuddi shu ish bor: `object-fit: cover` va `object-position`. Rasm **mazmun** bo'lsa (mahsulot, odam), fon emas, `<img>` ishlating: `alt` faqat unda bor.

## Gradient

Gradient — rang emas, **rasm**: u `background-image` ga yoziladi, `background-color` da ishlamaydi.

```html run height=250
<style>
  div { height: 60px; margin-bottom: 8px; }
  .a { background: linear-gradient(90deg, #2563eb, #7c3aed); }
  .b { background: radial-gradient(circle at 30% 50%, #fde68a, #f59e0b); }
  .c { background: linear-gradient(90deg, #16a34a 0 60%, #e2e8f0 60%); }
</style>
<div class="a"></div>
<div class="b"></div>
<div class="c"></div>
```

- `linear-gradient(yo'nalish, ranglar)`: `90deg` — chapdan o'ngga, `180deg` — tepadan pastga (sukut bo'yicha), `to right` ham bo'ladi.
- `radial-gradient` — markazdan tashqariga, `conic-gradient` — aylana bo'ylab.
- Rang yonidagi foiz — qayerda tursin. Ikki rang **bir nuqtada** almashsa, o'tish emas, keskin chegara chiqadi. Uchinchi quti shunday: 60% bajarilgan ko'rsatkich.

Ko'k bilan sariq orasi loyqa kulrang chiqsa, oraliqni boshqa rang fazosida hisoblating: `linear-gradient(in oklch, #2563eb, #facc15)`.

## Bir necha qatlam

Vergul bilan bir necha fon beriladi. **Birinchi yozilgani eng ustida**:

```html run height=210
<style>
  .karta {
    padding: 70px 20px 16px; color: white;
    background:
      linear-gradient(transparent, rgb(15 23 42 / 85%)),
      url("/darslik/tog.jpg") center / cover #1e293b;
  }
  .karta h3, .karta p { margin: 0; }
</style>
<div class="karta">
  <h3>Chimyon safari</h3>
  <p>Shanba, soat 7:00</p>
</div>
```

Rasm ustidagi matnning eng ishonchli yechimi — shu parda: rasm qanday bo'lmasin, matn osti to'q bo'ladi. Rang faqat **oxirgi** qatlamda yozilishi mumkin.

## Qisqa yozuv

```css
.banner { background: #1e293b url("/rasm/bosh.jpg") center / cover no-repeat; }
```

O'lcham joylashuvdan keyin `/` bilan yoziladi. `background` yozilmagan hamma narsani boshlang'ich holatga qaytaradi, shuning uchun u **avval**, `background-size` kabi alohida xossalar **keyin** turadi.

## Fon qayergacha

Fon sukut bo'yicha chegara (`border`) ostiga ham kiradi. `background-clip` buni o'zgartiradi:

- `padding-box` — chegarasiz;
- `content-box` — faqat mazmun;
- `text` — faqat harflar ichida.

```html run height=90
<style>
  .g { font-size: 34px; margin: 0; color: #7c3aed; }
  @supports (background-clip: text) {
    .g { background: linear-gradient(90deg, #2563eb, #db2777); background-clip: text; color: transparent; }
  }
</style>
<h2 class="g">Gradientli matn</h2>
```

`@supports` ichidagi qoida faqat tushunadigan brauzerda ishlaydi, qolganlari oddiy rangni ko'radi. Bunday matnning kontrasti ham ikkala chetida yetarli bo'lsin.

## Naqsh rasmsiz

```html run height=130
<style>
  .katak {
    height: 100px;
    background-color: #f8fafc;
    background-image: linear-gradient(#cbd5e1 1px, transparent 1px), linear-gradient(90deg, #cbd5e1 1px, transparent 1px);
    background-size: 20px 20px;
  }
</style>
<div class="katak"></div>
```

Ikki ingichka chiziq 20 pikselli katakda takrorlanib, daftar varag'i bo'ldi. Hech qanday fayl yuklanmaydi.

## background-attachment: fixed

Fon qo'zg'almay, mazmun ustidan suriladi. iPhone'da ishlamaydi va eski telefonlarda sahifani sekinlashtiradi. Yangi ishda qochgan ma'qul.

## Xulosa

- `cover` to'ldiradi va qirqadi, `contain` to'liq ko'rsatadi.
- Gradient — rasm. Bir necha qatlamda birinchisi ustida.
- Rasm ustidagi matnga gradient parda va zaxira `background-color`.
- Mazmunli rasm — `<img>` va `object-fit`.

--- task
Kurs kartochkasini tayyorlang, HTML o'zgarmasin:

1. `.bosh` foni: ustida `linear-gradient(transparent, rgb(0 0 0 / 80%))`, ostida `/darslik/tog.jpg`. Rasm markazda, butun joyni to'ldirsin (`cover`), takrorlanmasin. Zaxira rang — `#1e293b`.
2. `.foiz` — bajarilish chizig'i: chapdan `40%` i `green`, qolgani `#e2e8f0`, o'tishsiz keskin chegara bilan. `linear-gradient` ishlating.
3. `.muallif` rasmi 60×60 bo'lib, **cho'zilmasdan** qirqilsin (`object-fit`).
--- page
height=290
--- starter
<style>
  .bosh { background: url("/darslik/tog.jpg"); color: white; padding: 80px 16px 12px; }
  .bosh h3 { margin: 0; }
  .foiz { height: 10px; margin: 12px 0; background: green; }
  .muallif { width: 60px; height: 60px; border-radius: 50%; }
</style>

<div class="bosh"><h3>Tog' fotografiyasi</h3></div>
<div class="foiz"></div>
<img class="muallif" src="/darslik/tog-tik.jpg" alt="Kurs muallifining ish joyi" width="400" height="500">
--- checks
const g = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return getComputedStyle(e); };
const b = g(".bosh"), i = b.backgroundImage;
tekshir(/linear-gradient/.test(i) && /tog\.jpg/.test(i), ".bosh da gradient ham, rasm ham bo'lsin (vergul bilan)");
tekshir(i.indexOf("linear-gradient") < i.indexOf("tog.jpg"), "Gradient birinchi yozilsin: u rasm ustida turadi");
tekshir(/rgba?\(0, 0, 0, 0\.8\)/.test(i), "Gradient oxiri rgb(0 0 0 / 80%) bo'lsin");
const oxirgi = x => x.split(",").at(-1).trim();
teng([oxirgi(b.backgroundSize), oxirgi(b.backgroundPosition), oxirgi(b.backgroundRepeat)], ["cover", "50% 50%", "no-repeat"], "Rasm: o'lcham, joylashuv, takrorlanish");
teng(b.backgroundColor, "rgb(30, 41, 59)", "Zaxira rang (#1e293b)");
const f = g(".foiz");
tekshir(/linear-gradient/.test(f.backgroundImage), ".foiz uchun linear-gradient ishlating");
const w = document.querySelector(".foiz").clientWidth, bg = f.backgroundImage.replace(/\s+/g, " ");
tekshir(/linear-gradient\((90deg|to right)/.test(bg), ".foiz gradienti chapdan o'ngga bo'lsin: 90deg");
tekshir(/rgb\(0, 128, 0\)/.test(bg) && /rgb\(226, 232, 240\)/.test(bg), ".foiz ranglari green va #e2e8f0 bo'lsin");
teng([...bg.matchAll(/(\d+)%/g)].map(x => +x[1]).filter(x => x > 0 && x < 100).every(x => x === 40) && (bg.match(/40%/g) || []).length >= 2, true, "Ikki rang aynan 40% da almashadi (40% ikki marta yoziladi)");
teng([g(".muallif").objectFit, g(".muallif").width, g(".muallif").height], ["cover", "60px", "60px"], ".muallif: object-fit, width, height");
--- solution
<style>
  .bosh {
    background:
      linear-gradient(transparent, rgb(0 0 0 / 80%)),
      url("/darslik/tog.jpg") center / cover no-repeat #1e293b;
    color: white; padding: 80px 16px 12px;
  }
  .bosh h3 { margin: 0; }
  .foiz { height: 10px; margin: 12px 0; background: linear-gradient(90deg, green 40%, #e2e8f0 40%); }
  .muallif { width: 60px; height: 60px; border-radius: 50%; object-fit: cover; }
</style>

<div class="bosh"><h3>Tog' fotografiyasi</h3></div>
<div class="foiz"></div>
<img class="muallif" src="/darslik/tog-tik.jpg" alt="Kurs muallifining ish joyi" width="400" height="500">
--- hints
- Qatlamlar vergul bilan ajratiladi, birinchisi ustida.
- Qisqa yozuv: url(...) center / cover no-repeat rang.
- Keskin chegara: green 40%, #e2e8f0 40%.
