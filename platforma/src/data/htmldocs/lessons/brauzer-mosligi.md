«Menda ishlayapti» — veb-dasturchining eng xavfli gapi. Sahifangizni Chrome'da ham, iPhone'dagi Safari'da ham, Firefox'da ham, to'rt yil yangilanmagan telefonda ham ochishadi. Maqsad — hamma joyda **bir xil ko'rinish** emas, hamma joyda **ishlashi**.

## Uch dvigatel

| Dvigatel | Brauzerlar |
| --- | --- |
| **Blink** | Chrome, Edge, Opera, Yandex Browser, Samsung Internet |
| **WebKit** | Safari. iPhone va iPad'da esa Chrome ham deyarli har doim shu dvigatelda ishlaydi |
| **Gecko** | Firefox |

Demak «Chrome, Edge va Opera'da sinadim» — **bitta** dvigatelda sinadingiz degani. Eng foydali juftlik: Chrome va iPhone'dagi Safari.

Safari yangilanishi tizim bilan keladi: eski iPhone yangi Safari'ni ololmaydi. Shuning uchun eski versiyalar uzoq yashaydi.

## Qo'llasa bo'ladimi

Uch manba:

1. **MDN** sahifasi tepasidagi **Baseline** belgisi. *Widely available* — asosiy brauzerlarda kamida ikki yarim yildan beri bor, bemalol ishlating. *Newly available* — hammasida bor, lekin yaqinda. *Limited* — hali hammasida yo'q.
2. **[caniuse.com](https://caniuse.com)** — versiyalar jadvali va foizlar.
3. **O'z saytingiz statistikasi** — tashrif buyuruvchilar haqiqatda nima ishlatadi.

## CSS xatoga chidamli

Brauzer tushunmagan **qatorni** tashlab, davom etadi. Bu kamchilik emas, eng kuchli vosita: avval hamma tushunadigan, keyin yangi qiymatni yozasiz.

```css
.bosh {
  min-height: 100vh;
  min-height: 100dvh;
}
.fon {
  background: #1d4ed8;
  background: linear-gradient(in oklch, #1d4ed8, #9333ea);
}
```

Eski brauzer ikkinchi qatorni tashlaydi, yangisi ikkinchisi bilan birinchisini almashtiradi. Hech qanday shart kerak emas.

Istisno — **o'zgaruvchi**: `color: var(--x)` har doim to'g'ri deb qabul qilinadi va zaxira qator yo'qoladi ([CSS o'zgaruvchilari](/html-css/ozgaruvchilar)).

Selektorda esa qoida butunlay tashlanadi: `.a, .b:yangi { … }` da brauzer `:yangi` ni bilmasa, `.a` ham uslubsiz qoladi.

## @supports

Yangi imkoniyat bir necha qatorni birga o'zgartirsa, shart yoziladi:

```html run height=210
<style>
  .fon { padding: 24px; background: url("/darslik/tog.jpg") center / cover; }
  .shisha { padding: 16px; border-radius: 12px; background: white; }
  @supports (backdrop-filter: blur(8px)) {
    .shisha { background: rgb(255 255 255 / 55%); backdrop-filter: blur(8px); }
  }
</style>
<div class="fon"><div class="shisha">Xiralashtirish bo'lmasa, fon oq bo'lib qoladi va matn baribir o'qiladi.</div></div>
```

Agar yarim shaffof fon shartsiz yozilganda, xiralashtirishni bilmagan brauzerda matn rasm ustida o'qilmay qolardi. **Juft ishlaydigan** xossalar birga `@supports` ichida turadi.

```css
@supports selector(:has(a)) { .karta:has(img) { padding: 0; } }
@supports not (container-type: inline-size) { .karta { display: block; } }
@supports (display: grid) and (gap: 1rem) { .t { display: grid; } }
```

JavaScript'da: `CSS.supports("backdrop-filter", "blur(8px)")`.

## Bosqichma-bosqich yaxshilash

*Progressive enhancement* — yo'nalish masalasi. Avval **eng oddiy** brauzerda ishlaydigan sahifa, ustiga qulaylik:

| Qatlam | Hamma | Imkoni borlar |
| --- | --- | --- |
| Joylashuv | Ustma-ust bloklar | Grid, subgrid |
| Menyu | Oddiy havolalar ro'yxati | Ochiladigan menyu |
| Rasm | JPEG | AVIF, `<picture>` orqali |
| Harakat | Darhol o'zgaradi | Silliq o'tish |

Usul bepul keladi, agar boshidan shu tartibda yozilsa. Teskarisi — tayyor saytni eski brauzer uchun tuzatib chiqish — juda qimmat.

## Prefikslar

`-webkit-`, `-moz-` — tajribaviy davr qoldig'i. Bugun qo'lda yoziladiganlari sanoqli:

```html run height=150
<style>
  .qisqa { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; max-width: 280px; }
</style>
<p class="qisqa">Matn necha satr bo'lishidan qat'i nazar, faqat ikki satri ko'rinadi, davomi uch nuqta bilan kesiladi. Bu usul nomiga qaramay hamma brauzerda ishlaydi.</p>
```

Qolganini **Autoprefixer** qo'shadi: `package.json` dagi `browserslist` ro'yxatiga qarab, kerakligini o'zi hal qiladi.

```json
{ "browserslist": ["> 0.5%", "last 2 versions", "not dead"] }
```

Tailwind, Vite va boshqa ko'p asboblar shu ishni ichida bajaradi.

## Boshlang'ich farqlar

Brauzerlarning sukut uslubi ozgina farq qiladi. Loyiha boshida kichik *reset* yetadi:

```css
*, *::before, *::after { box-sizing: border-box; }
body { margin: 0; line-height: 1.5; }
img, video { max-width: 100%; height: auto; display: block; }
button, input, select, textarea { font: inherit; }
```

## Safari'da ko'p uchraydigani

- Shrifti 16 pikseldan kichik maydonga kirilsa, iPhone sahifani kattalashtiradi.
- `100vh` manzil satri ostiga kirib ketadi: `100dvh` yoki `100svh`.
- Telefon tubidagi chiziq ustiga tugma tushmasin: `padding-bottom: env(safe-area-inset-bottom)`.
- Raqamlar o'zi havolaga aylanishi mumkin: `<meta name="format-detection" content="telephone=no">`.
- `<input type="date">` ko'rinishi boshqacha, uni qotirmang.

## Sinash

iPhone yo'q bo'lsa: Mac'da Xcode simulyatori, **BrowserStack** kabi pullik xizmat yoki tanishingizning telefoni. Playwright o'zi bilan WebKit'ni olib keladi va Windows'da ham ishlaydi: bir buyruq bilan uch dvigatelda skrinshot olish mumkin.

Har birida tekshirasiz: joylashuv, forma to'ldirish va yuborish, menyu, aylantirish, `Tab` bilan yurish.

Oldindan **kelishib oling**: qaysi versiyagacha qo'llaymiz. «Hamma brauzer» degan javob yo'q, har qo'shimcha versiya vaqt turadi.

## Xulosa

- Uch dvigatel, hech bo'lmasa ikkitasida sinang: Blink va WebKit.
- Zaxira: avval eski, keyin yangi qiymat. Juft xossalar — `@supports`.
- Avval ishlaydigani, keyin chiroylisi.
- Baseline belgisi — «qo'llasa bo'ladimi» savolining eng tez javobi.

--- task
Uslublarga zaxira qo'shing, HTML o'zgarmasin:

1. `.bosh`: avval `min-height: 100vh`, keyin `100dvh`.
2. `.xira` foni hamma uchun `#1e293b` (to'liq). Yarim shaffof `rgb(30 41 59 / 60%)` fon va `backdrop-filter: blur(6px)` faqat uni **biladigan** brauzerda.
3. `.izoh` matni **uch** satrdan oshmasin, ortig'i uch nuqta bilan kesilsin.
4. `.karta:has(img)` va `.oddiy` uchun umumiy qoida `:has()` ni bilmagan brauzerda ham `.oddiy` ga ishlasin.
--- page
height=260
--- starter
<style>
  .bosh { min-height: 100dvh; }
  .xira { background: rgb(30 41 59 / 60%); backdrop-filter: blur(6px); color: white; padding: 10px; }
  .izoh { width: 220px; }
  .oddiy, .karta:has(img) { border: 2px solid #2563eb; }
</style>

<div class="bosh">
  <div class="xira">Menyu</div>
  <p class="izoh">Non yumshoq va issiq holda keldi, kunjuti ko'p, narxi ham qulay. Ertasiga ham yangidek turdi, keyingi safar yana shu yerdan buyurtma qilamiz, hammaga maslahat beraman.</p>
  <div class="oddiy">Oddiy blok</div>
  <div class="karta"><img src="/darslik/belgi.svg" alt="Belgi" width="24" height="24"></div>
</div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s));
for (const s of [".bosh", ".xira", ".izoh", ".oddiy", ".karta img"]) q(s);
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, "");
const vh = css.search(/min-height\s*:\s*100vh/), dvh = css.search(/min-height\s*:\s*100dvh/);
tekshir(vh >= 0 && dvh > vh, ".bosh: avval min-height: 100vh, undan keyin 100dvh");
const top = [...document.styleSheets].flatMap(s => [...s.cssRules]), sup = top.filter(r => r instanceof CSSSupportsRule);
const tash = top.filter(r => r.selectorText === ".xira"), ich = sup.filter(r => /backdrop-filter/.test(r.conditionText)).flatMap(r => [...r.cssRules]).filter(r => r.selectorText === ".xira");
teng(tash.at(-1)?.style.backgroundColor, "rgb(30, 41, 59)", ".xira ning umumiy (shartsiz) foni");
tekshir(!tash.some(r => r.style.backdropFilter), "backdrop-filter @supports ichida bo'lsin");
tekshir(ich.length, "@supports (backdrop-filter: blur(6px)) ichiga .xira qoidasini yozing");
teng([g(".xira").backgroundColor, g(".xira").backdropFilter], ["rgba(30, 41, 59, 0.6)", "blur(6px)"], "Biladigan brauzerda .xira foni va filtri");
const iz = q(".izoh"), satr = parseFloat(getComputedStyle(iz).lineHeight);
teng(Math.round(iz.clientHeight / satr), 3, ".izoh ko'rinadigan satrlar soni");
teng(g(".izoh").webkitLineClamp, "3", ".izoh -webkit-line-clamp (uch nuqta uchun)");
tekshir(!top.some(r => /:has/.test(r.selectorText || "") && /\.oddiy/.test(r.selectorText)), ".oddiy va .karta:has(img) qoidalarini alohida yozing: bittasi tushunilmasa, ro'yxat butunlay tashlanadi");
teng([g(".oddiy").borderTopColor, g(".karta").borderTopColor, g(".karta").borderTopWidth], ["rgb(37, 99, 235)", "rgb(37, 99, 235)", "2px"], ".oddiy va .karta chegarasi");
--- solution
<style>
  .bosh { min-height: 100vh; min-height: 100dvh; }
  .xira { background: #1e293b; color: white; padding: 10px; }
  @supports (backdrop-filter: blur(6px)) {
    .xira { background: rgb(30 41 59 / 60%); backdrop-filter: blur(6px); }
  }
  .izoh { width: 220px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .oddiy { border: 2px solid #2563eb; }
  .karta:has(img) { border: 2px solid #2563eb; }
</style>

<div class="bosh">
  <div class="xira">Menyu</div>
  <p class="izoh">Non yumshoq va issiq holda keldi, kunjuti ko'p, narxi ham qulay. Ertasiga ham yangidek turdi, keyingi safar yana shu yerdan buyurtma qilamiz, hammaga maslahat beraman.</p>
  <div class="oddiy">Oddiy blok</div>
  <div class="karta"><img src="/darslik/belgi.svg" alt="Belgi" width="24" height="24"></div>
</div>
--- hints
- Ikki min-height bitta qoidada, ketma-ket.
- Shaffof fon va blur birga @supports (backdrop-filter: blur(6px)) ichida.
- Kesish uchun to'rttasi birga: display: -webkit-box, -webkit-line-clamp, -webkit-box-orient, overflow: hidden.
