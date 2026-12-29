Rasm burchagidagi «Yangi» yorlig'i, sahifa bilan birga suriladigan menyu, pastda turadigan chat tugmasi. Bular oqimga sig'maydi: element boshqasining **ustida** yoki ekranga nisbatan turishi kerak. Shu ish uchun `position` bor.

## Besh qiymat

| Qiymat | Oqimda o'rni | Nimaga nisbatan |
| --- | --- | --- |
| `static` | Bor | Sukut bo'yicha. `top`, `left` ta'sir qilmaydi |
| `relative` | **Bor** | O'zining odatdagi joyiga |
| `absolute` | **Yo'q** | Eng yaqin tayanch otaga |
| `fixed` | **Yo'q** | Ekranga |
| `sticky` | Bor | Aylantirilayotgan idishga |

Joy `top`, `right`, `bottom`, `left` bilan beriladi. `inset: 0` — to'rttasi ham nol.

## relative

```html run height=170
<style>
  p { background: #dbeafe; margin: 0 0 8px; }
  .s { position: relative; left: 30px; top: 10px; background: #fde68a; }
</style>
<p>Birinchi</p>
<p class="s">Surildi, lekin eski o'rni band</p>
<p>Uchinchi joyidan qimirlamadi</p>
```

Element faqat **ko'rinishda** siljiydi, qo'shnilari buni sezmaydi. Amalda `relative` siljitish uchun kam ishlatiladi. Uning asosiy vazifasi — ichidagi `absolute` uchun **tayanch** bo'lish.

## absolute va tayanch

```html run height=230
<style>
  .kartochka { position: relative; width: 260px; }
  .kartochka img { display: block; width: 100%; height: auto; }
  .yorliq { position: absolute; top: 10px; right: 10px; background: #dc2626; color: white; padding: 2px 10px; border-radius: 99px; }
</style>
<div class="kartochka">
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <span class="yorliq">Yangi</span>
</div>
```

`absolute` element yuqoriga qarab otalarini tekshiradi va `position` i `static` **bo'lmagan** birinchisini tayanch qiladi. Topilmasa — butun sahifa.

Eng ko'p uchraydigan xato shu: otaga `position: relative` yozish unutilgan va yorliq sahifaning burchagiga uchib ketgan.

Tayanch faqat `position` bilan emas, `transform`, `filter` va `contain` bilan ham paydo bo'ladi.

`absolute` elementning yana uch xususiyati:

- oqimdan chiqadi: ota balandligi uni hisobga olmaydi;
- eni mazmunicha qisqaradi, `<div>` bo'lsa ham;
- `display` i blokka aylanadi: `<span>` ga ham `width` ishlaydi.

## To'liq qoplash va markaz

```html run height=210
<style>
  .r { position: relative; width: 280px; }
  .r img { display: block; width: 100%; height: auto; }
  .parda { position: absolute; inset: 0; background: rgb(15 23 42 / 55%); }
  .o { position: absolute; inset: 0; margin: auto; width: 120px; height: 40px; }
</style>
<div class="r">
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <div class="parda"></div>
  <button class="o">Ko'rish</button>
</div>
```

- `inset: 0` — ota bilan bir xil o'lchamli parda;
- `inset: 0; margin: auto` va aniq o'lcham — aynan o'rtada, ikkala yo'nalishda.

O'lchami noma'lum bo'lsa: `top: 50%; left: 50%; transform: translate(-50%, -50%)`. `top: 50%` elementning **burchagini** o'rtaga qo'yadi, `translate` esa uni o'z o'lchamining yarmiga qaytaradi.

## fixed

```html run height=200
<style>
  .chat { position: fixed; right: 16px; bottom: 16px; padding: 10px 16px; border: 0; border-radius: 99px; background: #2563eb; color: white; }
  .uzun { height: 400px; background: linear-gradient(#dbeafe, #fde68a); }
</style>
<p>Matnni aylantiring, tugma joyida qoladi.</p>
<p class="uzun">Uzun bo'lim</p>
<p>Oxiri.</p>
<button class="chat">Yordam</button>
```
<!-- sinov: const d = document.scrollingElement, t = document.querySelector(".chat"), a = t.getBoundingClientRect().top; d.scrollTop = 150; await kut(60); tekshir(d.scrollTop > 100, "sahifa aylanmadi"); teng(t.getBoundingClientRect().top, a, "tugma joyi") -->

- Oqimda o'rni yo'q, shuning uchun ustki menyu `fixed` bo'lsa, sahifaning boshi uning **ostida** qoladi. Yechim — `padding-top` yoki `sticky`.
- Telefonda ekranning pastki chetidagi tizim chizig'iga tushib qolmasin: `bottom: calc(16px + env(safe-area-inset-bottom))`.
- Ota-bobolaridan birida `transform` yoki `filter` bo'lsa, `fixed` ekranga emas, **shu otaga** bog'lanib qoladi. «Nega fixed ishlamayapti» savolining odatiy javobi.
- Kichik ekranda matnni to'sib qo'ymasin: katta shrift qo'ygan odam ostidagini umuman ko'rolmay qolishi mumkin.

## sticky

Oddiy joyida turadi, aylantirganda chegaraga yetib **yopishadi**:

```html run height=210
<style>
  .r { height: 180px; overflow-y: auto; border: 1px solid #cbd5e1; }
  .r h4 { position: sticky; top: 0; margin: 0; padding: 6px 10px; background: #2563eb; color: white; }
  .r p { margin: 0; padding: 10px; }
</style>
<div class="r" tabindex="0" role="region" aria-label="Mahsulotlar">
  <section><h4>Nonlar</h4><p>Patir</p><p>Kulcha</p><p>Buxanka</p><p>Lochira</p></section>
  <section><h4>Shirinliklar</h4><p>Holva</p><p>Navvot</p><p>Pashmak</p><p>Nisholda</p></section>
</div>
```

