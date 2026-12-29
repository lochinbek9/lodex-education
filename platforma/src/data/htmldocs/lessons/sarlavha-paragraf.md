Odam sahifani boshidan oxirigacha o'qimaydi: sarlavhalarga ko'z yugurtirib, kerakli joyini topadi. Google ham, ekran o'qiydigan dastur ham xuddi shunday qiladi. Shuning uchun matnni sarlavha va paragraflarga ajratish HTML'ning eng muhim ishi.

## Olti daraja

```html run height=330
<h1>Uy bog'dorchiligi</h1>
<h2>Tuproq tayyorlash</h2>
<h3>Qum aralashtirish</h3>
<h4>To'rtinchi daraja</h4>
<h5>Beshinchi daraja</h5>
<h6>Oltinchi daraja</h6>
```

Raqam — **o'lcham emas, daraja**. `<h2>` — `<h1>` ning bo'limi, `<h3>` — `<h2>` ning bo'limi. Kitob mundarijasiga o'xshaydi:

- 1. Uy bog'dorchiligi (`h1`)
  - Tuproq tayyorlash (`h2`)
    - Qum aralashtirish (`h3`)
  - Sug'orish (`h2`)

## Uch qoida

1. **Sahifada bitta `<h1>`.** U «bu sahifa nima haqida» degan savolga javob beradi. Texnik jihatdan bir nechtasi ham xato emas, lekin bitta bo'lsa, hammaga tushunarli.
2. **Pastga tushganda daraja sakramaydi.** `<h2>` dan keyin `<h3>`, `<h4>` emas. Yuqoriga qaytishda sakrash mumkin: `<h4>` dan keyin yangi `<h2>` boshlansa — odatiy hol.
3. **O'lcham uchun daraja tanlanmaydi.** «`<h2>` katta chiqdi, `<h4>` qo'yaman» — eng keng tarqalgan xato. Kichik kerak bo'lsa, CSS'da `font-size` beriladi.

Ko'zi ojiz foydalanuvchi ekran o'quvchida bitta tugma bilan sarlavhadan sarlavhaga o'tadi va darajalarni eshitadi. Daraja sakrasa, u «bir bo'limni o'tkazib yubordimmi?» deb o'ylaydi.

Teskarisi ham xato: qalin qilingan oddiy matn sarlavha bo'lib **ko'rinadi**, lekin sarlavha **emas**:

```html
<!-- Noto'g'ri: mundarijada yo'q -->
<p><strong>Narxlar</strong></p>

<!-- To'g'ri -->
<h2>Narxlar</h2>
```

## Paragraf

`<p>` — bitta fikrni tashiydigan matn bo'lagi. Brauzer paragraflar orasida bo'sh joy qoldiradi.

```html run height=150
<p>Lola piyozchalari kuzda, birinchi sovuqdan bir oy oldin ekiladi.</p>
<p>Chuqurligi piyozcha bo'yining uch barobariga teng bo'lsin.
Kodda yangi satrdan yozganim bilan bu matn shu paragraf ichida davom etadi.</p>
```

- Paragraf ichida **blok element turolmaydi**: ro'yxat, jadval, `<div>` yoki boshqa `<p>` kelsa, brauzer paragrafni shu joyda yopadi.
- Oraliq ochish uchun bo'sh `<p></p>` qo'ymang, oraliq — CSS ishi (`margin`).

## br: satrning o'zi ma'noli bo'lganda

`<br>` satrni uzadi, paragrafni tugatmaydi. U faqat satr bo'linishi **mazmunning qismi** bo'lgan joyda kerak: manzil, she'r, pochta yorlig'i.

```html run height=110
<p>
  Non do'koni<br>
  Amir Temur ko'chasi, 12-uy<br>
  Toshkent, 100000
</p>
```

Ikki paragraf orasini `<br><br>` bilan ochish — xato: ekran o'quvchi ikki alohida fikrni bitta deb o'qiydi, oraliqni CSS'dan boshqarib ham bo'lmaydi.

## hr: mavzu almashdi

`<hr>` chiziq bo'lib ko'rinadi, ma'nosi esa «shu yerda mavzu o'zgardi»: hikoyada voqea joyi almashganda, maqola oxiridagi izohdan oldin. Bo'limlar sarlavha bilan ajratilgan bo'lsa, `<hr>` ortiqcha. Shunchaki bezak chizig'i kerak bo'lsa, CSS'da `border` beriladi.

## pre: bo'sh joylar saqlansin

`<pre>` ichida bo'sh joy va satrlar yozilganidek qoladi:

```html run height=130
<pre>
Mahsulot    Narxi
Non          4000
Patir        9000
</pre>
```

