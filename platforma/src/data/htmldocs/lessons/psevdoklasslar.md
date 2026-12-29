Tugma ustiga sichqoncha keldi, maydon xato to'ldirildi, bu — ro'yxatdagi uchinchi qator. HTML'da bular yozilmagan, lekin brauzer biladi. **Psevdoklass** shu holatni tanlaydi va bitta ikki nuqta bilan yoziladi.

## Foydalanuvchi amallari

```html run height=110
<style>
  .t { padding: 10px 18px; border: 0; border-radius: 8px; font: inherit; color: white; background: #2563eb; }
  .t:hover { background: #1d4ed8; }
  .t:focus-visible { outline: 3px solid #f59e0b; outline-offset: 2px; }
  .t:active { background: #1e3a8a; }
  .t:disabled { background: #94a3b8; }
</style>
<button class="t">Saqlash</button>
<button class="t" disabled>O'chiq</button>
```

Sichqonchani olib keling, bosib turing, keyin `Tab` bilan yurib ko'ring.

| Psevdoklass | Qachon |
| --- | --- |
| `:hover` | Ko'rsatkich ustida |
| `:active` | Bosib turilgan payt |
| `:focus` | Fokus shu elementda |
| `:focus-visible` | Fokus bor **va** uni ko'rsatish kerak, odatda klaviaturada |
| `:focus-within` | Ichidagi biror element fokusda |

- `:focus` o'rniga `:focus-visible` ishlating: sichqoncha bilan bosganda ramka chiqmaydi, klaviaturada chiqadi.
- Telefonda «ustiga kelish» yo'q. **Muhim narsani faqat `:hover` da ko'rsatmang**: menyu yoki narx telefonda ochilmay qoladi.

## Havola holatlari va tartib

```css
a:link { color: #1d4ed8; }
a:visited { color: #6d28d9; }
a:hover { color: #dc2626; }
a:active { color: #991b1b; }
```

To'rttasining kuchi teng, shuning uchun **keyingisi yutadi**. `:hover` ni `:visited` dan oldin yozsangiz, ko'rilgan havolada u ishlamaydi. `:visited` da faqat ranglarni o'zgartirish mumkin: aks holda sayt siz qaysi manzillarni ochganingizni bilib olardi.

## O'rni bo'yicha

```html run height=230
<style>
  li:first-child { font-weight: bold; }
  li:last-child { color: crimson; }
  li:nth-child(even) { background: #e0f2fe; }
</style>
<ol>
  <li>Dushanba</li>
  <li>Seshanba</li>
  <li>Chorshanba</li>
  <li>Payshanba</li>
  <li>Juma</li>
</ol>
```

`:nth-child()` ichiga yoziladi:

| Yozuv | Nechanchilari |
| --- | --- |
| `3` | Faqat uchinchisi |
| `odd`, `even` | Toq, juft |
| `3n` | 3, 6, 9… |
| `3n + 1` | 1, 4, 7… |
| `n + 4` | 4 va undan keyingilari |
| `-n + 3` | Birinchi uchtasi |

`n` o'rniga 0, 1, 2… qo'yib hisoblang.

### Tuzoq: nth-child tegni sanamaydi

`p:nth-child(2)` — «ikkinchi paragraf» **emas**. U «otasining ikkinchi bolasi **va** u `p`» degani:

```html run height=150
<style>
  p:nth-child(2) { background: gold; }
  p:nth-of-type(2) { color: crimson; font-weight: bold; }
</style>
<div>
  <h3>Sarlavha</h3>
  <p>Birinchi paragraf (ikkinchi bola)</p>
  <p>Ikkinchi paragraf</p>
</div>
```

Teg bo'yicha sanash uchun `:nth-of-type()`. Klass bo'yicha sanash: `:nth-child(2 of .narx)`.

## Inkor: :not

```html run height=70
<style>
  .menyu a:not(:last-child) { border-right: 1px solid #94a3b8; padding-right: 12px; margin-right: 8px; }
</style>
<p class="menyu"><a href="/a">Kurslar</a><a href="/b">Narxlar</a><a href="/c">Aloqa</a></p>
```

«Oxirgisidan boshqa hammasi» — bitta qoida bilan. `:not()` bo'lmaganda avval hammasiga berib, keyin oxirgisidan olib tashlash kerak edi.

## Guruhlash: :is va :where

```css
/* Uzun */
article h2 a, article h3 a, article h4 a { color: inherit; }

/* Xuddi shuning o'zi */
article :is(h2, h3, h4) a { color: inherit; }
```

`:where()` ham shunday, farqi — uning **kuchi nol**: istalgan boshqa qoida uni yengadi. Umumiy boshlang'ich uslublar uchun qulay.

## Forma holatlari

```html run height=130
<style>
  label:has(input:checked) { font-weight: bold; }
  input:required { border-left: 4px solid #f59e0b; }
  input:user-invalid { border-color: #dc2626; }
  input:placeholder-shown { background: #f8fafc; }
</style>
<p><label><input type="checkbox" checked> Belgilangan</label></p>
<p><input type="email" required placeholder="aziza@misol.uz" aria-label="Pochta"></p>
```

| Psevdoklass | Holat |
| --- | --- |
| `:checked` | Belgilangan |
| `:disabled`, `:enabled` | O'chiq, yoqilgan |
| `:required`, `:optional` | Majburiy, ixtiyoriy |
| `:user-invalid` | Foydalanuvchi xato to'ldirdi |
| `:placeholder-shown` | Hali bo'sh |

