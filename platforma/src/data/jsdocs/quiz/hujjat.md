## brauzer-muhiti
Qaysi biri JavaScript tilining o'ziga emas, brauzerga tegishli?
+ `document`
- `Map`
- `Promise`
- `JSON`
> `document` — DOM qismi, uni brauzer beradi. Qolgani til standartida, Node.js da ham bor.

## brauzer-muhiti
Brauzerda yozilgan `document.querySelector("p")` Node.js da nega xato beradi?
- Node.js `querySelector` ni boshqacha nomlaydi
+ Node.js da sahifa, demak, `document` ham yo'q
- Node.js faqat modullarni ishga tushiradi
- Node.js da avval `window` ni yoqish kerak
> Til bir xil, muhit boshqa: Node.js fayl va tarmoqni beradi, sahifani emas.

## dom-daraxti
`<ul>` va birinchi `<li>` orasidagi yangi qator DOM'da nimaga aylanadi?
- Hech nimaga, tashlab yuboriladi
- Izoh tuguniga
+ Matn tuguniga
- Bo'sh elementga
> Bo'shliq va yangi qator ham matn. Shuning uchun `firstChild` kutilmaganda matn bo'lib chiqadi.

## dom-daraxti
HTML'da `<table>` ichiga `<tbody>` yozilmadi. DOM'da nima bo'ladi?
+ Brauzer `<tbody>` ni o'zi qo'shadi
- Jadval chizilmaydi
- Qatorlar `<thead>` ga tushadi
- Konsolda xato chiqadi
> Brauzer HTML'ni tuzatib o'qiydi, DOM'da qatorlar doim `tbody` (yoki `thead`, `tfoot`) ichida.

## dom-boylab
Bo'shliqdan hosil bo'lgan matn tugunlarini hisobga olmasdan birinchi bolani qaysi xossa beradi?
- `firstChild`
- `childNodes[0]`
+ `firstElementChild`
- `parentElement`
> `Element` so'zi bor xossalar faqat elementlar bo'ylab yuradi.

## dom-boylab
`el.childNodes.map(...)` nega xato beradi?
- `childNodes` faqat matnlarni saqlaydi
+ `childNodes` massiv emas, unda `map` yo'q
- `map` faqat sonlar bilan ishlaydi
- Avval `childNodes()` deb chaqirish kerak
> Bu to'plam (`NodeList`). `[...el.childNodes].map(...)` ishlaydi.

## element-qidirish
`el.closest(".karta")` qayerdan qidiradi?
- Faqat `el` ning bolalaridan
- Butun hujjatdan
- `el` ning qo'shnilaridan
+ `el` ning o'zidan boshlab tepaga
> `closest` o'zini ham tekshiradi, keyin otalar bo'ylab yuradi, topilmasa `null`.

## element-qidirish
`querySelectorAll` natijasi sahifaga yangi mos element qo'shilgach nima bo'ladi?
+ O'zgarmaydi
- Yangi element oxiriga qo'shiladi
- Bo'shab qoladi
- Xato beradi
> U chaqirilgan paytdagi holatni saqlaydi. «Jonli» to'plamni `getElementsBy...` beradi.

## tugun-xossalari
Foydalanuvchi yozgan izohni sahifada ko'rsatishning xavfsiz yo'li qaysi?
- `el.innerHTML = izoh`
+ `el.textContent = izoh`
- `el.outerHTML = izoh`
- `el.insertAdjacentHTML("beforeend", izoh)`
> Qolgan uchtasi satrni HTML deb o'qiydi va undagi begona kod ishlab ketishi mumkin.

## tugun-xossalari
`el.innerHTML += "<p>yangi</p>"` ning kamchiligi nima?
- Yangi `<p>` matn bo'lib ko'rinadi
- `+=` DOM xossalarida ishlamaydi
+ Ichidagi hamma element qayta yaratiladi
- Yangi `<p>` boshiga qo'shiladi
> Eski elementlar yo'qoladi: hodisa ishlovchilari va maydonga yozilgan matn ham.

