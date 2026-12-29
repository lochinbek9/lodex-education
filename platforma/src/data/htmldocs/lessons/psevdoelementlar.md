Psevdoklass elementning **holatini** tanlaydi, **psevdoelement** esa elementning **bir qismini** yoki HTML'da yo'q bezakni. U ikki ikki nuqta bilan yoziladi: `::before`.

## ::before va ::after

Element ichida, mazmundan oldin va keyin ikkita xayoliy quti yaratadi:

```html run height=130
<style>
  .maslahat::before { content: "Maslahat: "; font-weight: bold; color: #15803d; }
  .tashqi::after { content: " ↗"; }
</style>
<p class="maslahat">unni muzlatkichda saqlang.</p>
<p><a class="tashqi" href="https://misol.uz">Hamkor sayt</a></p>
```

- **`content` shart.** U bo'lmasa, quti umuman paydo bo'lmaydi. Bezak uchun bo'sh satr yetadi: `content: ""`.
- Quti elementning **ichida** turadi: `padding` va rang undan o'tadi.
- Sukut bo'yicha `inline`, shuning uchun `width` va `height` ta'sir qilishi uchun `display: block` yoki `inline-block` kerak.

Shu uch qoida «nega chiqmayapti» degan savolning deyarli hammasiga javob beradi.

## Bezak yasash

```html run height=150
<style>
  .sarlavha { position: relative; padding-bottom: 10px; }
  .sarlavha::after {
    content: "";
    position: absolute; left: 0; bottom: 0;
    width: 60px; height: 4px;
    border-radius: 2px;
    background: #2563eb;
  }
</style>
<h2 class="sarlavha">Bizning kurslar</h2>
<p>Chiziq uchun HTML'ga ortiqcha teg qo'shilmadi.</p>
```

`position: absolute` haqida [alohida mavzu](/html-css/position) bor. Hozircha qolipini eslab qoling: ota — `relative`, bezak — `absolute`.

## Bosiladigan joyni kattalashtirish

Kichik ikonkali tugma telefonda barmoqqa mayda. Ko'rinishini o'zgartirmay, bosiladigan maydonni kengaytirish mumkin:

```css
.ikonka { position: relative; }
.ikonka::after { content: ""; position: absolute; inset: -10px; }
```

Psevdoelement — elementning qismi, uni bosish tugmani bosish bilan bir xil.

## content nimalarni qabul qiladi

| Qiymat | Natija |
| --- | --- |
| `"matn"` | Matn |
| `""` | Bo'sh quti |
| `attr(data-soni)` | HTML atributi qiymati |
| `url(belgi.svg)` | Rasm, o'lchamini boshqarish qiyin |
| `counter(qadam)` | Hisoblagich |
| `"↗" / ""` | Belgi va ekran o'quvchi uchun matni (bo'sh — aytilmasin) |

```html run height=190
<style>
  .qadamlar { counter-reset: qadam; }
  .qadamlar h3 { counter-increment: qadam; }
  .qadamlar h3::before { content: counter(qadam) "-qadam. "; color: #2563eb; }
  .belgi::after { content: attr(data-soni); margin-left: 6px; padding: 1px 8px; border-radius: 99px; background: #dc2626; color: white; }
</style>
<div class="qadamlar">
  <h3>Xamir qoring</h3>
  <h3>Tindiring</h3>
</div>
<p><span class="belgi" data-soni="3">Xabarlar</span></p>
```

Hisoblagich bo'limlarni o'zi raqamlaydi: orasiga yangisini qo'shsangiz, qolganlari suriladi.

## Mazmunni CSS'ga yozmang

`content` dagi matnni nusxalab bo'lmaydi, sahifadan qidirib topib bo'lmaydi, tarjimon o'girmaydi, CSS yuklanmasa yo'qoladi. Ekran o'quvchilarning ko'pi esa uni **o'qiydi**: «↗» o'rniga «shimoli-sharqqa strelka» deb aytishi mumkin.

Qoida: `content` — bezak uchun. Foydalanuvchi bilishi shart bo'lgan matn HTML'da turadi.

## Tayyor qismlar

```html run height=270
<style>
  .maqola::first-letter { font-size: 48px; font-weight: bold; float: left; line-height: 1; margin-right: 6px; color: #b45309; }
  li::marker { color: #dc2626; font-weight: bold; }
  input::placeholder { color: #64748b; font-style: italic; }
  ::selection { background: #fde68a; color: #0f172a; }
</style>
<p class="maqola">Non O'zbekiston dasturxonining markazida turadi. Shu matnni sichqoncha bilan belgilab ko'ring: rangi boshqacha.</p>
<ol><li>Birinchi</li><li>Ikkinchi</li></ol>
<input placeholder="Masalan: patir" aria-label="Mahsulot">
```

