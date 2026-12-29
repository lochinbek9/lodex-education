## hodisa-kirish
`b.onclick = salom()` yozuvida xato nimada?
- `onclick` kichik harfda yozilmaydi
+ Funksiya darhol chaqirilib ketadi
- `salom` strelka funksiya bo'lishi kerak
- `onclick` faqat HTML'da ishlaydi
> Ishlovchiga funksiyaning o'zi beriladi: `b.onclick = salom`.

## hodisa-kirish
`b.addEventListener("click", () => salom())` ishlovchisini qanday olib tashlash mumkin?
- `b.removeEventListener("click", () => salom())`
- `b.removeEventListener("click")`
- `b.onclick = null`
+ Hech qaysi biri bilan: funksiyaga havola saqlanmagan
> O'chirish uchun aynan o'sha funksiya kerak. Uni o'zgaruvchida saqlang yoki `signal` ishlating.

## hodisa-kirish
Ishlovchi faqat birinchi bosishda ishlashi uchun qaysi sozlama kerak?
- `{ passive: true }`
- `{ capture: true }`
+ `{ once: true }`
- `{ single: true }`
> `once` ishlovchini birinchi chaqiruvdan keyin o'zi olib tashlaydi.

## kotarilish
Tugma ichidagi `<i>` bosildi, ishlovchi tugmada. `e.target` nima?
+ `<i>`
- Tugma
- `document`
- `null`
> `target` — hodisa boshlangan eng ichki element. Tugma — `e.currentTarget`.

## kotarilish
`stopPropagation()` nimani to'xtatadi?
- Brauzerning standart amalini
- Shu elementdagi qolgan ishlovchilarni
+ Hodisaning otalarga ko'tarilishini
- Keyingi bosishlarni
> Standart amal uchun `preventDefault`, shu elementdagi boshqalar uchun `stopImmediatePropagation`.

## delegatsiya
Ro'yxatga keyin qo'shilgan `li` larda ham bosish ishlashi uchun eng qulay yo'l qaysi?
- Har yangi `li` ga `onclick` yozish
- Ro'yxatni har soniyada qayta tekshirish
- `li` larni `innerHTML` bilan qayta yaratish
+ `ul` ga bitta ishlovchi qo'yib, `closest("li")` ishlatish
> Hodisa ko'tariladi, shuning uchun ota hamma bolani, kelajakdagisini ham eshitadi.

## delegatsiya
Topshirishda `e.target.tagName === "LI"` o'rniga nega `closest("li")` olinadi?
- `tagName` eskirgan
+ Bosilgan joy `li` ichidagi boshqa teg bo'lishi mumkin
- `closest` tezroq ishlaydi
- `tagName` kichik harfda qaytadi
> `<li><b>Matn</b></li>` da `b` bosilsa, `target` — `b`.

## standart-amal
Forma yuborilganda sahifa yangilanmasligi uchun nima qilinadi?
+ `submit` da `e.preventDefault()`
- `submit` da `e.stopPropagation()`
- `click` da `return true`
- Formadan `action` ni o'chirish
> `action` bo'lmasa ham forma shu manzilning o'ziga yuboriladi.

## standart-amal
`{ passive: true }` nimani bildiradi?
- Ishlovchi faqat bir marta ishlaydi
- Hodisa ko'tarilmaydi
+ Ishlovchi `preventDefault` chaqirmaydi
- Ishlovchi fonda ishlaydi
> Brauzer kutib turmasdan aylantiraveradi, telefonda sahifa silliq suriladi.

## ozimizning-hodisalar
`el.dispatchEvent(new CustomEvent("tayyor"))` yuborildi, `document` dagi ishlovchi eshitmadi. Nega?
- `CustomEvent` ni faqat `window` eshitadi
+ `bubbles: true` berilmagan
- Nomda ikki nuqta yo'q
- `detail` bo'sh
> Kod yaratgan hodisa sukut bo'yicha ko'tarilmaydi.

## ozimizning-hodisalar
`dispatchEvent` qachon `false` qaytaradi?
- Hech kim tinglamayotganda
- Element sahifada bo'lmaganda
- Ishlovchi `false` qaytarganda
+ Ishlovchi `preventDefault` chaqirganda
> Buning uchun hodisa `cancelable: true` bilan yaratilgan bo'lishi kerak.
