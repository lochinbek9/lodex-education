## sarlavha-paragraf
Bo'lim sarlavhasi `<h2>` juda katta ko'rinyapti. To'g'ri yechim qaysi?
+ `<h2>` qoladi, o'lchami CSS'da kichraytiriladi
- `<h4>` ga almashtiriladi
- `<p><strong>` ga almashtiriladi
- `<h2>` ichidagi matn to'liq `<small>` tegiga o'raladi
> Raqam — daraja, o'lcham emas. Darajani sakratish mundarijani buzadi.

## sarlavha-paragraf
Qaysi tartib to'g'ri?
+ `h1`, `h2`, `h3`, `h2`
- `h1`, `h3`, `h2`, `h3`
- `h2`, `h1`, `h2`, `h3`
- `h1`, `h2`, `h4`, `h4`
> Pastga tushganda daraja sakramaydi, yuqoriga istalgancha qaytish mumkin.

## sarlavha-paragraf
`<br>` qayerda o'rinli?
+ Pochta manzilining qatorlari orasida
- Ikki paragraf orasini ochish uchun
- Ro'yxat bandlarini ajratish uchun
- Sarlavhadan keyin bo'sh joy qoldirish uchun
> `<br>` satr bo'linishi mazmunning qismi bo'lganda ishlatiladi. Oraliq — CSS ishi.

## royxatlar
Ichki ro'yxat qayerga yoziladi?
+ Tegishli `<li>` ning ichiga
- `<li>` yopilgandan keyin, tashqi `<ul>` ichiga
- Tashqi `<ul>` dan keyin
- Alohida `<div>` ichiga
> `<ul>` ning bevosita bolasi faqat `<li>` bo'ladi, `<li>` ichida esa hamma narsa turishi mumkin.

## royxatlar
Mahsulotning xususiyatlari: ekran — 14 dyuym, xotira — 16 GB. Qaysi teg mos?
+ `<dl>`
- `<ol>`
- `<ul>`
- `<pre>`
> Nom va izoh juftliklari uchun `<dl>`, ichida `<dt>` va `<dd>`.

## havolalar
`kurslar/html.html` sahifasidan ildizdagi `aloqa.html` ga nisbiy yo'l qanday bo'ladi?
+ `../aloqa.html`
- `aloqa.html`
- `./aloqa.html`
- `kurslar/aloqa.html`
> `../` bir papka yuqoriga chiqadi. `./` — hozirgi papkaning o'zi.

## havolalar
`<a href="www.misol.uz">` bosilganda `404` chiqdi. Nega?
+ Protokolsiz yozuv nisbiy yo'l hisoblanadi
- `www` li manzillar endi ishlamaydi
- `target="_blank"` yozilmagan
- Domen oxirida qiyshiq chiziq bo'lishi shart
> Brauzer hozirgi papkadan `www.misol.uz` degan faylni qidiradi. `https://` kerak.

## havolalar
Menyuni ochadigan element nima bo'lishi kerak?
+ `<button>`
- `<a href="#">`
- `<a>` href'siz
- `<span onclick="...">`
> Joyga olib borsa havola, shu joyda ish bajarsa tugma.

## matn-manosi
"Gazni yopishni unutmang!" ogohlantirishi uchun qaysi teg mos?
+ `<strong>`
- `<b>`
- `<em>`
- `<mark>`
> `<strong>` — muhim yoki shoshilinch. `<b>` faqat ko'zga tashlaydi, `<em>` gap urg'usini bildiradi.

## matn-manosi
`<time>` elementidagi `datetime` nima uchun kerak?
+ Sanani dasturlar tushunadigan ko'rinishda berish uchun
- Sanani sahifada boshqa tilda ko'rsatish uchun
- Matnni har kuni avtomatik yangilab turish uchun
- Sanani qalin qilish uchun
> Odam teg orasidagi matnni o'qiydi, dastur `datetime` ni.

## belgilar-va-til
Sahifada `<p>` yozuvining o'zi ko'rinishi uchun nima yoziladi?
+ `&lt;p&gt;`
- `<code><p></code>`
- `"<p>"`
- `<!-- <p> -->`
> `<code>` belgilarni almashtirmaydi, ichidagi teg baribir ishlaydi.

## belgilar-va-til
`25&nbsp;km` nima beradi?
+ Son va birlik ikki satrga bo'linmaydi
- Ular orasida kengroq joy qoladi
- Matn qidiruvda topilmaydi
- Matn bir xil enli shriftda chiqadi
> Uzilmas bo'sh joy oddiysidek ko'rinadi, faqat satr shu yerda uzilmaydi.

## belgilar-va-til
Qidiruvga `o'qituvchi` yozildi, sahifadagi `oʻqituvchi` topilmadi. Sabab nima?
+ Apostroflar kompyuter uchun har xil belgi
- Qidiruv lotin harflarini tushunmaydi
- Sahifada `lang="uz"` yozilmagan
- So'z juda uzun
> Solishtirishdan oldin hamma apostrof ko'rinishlari bittasiga keltiriladi.