## atribut-va-xossa
`<input value="a">` maydoniga foydalanuvchi `b` deb yozdi. `getAttribute("value")` nima beradi?
- `"b"`
+ `"a"`
- `"ab"`
- `null`
> Atribut boshlang'ich qiymatni saqlaydi, hozirgisi — `input.value` xossasida.

## atribut-va-xossa
`<button disabled="false">` tugmasi qanday bo'ladi?
- Ishlaydi
- Faqat klaviaturada ishlaydi
- Ko'rinmaydi
+ O'chiq bo'ladi
> Mantiqiy atributda qiymat emas, atributning borligi muhim.

## atribut-va-xossa
`data-narx-turi` atributi `dataset` da qanday nomda turadi?
+ `narxTuri`
- `narx-turi`
- `dataNarxTuri`
- `narx_turi`
> `data-` tushib qoladi, chiziqchadan keyingi harf kattalashadi.

## hujjatni-ozgartirish
Sahifada bor elementni boshqa joyga `append` qilsak nima bo'ladi?
- Nusxasi qo'shiladi
- Xato chiqadi
+ Yangi joyga ko'chadi
- Hech narsa o'zgarmaydi
> Element bir vaqtda bitta joyda turadi, eski joyidan o'zi olinadi.

## hujjatni-ozgartirish
`el.append("<b>salom</b>")` nima qo'shadi?
- Qalin yozilgan so'zni
+ Teglari ko'rinib turgan matnni
- Bo'sh `<b>` elementini
- Hech narsa, xato chiqadi
> `append` ga berilgan satr matn tuguniga aylanadi. HTML uchun `insertAdjacentHTML` bor.

## uslub-va-klass
CSS'da `#p { color: green }` yozilgan. `p.style.color` nima beradi?
- `"green"`
- `"rgb(0, 128, 0)"`
+ Bo'sh satr
- `undefined`
> `style` faqat `style` atributida yozilganini ko'radi. Haqiqiy qiymat — `getComputedStyle(p).color`.

## uslub-va-klass
`el.style.width = 100` nega ishlamaydi?
+ O'lchov birligi yo'q
- `width` faqat o'qiladi
- Qiymat katta harfda bo'lishi kerak
- Avval klass qo'shish kerak
> `"100px"` yozish kerak. Birliksiz qiymatni brauzer jimgina tashlab yuboradi.

## element-olchami
Eni 200px, `padding` 10px, hoshiyasi 5px (`box-sizing: content-box`) elementda `offsetWidth` nechchi?
- 200
- 220
+ 230
- 215
> 200 + 2·10 + 2·5. `clientWidth` esa hoshiyasiz, ya'ni 220.

## element-olchami
Blok pastigacha aylantirilganini qaysi shart to'g'ri tekshiradi?
- `scrollTop === scrollHeight`
- `clientHeight === scrollHeight`
- `scrollTop > clientHeight`
+ `scrollHeight - scrollTop - clientHeight < 1`
> `scrollTop` kasr bo'lishi mumkin, shuning uchun aniq tenglik emas, `< 1` ishlatiladi.

## oyna-olchami
Aylantirish chizig'isiz foydali enni nima beradi?
- `window.innerWidth`
+ `document.documentElement.clientWidth`
- `window.scrollX`
- `document.body.scrollWidth`
> `innerWidth` chiziqni ham qo'shib hisoblaydi.

## koordinatalar
Sahifa 300 piksel pastga aylantirildi. Elementning `getBoundingClientRect().top` qiymati nima bo'ladi?
- O'zgarmaydi
- 300 ga oshadi
+ 300 ga kamayadi
- 0 ga teng bo'ladi
> Bu koordinata oynaga nisbatan. Hujjatga nisbatan o'rni uchun `scrollY` qo'shiladi.

## koordinatalar
`getBoundingClientRect` qaysi CSS joylashuvi bilan to'g'ridan-to'g'ri mos?
+ `position: fixed`
- `position: relative`
- `position: static`
- `float: left`
> Ikkalasi ham ko'rinadigan maydonning chap yuqori burchagidan hisoblanadi.
