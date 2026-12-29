Flex bitta qator haqida o'ylaydi, **grid** — qator va ustun haqida birga. Avval to'rni chizasiz, keyin narsalarni uning kataklariga qo'yasiz. Fotogalereya, jadvalsimon forma, sahifa skeleti: qator **ham**, ustun **ham** tekis turishi kerak bo'lgan hamma joy grid uchun.

## Birinchi to'r

```html run height=170
<style>
  .t { display: grid; grid-template-columns: 100px 1fr 1fr; gap: 10px; background: #e2e8f0; padding: 10px; }
  .t div { background: #93c5fd; padding: 12px; }
</style>
<div class="t">
  <div>1</div><div>2</div><div>3</div>
  <div>4</div><div>5</div><div>6</div>
</div>
```

- `grid-template-columns` — ustunlar ro'yxati: birinchisi 100 piksel, qolgan ikkitasi teng.
- Bolalar kataklarni **o'zi** to'ldiradi: chapdan o'ngga, keyin pastga.
- Qator yozmadik, ular kerak bo'lgancha paydo bo'ldi.

Flex'dan asosiy farqi: o'lchamni bola emas, **ota** belgilaydi.

## fr — ortgan joy ulushi

`fr` (*fraction*) — qat'iy ustunlar va `gap` ayrilgandan **keyin** qolgan joyning ulushi:

```html run height=150
<style>
  .t { display: grid; gap: 10px; margin-bottom: 10px; }
  .a { grid-template-columns: 1fr 2fr; }
  .b { grid-template-columns: 50% 50%; }
  .t div { background: #fde68a; padding: 10px; }
</style>
<div class="t a"><div>1fr</div><div>2fr</div></div>
<div class="t b"><div>50%</div><div>50%, va gap: chetga chiqib ketdi</div></div>
```

Foiz `gap` ni bilmaydi, `fr` biladi. Shuning uchun grid'da ustun uchun foiz deyarli ishlatilmaydi.

## Ustun o'lchamlari

| Qiymat | Ma'nosi |
| --- | --- |
| `200px`, `12rem` | Qat'iy |
| `1fr` | Ortgan joydan ulush |
| `auto` | Mazmunicha, joy ortsa cho'ziladi |
| `max-content` | Satrga bo'linmagan eni |
| `min-content` | Eng uzun so'z eni |
| `minmax(150px, 1fr)` | Kamida 150, ko'pi bilan ulush |
| `fit-content(300px)` | Mazmunicha, 300 dan oshmaydi |

Forma uchun ajoyib qolip — yozuvlar mazmunicha, maydonlar qolganini oladi:

```html run height=170
<style>
  form { display: grid; grid-template-columns: max-content 1fr; gap: 10px 16px; align-items: center; }
  input, button { font: inherit; padding: 6px 10px; min-width: 0; }
  button { grid-column: 2; justify-self: start; }
</style>
<form>
  <label for="i">Ism</label><input id="i" name="ism">
  <label for="p">Elektron pochta</label><input id="p" name="pochta" type="email">
  <button>Yuborish</button>
</form>
```

Eng uzun yozuv ustun enini belgiladi, hamma maydon bir chiziqdan boshlandi. Flex'da har qator alohida bo'lgani uchun bunday chiqmaydi.

## repeat()

```css
.t { grid-template-columns: repeat(4, 1fr); }
.t { grid-template-columns: 200px repeat(3, minmax(0, 1fr)); }
```

## 1fr tor bo'lmay qolsa

Flex'dagi `min-width: auto` tuzog'i bu yerda ham bor. `1fr` aslida `minmax(auto, 1fr)`: ustun **mazmunidan tor bo'lmaydi**. Uzun havola yoki keng rasm hamma ustunni buzadi:

```html run bad height=150
<style>
  .t { display: grid; gap: 8px; width: 320px; margin-bottom: 10px; }
  .t div { background: #fecaca; padding: 8px; overflow: hidden; text-overflow: ellipsis; }
  .t span { white-space: nowrap; }
  .oddiy { grid-template-columns: 1fr 1fr; }
  .togri { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .oddiy div { overflow: visible; }
</style>
<div class="t oddiy"><div>A</div><div><span>juda-uzun-bo'linmas-fayl-nomi-2027.pdf</span></div></div>
<div class="t togri"><div>A</div><div><span>juda-uzun-bo'linmas-fayl-nomi-2027.pdf</span></div></div>
```

Ustunlar **aniq** teng bo'lishi kerak bo'lsa: `repeat(2, minmax(0, 1fr))`.

## Qatorlar

`grid-template-rows` kamroq kerak: qator balandligi odatda mazmundan keladi. O'zi paydo bo'ladigan qatorlar o'lchamini `grid-auto-rows` beradi:

```css
.galereya { grid-auto-rows: minmax(120px, auto); }
```

«Kamida 120, mazmun ko'p bo'lsa o'ssin.»

Yopishqoq footer ham bir qatorda yechiladi:

```css
body { display: grid; grid-template-rows: auto 1fr auto; min-height: 100dvh; }
```

## Kataklar ichida tekislash

| Xossa | Nimani | Yo'nalish |
| --- | --- | --- |
| `justify-items`, `justify-self` | Element o'z katagida | Gorizontal |
| `align-items`, `align-self` | Element o'z katagida | Vertikal |
| `justify-content`, `align-content` | Butun to'r idishda | Mos ravishda |
| `place-items`, `place-self`, `place-content` | Ikkalasi birga | |

Sukut bo'yicha element katagini to'ldiradi (`stretch`). `display: grid; place-items: center` — bitta elementni ikkala yo'nalishda o'rtaga qo'yishning eng qisqa usuli.

