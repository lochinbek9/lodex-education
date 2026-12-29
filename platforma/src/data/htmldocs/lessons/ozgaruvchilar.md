Asosiy rang uslub faylida qirq joyda yozilgan. Dizayner uni o'zgartirdi. Qirq joyni qidirib almashtirasizmi yoki **bitta** qatorni? CSS o'zgaruvchilari (rasmiy nomi — *custom properties*) shu uchun, lekin imkoniyati bundan ancha keng.

## Yaratish va ishlatish

```html run height=130
<style>
  :root {
    --asosiy: #2563eb;
    --oraliq: 12px;
  }
  .t { background: var(--asosiy); color: white; padding: var(--oraliq) calc(var(--oraliq) * 2); border: 0; border-radius: 8px; }
  a { color: var(--asosiy); }
</style>
<p><button class="t">Saqlash</button></p>
<p><a href="/qoidalar">Qoidalar</a></p>
```

- Nom **ikki chiziqcha** bilan boshlanadi. Katta-kichik harf farqlanadi: `--Rang` va `--rang` — ikki xil.
- `:root` — `<html>`. Shu yerda yozilgani hamma joyda ko'rinadi.
- Qiymatni `var()` beradi.

`:root` dagi ranglarni almashtirib ko'ring: tugma ham, havola ham o'zgaradi.

## U oddiy xossa kabi yashaydi

Sass kabi vositalardagi o'zgaruvchi fayl yig'ilayotganda yo'qoladi. CSS o'zgaruvchisi esa **brauzerda tirik**: meros bo'ladi, kaskadga bo'ysunadi, `:hover` va `@media` ichida o'zgaradi.

```html run height=170
<style>
  .karta { --rang: #2563eb; border-left: 5px solid var(--rang); padding: 8px 14px; margin-bottom: 8px; }
  .karta b { color: var(--rang); }
  .xato { --rang: #dc2626; }
  .yaxshi { --rang: #15803d; }
</style>
<div class="karta"><b>Ma'lumot:</b> dars ertaga</div>
<div class="karta xato"><b>Xato:</b> to'lov o'tmadi</div>
<div class="karta yaxshi"><b>Tayyor:</b> saqlandi</div>
```

`.xato` chegarani ham, matnni ham alohida qayta yozmadi, faqat **bitta qiymatni** almashtirdi. Element ko'rinishini shunday «sozlanadigan» qilish — o'zgaruvchilarning eng kuchli qo'llanishi.

Media so'rovda ham shu usul qisqa:

```css
:root { --chet: 16px; }
@media (min-width: 900px) { :root { --chet: 40px; } }
.bosh, .asosiy, .past { padding-inline: var(--chet); }
```

## Zaxira qiymat

`var(--rang, crimson)` — o'zgaruvchi **yozilmagan** bo'lsa, `crimson`. Zaxira ichida yana `var()` bo'lishi mumkin: `var(--a, var(--b, black))`.

Zaxira **noto'g'ri** qiymatdan saqlamaydi. Bu yerda nozik tuzoq bor:

```html run height=110
<style>
  p { color: blue; }
  .x { --rang: 20px; color: red; color: var(--rang, green); }
</style>
<p class="x">Qizil ham, ko'k ham, yashil ham emas</p>
<script>
  console.log(getComputedStyle(document.querySelector(".x")).color); // rgb(15, 23, 42)
</script>
```

Brauzer uslubni o'qiyotganda o'zgaruvchi ichida nima borligini bilmaydi, qatorni to'g'ri deb qabul qiladi va oldingi `red` ni tashlaydi. Hisoblash paytida `20px` rang emasligi ma'lum bo'ladi, lekin orqaga qaytish yo'q: xossa meros yoki boshlang'ich qiymatni oladi.

## Qayerda ishlamaydi

- `@media (min-width: var(--n))` — shart ichida yo'q.
- Xossa **nomi** yoki selektor o'rnida yo'q: `var(--tomon): 10px` bo'lmaydi.
- Birlikni yopishtirib bo'lmaydi: `--n: 20` bo'lsa, `var(--n)px` xato. To'g'risi: `calc(var(--n) * 1px)`.
- `url(var(--rasm))` ishlamaydi, butun `url(...)` ni o'zgaruvchiga soling.

## Qayerda hisoblanadi

```css
:root { --katta: 10px; --ikki: calc(var(--katta) * 2); }
.quti { --katta: 50px; padding: var(--ikki); }
```

`padding` — 100 emas, **20 piksel**. `--ikki` `:root` da hisoblanib, tayyor `calc(10px * 2)` bo'lib meros o'tdi. Hosila qiymat element ichida qayta hisoblanishi kerak bo'lsa, `--ikki` ni ham shu elementda yozing.

## Dizayn tokenlari

Katta loyihada o'zgaruvchilar ikki qavatli bo'ladi:

```css
:root {
  /* 1. Palitra: qanday ranglar bor */
  --kok-600: #2563eb;
  --kul-100: #f1f5f9;
  --kul-900: #0f172a;

  /* 2. Vazifa: qayerda ishlatiladi */
  --fon: var(--kul-100);
  --matn: var(--kul-900);
  --urgu: var(--kok-600);

  --oraliq-1: 0.5rem;
  --oraliq-2: 1rem;
  --oraliq-3: 2rem;
}
```

Elementlar faqat **ikkinchi** qavatni ishlatadi: `var(--fon)`, `var(--kul-100)` emas. Shunda [tungi rejim](/html-css/tungi-rejim) uchun faqat ikkinchi qavat almashtiriladi, elementlarning birortasiga tegilmaydi.

