Havolaga `width: 200px` berdingiz, hech narsa o'zgarmadi. Paragrafga berdingiz — ishladi. Ikkalasi ham quti, faqat **turi** boshqa. Turni `display` belgilaydi.

## block va inline

```html run height=210
<style>
  .b { background: #bfdbfe; width: 200px; height: 40px; }
  .i { background: #fde68a; width: 200px; height: 40px; }
</style>
<div class="b">block: o'lcham ishladi</div>
<p>Matn ichida <span class="i">inline: o'lcham e'tiborsiz</span> davom etadi.</p>
```

| | `block` | `inline` |
| --- | --- | --- |
| Yangi satrdan | Ha | Yo'q, matn oqimida |
| Kengligi | Butun joy | Mazmunicha |
| `width`, `height` | Ishlaydi | **Ishlamaydi** |
| Yuqori-pastki `margin` | Ishlaydi | **Ishlamaydi** |
| Yuqori-pastki `padding` | Ishlaydi | Ko'rinadi, lekin qatorlarni surmaydi |
| Misollar | `p`, `h1`, `div`, `li` | `a`, `span`, `strong` |

`inline` element satrlarga bo'linib ketishi mumkin, shuning uchun unga yagona kenglik va balandlik berishning ma'nosi yo'q.

`<img>` — alohida holat: satr ichida turadi, lekin o'lchami bor.

## inline-block

Tashqaridan satr ichida, ichkaridan blok: yonma-yon turadi va o'lcham qabul qiladi.

```html run height=130
<style>
  .teg { display: inline-block; padding: 4px 12px; margin: 4px 0; border-radius: 99px; background: #dcfce7; }
</style>
<p>
  <span class="teg">Kunjutli</span>
  <span class="teg">Issiq</span>
  <span class="teg">Yetkazib berish bepul</span>
</p>
```

**Tuzoq:** ular orasida taxminan 4 pikselli bo'shliq bor. U `margin` emas: koddagi yangi satr bitta bo'sh joyga aylangan. Shuning uchun `width: 50%` li ikki `inline-block` bir qatorga sig'maydi. Qatorga terish uchun bugun **flex** ishlatiladi, unda bu muammo yo'q.

## Rasm ostidagi sirli oraliq

```html run height=300
<style>
  .r { background: tomato; width: 200px; margin-bottom: 10px; }
  .r img { width: 200px; height: auto; }
  .blok img { display: block; }
</style>
<div class="r"><img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450"></div>
<div class="r blok"><img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450"></div>
```

Birinchi rasm ostida qizil chiziq bor. Rasm harf kabi satrda turadi, satrda esa `g`, `y` harflarining dumi uchun joy qoldiriladi. `display: block` muammoni hal qiladi, shuning uchun ko'p loyihada shunday boshlanadi:

```css
img, video, svg { display: block; max-width: 100%; }
```

## Yashirish: uch usul

| | Joyi | Ekran o'quvchi | Bosiladimi |
| --- | --- | --- | --- |
| `display: none` | Qolmaydi | O'qimaydi | Yo'q |
| `visibility: hidden` | **Qoladi** | O'qimaydi | Yo'q |
| `opacity: 0` | Qoladi | **O'qiydi** | **Ha** |

```html run height=110
<style>
  span { background: #ddd6fe; padding: 4px 10px; }
  .n { display: none; }
  .v { visibility: hidden; }
  .o { opacity: 0; }
</style>
<p><span>1</span> <span class="n">none</span> <span>2</span> <span class="v">hidden</span> <span>3</span> <span class="o">opacity</span> <span>4</span></p>
```

- `opacity: 0` li tugma ko'rinmaydi, lekin bosiladi va `Tab` bilan borsa bo'ladi. Uning yoniga `visibility: hidden` ham qo'shiladi.
- HTML'dagi `hidden` atributi brauzer uslubida `display: none` ga teng. U **zaif**: `.oyna { display: flex; }` yozsangiz, `hidden` ishlamay qoladi. Himoyasi: `[hidden] { display: none !important; }`.
- Ko'zdan yashirib, ekran o'quvchida qoldirish uchun alohida qolip bor: [Hammaga qulay sahifa](/html-css/qulaylik).

## flex, grid va boshqalar

`display` ikki narsani belgilaydi: elementning **o'zi** tashqarida qanday turishi va **bolalari** ichkarida qanday terilishi.

