`transition` faqat A dan B ga o'tadi va uni holat o'zgarishi boshlaydi. **Animatsiya** esa istalgancha bosqichdan iborat, o'zi boshlanadi va takrorlanishi mumkin: yuklanish belgisi, e'tibor tortuvchi nuqta, ketma-ket paydo bo'luvchi ro'yxat.

## @keyframes

```html run height=130
<style>
  @keyframes suzish {
    0% { translate: 0 0; }
    50% { translate: 0 -16px; }
    100% { translate: 0 0; }
  }
  .shar { width: 50px; height: 50px; margin: 30px; border-radius: 50%; background: #f97316; animation: suzish 1.6s ease-in-out infinite; }
</style>
<div class="shar"></div>
```

Ikki qism: `@keyframes` — **nima** bo'ladi (bosqichlar foizda), `animation` — **qanday** o'ynaydi. Bitta `@keyframes` ni ko'p elementda, turli tezlikda ishlatish mumkin.

`from` va `to` — `0%` va `100%` ning boshqa nomi. Yozilmagan bosqich elementning **o'z holatidan** olinadi, shuning uchun ko'pincha bitta bosqich yetadi:

```css
@keyframes paydo { from { opacity: 0; translate: 0 12px; } }
```

«Shaffof va pastroqdan o'zining odatdagi joyiga.»

## animation xossalari

| Xossa | Vazifasi |
| --- | --- |
| `animation-name` | `@keyframes` nomi |
| `animation-duration` | Davomiyligi. Yozilmasa — `0s`, ko'rinmaydi |
| `animation-timing-function` | Egri chiziq, **har bosqich orasida** alohida |
| `animation-delay` | Kechikish. Manfiy bo'lsa, o'rtasidan boshlanadi |
| `animation-iteration-count` | Necha marta, `infinite` — cheksiz |
| `animation-direction` | `alternate` — oldinga va orqaga |
| `animation-fill-mode` | Boshlanishdan oldin va tugagach qaysi holat |
| `animation-play-state` | `paused` — to'xtatib turish |

Qisqa yozuvda birinchi vaqt — davomiylik, ikkinchisi — kechikish: `animation: paydo 400ms ease-out 200ms both`.

`alternate` bilan yuqoridagi shar qisqaradi: `50%` va `100%` bosqichlari kerak emas.

## fill-mode: tugagach nima bo'ladi

Sukut bo'yicha animatsiya tugashi bilan element **asl holatiga** sakraydi:

```html run height=170
<style>
  @keyframes yur { to { translate: 200px 0; } }
  .q { width: 90px; padding: 8px; margin-bottom: 8px; background: #93c5fd; animation: yur 1s ease-out; }
  .f { animation-fill-mode: forwards; background: #86efac; }
</style>
<div class="q">none</div>
<div class="q f">forwards</div>
<button onclick="document.getAnimations().forEach(a => { a.cancel(); a.play(); })">Qaytadan</button>
```

- `forwards` — oxirgi bosqichda qoladi;
- `backwards` — kechikish paytida birinchi bosqichda turadi;
- `both` — ikkalasi.

`forwards` ga ehtiyot bo'ling: qolgan qiymat **oddiy qoidalardan kuchli**, keyin uni `:hover` yoki klass bilan o'zgartira olmaysiz. Yaxshiroq usul — oxirgi holatni elementning **o'ziga** yozish va animatsiyani `from` dan boshlash. Yuqoridagi `paydo` aynan shunday.

## Ketma-ket paydo bo'lish

```html run height=210
<style>
  @keyframes paydo { from { opacity: 0; translate: 0 14px; } }
  li { --n: 0; padding: 6px 12px; margin-bottom: 6px; background: #ddd6fe; list-style: none; animation: paydo 450ms ease-out both; animation-delay: calc(var(--n) * 120ms); }
  li:nth-child(2) { --n: 1; }
  li:nth-child(3) { --n: 2; }
  li:nth-child(4) { --n: 3; }
</style>
<ul><li>HTML</li><li>CSS</li><li>JavaScript</li><li>Loyiha</li></ul>
```

