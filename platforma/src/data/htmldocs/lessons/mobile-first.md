Ikki yo'l bor: avval kompyuter uchun yozib, telefonga «kichraytirish» yoki avval telefon uchun yozib, kengaytirish. Natija bir xil bo'lishi mumkin, lekin ikkinchisida CSS deyarli ikki barobar qisqa chiqadi. Shu sababli bugun u odatiy usul: **mobile-first**.

## Nega aynan telefon birinchi

Telefon ko'rinishi — bitta ustun, ya'ni **oddiy oqim**. Uni yozish shart emas, u allaqachon bor. Kengroq ekranga esa faqat **qo'shasiz**. Teskarisida avval murakkab joylashuv yozasiz, keyin uni bekor qilasiz:

```css
/* Avval kompyuter: yozdik va bekor qildik */
.yon { float: left; width: 25%; padding-right: 20px; border-right: 1px solid gray; }
@media (max-width: 700px) {
  .yon { float: none; width: auto; padding-right: 0; border-right: 0; }
}
```

```css
/* Avval telefon: faqat keraklisi qo'shiladi */
@media (min-width: 700px) {
  .yon { width: 25%; padding-right: 20px; border-right: 1px solid gray; }
}
```

Belgi: `@media` ichida `none`, `auto`, `0`, `static`, `initial` ko'p bo'lsa, siz **bekor qilyapsiz**. Demak asosiy qoida noto'g'ri tomondan yozilgan.

Yana bir foyda tartibda: joy oz bo'lganda **nima muhim** degan savolga javob berishga majbur bo'lasiz.

## Tartib

```html run height=330 en
<style>
  * { box-sizing: border-box; }
  body { margin: 0; }
  .sahifa { padding: 16px; }
  .kartalar { display: grid; gap: 12px; }
  .karta { background: #dbeafe; padding: 16px; border-radius: 10px; }

  @media (min-width: 600px) {
    .kartalar { grid-template-columns: 1fr 1fr; }
  }
  @media (min-width: 960px) {
    .sahifa { max-width: 1100px; margin-inline: auto; padding: 32px; }
    .kartalar { grid-template-columns: repeat(4, 1fr); gap: 20px; }
  }
</style>
<div class="sahifa"><div class="kartalar">
  <div class="karta">Uy</div><div class="karta">Bog'</div><div class="karta">Tog'</div><div class="karta">Daryo</div>
</div></div>
```

Bloklar **o'sish tartibida**: 600, keyin 960. Ikkalasi bajarilganda (keng ekran) keyin yozilgani yutadi. Joyini almashtirsangiz, 960 dagi to'rt ustunni 600 dagi ikki ustun yengib qo'yadi.

Har blok oldingisining **ustiga** quriladi: 960 da `display: grid` ni qaytarish kerak emas.

## Uzilish nuqtasini qayerga qo'yish

Uzilish nuqtasi (*breakpoint*) — joylashuv o'zgaradigan en. «iPhone 393, iPad 820» deb yozmang: modellar har yili o'zgaradi. To'g'ri usul:

1. Oynani 320 dan sekin kengaytiring.
2. Biror joy **xunuk** bo'lguncha: qator juda uzun, orasi bo'sh, kartochka yassi.
3. Uzilish nuqtasi — **shu yer**. Qanday son bo'lsa ham.

Ya'ni nuqtani qurilma emas, **mazmun** belgilaydi. Ko'pincha ikki-uch umumiy nuqta yetadi va ular odatda 600, 900, 1200 atrofida chiqadi. Alohida element boshqa joyda buzilsa, unga o'z nuqtasi yoki [konteyner so'rovi](/html-css/konteyner-sorovlari).

## Nimani o'zgartirish kerak, nimani yo'q

| Telefonda | Kengaysa |
| --- | --- |
| Bitta ustun | Ikki-to'rt ustun |
| Menyu qatorga o'raladi yoki tugma ortida | Bir qatorda |
| Kichik chet oraliq (16px) | Katta (32px) |
| Rasm matn tepasida | Yonida |
| Jadval o'z idishida suriladi | To'liq |

Shrift o'lchami, rang va mazmun uchun alohida nuqta kerak emas: birinchisini `clamp()` silliq o'zgartiradi, qolgan ikkitasi bir xil qolsin.

## Menyu: ortiqcha skriptsiz

Telefon menyusini `<details>` bilan ham yasasa bo'ladi, JavaScript kerak emas:

```html run height=190 en
<style>
  .menyu summary { padding: 10px 14px; background: #0f172a; color: white; cursor: pointer; }
  .menyu ul, .qator { margin: 0; padding: 8px 14px; list-style: none; background: #e2e8f0; }
  .menyu li { padding: 6px 0; }
  .qator { display: none; }
  @media (min-width: 640px) {
    .menyu { display: none; }
    .qator { display: flex; gap: 24px; }
  }
</style>
<details class="menyu"><summary>Menyu</summary><ul><li><a href="/kurslar">Kurslar</a></li><li><a href="/narxlar">Narxlar</a></li><li><a href="/aloqa">Aloqa</a></li></ul></details>
<ul class="qator"><li><a href="/kurslar">Kurslar</a></li><li><a href="/narxlar">Narxlar</a></li><li><a href="/aloqa">Aloqa</a></li></ul>
```

