Galereyada bitta rasm ikki katak egallasin, sarlavha butun kenglikka cho'zilsin, yorliq rasmning ustiga tushsin. Element o'zi tushgan katakda qolishi shart emas: uni istalgan joyga qo'yish va bir necha katakka yoyish mumkin.

## Chiziqlar

To'rda kataklar emas, **chiziqlar** raqamlanadi. Uch ustunda to'rt chiziq bor:

```html run height=180
<style>
  .t { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .t div { background: #bfdbfe; padding: 14px; }
  .t .keng { grid-column: 1 / 3; background: #fbbf24; }
</style>
<div class="t">
  <div class="keng">1-chiziqdan 3-chiziqqacha</div>
  <div>B</div><div>C</div><div>D</div><div>E</div>
</div>
```

`grid-column: 1 / 3` — birinchi chiziqdan uchinchisigacha, ya'ni **ikki** ustun. Eng ko'p uchraydigan xato: 3 ni ustun raqami deb o'ylash.

| Yozuv | Ma'nosi |
| --- | --- |
| `grid-column: 2 / 4` | 2-chiziqdan 4-chiziqqacha |
| `grid-column: 1 / -1` | Boshidan **oxirigacha**, ustun soni nechta bo'lsa ham |
| `grid-column: span 2` | Qayerda bo'lsa, o'sha yerdan ikki ustun |
| `grid-column: 2 / span 2` | 2-chiziqdan boshlab ikki ustun |
| `grid-row: 1 / 3` | Xuddi shu, qatorlar uchun |

Manfiy raqam oxiridan sanaydi, `-1` — oxirgi chiziq. Diqqat: u faqat **siz yozgan** ustun va qatorlarni biladi. Qatorlar o'zi paydo bo'lgan bo'lsa, `grid-row: 1 / -1` butun balandlikni bermaydi.

## Yoyilgan sarlavha

```html run height=190
<style>
  .t { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
  .t h3 { grid-column: 1 / -1; margin: 0; border-bottom: 2px solid #2563eb; }
  .t p { margin: 0; background: #e0f2fe; padding: 10px; }
</style>
<div class="t">
  <h3>Nonlar</h3><p>Patir</p><p>Kulcha</p><p>Lochira</p>
  <h3>Shirinliklar</h3><p>Holva</p><p>Navvot</p>
</div>
```

## O'zi joylashish

Joyi aytilmagan elementlar bo'sh kataklarni **tartib bilan** to'ldiradi. Keng element qatorga sig'masa, keyingisiga o'tadi va orqada **teshik** qoladi:

```html run height=330
<style>
  .t { display: grid; grid-template-columns: repeat(3, 1fr); grid-auto-rows: 40px; gap: 6px; margin-bottom: 16px; }
  .t div { background: #ddd6fe; padding: 6px; }
  .t .k { grid-column: span 2; background: #a78bfa; }
  .zich { grid-auto-flow: dense; }
</style>
<div class="t"><div>1</div><div>2</div><div class="k">3</div><div>4</div><div>5</div></div>
<div class="t zich"><div>1</div><div>2</div><div class="k">3</div><div>4</div><div>5</div></div>
```

`grid-auto-flow: dense` teshikni keyingi mos element bilan to'ldiradi. Lekin endi 4 raqami 3 dan **oldin** ko'rinadi: tartibi ahamiyatsiz galereya uchun yaxshi, yangiliklar ro'yxati uchun yomon.

`grid-auto-flow: column` esa ustunlar bo'ylab to'ldiradi: gorizontal suriladigan ro'yxatlarda ishlatiladi.

## Ustma-ust qo'yish

Bir necha element **bir katakka** qo'yilsa, ular ustma-ust tushadi. `position: absolute` kerak emas:

```html run height=230
<style>
  .banner { display: grid; max-width: 360px; }
  .banner > * { grid-area: 1 / 1; }
  .banner img { width: 100%; height: auto; display: block; }
  .banner p { align-self: end; margin: 0; padding: 12px; color: white; background: rgb(15 23 42 / 65%); }
</style>
<div class="banner">
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <p>Chimyon: shanba, soat yettida</p>
</div>
```

`absolute` dan afzalligi: matn **oqimda** qoladi. U rasmdan uzunroq bo'lsa, katak o'sadi va hech narsa toshmaydi. `z-index` ham `position` siz ishlaydi.

## Notekis galereya

```html run height=310
<style>
  .g { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 80px; gap: 8px; }
  .g img { width: 100%; height: 100%; object-fit: cover; border-radius: 8px; }
  .katta { grid-column: span 2; grid-row: span 2; }
  .baland { grid-row: span 2; }
</style>
<div class="g">
  <img class="katta" src="/darslik/tog.jpg" alt="Tog', kunduzi" width="800" height="450">
  <img class="baland" src="/darslik/tog-tik.jpg" alt="Tog', tik surat" width="400" height="500">
  <img src="/darslik/tog-tun.jpg" alt="Tog', kechasi" width="800" height="450">
  <img src="/darslik/tog.jpg" alt="Tog', kunduzi" width="800" height="450">
</div>
```

Rasm katakni to'ldirishi uchun uchtasi birga: `width: 100%`, `height: 100%`, `object-fit: cover`. Rasmni o'rab turuvchi `<a>` yoki `<figure>` bo'lsa, unga ham `min-height: 0` kerak bo'lishi mumkin: aks holda rasmning asl bo'yi qatorni cho'zib yuboradi.