## JavaScript bilan

```html run height=120
<style>
  .chiziq { height: 14px; border-radius: 99px; background: linear-gradient(90deg, #16a34a var(--foiz, 0%), #e2e8f0 0); }
</style>
<div class="chiziq" id="c"></div>
<p><label>Bajarildi: <input type="range" id="s" min="0" max="100" value="30"></label></p>
<script>
  const yangila = () => c.style.setProperty("--foiz", `${s.value}%`);
  s.addEventListener("input", yangila);
  yangila();
</script>
```

JavaScript faqat **sonni** beradi, ko'rinish CSS'da qoladi. O'qish: `getComputedStyle(c).getPropertyValue("--foiz")`.

## @property

O'zgaruvchining turini e'lon qilish mumkin. Shunda noto'g'ri qiymat rad etiladi va **animatsiya** ishlaydi: oddiy o'zgaruvchi brauzer uchun shunchaki matn, uni oraliq qiymatlarga bo'lib bo'lmaydi.

```css
@property --burchak {
  syntax: "<angle>";
  inherits: false;
  initial-value: 0deg;
}
```

## Xulosa

- `--nom` yaratadi, `var(--nom, zaxira)` ishlatadi.
- Meros bo'ladi va istalgan joyda qayta belgilanadi.
- Palitra va vazifa — ikki qavat, elementlar vazifa nomini ishlatadi.
- `@media` shartida ishlamaydi, birlik `calc()` bilan qo'shiladi.

--- task
Takrorlarni o'zgaruvchiga oling, HTML o'zgarmasin:

1. `:root` da `--urgu: #7c3aed` va `--oraliq: 16px`. `#7c3aed` va `16px` faylda faqat **bir martadan** yozilsin.
2. `.tugma` foni, `h3` rangi va `.karta` chegarasi `--urgu` dan foydalansin.
3. `.karta` ichki oralig'i `--oraliq`, `.tugma` niki uning **yarmi** (`calc`).
4. `.ogohlik` da faqat `--urgu` ni `#c2410c` ga almashtiring: ichidagi hamma narsa o'zi o'zgarsin.
--- page
height=350
--- starter
<style>
  .karta { border: 2px solid #7c3aed; padding: 16px; margin-bottom: 12px; }
  .karta h3 { color: #7c3aed; margin: 0 0 8px; }
  .tugma { background: #7c3aed; color: white; border: 0; padding: 8px; }

  .ogohlik { border-color: #c2410c; }
  .ogohlik h3 { color: #c2410c; }
</style>

<div class="karta"><h3>Yangi dars</h3><button class="tugma">Ochish</button></div>
<div class="karta ogohlik"><h3>Muddat tugayapti</h3><button class="tugma">Uzaytirish</button></div>
--- checks
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, ""), k = [...document.querySelectorAll(".karta")], g = e => getComputedStyle(e);
tekshir(k.length === 2 && k.every(e => e.querySelector("h3") && e.querySelector(".tugma")), "HTML o'zgarmasin");
const root = g(document.documentElement);
teng([root.getPropertyValue("--urgu").trim(), root.getPropertyValue("--oraliq").trim()], ["#7c3aed", "16px"], ":root dagi --urgu va --oraliq");
teng([(css.match(/#7c3aed/gi) || []).length, (css.match(/\b16px/g) || []).length], [1, 1], "#7c3aed va 16px necha marta yozilgan");
const rang = e => [g(e).borderTopColor, g(e.querySelector("h3")).color, g(e.querySelector(".tugma")).backgroundColor];
const b = "rgb(124, 58, 237)", o = "rgb(194, 65, 12)";
teng(rang(k[0]), [b, b, b], "Birinchi karta: chegara, h3, tugma foni");
teng(rang(k[1]), [o, o, o], ".ogohlik: chegara, h3, tugma foni");
tekshir((css.match(/\.ogohlik/g) || []).length === 1 && (css.match(/#c2410c/gi) || []).length === 1, ".ogohlik uchun bitta qoida va bitta qiymat yetadi: --urgu");
teng([g(k[0]).paddingTop, g(k[0].querySelector(".tugma")).paddingTop], ["16px", "8px"], ".karta va .tugma padding");
document.documentElement.style.setProperty("--oraliq", "40px");
const yangi = [g(k[0]).paddingTop, g(k[0].querySelector(".tugma")).paddingTop];
document.documentElement.style.removeProperty("--oraliq");
teng(yangi, ["40px", "20px"], "--oraliq 40px bo'lganda .karta va .tugma padding");
--- solution
<style>
  :root { --urgu: #7c3aed; --oraliq: 16px; }
  .karta { border: 2px solid var(--urgu); padding: var(--oraliq); margin-bottom: 12px; }
  .karta h3 { color: var(--urgu); margin: 0 0 8px; }
  .tugma { background: var(--urgu); color: white; border: 0; padding: calc(var(--oraliq) / 2); }

  .ogohlik { --urgu: #c2410c; }
</style>

<div class="karta"><h3>Yangi dars</h3><button class="tugma">Ochish</button></div>
<div class="karta ogohlik"><h3>Muddat tugayapti</h3><button class="tugma">Uzaytirish</button></div>
--- hints
- Yarmi: calc(var(--oraliq) / 2).
- .ogohlik ichida xossa emas, --urgu ning o'zi qayta yoziladi.
- .ogohlik h3 qoidasi endi kerak emas.