Kamchiligi ko'rinib turibdi: havolalar **ikki marta** yozilgan. Bandlar uch-to'rtta bo'lsa, umuman yashirmang: `flex-wrap` bilan ochiq turgan menyu tezroq topiladi. Kattaroq menyu uchun bitta ro'yxat va uni ochadigan `aria-expanded` li tugma ishlatiladi.

## Yashirish — yechim emas

`display: none` narsani ko'rsatmaydi, lekin `<img>` baribir **yuklanadi**. Telefon foydalanuvchisi ko'rmaydigan narsasi uchun trafik to'laydi. Katta va kichik rasm uchun `<picture>`, qolganiga — mazmunni qisqartirish.

## Faylni ajratish kerakmi

`<link rel="stylesheet" media="(min-width: 900px)" href="keng.css">` — brauzer mos kelmagan faylni ham **yuklaydi**, faqat past ustuvorlikda. Tezlik uchun foydasi oz. Kichik va o'rta loyihada `@media` bloklarini element qoidasining **yonida** yozing: hamma ko'rinishi bir joyda turadi.

## Xulosa

- Asosiy qoidalar telefon uchun, `min-width` bilan kengaytirasiz.
- Bloklar o'sish tartibida, har biri faqat farqni yozadi.
- Uzilish nuqtasini mazmun belgilaydi, qurilma modeli emas.
- `@media` ichida ko'p bekor qilish — noto'g'ri tomondan boshlash belgisi.

--- task
Bu uslub «avval kompyuter» usulida. Uni **mobile-first** ga aylantiring, HTML o'zgarmasin. Ko'rinish shunday bo'lsin:

| Oyna | `.t` ustunlari | `.yon` | `body` oralig'i |
| --- | --- | --- | --- |
| `600px` dan tor | 1 | mazmundan keyin | `12px` |
| `600px`–`959px` | 2 | mazmundan keyin | `12px` |
| `960px` dan keng | 3 | o'ngda, `220px` | `32px` |

`max-width` li media so'rov va `none`, `auto` bilan bekor qilish bo'lmasin.
--- page
height=420 en
--- starter
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 32px; }
  .sahifa { display: grid; grid-template-columns: 1fr 220px; gap: 16px; }
  .t { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
  .t div { background: #dbeafe; padding: 12px; }
  .yon { background: #fde68a; padding: 12px; }

  @media (max-width: 600px) {
    .t { grid-template-columns: none; }
  }
  @media (max-width: 960px) {
    body { padding: 12px; }
    .sahifa { display: block; }
    .t { grid-template-columns: repeat(2, 1fr); }
  }
</style>

<div class="sahifa">
  <div class="t"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>
  <aside class="yon">Yon panel</aside>
</div>
--- checks
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, r = s => q(s).getBoundingClientRect(), d = [...document.querySelectorAll(".t div")];
tekshir(d.length === 6, "HTML o'zgarmasin");
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, "");
tekshir(/@media/.test(css), "@media bloklari kerak");
tekshir(!/@media[^{]*(max-width|width\s*<)/.test(css), "Faqat min-width (yoki width >=) ishlating");
tekshir(!/:\s*(none|auto|initial|unset|block)\s*[;}]/.test(css.slice(css.indexOf("@media"))), "@media ichida hech narsani bekor qilmang, faqat qo'shing");
const holat = async en => { await oyna({ en }); const top = d[0].getBoundingClientRect().top; return [d.filter(e => Math.abs(e.getBoundingClientRect().top - top) < 2).length, r(".yon").top >= r(".t").bottom ? "pastda" : "yonda", getComputedStyle(document.body).paddingLeft]; };
teng(await holat(400), [1, "pastda", "12px"], "400px oynada: ustunlar, yon panel, oraliq");
teng(await holat(600), [2, "pastda", "12px"], "600px oynada: ustunlar, yon panel, oraliq");
teng(await holat(959), [2, "pastda", "12px"], "959px oynada: ustunlar, yon panel, oraliq");
teng(await holat(960), [3, "yonda", "32px"], "960px oynada: ustunlar, yon panel, oraliq");
teng([Math.round(r(".yon").width), Math.round(r(".yon").left - r(".t").right)], [220, 16], "Yon panel eni va oraliq");
await oyna();
--- solution
<style>
  * { box-sizing: border-box; }
  body { margin: 0; padding: 12px; }
  .sahifa { display: grid; gap: 16px; }
  .t { display: grid; gap: 10px; }
  .t div { background: #dbeafe; padding: 12px; }
  .yon { background: #fde68a; padding: 12px; }

  @media (min-width: 600px) {
    .t { grid-template-columns: repeat(2, 1fr); }
  }
  @media (min-width: 960px) {
    body { padding: 32px; }
    .sahifa { grid-template-columns: 1fr 220px; }
    .t { grid-template-columns: repeat(3, 1fr); }
  }
</style>

<div class="sahifa">
  <div class="t"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>
  <aside class="yon">Yon panel</aside>
</div>
--- hints
- Asosiy qoidada ustun umuman yozilmaydi: grid o'zi bitta ustun bo'ladi.
- Ikki blok yetadi: 600px va 960px, o'sish tartibida.
- Yon panel 960px blokida .sahifa ning ustunlari bilan paydo bo'ladi.
