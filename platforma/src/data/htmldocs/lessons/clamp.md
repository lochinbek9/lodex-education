Sarlavha telefonda 28 piksel, monitorda 56 bo'lsin. Media so'rov bilan u 700 pikselda birdan **sakraydi**. Bir necha nuqta qo'ysangiz, bir necha marta sakraydi. `clamp()` bilan esa o'lcham oyna bilan birga **silliq** o'sadi va chegaradan chiqmaydi.

## min, max, clamp

| Funksiya | Natija |
| --- | --- |
| `min(a, b)` | Kichigi: «b dan **oshmasin**» |
| `max(a, b)` | Kattasi: «b dan **kam bo'lmasin**» |
| `clamp(kam, istalgan, ko'p)` | O'rtadagisi, ikki chegara ichida |

Nomlari chalkashtiradi: `min()` **yuqori** chegara qo'yadi. `width: min(100%, 600px)` — 600 dan oshmaydi.

```html run height=190 en
<style>
  .a { width: min(100%, 600px); background: #bfdbfe; }
  .b { padding: max(12px, 3vw); background: #bbf7d0; }
  h2 { font-size: clamp(1.75rem, 1rem + 3vw, 3.5rem); line-height: 1.1; margin: 12px 0; }
</style>
<div class="a">min(100%, 600px)</div>
<div class="b">max(12px, 3vw)</div>
<h2>Silliq sarlavha</h2>
```

Surgichni sekin torting: sarlavha har piksel bilan o'zgaradi, lekin 28 dan kichik, 56 dan katta bo'lmaydi.

Ichida `calc()` siz hisoblash mumkin: `clamp(1rem, 0.5rem + 2vw, 2rem)`. `+` va `-` atrofida bo'sh joy shart.

## Nega yolg'iz vw emas

`font-size: 4vw` ikki kasalga chalingan:

1. Telefonda 14 piksel, katta monitorda 100. Chegarasi yo'q.
2. **Kattalashtirish ishlamaydi**: brauzerda 200% qilganda ham `vw` o'zgarmaydi, matn o'smaydi. Bu qulaylik talabini buzadi.

Shuning uchun o'rtadagi qiymatga doim `rem` qo'shiladi: `1rem + 3vw`. `rem` qismi foydalanuvchi sozlamasi va kattalashtirish bilan o'sadi.

Yuqori chegara pastki chegaradan **2,5 barobardan** ko'p bo'lmasin: shunda 200% kattalashtirish talabi odatda bajariladi. Baribir brauzerda sinab ko'ring.

## O'rtadagi sonni topish

360 pikselli ekranda 28, 1200 pikselda 56 piksel kerak. Ikki nuqtadan o'tuvchi to'g'ri chiziq:

1. Qiyalik: `(56 − 28) / (1200 − 360) = 0,0333`, ya'ni **3,33vw**.
2. Boshlanishi: `28 − 0,0333 × 360 = 16` piksel, ya'ni **1rem**.
3. Natija: `clamp(1.75rem, 1rem + 3.33vw, 3.5rem)`.

```html run height=130 en
<style>
  h2 { font-size: clamp(1.75rem, 1rem + 3.33vw, 3.5rem); margin: 0; }
</style>
<h2 id="s">Bahor</h2>
<p id="n"></p>
<script>
  const yoz = () => { n.textContent = `Oyna ${innerWidth}px, shrift ${Math.round(parseFloat(getComputedStyle(s).fontSize))}px`; };
  yoz(); addEventListener("resize", yoz);
</script>
```

Bu hisobni har safar qilish shart emas, internetda tayyor kalkulyatorlar bor. Lekin qayerdan kelganini bilsangiz, natijani to'g'rilay olasiz.

## Asosiy matn

Asosiy matnni silliq qilishga ko'pincha hojat yo'q: `1rem` telefonda ham, monitorda ham o'qiladi. Kerak bo'lsa, juda oz: `clamp(1rem, 0.95rem + 0.25vw, 1.125rem)`. Katta farq **sarlavha** va **oraliqlarda** kerak.

## Silliq oraliq

```html run height=330 en
<style>
  * { box-sizing: border-box; }
  body { margin: 0; }
  .bolim { padding: clamp(1.5rem, 6vw, 5rem) clamp(1rem, 4vw, 3rem); background: #ede9fe; }
  .t { display: grid; gap: clamp(0.75rem, 2vw, 2rem); grid-template-columns: repeat(auto-fit, minmax(min(200px, 100%), 1fr)); }
  .t div { background: white; padding: 16px; }
</style>
<section class="bolim">
  <div class="t"><div>Tajriba</div><div>Amaliyot</div></div>
</section>
```

Oraliqda yolg'iz `vw` xavfsiz: matn emas, kattalashtirish talabi unga tegishli emas.

## Bir necha foydali qolip

```css
.idish { width: min(100% - 2rem, 70rem); margin-inline: auto; }
.oyna { max-height: min(80dvh, 600px); }
.maydon { font-size: max(16px, 1rem); }
.rasm { height: clamp(200px, 40vw, 420px); object-fit: cover; }
```

