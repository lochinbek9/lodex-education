Telefonda sahifa yonga surilyapti, o'ngda oq chiziq ko'rinadi. Yoki uzun havola kartochkadan chiqib ketgan. Mazmun qutisiga sig'masa, CSS uni **yo'qotmaydi**, tashqariga chiqarib ko'rsatadi: matn ko'rinmay qolganidan ko'ra xunuk turgani yaxshi. Bu xulqni boshqarishni o'rganamiz.

## overflow

```html run height=290
<style>
  div { width: 220px; height: 50px; margin-bottom: 16px; background: #dbeafe; }
  .v { margin-bottom: 40px; }
  .h { overflow: hidden; }
  .a { overflow: auto; }
</style>
<div class="v">visible: matn uzun bo'lsa, qutidan chiqib, pastga tushib ketaveradi</div>
<div class="h">hidden: matn uzun bo'lsa, ortig'i qirqiladi va uni o'qib bo'lmaydi</div>
<div class="a" tabindex="0">auto: matn uzun bo'lsa, aylantirish chizig'i chiqadi va davomini o'qish mumkin</div>
```

| Qiymat | Ortiqcha mazmun |
| --- | --- |
| `visible` | Tashqarida ko'rinadi (sukut bo'yicha) |
| `hidden` | Qirqiladi. JavaScript bilan aylantirish hali mumkin |
| `clip` | Qirqiladi, umuman aylantirilmaydi, `sticky` ni buzmaydi |
| `scroll` | Chiziq doim turadi |
| `auto` | Faqat kerak bo'lganda |

`overflow-x` va `overflow-y` alohida beriladi. Lekin biri `hidden` yoki `auto` bo'lsa, ikkinchisi `visible` **bo'la olmaydi**, `auto` ga aylanadi. «Yonini yopdim, nega vertikal chiziq chiqdi?» degan savolning sababi shu.

`hidden` ni muammoni yashirish uchun ishlatmang: matn yo'qoladi, chetidagi soya va fokus ramkasi ham qirqiladi.

## Uzun so'z

Satr faqat bo'sh joyda bo'linadi. Uzun havola yoki kod bo'linmaydi va qutini yorib chiqadi:

```html run height=170
<style>
  p { width: 200px; background: #fef3c7; }
  .t { overflow-wrap: anywhere; }
</style>
<p>https://misol.uz/hujjatlar/2027/yanvar/hisobot</p>
<p class="t">https://misol.uz/hujjatlar/2027/yanvar/hisobot</p>
```

| Yozuv | Xulqi |
| --- | --- |
| `overflow-wrap: break-word` | So'z sig'masagina bo'ladi |
| `overflow-wrap: anywhere` | Xuddi shu, lekin flex va grid ichida ham ish beradi |
| `word-break: break-all` | Oddiy so'zlarni ham istalgan joyidan bo'ladi, matn uchun yomon |
| `hyphens: auto` | Bo'g'inlab, chiziqcha bilan. Brauzerda shu til lug'ati bo'lishi kerak, o'zbekcha uchun odatda yo'q |

Foydalanuvchi yozgan har qanday matnga (izoh, ism, manzil) `overflow-wrap: anywhere` bering: kimdir albatta bo'sh joysiz uzun narsa yozadi.

## Sahifa yonga surilyapti

Telefondagi eng ko'p uchraydigan nuqson. Odatiy aybdorlar:

1. Qat'iy kenglik: `width: 600px`;
2. `width: 100vw`: kompyuterda aylantirish chizig'i enini ham qo'shib hisoblaydi;
3. O'lchami cheklanmagan rasm yoki video;
4. Keng jadval yoki kod bloki;
5. Uzun so'z;
6. Ekrandan tashqariga chiqarilgan `absolute` element yoki manfiy `margin`.

Aybdorni DevTools konsolida topish:

```js
[...document.querySelectorAll("*")].filter(e =>
  e.getBoundingClientRect().right > document.documentElement.clientWidth + 1);
```

Ro'yxatdagi eng ichki element odatda aybdor bo'ladi.

`body { overflow-x: hidden; }` — eng ko'p beriladigan yomon maslahat. U sababni emas, ko'rinishni yopadi: mazmunning o'ng qismi o'qib bo'lmaydigan bo'lib qoladi va `sticky` buzilishi mumkin.

## Keng jadval

Jadval haqiqatan keng bo'lsa, sahifa emas, **faqat jadval** surilsin:

```html run height=190
<style>
  .surma { overflow-x: auto; }
  table { border-collapse: collapse; white-space: nowrap; }
  th, td { border: 1px solid #cbd5e1; padding: 6px 30px; }
</style>
<div class="surma" tabindex="0" role="region" aria-label="Haftalik jadval">
  <table>
    <tr><th>Dushanba</th><th>Seshanba</th><th>Chorshanba</th><th>Payshanba</th><th>Juma</th></tr>
    <tr><td>HTML</td><td>CSS</td><td>HTML</td><td>CSS</td><td>Loyiha</td></tr>
  </table>
</div>
<p>Bu matn joyidan qimirlamaydi.</p>
```

`tabindex="0"` klaviatura bilan ham surish uchun: fokusdagi blokni strelkalar aylantiradi.

## Rasm toshmasligi uchun

```css
img, video, iframe { max-width: 100%; }
img, video { height: auto; }
```

`overflow: hidden` rasmda boshqa ish uchun: yumaloq burchakdan yoki kattalashadigan rasmdan chiqqan qismini qirqish.

## Aylantirishni qulay qilish

