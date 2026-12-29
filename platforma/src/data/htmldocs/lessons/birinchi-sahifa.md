HTML sahifa — oddiy matn fayli. Uni yozish uchun maxsus dastur ham, internet ham shart emas. Bu mavzuda tilning butun grammatikasini ko'ramiz, u juda qisqa.

## Teg va element

```html run height=60
<p>Bugun birinchi sahifamni yozdim.</p>
```

- `<p>` — **ochiluvchi teg**: paragraf shu yerdan boshlanadi;
- `</p>` — **yopiluvchi teg**: shu yerda tugaydi, `/` belgisiga e'tibor bering;
- hammasi birga, matni bilan — **element**.

Teg — bu belgi, element — belgilangan narsaning o'zi. Kundalik suhbatda ko'pincha ikkalasi ham «teg» deyiladi, lekin farqini bilish hujjatlarni o'qishda yordam beradi.

## Atribut

Elementga qo'shimcha ma'lumot **atribut** bilan beriladi. U faqat ochiluvchi tegda yoziladi:

```html run height=60
<a href="https://developer.mozilla.org" target="_blank" title="Ochiq qo'llanma">MDN hujjatlari</a>
```

- `href` — atribut nomi, tenglikdan keyin qo'shtirnoq ichida — qiymati;
- atributlar bo'sh joy bilan ajratiladi, tartibi ahamiyatsiz;
- ba'zi atributlar qiymatsiz yoziladi: `<input disabled>`. Bunday **mantiqiy atribut** borligining o'zi «ha» degani. `disabled="false"` deb yozsangiz ham maydon **o'chiq** bo'ladi, yoqish uchun atributni butunlay olib tashlash kerak.

```html run height=70
<input value="Oddiy">
<input value="O'chiq" disabled>
<input value="Bu ham o'chiq" disabled="false">
<script>
  console.log([...document.querySelectorAll("input")].map(i => i.disabled).join(" ")); // false true true
</script>
```

Qo'shtirnoqni tashlab ketish mumkin bo'lgan holatlar bor, lekin doim yozing: qiymatda bo'sh joy paydo bo'lishi bilan qo'shtirnoqsiz atribut buziladi.

## Ichma-ich joylash

Element ichida boshqa element turishi mumkin. Qoida bitta: **oxirgi ochilgan birinchi yopiladi**, quti ichidagi quti kabi.

```html
<p>Bu <strong>juda <em>muhim</em></strong> gap.</p>
```

```html
<!-- Noto'g'ri: strong em dan oldin yopilgan -->
<p>Bu <strong>juda <em>muhim</strong></em> gap.</p>
```

Tashqaridagi element **ota**, ichidagisi **bola** deyiladi. Har darajani ikki bo'sh joy bilan surib yozsangiz, qayer yopilmaganini ko'z darrov topadi:

```html
<ul>
  <li>Birinchi</li>
  <li>
    Ikkinchi
    <ul>
      <li>Ikkinchining ichida</li>
    </ul>
  </li>
</ul>
```

## Yopilmaydigan elementlar

Ba'zi elementlarning ichi bo'lmaydi, ular **bo'sh elementlar** deyiladi va yopiluvchi tegi yo'q:

| Element | Vazifasi |
| --- | --- |
| `<br>` | Satrni uzish |
| `<hr>` | Mavzular orasidagi ajratish chizig'i |
| `<img>` | Rasm |
| `<input>` | Forma maydoni |
| `<meta>`, `<link>` | Sahifa haqida ma'lumot |

`<br/>` deb yozish ham uchraydi. HTML'da bu qiyshiq chiziqning ta'siri yo'q. Lekin `<div/>` elementni **yopmaydi**: brauzer uni oddiy `<div>` deb o'qiydi va davomidagi hamma narsani ichiga oladi.

## Bo'sh joylar birlashadi

Kodda nechta bo'sh joy yoki yangi satr qo'ysangiz ham, brauzer bittasini ko'rsatadi:

```html run height=60
<p>Bu     yerda
   ko'p


   bo'sh joy bor.</p>
```

Shuning uchun kodni xohlagancha tekislash mumkin, sahifa o'zgarmaydi. Satrni ataylab uzish kerak bo'lsa `<br>`, bo'sh joylarni saqlash kerak bo'lsa `<pre>` bor.

## Izoh

`<!--` va `-->` orasidagi matn sahifada ko'rinmaydi:

```html
<!-- Narxlar har oy boshida yangilanadi -->
<p>Oylik to'lov: 200 000 so'm</p>
```

Izoh faqat **ko'rinmaydi**, yashirin emas: sahifa kodini ochgan har kim uni o'qiydi. Parol, ichki izoh yoki mijoz haqidagi gapni hech qachon izohga yozmang.

## Katta-kichik harf

`<P>` va `<p>` brauzer uchun bir xil, ammo hamma kichik harfda yozadi. Fayl nomlari esa boshqacha: ko'p serverlarda `Rasm.jpg` va `rasm.jpg` — **ikki xil** fayl. Kompyuteringizda ishlab, serverda `404` bo'lishining eng ko'p sababi shu. Fayl nomida faqat kichik lotin harflari, raqam va chiziqcha ishlating: `birinchi-sahifa.html`.