`both` bu yerda shart: bo'lmasa, element kechikish paytida ko'rinib turib, keyin yo'qolib, qaytadan chiqadi. Kechikishlar yig'indisi yarim soniyadan oshmasin, aks holda ro'yxatni kutib o'tirishga to'g'ri keladi.

## Yuklanish belgisi va skelet

```html run height=190
<style>
  @keyframes aylan { to { rotate: 1turn; } }
  @keyframes yalt { to { background-position: -200% 0; } }
  .kut { width: 32px; height: 32px; border: 4px solid #cbd5e1; border-top-color: #2563eb; border-radius: 50%; animation: aylan 0.8s linear infinite; }
  .skelet { height: 16px; margin-top: 12px; border-radius: 6px; background: linear-gradient(90deg, #e2e8f0 25%, #f8fafc 50%, #e2e8f0 75%) 0 0 / 200% 100%; animation: yalt 1.4s linear infinite; }
</style>
<div class="kut" role="status" aria-label="Yuklanmoqda"></div>
<div class="skelet" style="width: 70%"></div>
<div class="skelet" style="width: 45%"></div>
```

Aylanish uchun `linear`: `ease` bo'lsa, har aylanada sekinlashib qoladi. Kutish bir soniyadan qisqa bo'lsa, belgi umuman kerak emas: u faqat miltillaydi.

`role="status"` va nom bo'lmasa, ekran o'quvchi kutish ketayotganini bilmaydi.

## steps(): kadrlab

`steps(8)` silliq o'tish o'rniga sakrab yuradi: multfilm kadrlari, yozuv mashinkasi, soniya strelkasi.

```css
.soniya { animation: aylan 60s steps(60) infinite; }
```

## Kam harakat rejimi

Animatsiya uchun bu **majburiy**. Eng toza usul — harakatni faqat ruxsat bo'lganda qo'shish:

```css
@media (prefers-reduced-motion: no-preference) {
  .karta { animation: paydo 400ms ease-out both; }
}
```

Tayyor loyihaga tez qo'shish uchun umumiy to'sin:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Bu — `!important` ning o'rinli joylaridan biri. Yana ikki talab: 5 soniyadan uzoq o'zi harakatlanadigan narsani **to'xtatish** imkoni bo'lsin va hech narsa soniyasiga uch martadan ko'p **chaqnamasin** (tutqanoq xavfi).

## Aylantirishga bog'langan animatsiya

Yangi imkoniyat: vaqt o'rniga **aylantirish** boshqaradi. Maqola ustidagi o'qish chizig'i JavaScript'siz:

```css
@supports (animation-timeline: scroll()) {
  .oqish { transform-origin: left; animation: osish linear; animation-timeline: scroll(); }
  @keyframes osish { from { scale: 0 1; } }
}
```

Hali hamma brauzerda yo'q, shuning uchun `@supports` ichida va faqat bezak sifatida.

## CSS yoki JavaScript

Oldindan ma'lum harakat — CSS. Sudrash, prujina, bir necha elementni bog'lash, foydalanuvchi to'xtatadigan murakkab sahna — JavaScript va `element.animate()`: [JavaScript animatsiyalar](/javascript/js-animatsiya).

Tezlik qoidasi o'tishlardagidek: `transform` va `opacity`.

## Xulosa

- `@keyframes` bosqichlar, `animation` o'ynatish.
- Oxirgi holat elementning o'zida, animatsiya `from` dan: `forwards` ga hojat qolmaydi.
- Kechikish bo'lsa — `both`.
- `prefers-reduced-motion` har doim hisobga olinadi.

--- task
HTML'ga tegmay yozing:

