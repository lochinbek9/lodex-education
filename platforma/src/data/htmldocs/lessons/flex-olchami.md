Qidiruv maydoni qolgan joyni egallasin, tugma esa o'z enida qolsin. Uch ustun teng bo'lsin. Yon panel siqilmasin. Bularning hammasi — bitta `flex` xossasi, uchta son. Ko'pchilik uni taxminan yozadi, aslida orqasida oddiy hisob bor.

## Uch xossa

| Xossa | Savoli | Sukut bo'yicha |
| --- | --- | --- |
| `flex-basis` | Boshlang'ich o'lchami qancha? | `auto`: `width` yoki mazmuni |
| `flex-grow` | Joy **ortsa**, undan qancha ulush oladi? | `0`: o'smaydi |
| `flex-shrink` | Joy **yetmasa**, qancha torayadi? | `1`: torayadi |

Brauzer avval hammaning `basis` ini qo'shib chiqadi. Joy ortsa — `grow`, yetmasa — `shrink` ishga tushadi. Ikkalasi hech qachon birga ishlamaydi.

## flex-grow: ortgan joyni bo'lish

```html run height=110
<style>
  .q { display: flex; gap: 8px; }
  .q input { flex-grow: 1; min-width: 0; padding: 8px; font: inherit; }
  .q button { padding: 8px 16px; font: inherit; }
</style>
<form class="q">
  <input type="search" name="q" aria-label="Qidiruv" placeholder="Kurs nomi">
  <button>Izlash</button>
</form>
```

Tugma o'z enida, maydon qolganini oldi.

Muhim nozik joy: `flex-grow` **butun enni emas, ortgan joyni** bo'ladi. `flex-grow: 2` element ikki barobar keng bo'lmaydi, ortgan joydan ikki barobar ulush oladi:

```html run height=170
<style>
  .q { display: flex; margin-bottom: 10px; }
  .q div { padding: 8px 0; background: #bfdbfe; outline: 1px solid white; }
  .auto div { flex: 1 1 auto; }
  .nol div { flex: 1 1 0; }
</style>
<div class="q auto"><div>A</div><div>Juda uzun matnli ikkinchi ustun</div></div>
<div class="q nol"><div>A</div><div>Juda uzun matnli ikkinchi ustun</div></div>
<script>
  const e = [...document.querySelectorAll(".nol div")].map(d => Math.round(d.offsetWidth));
  console.log(Math.abs(e[0] - e[1]) <= 1); // true
</script>
```

Birinchi qatorda `basis: auto`: avval har kim mazmunicha joy oldi, faqat **qolgani** teng bo'lindi. Ikkinchisida `basis: 0`: hammasi noldan boshladi, demak butun en teng bo'lindi.

## Qisqa yozuv: flex

Uch xossani alohida emas, doim qisqa yozuvda bering:

| Yozuv | To'lig'i | Ma'nosi |
| --- | --- | --- |
| `flex: 1` | `1 1 0%` | Teng ulush |
| `flex: auto` | `1 1 auto` | Mazmunicha, keyin o'ssin |
| `flex: none` | `0 0 auto` | O'smasin ham, toraymasin ham |
| `flex: 0 0 240px` | shunday | Aynan 240px |
| yozilmasa | `0 1 auto` | Mazmunicha, kerak bo'lsa toraysin |

Diqqat: `flex: 1` dagi `basis` — **nol**, `flex-grow: 1` yolg'iz yozilganda esa `auto` qoladi. Yuqoridagi ikki qator farqi aynan shu.

## Yon panel va asosiy qism

```html run height=130
<style>
  .s { display: flex; gap: 12px; }
  .yon { flex: 0 0 160px; background: #fde68a; padding: 8px; }
  .asosiy { flex: 1; background: #dbeafe; padding: 8px; }
</style>
<div class="s">
  <div class="yon">Doim 160px</div>
  <div class="asosiy">Qolgan hamma joy meniki, oyna qancha keng bo'lsa ham</div>
</div>
```

`width: 160px` yozish yetmaydi: joy yetmasa, `flex-shrink: 1` uni toraytiradi. Ikonka va avatar ham shundan «ezilib» ellipsga aylanadi. Ularga `flex: none` bering.

## min-width: auto — eng mashhur tuzoq

Flex bolaning yashirin qoidasi bor: `min-width: auto`, ya'ni «**mazmunimdan tor bo'lmayman**». Uzun bo'linmas matn yoki keng jadval butun qatorni yorib chiqadi:

```html run bad height=150
<style>
  .q { display: flex; gap: 8px; width: 300px; background: #e2e8f0; margin-bottom: 10px; }
  .q p { flex: 1; margin: 0; white-space: nowrap; overflow: visible; background: #fecaca; }
  .q button { flex: none; }
  .togri p { min-width: 0; overflow: hidden; text-overflow: ellipsis; background: #bbf7d0; }
</style>
<div class="q"><p>Tandirda yopilgan kunjutli issiq patir, katta</p><button>Olish</button></div>
<div class="q togri"><p>Tandirda yopilgan kunjutli issiq patir, katta</p><button>Olish</button></div>
```

Yechim — `min-width: 0`: «mazmunimdan ham tor bo'lishim mumkin». Uch nuqta (`text-overflow`), ichki aylantirish va flex ichidagi jadval uchun u kerak. `overflow: hidden` ning o'zi ham shu ta'sirni beradi.

`column` yo'nalishida xuddi shu narsa `min-height: 0` bo'ladi: modal oynaning ichki ro'yxati aylanmayotganining sababi ko'pincha shu.

## Torayish hisobi