U asosan **kod** ko'rsatish uchun: `<pre><code>...</code></pre>`. Haqiqiy jadval uchun esa [jadval teglari](/html-css/jadvallar) bor: `<pre>` dagi ustunlar telefonda sig'maydi va ekran o'quvchiga tushunarsiz.

## Blok va satr ichidagi elementlar

Elementlar odatda ikki xil joylashadi:

| | Blok | Satr ichida |
| --- | --- | --- |
| Joylashuvi | Yangi satrdan, butun kenglikni oladi | Matn oqimida, o'z kengligicha |
| Misollar | `h1`–`h6`, `p`, `ul`, `table`, `div` | `a`, `strong`, `em`, `code`, `span` |
| Ichida nima turadi | Blok va satr ichidagilar (`p` va `h1`–`h6` dan tashqari) | Matn va satr ichidagilar |

`p` va `h1`–`h6` — blok, lekin ichida **faqat matn va satr ichidagi elementlar** turadi. `<h2><p>...</p></h2>` xato.

`<div>` va `<span>` — ma'nosiz qutilar: birinchisi blok, ikkinchisi satr ichida. Ular faqat uslub berish uchun, mosroq teg topilmaganda ishlatiladi.

## Yaxshi sarlavha

- Bo'limning mazmunini aytadi: «Umumiy ma'lumot» emas, «Yetkazib berish narxi».
- Yolg'iz o'qilganda ham tushunarli: foydalanuvchi ko'pincha faqat sarlavhalarni ko'radi.
- Oxirida nuqta qo'yilmaydi.
- Katta harflar bilan yozilmaydi (`NARXLAR`). Shunday ko'rinish kerak bo'lsa, CSS'da `text-transform: uppercase`. Ba'zi ekran o'quvchilar katta harfli so'zni harflab o'qiydi.

## Xulosa

- `h1` bitta, darajalar sakramaydi, daraja o'lcham uchun tanlanmaydi.
- `p` — bitta fikr, ichida blok element turmaydi.
- `br` faqat satr bo'linishi ma'noli joyda, `hr` — mavzu almashganda, `pre` — kod uchun.

--- task
Matn qalin yozuv va `<br>` bilan «chiroyli» qilingan, lekin tuzilmasi yo'q. Uni to'g'ri belgilang:

- `Choy damlash` — sahifaning asosiy sarlavhasi;
- `Suv` va `Vaqt` — uning bo'limlari, `Ko'k choy` va `Qora choy` — `Vaqt` ning ichki bo'limlari;
- har bir gap o'z paragrafida, jami **to'rtta** `<p>`;
- `<br>`, `<strong>` va `<b>` qolmasin.
--- page
height=360
--- starter
<strong>Choy damlash</strong><br><br>
<b>Suv</b><br>
Suv qaynagach, bir daqiqa tindiring.<br><br>
<b>Vaqt</b><br>
Damlash vaqti choy turiga bog'liq.<br><br>
<b>Ko'k choy</b><br>
Uch daqiqa yetadi.<br><br>
<b>Qora choy</b><br>
Besh daqiqagacha damlanadi.
--- checks
const toza = s => s.trim().replace(/\s+/g, " ").replace(/[’‘ʻ]/g, "'");
const hs = [...document.querySelectorAll("h1,h2,h3,h4,h5,h6")].map(h => `${h.tagName.toLowerCase()} ${toza(h.textContent)}`);
tekshir(document.querySelectorAll("h1").length === 1, `Bitta <h1> kerak, hozir ${document.querySelectorAll("h1").length} ta`);
teng(hs, ["h1 Choy damlash", "h2 Suv", "h2 Vaqt", "h3 Ko'k choy", "h3 Qora choy"], "Sarlavhalar");
const ps = [...document.querySelectorAll("p")].map(p => toza(p.textContent));
teng(ps, ["Suv qaynagach, bir daqiqa tindiring.", "Damlash vaqti choy turiga bog'liq.", "Uch daqiqa yetadi.", "Besh daqiqagacha damlanadi."], "Paragraflar");
teng(document.querySelectorAll("br, strong, b").length, 0, "Qolgan <br>, <strong>, <b> soni");
--- solution
<h1>Choy damlash</h1>

<h2>Suv</h2>
<p>Suv qaynagach, bir daqiqa tindiring.</p>

<h2>Vaqt</h2>
<p>Damlash vaqti choy turiga bog'liq.</p>

<h3>Ko'k choy</h3>
<p>Uch daqiqa yetadi.</p>

<h3>Qora choy</h3>
<p>Besh daqiqagacha damlanadi.</p>
--- hints
- Avval qog'ozda mundarija tuzing: qaysi sarlavha qaysining ichida?
- Suv va Vaqt bir xil darajada, demak ikkalasi ham h2.
- Ko'k choy va Qora choy Vaqt bo'limining ichida, ular h3.