1. `aylan` nomli `@keyframes`: `1turn` ga burilish. `.kut` uni `1s` da, bir tekis (`linear`), cheksiz bajarsin.
2. `paydo` nomli `@keyframes`: `opacity: 0` **dan** boshlansin (faqat `from`). Har `li` uni `400ms` da bajarsin.
3. `li` lar ketma-ket chiqsin: kechikish `0`, `100ms`, `200ms`. Kechikish paytida ko'rinmasin.
4. Kam harakat so'ralganda `li` animatsiyasi **bo'lmasin**.
--- page
height=230
--- starter
<style>
  .kut { width: 30px; height: 30px; border: 4px solid #cbd5e1; border-top-color: #2563eb; border-radius: 50%; }
  li { padding: 4px; }
</style>

<div class="kut" role="status" aria-label="Yuklanmoqda"></div>
<ul>
  <li>Patir</li>
  <li>Kulcha</li>
  <li>Somsa</li>
</ul>
--- checks
const k = document.querySelector(".kut"), li = [...document.querySelectorAll("li")];
tekshir(k && li.length === 3, "HTML o'zgarmasin");
const vaqt = s => (/ms$/.test(s) ? parseFloat(s) : parseFloat(s) * 1000), g = e => getComputedStyle(e);
const kf = {}; const yig = r => { for (const x of r) { if (x instanceof CSSKeyframesRule) kf[x.name] = [...x.cssRules]; else if (x.cssRules) yig(x.cssRules); } }; for (const s of document.styleSheets) yig(s.cssRules);
tekshir(kf.aylan, "@keyframes aylan topilmadi");
const oxir = kf.aylan.find(r => r.keyText === "100%");
tekshir(oxir && /1turn|360deg/.test(oxir.style.rotate + oxir.style.transform), "aylan oxirida (to) 1turn ga burilsin");
await oyna({ harakatKam: false });
teng([g(k).animationName, vaqt(g(k).animationDuration), g(k).animationTimingFunction, g(k).animationIterationCount], ["aylan", 1000, "linear", "infinite"], ".kut: nom, davomiylik (ms), egri chiziq, takror");
tekshir(kf.paydo, "@keyframes paydo topilmadi");
teng([kf.paydo.map(r => r.keyText).join(), kf.paydo[0].style.opacity], ["0%", "0"], "paydo bosqichlari (faqat from) va undagi opacity");
teng(li.map(e => [g(e).animationName, vaqt(g(e).animationDuration)].join(" ")), ["paydo 400", "paydo 400", "paydo 400"], "li animatsiyasi va davomiyligi (ms)");
teng(li.map(e => vaqt(g(e).animationDelay)), [0, 100, 200], "li kechikishlari (ms)");
tekshir(li.every(e => ["both", "backwards"].includes(g(e).animationFillMode)), "Kechikish paytida ko'rinmasligi uchun fill-mode: both (yoki backwards)");
await oyna({ harakatKam: true });
teng(li.map(e => g(e).animationName === "none" || vaqt(g(e).animationDuration) < 1), [true, true, true], "Kam harakat so'ralganda li animatsiyasi o'chgan");
await oyna();
--- solution
<style>
  @keyframes aylan { to { rotate: 1turn; } }
  @keyframes paydo { from { opacity: 0; } }

  .kut { width: 30px; height: 30px; border: 4px solid #cbd5e1; border-top-color: #2563eb; border-radius: 50%; animation: aylan 1s linear infinite; }
  li { padding: 4px; }

  @media (prefers-reduced-motion: no-preference) {
    li { animation: paydo 400ms ease-out both; }
    li:nth-child(2) { animation-delay: 100ms; }
    li:nth-child(3) { animation-delay: 200ms; }
  }
</style>

<div class="kut" role="status" aria-label="Yuklanmoqda"></div>
<ul>
  <li>Patir</li>
  <li>Kulcha</li>
  <li>Somsa</li>
</ul>
--- hints
- @keyframes aylan { to { rotate: 1turn; } }
- animation: paydo 400ms ease-out both, kechikishlar :nth-child bilan.
- Animatsiyani @media (prefers-reduced-motion: no-preference) ichiga yozsangiz, kam harakatda o'zi bo'lmaydi.