| Psevdoelement | Qism |
| --- | --- |
| `::first-letter`, `::first-line` | Birinchi harf, birinchi qator. Faqat blok elementda |
| `::marker` | Ro'yxat nuqtasi yoki raqami. Rang, shrift va `content` ishlaydi, fon va oraliq emas |
| `::placeholder` | Maydondagi namuna matni |
| `::selection` | Belgilangan matn |
| `::backdrop` | `<dialog>` ortidagi parda |
| `::file-selector-button` | Fayl tanlash tugmasi |

## Ishlamaydigan joylar

- `<img>`, `<input>`, `<br>` kabi **ichi yo'q** elementlarda `::before` va `::after` chiqmaydi: qutini joylashtirgani joy yo'q. Atrofiga o'rab turuvchi element kerak.
- Bir elementda bittadan `::before` va `::after` bo'ladi, uchinchisi yo'q.
- JavaScript'da `querySelector("p::before")` hech narsa topmaydi: bu DOM elementi emas. Unga hodisa ham qo'shib bo'lmaydi.
- Eski `:before` yozuvi hali ishlaydi. Yangilari faqat ikki ikki nuqta bilan.

DevTools'da ular Elements oynasida `::before` nomi bilan alohida qator bo'lib turadi, uslubini xuddi oddiy elementdek ko'rasiz.

## Xulosa

- `::before`, `::after` — element ichidagi xayoliy quti, `content` shart.
- O'lcham berish uchun `display` ni o'zgartiring.
- Bezak uchun, muhim matn uchun emas.
- `::marker`, `::placeholder`, `::selection`, `::first-letter` — tayyor qismlar.

--- task
HTML'ga tegmay, psevdoelementlar bilan bajaring:

1. Majburiy maydon yozuvi (`.majburiy`) **oxirida** qizil (`red`) ` *` belgisi chiqsin.
2. `.belgi` dan **oldin** 12×12 pikselli yashil (`green`) doira chiqsin: bo'sh `content`, `display: inline-block`, `border-radius: 50%`.
3. `.narx` oxiriga `data-birlik` atributidagi matn qo'shilsin (bo'sh joy bilan).
4. Ro'yxat raqamlari rangi `#2563eb` bo'lsin, matn rangi o'zgarmasin.
--- page
height=230
--- starter
<style>
</style>

<label class="majburiy" for="ism">Ism</label> <input id="ism" required>
<p class="belgi">Hozir ochiq</p>
<p class="narx" data-birlik="so'm">9 000</p>
<ol>
  <li>Tanlang</li>
  <li>To'lang</li>
</ol>
--- checks
const g = (s, p) => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return getComputedStyle(e, p); };
const m = g(".majburiy", "::after"), matn = c => c.replace(/^"|"$/g, "");
tekshir(!["none", "normal"].includes(m.content), ".majburiy::after chiqmadi: content yozilganmi?");
teng(matn(m.content).trim(), "*", ".majburiy::after content");
teng(m.color, "rgb(255, 0, 0)", "Yulduzcha rangi");
teng(document.querySelector(".majburiy").textContent, "Ism", "HTML'dagi yozuv");
const b = g(".belgi", "::before");
teng(b.content, "\"\"", ".belgi::before content (bo'sh satr)");
teng([b.display, b.width, b.height], ["inline-block", "12px", "12px"], "Doira: display, width, height");
teng([b.backgroundColor, b.borderTopLeftRadius], ["rgb(0, 128, 0)", "50%"], "Doira: fon va border-radius");
const n = g(".narx", "::after");
tekshir(/attr\(\s*data-birlik/.test(kod), "Birlikni attr(data-birlik) bilan oling");
tekshir(/so'm"?$/.test(n.content), ".narx::after da so'm chiqmadi");
tekshir(/^" /.test(n.content) || parseFloat(n.marginLeft) > 0, "Son bilan so'm orasida bo'sh joy bo'lsin");
teng(g("li", "::marker").color, "rgb(37, 99, 235)", "Raqam rangi (::marker)");
teng(g("li").color, "rgb(15, 23, 42)", "Band matni rangi");
--- solution
<style>
  .majburiy::after { content: " *"; color: red; }
  .belgi::before {
    content: "";
    display: inline-block;
    width: 12px; height: 12px;
    border-radius: 50%;
    background: green;
  }
  .narx::after { content: " " attr(data-birlik); }
  li::marker { color: #2563eb; }
</style>

<label class="majburiy" for="ism">Ism</label> <input id="ism" required>
<p class="belgi">Hozir ochiq</p>
<p class="narx" data-birlik="so'm">9 000</p>
<ol>
  <li>Tanlang</li>
  <li>To'lang</li>
</ol>
--- hints
- Har qutida content bo'lsin, doira uchun u bo'sh: content: "".
- Bir necha bo'lak yonma-yon yoziladi: content: " " attr(data-birlik).
- Ro'yxat raqami — li::marker.