| Xossa | Vazifasi |
| --- | --- |
| `overscroll-behavior: contain` | Oyna ichidagi ro'yxat oxiriga yetganda ostidagi sahifa aylanib ketmaydi |
| `scrollbar-gutter: stable` | Chiziq uchun joy oldindan ajratiladi, sahifa sakramaydi |
| `scroll-behavior: smooth` | Ichki havolalarga silliq o'tish |
| `scroll-snap-type` | Suriladigan galereyada to'g'ri joyga to'xtash |

Modal ochilganda ostidagi sahifa aylanmasligi uchun `body` ga vaqtincha `overflow: hidden` beriladi. Bu — uning o'rinli ishlatilishi.

Aylantirish chizig'ini butunlay yashirmang: davomi borligini bildiradigan yagona belgi ko'pincha shu.

## Qat'iy balandlik — eng katta aybdor

Toshib chiqishlarning ko'pi `height` dan boshlanadi. Matn dizaynda ikki qator edi, haqiqatda to'rt qator bo'ldi; tarjima uzunroq chiqdi; foydalanuvchi shriftni kattalashtirdi. `min-height` yozing, quti o'zi cho'zilsin.

Sinash usuli: sahifani brauzerda **200%** ga kattalashtiring va kartochkalarga ikki barobar uzun matn yozib ko'ring. Toshgan joylar darhol ko'rinadi.

## Xulosa

- Sukut bo'yicha ortiqcha mazmun ko'rinib turadi, `auto` aylantiradi, `hidden` qirqadi.
- Foydalanuvchi matniga `overflow-wrap: anywhere`.
- Yonga surilishda aybdorni toping, `overflow-x: hidden` bilan yopmang.
- Keng jadval o'z idishida surilsin, `height` o'rniga `min-height`.

--- task
Sahifa telefonda yonga surilyapti. HTML'ga tegmay, **har sababni** alohida tuzating:

1. `.izoh` dagi uzun havola qutidan chiqmasin (`overflow-wrap`).
2. Rasm otasidan keng bo'lmasin, nisbati saqlansin.
3. Jadval faqat o'z idishi `.surma` ichida surilsin.
4. `.xabar` matni toshmasin: qat'iy balandlik o'rniga eng kam balandlik `40px`.

`body` yoki `html` ga `overflow` yozmang.
--- page
height=430
--- starter
<style>
  .telefon { width: 260px; border: 1px solid #94a3b8; }
  .izoh { background: #fef3c7; margin: 0; }
  td { padding: 6px 40px; border: 1px solid #cbd5e1; }
  .xabar { height: 40px; background: #dbeafe; }
</style>

<div class="telefon">
  <p class="izoh">Manba: https://misol.uz/hujjatlar/2027/yanvar/hisobot</p>
  <img src="/darslik/tog-400.jpg" alt="Tog' manzarasi" width="400" height="225">
  <div class="surma">
    <table><tr><td>Non</td><td>Patir</td><td>Kulcha</td></tr></table>
  </div>
  <div class="xabar">Dam olish kunlari yetkazib berish soat o'ndan boshlanadi, buyurtmani bir kun oldin bering.</div>
</div>
--- checks
await kut(200);
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; }, g = s => getComputedStyle(q(s));
const t = q(".telefon"), i = q("img");
teng(Math.round(t.getBoundingClientRect().width), 262, ".telefon kengligi o'zgarmasin");
tekshir(![document.body, document.documentElement, t].some(e => getComputedStyle(e).overflowX !== "visible"), "body, html yoki .telefon ga overflow yozmang: sababni tuzating");
tekshir(q(".izoh").scrollWidth <= q(".izoh").clientWidth, ".izoh dagi havola hali toshib turibdi");
tekshir(g(".izoh").overflowX === "visible", ".izoh ni qirqmang, so'zni bo'ling: overflow-wrap");
tekshir(i.offsetWidth <= 260, "Rasm otasidan keng: max-width: 100%");
tekshir(i.offsetWidth > 200 && Math.abs(i.offsetWidth / i.offsetHeight - 400 / 225) < 0.05, "Rasm nisbati buzilgan: height: auto");
const s = q(".surma");
tekshir(["auto", "scroll"].includes(g(".surma").overflowX), ".surma ga overflow-x: auto bering");
tekshir(s.scrollWidth > s.clientWidth, "Jadvalning o'zini toraytirmang, u .surma ichida surilsin");
const x = q(".xabar");
teng(g(".xabar").minHeight, "40px", ".xabar min-height");
tekshir(x.scrollHeight <= x.clientHeight + 1 && g(".xabar").overflowY === "visible", ".xabar matni toshib turibdi: height ni olib tashlang");
tekshir(t.scrollWidth <= t.clientWidth, "Nimadir hali .telefon dan chiqib turibdi");
--- solution
<style>
  .telefon { width: 260px; border: 1px solid #94a3b8; }
  .izoh { background: #fef3c7; margin: 0; overflow-wrap: anywhere; }
  img { max-width: 100%; height: auto; }
  .surma { overflow-x: auto; }
  td { padding: 6px 40px; border: 1px solid #cbd5e1; }
  .xabar { min-height: 40px; background: #dbeafe; }
</style>

<div class="telefon">
  <p class="izoh">Manba: https://misol.uz/hujjatlar/2027/yanvar/hisobot</p>
  <img src="/darslik/tog-400.jpg" alt="Tog' manzarasi" width="400" height="225">
  <div class="surma">
    <table><tr><td>Non</td><td>Patir</td><td>Kulcha</td></tr></table>
  </div>
  <div class="xabar">Dam olish kunlari yetkazib berish soat o'ndan boshlanadi, buyurtmani bir kun oldin bering.</div>
</div>
--- hints
- Uzun havola uchun: overflow-wrap: anywhere.
- Rasm: max-width: 100% va height: auto birga.
- Surilish jadvalga emas, uning otasi .surma ga beriladi.