`flex-shrink` ulushi `basis` ga **ko'paytiriladi**: katta element ko'proq toraytiriladi. Shu tufayli 40 pikselli ikonka 400 pikselli matn bilan bir xil piksel yo'qotmaydi. Amalda buni hisoblash kerak emas, ikki holat yetadi: «toraysin» (1) va «tegma» (0).

## Chegaralar bilan birga

`flex` va `max-width` yaxshi do'st: o'ssin, lekin chegaragacha.

```css
.matn { flex: 1 1 300px; max-width: 65ch; }
```

`flex-wrap: wrap` bilan `flex: 1 1 300px` alohida qolip: 300 pikselga sig'sa yonma-yon, sig'masa ustma-ust, ortgan joyni to'ldiradi. Hech qanday media so'rovsiz.

```html run height=190 en
<style>
  .k { display: flex; flex-wrap: wrap; gap: 12px; }
  .k div { flex: 1 1 260px; background: #ddd6fe; padding: 16px; }
</style>
<div class="k"><div>Birinchi blok</div><div>Ikkinchi blok</div></div>
```

## Xulosa

- `basis` boshlang'ich, `grow` ortganda, `shrink` yetmaganda.
- Teng ustun — `flex: 1`, qat'iy — `flex: 0 0 240px`, ezilmasin — `flex: none`.
- Matn qatorni yorib chiqsa — `min-width: 0`.
- `wrap` va `flex: 1 1 260px` media so'rovsiz moslashadi.

--- task
Xabar qatorini to'g'rilang, HTML o'zgarmasin:

1. `.rasm` tor oynada ham **aynan** `48px` enda qolsin (ezilmasin).
2. `.matn` qolgan joyni olsin. Uzun mavzu (`.mavzu`) bir qatorda `…` bilan tugasin va qatorni yorib chiqmasin.
3. `.vaqt` o'z enida qolsin, satrga bo'linmasin.
4. Pastdagi `.tugmalar` ichidagi ikki tugma matni har xil bo'lsa ham **teng** enda bo'lsin.
--- page
height=190 en
--- starter
<style>
  * { box-sizing: border-box; }
  .xabar { display: flex; gap: 12px; padding: 10px; background: #f1f5f9; }
  .rasm { width: 48px; height: 48px; border-radius: 50%; background: #60a5fa; }
  .mavzu { margin: 0; }
  .tugmalar { display: flex; gap: 8px; margin-top: 12px; }
</style>

<div class="xabar">
  <div class="rasm"></div>
  <div class="matn">
    <p class="mavzu">Kelasi haftadagi dars jadvali o'zgardi, iltimos, ko'rib chiqing</p>
    <span>Aziza Karimova</span>
  </div>
  <span class="vaqt">10:45, dushanba</span>
</div>
<div class="tugmalar"><button>Javob</button><button>Hamma o'qilgan deb belgilash</button></div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s)), w = s => q(s).getBoundingClientRect();
const b = [...document.querySelectorAll(".tugmalar button")];
tekshir(b.length === 2, "HTML o'zgarmasin");
await oyna({ en: 344 });
teng(Math.round(w(".rasm").width), 48, "Tor oynada (344px) .rasm eni");
const m = g(".mavzu");
teng([m.whiteSpace, m.overflowX, m.textOverflow], ["nowrap", "hidden", "ellipsis"], ".mavzu: white-space, overflow, text-overflow");
tekshir(w(".vaqt").right <= w(".xabar").right - 9, "Qator idishdan chiqib ketdi: .matn ga min-width: 0 kerak");
tekshir(q(".mavzu").scrollWidth > q(".mavzu").clientWidth, "Tor oynada mavzu qisqarishi kerak edi");
const bir = parseFloat(g(".vaqt").lineHeight) || 24;
tekshir(w(".vaqt").width > 90 && document.createRange && (() => { const r = document.createRange(); r.selectNodeContents(q(".vaqt")); return r.getBoundingClientRect().height < bir * 1.5; })(), ".vaqt satrga bo'linmasin va toraymasin: flex: none");
teng(Math.abs(b[0].offsetWidth - b[1].offsetWidth) <= 1, true, "Tor oynada tugmalar eni teng");
await oyna({ en: 800 });
teng(Math.round(w(".xabar").right - 10 - w(".vaqt").right), 0, "Keng oynada .vaqt o'ng chetda (.matn qolgan joyni olsin)");
teng(Math.abs(b[0].offsetWidth - b[1].offsetWidth) <= 1 && b[0].offsetWidth > 300, true, "Keng oynada tugmalar teng bo'lib, qatorni to'ldirishi");
await oyna();
--- solution
<style>
  * { box-sizing: border-box; }
  .xabar { display: flex; gap: 12px; padding: 10px; background: #f1f5f9; }
  .rasm { flex: none; width: 48px; height: 48px; border-radius: 50%; background: #60a5fa; }
  .matn { flex: 1; min-width: 0; }
  .mavzu { margin: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .vaqt { flex: none; }
  .tugmalar { display: flex; gap: 8px; margin-top: 12px; }
  .tugmalar button { flex: 1; min-width: 0; }
</style>

<div class="xabar">
  <div class="rasm"></div>
  <div class="matn">
    <p class="mavzu">Kelasi haftadagi dars jadvali o'zgardi, iltimos, ko'rib chiqing</p>
    <span>Aziza Karimova</span>
  </div>
  <span class="vaqt">10:45, dushanba</span>
</div>
<div class="tugmalar"><button>Javob</button><button>Hamma o'qilgan deb belgilash</button></div>
--- hints
- O'smasin ham, toraymasin ham: flex: none.
- .matn ga flex: 1 va min-width: 0 birga kerak.
- Teng en: basis nol bo'lsin, ya'ni flex: 1. Matn xalaqit bersa, min-width: 0.
