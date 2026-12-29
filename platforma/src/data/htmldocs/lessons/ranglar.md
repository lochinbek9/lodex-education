Bir xil ko'kni `blue`, `#0000ff`, `rgb(0 0 255)` va `hsl(240 100% 50%)` deb yozish mumkin. Nega shuncha usul kerak? Chunki har biri boshqa savolga oson javob beradi: «dizayner bergan rang», «biroz to'qrog'i», «yarim shaffofi».

## Yozilish usullari

| Yozuv | Qachon qulay |
| --- | --- |
| `crimson`, `white` | Tez sinash. 140 dan ortiq nom bor |
| `#2563eb` | Dizayn dasturidan nusxalash |
| `rgb(37 99 235)` | Raqamlar bilan hisoblash |
| `hsl(221 83% 53%)` | Rangni qo'lda o'zgartirish |
| `oklch(55% 0.22 263)` | Bir xil yorqinlikdagi ranglar to'plami |
| `currentColor` | Shu elementning matn rangi |
| `transparent` | Butunlay shaffof |

### Hex

`#2563eb` — uch juftlik: qizil `25`, yashil `63`, ko'k `eb`. Har biri o'n oltilik son, `00` dan `ff` gacha (0–255). Juftlari bir xil bo'lsa qisqaradi: `#ffcc00` = `#fc0`. To'rtinchi juftlik — shaffoflik: `#2563eb80` yarim shaffof.

### HSL

- **H** — rang doirasidagi burchak: 0 qizil, 120 yashil, 240 ko'k;
- **S** — to'yinganlik: 0% kulrang;
- **L** — yorug'lik: 0% qora, 100% oq.

```html run height=90
<style>
  span { padding: 8px 14px; color: white; }
  .a { background: hsl(221 83% 53%); }
  .b { background: hsl(221 83% 43%); }
  .c { background: hsl(221 83% 33%); }
</style>
<p><span class="a">Tugma</span><span class="b">:hover</span><span class="c">:active</span></p>
```

Faqat oxirgi son o'zgardi va uch mos rang chiqdi. Hex'da buni ko'z bilan qilib bo'lmaydi.

### OKLCH

HSL ning kamchiligi: bir xil `L` li sariq va ko'k ko'zga bir xil yorqin **ko'rinmaydi**. `oklch` ko'z sezishiga moslangan: birinchi soni teng bo'lsa, ranglar haqiqatan bir xil yorqin. Hamma zamonaviy brauzerda ishlaydi.

```html run height=130
<style>
  span { display: inline-block; padding: 8px 14px; margin: 2px 0; }
</style>
<p><span style="background: hsl(60 90% 50%)">hsl sariq</span><span style="background: hsl(240 90% 50%)">hsl ko'k</span></p>
<p><span style="background: oklch(75% 0.14 100)">oklch sariq</span><span style="background: oklch(75% 0.14 250)">oklch ko'k</span></p>
```

Yuqoridagi ko'kda qora matn deyarli o'qilmaydi, pastdagi ikkalasida bir xil o'qiladi.

## Shaffoflik: ikki xil

```html run height=170
<style>
  .fon { background: linear-gradient(90deg, #f59e0b, #dc2626); padding: 12px; }
  .fon p { background: white; padding: 8px; margin: 6px 0; }
  .fon .rang { background: rgb(255 255 255 / 60%); }
  .fon .butun { opacity: 0.6; }
</style>
<div class="fon">
  <p class="rang">Faqat fon shaffof, matn to'q</p>
  <p class="butun">opacity: matn ham xiralashdi</p>
</div>
```

- Rangdagi shaffoflik (`/ 60%`) — **faqat shu rang**.
- `opacity` — **butun element**, ichidagi hamma narsa bilan. Bola uni qaytarib ololmaydi: `opacity: 1` yordam bermaydi.

Eski yozuv `rgba(255, 255, 255, 0.6)` ham ishlaydi, yangisi vergulsiz va `/` bilan.

## Kontrast

Och kulrang matn dizaynda chiroyli, quyoshda va keksa ko'zga — ko'rinmas. Talab: oddiy matnda kamida **4,5 : 1**, yirik matnda (24 pikseldan) **3 : 1**.

| Oq fonda | Nisbat | |
| --- | --- | --- |
| `#94a3b8` | 2,6 | Yetmaydi |
| `#64748b` | 4,8 | Yetadi |
| `#334155` | 10,4 | Yaxshi |

DevTools'da `color` yonidagi kvadratchani bossangiz, nisbatni va yetarli rangni ko'rsatadi.

## Rang tanlash tartibi

Boshlovchining sahifasi ko'pincha rang **ko'pligidan** tartibsiz ko'rinadi. Amaliy retsept:

1. **Bitta asosiy rang** — tugma va havola uchun. Sahifada u «bosish mumkin» degani bo'lsin.
2. **Kulranglar** — fon, chegara, matn uchun to'rt-besh daraja. Sahifaning to'qson foizi shular.
3. **Holat ranglari** — xato qizil, muvaffaqiyat yashil, ogohlantirish to'q sariq.
4. Sof qora `#000` o'rniga `#0f172a` kabi juda to'q rang ko'zga yumshoqroq.

