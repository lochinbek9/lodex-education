## forma-elementlari
`<input type="number">` ga 5 yozildi. `typeof input.value` nima?
- `"number"`
+ `"string"`
- `"object"`
- `"undefined"`
> `value` doim satr. Son uchun `valueAsNumber` yoki `Number(...)`.

## forma-elementlari
Belgilanmagan `checkbox` `FormData` da qanday ko'rinadi?
- `false` bo'lib
- `"off"` bo'lib
- Bo'sh satr bo'lib
+ Umuman bo'lmaydi
> Shuning uchun `has(nom)` bilan tekshiriladi.

## forma-elementlari
Ko'p tanlovli `<select multiple>` dan hamma tanlanganlar qanday olinadi?
- `select.value`
+ `select.selectedOptions`
- `select.selectedIndex`
- `select.options.value`
> `value` va `selectedIndex` faqat birinchisini beradi.

## fokus
Formadagi hamma maydon fokusini bitta ishlovchi bilan kuzatish uchun qaysi hodisa kerak?
- `focus`
- `blur`
+ `focusin`
- `change`
> `focus` va `blur` ko'tarilmaydi, `focusin` va `focusout` ko'tariladi.

## fokus
Element Tab bilan topilmasin, lekin `el.focus()` ishlasin. Qaysi `tabindex` kerak?
+ `-1`
- `0`
- `1`
- `null`
> `0` — odatdagi tartibda Tab bilan ham topiladi.

## ozgarish-hodisalari
Matn maydonida `change` qachon keladi?
- Har harfda
- Faqat Enter bosilganda
- Kod `value` ni o'zgartirganda
+ Maydondan chiqilganda, qiymat o'zgargan bo'lsa
> Har harfda keladigani — `input`. Kod yozgan qiymat esa hech birini bermaydi.

## ozgarish-hodisalari
Slayder surilayotgan paytda natija uzluksiz yangilansin. Qaysi hodisa kerak?
- `change`
+ `input`
- `mouseup`
- `blur`
> `range` da `change` faqat qo'yib yuborilganda keladi.

## forma-yuborish
`forma.submit()` va `forma.requestSubmit()` farqi nima?
- `submit()` faqat eski brauzerlarda ishlaydi
- `requestSubmit()` serverga yubormaydi
+ `submit()` tekshiruv va `submit` hodisasini o'tkazib yuboradi
- `requestSubmit()` formani tozalab yuboradi
> `requestSubmit()` tugma bosilgandek ishlaydi.

## forma-yuborish
`setCustomValidity("Xato")` dan keyin maydonni yana to'g'ri deb belgilash uchun nima qilinadi?
- `maydon.value` ga yangi qiymat yoziladi
- `forma.reset()` chaqiriladi
- `checkValidity()` chaqiriladi
+ `setCustomValidity("")` chaqiriladi
> Bo'sh satr xatoni olib tashlaydi, aks holda forma yuborilmaydi.

## forma-yuborish
Forma ichidagi `<button>Yashirish</button>` bosilsa, nega sahifa yangilanadi?
+ `type` yozilmasa, u yuborish tugmasi
- Tugmada `onclick` yo'q
- Formada `action` yozilmagan
- `button` faqat formadan tashqarida ishlaydi
> `type="button"` yozing.