## O'z kompyuteringizda

1. **VS Code** kabi kod muharririni o'rnating. Word mos kelmaydi: u matnga o'zining ko'rinmas belgilarini qo'shadi.
2. `sayt` papkasini oching, ichida `index.html` faylini yarating.
3. Kodni yozing va saqlang.
4. Faylni ikki marta bosing, u brauzerda ochiladi. Har o'zgartirishdan keyin saqlab, sahifani yangilang.

`index.html` — kelishilgan nom: manzilda fayl ko'rsatilmasa, server shu faylni beradi. Shuning uchun `misol.uz/` deb yozsangiz, aslida `misol.uz/index.html` ochiladi.

VS Code'dagi **Live Server** kengaytmasi har saqlaganda sahifani o'zi yangilaydi.

## Ko'p uchraydigan xatolar

- **Yopilmagan teg.** `<strong>` yopilmasa, sahifaning qolgan qismi ham qalin bo'lib ketadi.
- **Yopilmagan qo'shtirnoq.** `<a href="/narxlar>` — brauzer keyingi qo'shtirnoqqacha hamma narsani manzil deb o'ylaydi, matn yo'qoladi.
- **Fayl turi `.txt`.** Windows kengaytmani yashirgan bo'lsa, `index.html.txt` chiqib qolishi mumkin. Muharrirda saqlang.

## Xulosa

- Element = ochiluvchi teg + mazmun + yopiluvchi teg.
- Atribut faqat ochiluvchi tegda, qiymati qo'shtirnoqda. Mantiqiy atributning borligi — «ha».
- Oxirgi ochilgan birinchi yopiladi.
- Bo'sh joylar bittaga birlashadi, izoh ko'rinmaydi, lekin yashirin emas.

--- task
Kodda to'rtta xato bor: ketma-ketligi buzilgan teglar, yopilmagan `<strong>`, atribut qo'shtirnog'i va `disabled`. Tuzating, sahifa shunday bo'lsin:

- birinchi paragrafda `ertaga` so'zi `<strong>` ichidagi `<em>` da;
- ikkinchi paragrafda faqat `18:00` qalin;
- havola `/dastur` ga olib boradi, matni `Dasturni ko'rish`;
- maydon **yoqilgan**: unga yozib bo'lsin.
--- page
height=190
--- starter
<p>Uchrashuv <strong><em>ertaga</strong></em> bo'ladi.</p>
<p>Boshlanishi: <strong>18:00. Kechikmang.</p>
<p><a href="/dastur>Dasturni ko'rish</a></p>
<p><input placeholder="Ismingiz" disabled="false"></p>
--- checks
const ps = document.querySelectorAll("p");
tekshir(ps.length >= 4, `Sahifada 4 ta paragraf bo'lishi kerak, hozir ${ps.length} ta. Yopilmagan qo'shtirnoq bormi?`);
const em = document.querySelector("strong > em");
tekshir(em && em.textContent.trim() === "ertaga", "\"ertaga\" so'zi <strong> ichidagi <em> da bo'lsin");
tekshir(/<strong>\s*<em>\s*ertaga\s*<\/em>\s*<\/strong>/i.test(kod), "Oxirgi ochilgan birinchi yopiladi: avval </em>, keyin </strong>");
const s = ps[1].querySelectorAll("strong");
tekshir(s.length === 1 && s[0].textContent.trim().replace(/\.$/, "") === "18:00", "Ikkinchi paragrafda faqat 18:00 <strong> ichida bo'lsin");
const a = document.querySelector("a");
tekshir(a && a.getAttribute("href") === "/dastur", "Havolaning href qiymati /dastur bo'lsin, qo'shtirnoqni yoping");
teng(a.textContent.trim().replace(/[’‘ʻ]/g, "'"), "Dasturni ko'rish", "Havola matni");
const i = document.querySelector("input");
tekshir(i, "Matn maydoni (<input>) joyida qolsin");
tekshir(!i.disabled, "Maydon hali o'chiq: disabled=\"false\" ham o'chiradi, atributni butunlay olib tashlang");
tekshir((kod.match(/<strong>/g) || []).length === (kod.match(/<\/strong>/g) || []).length, "Har <strong> uchun bitta </strong> kerak");
--- solution
<p>Uchrashuv <strong><em>ertaga</em></strong> bo'ladi.</p>
<p>Boshlanishi: <strong>18:00</strong>. Kechikmang.</p>
<p><a href="/dastur">Dasturni ko'rish</a></p>
<p><input placeholder="Ismingiz"></p>
--- hints
- Birinchi qatorda oxirgi ochilgan teg em, demak u birinchi yopilishi kerak.
- 18:00 dan keyin darhol yopiluvchi strong qo'ying, nuqta undan tashqarida qolsin.
- href="/dastur dan keyin yopuvchi qo'shtirnoq tushib qolgan.
- disabled qiymatidan qat'i nazar maydonni o'chiradi. Atributni o'chirib tashlang.