Ranglarni bir joyda saqlash uchun o'zgaruvchi ishlatiladi, unga 3-bosqichda alohida to'xtalamiz:

```css
:root { --asosiy: #2563eb; }
.tugma { background: var(--asosiy); }
```

Ma'noni faqat rang bilan bermang: «qizil qatorlar — qarzdor» deyish rang ajratmaydigan odamga hech narsa aytmaydi. Yoniga belgi yoki so'z qo'shing.

## color-mix(): brauzer aralashtirsin

```html run height=80
<style>
  .t { background: #2563eb; color: white; padding: 8px 16px; border: 0; }
  .t:hover { background: color-mix(in oklch, #2563eb, black 20%); }
</style>
<button class="t">Ustiga keling</button>
```

«Asosiy rangga 20% qora qo'sh» — to'qroq variantni qo'lda hisoblash shart emas.

## Xulosa

- Hex — nusxalash uchun, HSL va OKLCH — o'zgartirish uchun.
- `/ 60%` faqat rangni, `opacity` butun elementni shaffof qiladi.
- Matn kontrasti kamida 4,5 : 1.
- Bitta asosiy rang, qolgani kulranglar.

--- task
Xabar qutisining ranglarini tuzating:

1. Fon — `hsl(221 83% 53%)`. `:hover` da shu rangning yorug'ligi (`L`) `43%` li varianti.
2. Ichidagi `.parda` foni — **qora, 40%** ko'rinadigan (60% shaffof). Matni butunlay to'q oq qolsin, ya'ni `opacity` ishlatilmasin.
3. `.izoh` matni oq fonda o'qilmayapti: `#64748b` ga almashtiring.
4. `.belgi` chegarasi `2px solid` va rangi doim **o'z matni rangida** bo'lsin (`currentColor`).
--- page
height=230
--- starter
<style>
  .xabar { background: blue; color: white; padding: 16px; }
  .parda { background: black; opacity: 0.4; padding: 8px; }
  .izoh { color: #cbd5e1; }
  .belgi { color: crimson; padding: 2px 8px; border: 2px solid black; }
</style>

<div class="xabar">
  Buyurtma qabul qilindi
  <p class="parda">Kuryer 30 daqiqada yetadi</p>
</div>
<p class="izoh">Savollar bo'lsa, yozing.</p>
<p><span class="belgi">Yangi</span></p>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s));
const px = c => { const x = document.createElement("canvas").getContext("2d", { willReadFrequently: true }); x.fillStyle = c; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
const yaqin = (a, b) => px(a).every((v, i) => Math.abs(v - px(b)[i]) <= 2);
tekshir(yaqin(g(".xabar").backgroundColor, "hsl(221 83% 53%)"), "Fon hsl(221 83% 53%) bo'lsin");
const h = [...document.styleSheets].flatMap(s => [...s.cssRules]).find(r => /\.xabar:hover/.test(r.selectorText || ""));
tekshir(h, ".xabar:hover qoidasini yozing");
tekshir(yaqin(h.style.backgroundColor || "white", "hsl(221 83% 43%)"), ":hover foni hsl(221 83% 43%) bo'lsin");
const p = g(".parda");
teng(p.opacity, "1", ".parda opacity");
tekshir(yaqin(p.backgroundColor, "rgb(0 0 0 / 40%)"), ".parda foni rgb(0 0 0 / 40%) bo'lsin");
teng(p.color, "rgb(255, 255, 255)", ".parda matni rangi");
teng(g(".izoh").color, "rgb(100, 116, 139)", ".izoh rangi (#64748b)");
tekshir(/currentcolor/i.test(kod), ".belgi uchun currentColor yozing");
q(".belgi").style.color = "green";
teng([g(".belgi").borderTopColor, g(".belgi").borderTopWidth, g(".belgi").borderTopStyle], ["rgb(0, 128, 0)", "2px", "solid"], "Matn yashil bo'lganda .belgi chegarasi");
--- solution
<style>
  .xabar { background: hsl(221 83% 53%); color: white; padding: 16px; }
  .xabar:hover { background: hsl(221 83% 43%); }
  .parda { background: rgb(0 0 0 / 40%); padding: 8px; }
  .izoh { color: #64748b; }
  .belgi { color: crimson; padding: 2px 8px; border: 2px solid currentColor; }
</style>

<div class="xabar">
  Buyurtma qabul qilindi
  <p class="parda">Kuryer 30 daqiqada yetadi</p>
</div>
<p class="izoh">Savollar bo'lsa, yozing.</p>
<p><span class="belgi">Yangi</span></p>
--- hints
- :hover qoidasida faqat oxirgi foiz o'zgaradi: 53% o'rniga 43%.
- Shaffof qora: rgb(0 0 0 / 40%).
- border: 2px solid currentColor.
