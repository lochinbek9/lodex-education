JPEG va PNG — piksellar to'plami, kattalashtirsangiz xiralashadi. **SVG** esa rasm emas, **chizish buyrug'i**: «markazi shu yerda, radiusi 10 bo'lgan doira chiz». Shuning uchun u soat ekranida ham, ko'cha reklamasida ham tiniq va hajmi kichik.

## Ichidan ko'rinishi

SVG — HTML kabi teglardan iborat matn:

```html run height=150
<svg viewBox="0 0 100 60" width="200" height="120" role="img" aria-label="Uy chizmasi">
  <rect x="25" y="28" width="50" height="30" fill="#fde68a" stroke="#92400e" stroke-width="2" />
  <polygon points="18,30 50,6 82,30" fill="#dc2626" />
  <rect x="44" y="40" width="12" height="18" fill="#92400e" />
  <circle cx="86" cy="12" r="6" fill="#f59e0b" />
</svg>
```

| Shakl | Atributlari |
| --- | --- |
| `<rect>` | `x`, `y` — chap yuqori burchak, `width`, `height`, `rx` — burchak yumaloqligi |
| `<circle>` | `cx`, `cy` — markaz, `r` — radius |
| `<line>` | `x1`, `y1`, `x2`, `y2` |
| `<polygon>`, `<polyline>` | `points` — nuqtalar |
| `<path>` | `d` — istalgan shakl |
| `<text>` | `x`, `y` — yozuv |

Hisob **chap yuqori burchakdan** boshlanadi: `x` o'ngga, `y` **pastga** o'sadi. `fill` — ichining rangi, `stroke` — chizig'i. Keyin yozilgan shakl oldingisining ustiga tushadi.

SVG ichida bolasi yo'q teglar `/>` bilan yopiladi va bu yerda qiyshiq chiziq haqiqatan ishlaydi.

## viewBox: chizma o'lchami va ekran o'lchami

`viewBox="0 0 100 60"` — chizmaning **ichki** koordinatalari: 0,0 dan boshlab eni 100, bo'yi 60 birlik. `width` va `height` esa ekranda qancha joy egallashi. Brauzer birinchisini ikkinchisiga cho'zadi:

```html run height=110
<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#2563eb" /></svg>
<svg viewBox="0 0 20 20" width="50" height="50" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#2563eb" /></svg>
<svg viewBox="0 0 20 20" width="90" height="90" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#2563eb" /></svg>
```

Uchalasida `circle` bir xil yozilgan. `viewBox` bo'lmasa, chizma cho'zilmaydi, qirqilib qoladi. «Ikonkam kattalashmayapti» degan muammoning sababi deyarli doim shu.

## Sahifaga qo'yish yo'llari

| Usul | Afzalligi | Kamchiligi |
| --- | --- | --- |
| `<img src="logo.svg" alt="...">` | Oddiy, keshlanadi | Rangini tashqaridan o'zgartirib bo'lmaydi |
| Kodni to'g'ridan-to'g'ri HTML ichiga | CSS va JavaScript bilan boshqariladi | HTML uzayadi, har sahifada qayta keladi |
| CSS'dagi `background-image` | Bezak uchun qulay | Mazmun uchun yaramaydi |
| `<use href="#id">` | Bir marta yozib, ko'p joyda ishlatish | Avval tayyorlash kerak |

Tanlov: rangi o'zgarmaydigan logotip va illyustratsiya — `<img>`, tugmadagi ikonka — HTML ichida.

## currentColor: matn rangini oladigan ikonka

`currentColor` — «atrofimdagi matn rangi». Tugma rangi o'zgarsa, ikonka ham o'zgaradi:

```html run height=80
<button class="t">
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M12 4v12M6 11l6 6 6-6M5 20h14" />
  </svg>
  Yuklab olish
</button>
<style>
  .t { display: inline-flex; gap: 8px; align-items: center; padding: 10px 16px; font: inherit; color: #1d4ed8; }
  .t:hover { color: #dc2626; }
</style>
```

Tungi rejimda ham shu usul qutqaradi: matn oqarsa, ikonka ham oqaradi.

`path` ning `d` sini o'qiy olish shart emas, uni Figma yoki Illustrator chiqaradi. Asosiylari: `M` — ko'chish, `L` — chiziq, `H`/`V` — gorizontal va vertikal, `C` — egri, `Z` — yopish. Kichik harf — joriy nuqtadan hisoblab.

## Bir marta yozib, ko'p joyda ishlatish

```html run height=70
<svg width="0" height="0" style="position: absolute" aria-hidden="true">
  <symbol id="yulduz" viewBox="0 0 24 24">
    <polygon points="12,2 15,9 22,9.5 16.5,14.5 18.5,22 12,18 5.5,22 7.5,14.5 2,9.5 9,9" />
  </symbol>
</svg>
<p role="img" aria-label="Baho: 5 dan 2" style="color: #d97706; margin: 0">
  <svg width="32" height="32"><use href="#yulduz" fill="currentColor" /></svg>
  <svg width="32" height="32"><use href="#yulduz" fill="currentColor" /></svg>
  <svg width="32" height="32"><use href="#yulduz" fill="#cbd5e1" /></svg>
</p>
```