Har sarlavha o'z `<section>` i tugaguncha turadi, keyin joyini keyingisiga beradi: `sticky` **otasining chegarasidan chiqmaydi**.

Ishlamasa, uch sababni tekshiring:

1. `top` (yoki `bottom`) **yozilmagan**.
2. Otalaridan birida `overflow: hidden` yoki `auto` bor. Shu ota «aylantiriladigan idish» deb olinadi, u esa aylanmaydi. `overflow: clip` bunday qilmaydi.
3. Otasining balandligi elementning o'zi bilan teng: yopishib yurishga joy yo'q.

Sahifa ichki havolalari ustki yopishqoq menyu ostida qolmasligi uchun: `html { scroll-padding-top: 70px; }`.

## Qaysi birini tanlash

| Vazifa | Yechim |
| --- | --- |
| Rasm ustidagi yorliq, yopish tugmasi | Otasi `relative`, o'zi `absolute` |
| Ustki menyu | `sticky; top: 0` |
| Suzuvchi yordam tugmasi | `fixed` |
| Modal oyna | HTML'dagi `<dialog>`: qatlam, fokus va parda tayyor |
| Ikki narsani yonma-yon qo'yish | `position` **emas**, flex yoki grid |

## Xulosa

- `absolute` ning tayanchi — `position` i bor eng yaqin ota. Odatda `relative` beriladi.
- `absolute` va `fixed` oqimdan chiqadi, `relative` va `sticky` o'rnini saqlaydi.
- `inset: 0` — to'liq qoplash.
- `sticky` ga `top` va `overflow` siz otalar kerak.

--- task
HTML'ga tegmay:

1. `.yorliq` **kartochkaning** o'ng yuqori burchagida, chetlardan `8px` ichkarida tursin.
2. `.parda` rasmni emas, butun kartochkani qoplasin (`inset: 0`).
3. `.menyu` aylantirganda oynaning tepasiga yopishsin, lekin oqimdagi o'rnini saqlasin.
4. `.yordam` ekranning o'ng pastki burchagida `12px` uzoqlikda **doim** tursin.
--- page
height=300
--- starter
<style>
  .menyu { background: #0f172a; color: white; padding: 8px; }
  .kartochka { width: 240px; margin: 20px 0 20px 40px; }
  .kartochka img { display: block; width: 100%; height: auto; }
  .parda { background: rgb(0 0 0 / 30%); }
  .yorliq { background: #dc2626; color: white; padding: 2px 8px; }
  .matn { height: 500px; background: #f1f5f9; }
</style>

<div class="menyu">Kurslar · Narxlar · Aloqa</div>
<div class="kartochka">
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <div class="parda"></div>
  <span class="yorliq">Yangi</span>
</div>
<div class="matn">Uzun matn</div>
<button class="yordam">Yordam</button>
--- checks
await kut(200);
const q = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return e; };
const r = s => q(s).getBoundingClientRect(), g = s => getComputedStyle(q(s));
const k = r(".kartochka"), y = r(".yorliq"), p = r(".parda");
teng(g(".yorliq").position, "absolute", ".yorliq position");
teng([Math.round(y.top - k.top), Math.round(k.right - y.right)], [8, 8], ".yorliq ning kartochka chetlaridan uzoqligi (yuqori, o'ng)");
teng([Math.round(p.width - k.width), Math.round(p.height - k.height), Math.round(p.top - k.top)], [0, 0, 0], ".parda va kartochka farqi (en, bo'y, yuqori)");
const m = g(".menyu");
teng([m.position, m.top], ["sticky", "0px"], ".menyu position va top");
const b = r(".yordam"), d = document.documentElement;
teng(g(".yordam").position, "fixed", ".yordam position");
teng([Math.round(d.clientWidth - b.right), Math.round(innerHeight - b.bottom)], [12, 12], ".yordam ning o'ng va pastki chetdan uzoqligi");
scrollTo(0, 150); await kut(80);
tekshir(scrollY > 50, ".matn balandligini o'zgartirmang: sahifa aylanadigan bo'lsin");
teng(Math.round(r(".menyu").top), 0, "Aylantirgandan keyin .menyu ning tepadan uzoqligi");
scrollTo(0, 0);
--- solution
<style>
  .menyu { background: #0f172a; color: white; padding: 8px; position: sticky; top: 0; z-index: 1; }
  .kartochka { position: relative; width: 240px; margin: 20px 0 20px 40px; }
  .kartochka img { display: block; width: 100%; height: auto; }
  .parda { position: absolute; inset: 0; background: rgb(0 0 0 / 30%); }
  .yorliq { position: absolute; top: 8px; right: 8px; background: #dc2626; color: white; padding: 2px 8px; }
  .matn { height: 500px; background: #f1f5f9; }
  .yordam { position: fixed; right: 12px; bottom: 12px; }
</style>

<div class="menyu">Kurslar · Narxlar · Aloqa</div>
<div class="kartochka">
  <img src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
  <div class="parda"></div>
  <span class="yorliq">Yangi</span>
</div>
<div class="matn">Uzun matn</div>
<button class="yordam">Yordam</button>
--- hints
- Tayanch kerak: .kartochka ga position: relative.
- sticky top siz ishlamaydi: top: 0 ni ham yozing.
- Ekranga bog'lanadigani — position: fixed, o'rni right va bottom bilan.