Birinchisi — idish uchun bitta qatorda uch narsa: 70rem dan oshmaydi, torida ikki yonida 1rem qoladi, o'rtada turadi. `min()` ichida `100% - 2rem` ni `calc` siz yozsa bo'ladi.

Uchinchisi — iPhone 16 pikseldan kichik maydonga kirganda sahifani kattalashtirib yubormasligi uchun.

## Xatolar

- **Teskari tartib:** `clamp(3rem, 5vw, 1rem)`. Pastki chegara ustun, natija doim 3rem.
- **Birliksiz nol:** `clamp(0, 5vw, 2rem)` xato, `0px` yozing. `calc`, `min`, `max` ichida ham shunday.
- **Haddan tashqari ko'p `clamp()`**: har xossaga alohida formula yozilsa, tartib yo'qoladi. Uch-to'rt silliq o'lchamni o'zgaruvchiga olib, hamma joyda shularni ishlating.

## Xulosa

- `min()` — oshmasin, `max()` — kamaymasin, `clamp()` — ikkalasi.
- Shriftda o'rtadagi qiymat `rem + vw`, hech qachon yolg'iz `vw`.
- Chegaralar `rem` da, yuqorisi pastkisidan 2,5 barobargacha.
- `width: min(100% - 2rem, 70rem)` — tayyor idish.

--- task
Media so'rovsiz silliq o'lchamlar yozing, HTML o'zgarmasin:

1. `h2`: kamida `1.5rem`, ko'pi bilan `3rem`, o'rtada `1rem + 2.5vw`.
2. `.idish` eni: `40rem` dan oshmasin, tor oynada ikki yonida jami `2rem` bo'sh joy qolsin, o'rtada tursin. `min()` ishlating.
3. `.bolim` ichki oralig'i: kamida `16px`, ko'pi bilan `64px`, o'rtada `5vw`.
4. `input` shrifti hech qachon `16px` dan kichik bo'lmasin: `max()` bilan, ikkinchi qiymati `0.9rem`.
--- page
height=300 en
--- starter
<style>
  * { box-sizing: border-box; }
  body { margin: 0; }
  h2 { font-size: 6vw; }
  .idish { width: 640px; background: #e0f2fe; }
  .bolim { padding: 64px; }
  input { font-size: 0.8rem; }
</style>

<div class="idish">
  <section class="bolim">
    <h2>Kursga yozilish</h2>
    <input aria-label="Telefon raqami" placeholder="90 123 45 67">
  </section>
</div>
--- checks
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, ""), q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; };
["h2", ".idish", ".bolim", "input"].forEach(q);
tekshir(!/@media/.test(css), "@media ishlatmang");
const olib = (sel, prop, fn) => { const m = css.match(new RegExp(`(?:^|[}\\s])${sel.replace(".", "\\.")}\\s*\\{[^}]*?(?:^|[;{\\s])${prop}\\s*:\\s*${fn}\\(([^;}]*)\\)\\s*[;}]`)); return m && m[1].split(",").map(x => x.trim().replace(/\s+/g, " ").replace(/^calc\((.*)\)$/, "$1")); };
teng(olib("h2", "font-size", "clamp"), ["1.5rem", "1rem + 2.5vw", "3rem"], "h2 font-size: clamp() qiymatlari");
teng(olib(".bolim", "padding", "clamp"), ["16px", "5vw", "64px"], ".bolim padding: clamp() qiymatlari");
const m = olib(".idish", "width", "min");
tekshir(m, ".idish width uchun min() ishlating");
await oyna({ en: 400 });
const r = () => q(".idish").getBoundingClientRect();
teng([Math.round(r().width), Math.round(r().left)], [368, 16], "400px oynada .idish eni va chap tomondagi joy");
await oyna({ en: 1000 });
teng([Math.round(r().width), Math.round(r().left)], [640, 180], "1000px oynada .idish eni va chap tomondagi joy");
await oyna();
teng((olib("input", "font-size", "max") || []).sort(), ["0.9rem", "16px"], "input font-size: max() qiymatlari");
teng(getComputedStyle(q("input")).fontSize, "16px", "input shrifti");
--- solution
<style>
  * { box-sizing: border-box; }
  body { margin: 0; }
  h2 { font-size: clamp(1.5rem, 1rem + 2.5vw, 3rem); }
  .idish { width: min(100% - 2rem, 40rem); margin-inline: auto; background: #e0f2fe; }
  .bolim { padding: clamp(16px, 5vw, 64px); }
  input { font-size: max(16px, 0.9rem); }
</style>

<div class="idish">
  <section class="bolim">
    <h2>Kursga yozilish</h2>
    <input aria-label="Telefon raqami" placeholder="90 123 45 67">
  </section>
</div>
--- hints
- clamp(eng kam, o'rtadagi, eng ko'p).
- Oshmasin degani — min(): min(100% - 2rem, 40rem).
- Kamaymasin degani — max(): max(16px, 0.9rem).