Flex'dan farqi: grid'da `justify-self` ishlaydi, chunki har elementning **o'z** katagi bor.

## DevTools

Elements'dagi **grid** yorlig'i chiziqlarni, ularning raqamini va `fr` hisobini sahifa ustida chizib beradi. Grid o'rganayotganda uni doim yoqib qo'ying: ko'rinmas to'r ko'rinadigan bo'ladi.

## Xulosa

- To'rni ota chizadi, bolalar kataklarni o'zi to'ldiradi.
- `fr` — `gap` dan keyin qolgan joy ulushi, foizdan afzal.
- Aniq teng ustun: `minmax(0, 1fr)`.
- Forma uchun `max-content 1fr`, qatorlar uchun `grid-auto-rows`.

--- task
Uch joyni grid bilan tering, HTML o'zgarmasin:

1. `.galereya`: **aniq teng** uch ustun, orasi `10px`. Uzun nomli fayl ustunlarni buzmasin.
2. `.galereya` qatorlari kamida `60px`, mazmun ko'p bo'lsa o'ssin.
3. `form`: birinchi ustun eng uzun yozuv enicha, ikkinchisi qolgan joy. Orasi `12px`.
4. `.belgi` ning ichidagi son ikkala yo'nalishda **o'rtada**.
--- page
height=370
--- starter
<style>
  .galereya div { background: #bfdbfe; overflow: hidden; }
  form { margin: 14px 0; }
  .belgi { width: 80px; height: 80px; background: #fde68a; }
</style>

<div class="galereya">
  <div>Tog'</div>
  <div>hisobot-2027-yanvar-yakuniy-nusxa-tasdiqlangan-imzolangan.pdf</div>
  <div>Dengiz</div>
  <div>Shahar</div>
</div>
<form>
  <label for="a">Shahar</label><input id="a" name="shahar">
  <label for="b">Yetkazib berish manzili</label><input id="b" name="manzil">
</form>
<div class="belgi"><span>7</span></div>
--- checks
const q = (s, n = 1) => { const e = [...document.querySelectorAll(s)]; tekshir(e.length === n, `HTML o'zgarmasin: ${s}`); return n === 1 ? e[0] : e; }, r = e => e.getBoundingClientRect(), g = e => getComputedStyle(e);
await oyna({ en: 480 });
const d = q(".galereya div", 4), f = q("form"), y = q("form label", 2), m = q("form input", 2);
teng(g(q(".galereya")).display, "grid", ".galereya display");
const w = d.slice(0, 3).map(e => r(e).width);
teng(d.slice(0, 3).map(e => Math.round(r(e).top - r(d[0]).top)), [0, 0, 0], "Birinchi uchtasi bir qatorda");
tekshir(Math.max(...w) - Math.min(...w) <= 1, `Ustunlar teng emas: ${w.map(Math.round).join(", ")}. minmax(0, 1fr) kerak`);
teng([Math.round(r(d[1]).left - r(d[0]).right), Math.round(r(d[3]).top - r(d[0]).bottom)], [10, 10], ".galereya gap (ustun, qator)");
teng(Math.round(r(d[3]).height), 60, "Qisqa mazmunli qator balandligi");
d[3].style.whiteSpace = "pre"; const eski = d[3].textContent; d[3].textContent = "1\n2\n3\n4\n5";
const h = r(d[3]).height; d[3].textContent = eski; d[3].style.whiteSpace = "";
tekshir(h > 100, "Mazmun ko'paysa, qator o'ssin: minmax(60px, auto)");
teng(g(f).display, "grid", "form display");
teng(Math.round(r(m[0]).left - r(m[1]).left), 0, "Maydonlar bir chiziqdan boshlansin");
teng(Math.round(r(m[1]).left - r(y[1]).left - r(y[1]).width), 12, "Eng uzun yozuv va maydon orasi");
tekshir(r(y[1]).height < 45, "Uzun yozuv satrga bo'linmasin: max-content");
teng(Math.round(r(f).right - r(m[0]).right), 0, "Maydon qolgan joyni to'ldirishi");
const b = r(q(".belgi")), s = r(q(".belgi span"));
teng([Math.abs(b.left + b.right - s.left - s.right) <= 2, Math.abs(b.top + b.bottom - s.top - s.bottom) <= 2], [true, true], "Son gorizontal va vertikal o'rtada");
tekshir(s.width < 60, "Son katakka cho'zilmasin: place-items: center");
await oyna();
--- solution
<style>
  .galereya { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); grid-auto-rows: minmax(60px, auto); gap: 10px; }
  .galereya div { background: #bfdbfe; overflow: hidden; }
  form { display: grid; grid-template-columns: max-content 1fr; gap: 12px; margin: 14px 0; }
  .belgi { display: grid; place-items: center; width: 80px; height: 80px; background: #fde68a; }
</style>

<div class="galereya">
  <div>Tog'</div>
  <div>hisobot-2027-yanvar-yakuniy-nusxa-tasdiqlangan-imzolangan.pdf</div>
  <div>Dengiz</div>
  <div>Shahar</div>
</div>
<form>
  <label for="a">Shahar</label><input id="a" name="shahar">
  <label for="b">Yetkazib berish manzili</label><input id="b" name="manzil">
</form>
<div class="belgi"><span>7</span></div>
--- hints
- Aniq teng: repeat(3, minmax(0, 1fr)).
- O'zi paydo bo'ladigan qatorlar: grid-auto-rows: minmax(60px, auto).
- Yozuv ustuni: max-content, maydon ustuni: 1fr.