| Qiymat | O'zi | Bolalari |
| --- | --- | --- |
| `block` | Blok | Oddiy oqim |
| `flow-root` | Blok | Oddiy oqim, lekin [ajratilgan](/html-css/margin-birikishi) |
| `flex` | Blok | Qator yoki ustun |
| `grid` | Blok | To'r |
| `inline-flex` | Satr ichida | Qator yoki ustun |
| `contents` | Qutisi yo'qoladi | Otasining bolasidek |

Flex va grid ichidagi bola **blokka aylanadi**: unda `<span>` ga ham `width` ishlaydi, vertikal `margin` lar birikmaydi. Ularga 3-bosqichda to'liq to'xtalamiz.

## display ma'noni o'zgartirmaydi

`<span>` ga `display: block` bersangiz ham, u HTML qoidalari bo'yicha `span` ligicha qoladi. `<p>` ichiga `<div>` ni `inline` qilib ham qo'yib bo'lmaydi: brauzer HTML'ni CSS'dan **oldin** o'qiydi.

Teskari xavf ham bor: `<table>` yoki `<ul>` ga boshqa `display` berilsa, ba'zi brauzerlar ekran o'quvchiga uni jadval yoki ro'yxat deb aytmay qo'yishi mumkin.

## Xulosa

- `block` — butun qator va o'lcham, `inline` — matn oqimida, o'lchamsiz.
- `inline-block` — yonma-yon va o'lchamli, orasida bo'sh joy qoladi.
- Rasm ostidagi oraliqni `display: block` yo'qotadi.
- `none` joyni ham oladi, `hidden` qoldiradi, `opacity: 0` bosiladi.

--- task
HTML'ga tegmay:

1. `.tugma` — havola. Kengligi `160px`, balandligi `44px` bo'lsin va matn bilan **bir qatorda** tursin.
2. Rasm ostidagi oraliqni yo'qoting: `.rasm` qutisining balandligi rasmniki bilan teng bo'lsin.
3. `.aksiya` ko'rinmasin va joy ham egallamasin.
4. `.joy` ko'rinmasin, lekin o'rni saqlansin va bosilmasin.
--- page
height=260
--- starter
<style>
  .tugma { width: 160px; height: 44px; background: #2563eb; color: white; text-align: center; line-height: 44px; }
  .rasm { background: tomato; width: 160px; }
  .rasm img { width: 160px; height: auto; }
</style>

<p>Tayyormisiz? <a class="tugma" href="/buyurtma">Buyurtma</a></p>
<div class="rasm"><img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450"></div>
<p class="aksiya">Aksiya tugagan</p>
<p><button>1</button> <button class="joy">2</button> <button>3</button></p>
--- checks
await kut(200);
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; };
const t = q(".tugma"), g = e => getComputedStyle(e);
teng([t.offsetWidth, t.offsetHeight], [160, 44], ".tugma o'lchami");
tekshir(t.parentElement.clientHeight < 80 && t.offsetLeft > 60, ".tugma matn bilan bir qatorda tursin (inline-block)");
const r = q(".rasm"), i = q(".rasm img");
tekshir(i.offsetHeight > 60, "Rasm ko'rinib tursin");
teng(Math.round(r.getBoundingClientRect().height - i.getBoundingClientRect().height), 0, ".rasm va rasm balandligi farqi");
teng(g(q(".aksiya")).display, "none", ".aksiya display");
const j = q(".joy");
tekshir(g(j).display !== "none" && j.offsetWidth > 0, ".joy o'rnini saqlasin");
teng(g(j).visibility, "hidden", ".joy visibility");
--- solution
<style>
  .tugma { display: inline-block; width: 160px; height: 44px; background: #2563eb; color: white; text-align: center; line-height: 44px; }
  .rasm { background: tomato; width: 160px; }
  .rasm img { display: block; width: 160px; height: auto; }
  .aksiya { display: none; }
  .joy { visibility: hidden; }
</style>

<p>Tayyormisiz? <a class="tugma" href="/buyurtma">Buyurtma</a></p>
<div class="rasm"><img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450"></div>
<p class="aksiya">Aksiya tugagan</p>
<p><button>1</button> <button class="joy">2</button> <button>3</button></p>
--- hints
- Bir qatorda turib, o'lcham qabul qiladigan tur — inline-block.
- Rasm satrda turmasin: display: block.
- O'rnini saqlab yashirish — visibility: hidden.