`<symbol>` o'zi ko'rinmaydi, `<use>` uni chizadi.

## Ekran o'quvchi uchun

- **Yonida matn bor** — ikonka bezak: `aria-hidden="true"`.
- **Ikonka yolg'iz ma'no tashiydi** — `role="img"` va `aria-label="..."`.
- **Tugmada faqat ikonka** — nomni **tugmaga** bering, ikonkani yashiring:

```html
<button aria-label="Savatni ochish">
  <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M3 4h2l2 12h11l2-8H6" /></svg>
</button>
```

## Xavfsizlik va hajm

- SVG ichida `<script>` bo'lishi mumkin. Foydalanuvchi yuklagan SVG'ni HTML ichiga qo'ymang. `<img>` orqali ochilsa, skript ishlamaydi.
- Dizayn dasturlari ortiqcha ma'lumot qo'shadi. [SVGOMG](https://jakearchibald.github.io/svgomg/) hajmini ko'pincha ikki barobar kamaytiradi. `viewBox` ni o'chirib yubormasin.
- Foto uchun SVG yaramaydi: minglab shakl kerak bo'ladi.

## Xulosa

- SVG — matn, istalgan o'lchamda tiniq. Logotip, ikonka, sxema uchun.
- `viewBox` — ichki koordinata, `width` va `height` — ekrandagi joy.
- `currentColor` — atrofdagi matn rangi.
- Bezak ikonkaga `aria-hidden`, yolg'iz ikonkali tugmaga `aria-label`.

--- task
O'chirish tugmasidagi ikonka uch joyda buzilgan: kattalashmaydi (`viewBox` yo'q), rangi tugmaga qarab o'zgarmaydi va tugmaning nomi yo'q.

1. Ikonkaga `viewBox` qo'shing: chizma 24×24 birlikda chizilgan. Ekranda 40×40 bo'lib tursin.
2. Chiziq rangi atrofdagi matn rangini olsin.
3. Ikonka ekran o'quvchidan yashirilsin, tugmaga esa `O'chirish` nomi berilsin. Ko'rinadigan matn qo'shmang.
4. Yoniga yangi SVG chizing: `viewBox="0 0 40 40"`, ekranda `40`×`40`, markazda radiusi `18` bo'lgan yashil (`green`) doira. Nomi (`aria-label`) — `Tayyor`, `role="img"` bilan.
--- page
height=100
--- starter
<button id="t" style="color: crimson">
  <svg width="24" height="24" fill="none" stroke="black" stroke-width="2">
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </svg>
</button>
--- checks
const t = document.getElementById("t");
tekshir(t, "id=\"t\" li tugma joyida qolsin");
const s = t.querySelector("svg");
tekshir(s && s.querySelector("path"), "Tugma ichidagi ikonka qolsin");
teng((s.getAttribute("viewBox") || "").trim().split(/[\s,]+/).join(" "), "0 0 24 24", "Ikonkaning viewBox qiymati");
teng([s.getAttribute("width"), s.getAttribute("height")], ["40", "40"], "Ikonka o'lchami");
teng(getComputedStyle(s.querySelector("path")).stroke, getComputedStyle(t).color, "Ikonka chizig'i rangi (currentColor)");
tekshir(/currentColor/i.test(kod), "Rangni qo'lda yozmang: currentColor");
teng(s.getAttribute("aria-hidden"), "true", "Ikonkada aria-hidden");
tekshir(/^O['’‘ʻ]chirish$/.test((t.getAttribute("aria-label") || "").trim()), "Tugmaga aria-label=\"O'chirish\" bering");
teng(t.textContent.trim(), "", "Tugmada ko'rinadigan matn");
const d = [...document.querySelectorAll("svg")].find(x => !t.contains(x));
tekshir(d, "Tugma yonida ikkinchi SVG kerak");
teng([(d.getAttribute("viewBox") || "").trim(), d.getAttribute("width"), d.getAttribute("height")], ["0 0 40 40", "40", "40"], "Ikkinchi SVG: viewBox, width, height");
const c = d.querySelector("circle");
tekshir(c, "Ikkinchi SVG ichida <circle> kerak");
teng(["cx", "cy", "r"].map(k => c.getAttribute(k)), ["20", "20", "18"], "Doira: cx, cy, r");
teng(getComputedStyle(c).fill, "rgb(0, 128, 0)", "Doira rangi (green)");
teng([d.getAttribute("role"), d.getAttribute("aria-label")], ["img", "Tayyor"], "Ikkinchi SVG: role, aria-label");
--- solution
<button id="t" style="color: crimson" aria-label="O'chirish">
  <svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
  </svg>
</button>
<svg viewBox="0 0 40 40" width="40" height="40" role="img" aria-label="Tayyor">
  <circle cx="20" cy="20" r="18" fill="green" />
</svg>
--- hints
- viewBox da B katta harf. To'rt son: 0 0 24 24.
- currentColor qiymati stroke atributiga yoziladi.
- 40 ga 40 chizmaning markazi 20, 20.
- Nom tugmaning o'ziga beriladi, ichidagi svg esa aria-hidden="true".