Bularni klass va JavaScript bilan yasash shart emas: brauzer holatni o'zi kuzatadi.

## Yana foydalilari

- `:empty` — ichi butunlay bo'sh. Bo'sh joy yoki yangi satr bo'lsa ham mos kelmaydi.
- `:only-child` — yolg'iz bola.
- `:target` — manzildagi `#id` ko'rsatgan element.
- `:root` — `<html>`, o'zgaruvchilar uchun.

Holatni tekshirish uchun sichqonchani ushlab turish shart emas: DevTools'da **Styles → :hov** tugmasi `:hover` va `:focus` ni yoqib qo'yadi.

## Xulosa

- Holat — bitta ikki nuqta: `:hover`, `:focus-visible`, `:checked`.
- `:nth-child` hamma bolani sanaydi, `:nth-of-type` tegni.
- `:not()` — istisno, `:is()` — qisqartirish, `:where()` — nol kuch.
- Muhim narsa faqat `:hover` ga bog'liq bo'lmasin.

--- task
HTML'ga tegmay, faqat CSS yozing:

1. Jadvaldagi **juft** qatorlar foni `#e0f2fe` (`tbody` ichida).
2. **Birinchi ikki** qatordagi matn qalin.
3. Menyudagi **oxirgisidan boshqa** havolalarda `margin-right: 20px`.
4. Belgilangan katakchaning yonidagi yozuv (`span`) `green`.
5. Tugmada klaviatura fokusi ko'rinsin: `:focus-visible` uchun `3px solid orange` ramka (`outline`).
--- page
height=290
--- starter
<style>
  td { padding: 4px 12px; }
</style>

<p class="menyu"><a href="/a">Kurslar</a><a href="/b">Narxlar</a><a href="/c">Aloqa</a></p>
<table>
  <tbody>
    <tr><td>Non</td><td>4 000</td></tr>
    <tr><td>Patir</td><td>9 000</td></tr>
    <tr><td>Somsa</td><td>8 000</td></tr>
    <tr><td>Kulcha</td><td>5 000</td></tr>
  </tbody>
</table>
<p>
  <label><input type="checkbox" checked> <span>Yetkazib berish</span></label>
  <label><input type="checkbox"> <span>Sovg'a qutisi</span></label>
</p>
<button>Buyurtma</button>
--- checks
const q = (s, n) => { const e = [...document.querySelectorAll(s)]; tekshir(e.length === n, `HTML o'zgarmasin: ${s}`); return e; };
const g = (e, k) => getComputedStyle(e)[k];
const tr = q("tbody tr", 4), a = q(".menyu a", 3), s = q("label span", 2), b = q("button", 1)[0];
const fon = e => { const x = g(e, "backgroundColor"); return x === "rgba(0, 0, 0, 0)" ? g(e.cells[0], "backgroundColor") : x; };
const yoq = "rgba(0, 0, 0, 0)", kok = "rgb(224, 242, 254)";
teng(tr.map(fon), [yoq, kok, yoq, kok], "Qatorlar foni");
teng(tr.map(e => g(e.cells[0], "fontWeight")), ["700", "700", "400", "400"], "Qatorlar qalinligi");
teng(a.map(e => g(e, "marginRight")), ["20px", "20px", "0px"], "Havolalar margin-right");
teng(g(s[0], "color"), "rgb(0, 128, 0)", "Belgilangan yozuv rangi");
tekshir(g(s[1], "color") !== "rgb(0, 128, 0)", "Belgilanmagan yozuv yashil bo'lmasin");
document.querySelectorAll("label input")[1].click();
teng(g(s[1], "color"), "rgb(0, 128, 0)", "Ikkinchisi belgilangandan keyingi rang");
const qoida = [...document.styleSheets].flatMap(x => [...x.cssRules]).find(r => /:focus-visible/.test(r.selectorText || "") && b.matches(r.selectorText.replace(/:focus-visible/g, "")));
tekshir(qoida, "Tugma uchun :focus-visible qoidasini yozing");
teng([qoida.style.outlineWidth, qoida.style.outlineStyle, qoida.style.outlineColor], ["3px", "solid", "orange"], "Fokus ramkasi (outline)");
--- solution
<style>
  td { padding: 4px 12px; }
  tbody tr:nth-child(even) { background: #e0f2fe; }
  tbody tr:nth-child(-n + 2) { font-weight: bold; }
  .menyu a:not(:last-child) { margin-right: 20px; }
  input:checked + span { color: green; }
  button:focus-visible { outline: 3px solid orange; }
</style>

<p class="menyu"><a href="/a">Kurslar</a><a href="/b">Narxlar</a><a href="/c">Aloqa</a></p>
<table>
  <tbody>
    <tr><td>Non</td><td>4 000</td></tr>
    <tr><td>Patir</td><td>9 000</td></tr>
    <tr><td>Somsa</td><td>8 000</td></tr>
    <tr><td>Kulcha</td><td>5 000</td></tr>
  </tbody>
</table>
<p>
  <label><input type="checkbox" checked> <span>Yetkazib berish</span></label>
  <label><input type="checkbox"> <span>Sovg'a qutisi</span></label>
</p>
<button>Buyurtma</button>
--- hints
- Birinchi ikkitasi: -n + 2. n = 0 da 2, n = 1 da 1 chiqadi.
- span katakchadan darhol keyin turadi: input:checked + span.
- Oxirgisidan boshqa hammasi: :not(:last-child).