## Sahifadan chiqib turuvchi blok

Maqola matni o'rtada tor ustunda, ayrim rasmlar esa butun ekran eniga. Grid buni bir qoida bilan qiladi:

```css
.maqola { display: grid; grid-template-columns: 1fr min(65ch, 100%) 1fr; }
.maqola > * { grid-column: 2; }
.maqola > .keng { grid-column: 1 / -1; }
```

Hamma narsa o'rta ustunda, `.keng` birinchi chiziqdan oxirgisigacha.

## Tartib haqida ogohlantirish

`grid-row` va `grid-column` bilan elementni istalgan joyga olib borish mumkin, HTML tartibi esa o'zgarmaydi. `Tab` va ekran o'quvchi **HTML** bo'yicha yuradi. Joylashtirishdan keyin sahifani `Tab` bilan bir marta aylanib chiqing: fokus ko'zga mantiqli yurishi kerak.

## Xulosa

- Raqamlar — chiziqlar: `1 / 3` ikki ustun, `1 / -1` butun en.
- `span 2` — joyi muhim bo'lmaganda.
- `grid-area: 1 / 1` hammasini ustma-ust qo'yadi, `absolute` siz.
- `dense` teshikni yopadi, lekin tartibni buzadi.

--- task
To'rt ustunli sahifani joylashtiring, HTML va ustunlar soni o'zgarmasin:

1. `h2` **butun** enni egallasin: ustunlar soni o'zgarsa ham ishlaydigan yozuvda.
2. `.bosh` ikki ustun va ikki qatorni egallasin.
3. `.oxirgi` doim **oxirgi** ustunda tursin (manfiy raqam bilan).
4. `.rasm` ichida `img` va `p` ustma-ust tushsin, yozuv pastda. `position` ishlatmang.
--- page
height=430
--- starter
<style>
  .t { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(50px, auto); gap: 8px; }
  .t > * { background: #dbeafe; margin: 0; }
  .rasm { width: 200px; margin-top: 12px; }
  .rasm img { display: block; width: 100%; height: auto; }
  .rasm p { margin: 0; background: rgb(255 255 255 / 80%); }
</style>

<section class="t">
  <h2>Yangiliklar</h2>
  <article class="bosh">Bosh yangilik</article>
  <article>Ikkinchi</article>
  <article>Uchinchi</article>
  <article class="oxirgi">Reklama</article>
</section>
<div class="rasm">
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <p>Tog'da qor</p>
</div>
--- checks
await kut(200);
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, r = s => q(s).getBoundingClientRect(), t = q(".t");
teng(getComputedStyle(t).gridTemplateColumns.split(" ").length, 4, "Ustunlar soni");
const T = r(".t"), u = (T.width - 24) / 4;
teng([Math.round(r("h2").left - T.left), Math.round(T.right - r("h2").right)], [0, 0], "h2 butun enda");
teng([Math.round((r(".bosh").width - 8) / u), Math.round((r(".bosh").height - 8) / 50)], [2, 2], ".bosh nechta ustun va qatorda");
teng(Math.round(T.right - r(".oxirgi").right), 0, ".oxirgi o'ng chetda");
teng(Math.round(r(".oxirgi").width / u), 1, ".oxirgi nechta ustunda");
t.style.gridTemplateColumns = "repeat(6, 1fr)";
teng([Math.round(T.right - r("h2").right), Math.round(T.right - r(".oxirgi").right)], [0, 0], "Olti ustunda h2 va .oxirgi o'ng chetgacha (-1 ishlating)");
t.style.gridTemplateColumns = "";
const i = r(".rasm img"), p = r(".rasm p"), R = r(".rasm");
tekshir(i.height > 80, "Rasm ko'rinib tursin");
teng([Math.round(R.height - i.height), Math.round(i.bottom - p.bottom)], [0, 0], "Yozuv rasm ustida va pastida");
tekshir(p.height < 60, "Yozuv faqat pastda tursin, butun rasmni yopmasin: align-self: end");
tekshir(!["absolute", "relative"].includes(getComputedStyle(q(".rasm p")).position), "position ishlatmang");
--- solution
<style>
  .t { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: minmax(50px, auto); gap: 8px; }
  .t > * { background: #dbeafe; margin: 0; }
  .t h2 { grid-column: 1 / -1; }
  .bosh { grid-column: span 2; grid-row: span 2; }
  .oxirgi { grid-column: -2 / -1; }
  .rasm { display: grid; width: 200px; margin-top: 12px; }
  .rasm > * { grid-area: 1 / 1; }
  .rasm img { display: block; width: 100%; height: auto; }
  .rasm p { align-self: end; margin: 0; background: rgb(255 255 255 / 80%); }
</style>

<section class="t">
  <h2>Yangiliklar</h2>
  <article class="bosh">Bosh yangilik</article>
  <article>Ikkinchi</article>
  <article>Uchinchi</article>
  <article class="oxirgi">Reklama</article>
</section>
<div class="rasm">
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <p>Tog'da qor</p>
</div>
--- hints
- Boshidan oxirigacha: 1 / -1.
- Oxirgi ustun — oxiridan ikkinchi va birinchi chiziq orasi: -2 / -1.
- Ustma-ust: .rasm ga display: grid, ikkala bolaga grid-area: 1 / 1.
