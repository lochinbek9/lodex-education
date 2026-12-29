## flex-asoslari
Otaga `display: flex` yozildi. Kim yonma-yon turadi?
+ Faqat bevosita bolalari
- Ichidagi hamma elementlar, nevaralar ham
- Otaning o'zi va uning qo'shnilari
- Faqat `flex` klassi berilganlari
> Nevaralar o'z otasining oqimida qoladi, ularga alohida `flex` kerak.

## flex-asoslari
`flex-direction: column` bo'lganda `justify-content` qaysi yo'nalishda ishlaydi?
+ Vertikal
- Gorizontal
- Ikkala yo'nalishda
- Umuman ishlamaydi
> `justify-content` doim asosiy o'q bo'yicha. Ustunda asosiy o'q tepadan pastga.

## flex-olchami
`flex: 1` va `flex: auto` farqi nimada?
+ `flex: 1` mazmun enini hisobga olmay, joyni teng bo'ladi
- `flex: 1` faqat bitta element uchun ishlaydi
- `flex: auto` elementni cho'zmaydi, faqat toraytiradi
- Farqi yo'q, ikkalasi bir narsaning ikki yozuvi
> `flex: 1` da boshlang'ich o'lcham 0, `auto` da mazmun eni.

## flex-olchami
Flex ichidagi uzun matn torayishni istamay, qatorni toshiryapti. Birinchi yechim?
+ Unga `min-width: 0`
- Unga `flex-grow: 0`
- Otaga `height: auto`
- Otaga `position: relative`
> Flex elementining eng kam eni sukut bo'yicha `auto`, ya'ni mazmunidan tor bo'lmaydi.

## flex-tekislash
Qatordagi oxirgi tugmani o'ng chetga surish uchun eng qisqa yo'l?
+ Tugmaga `margin-left: auto`
- Tugmaga `justify-self: end`
- Tugmaga `float: right`
- Tugmaga `text-align: right`
> Avtomatik `margin` bo'sh joyni oladi. Flex'da `justify-self` ishlamaydi, `float` ham.

## flex-tekislash
`align-content` qachon ta'sir qiladi?
+ Qatorlar bir nechta bo'lganda (`wrap`)
- Faqat bitta element bo'lganda
- Doim, u `align-items` ning boshqa nomi
- Faqat `flex-direction: column` da
> U qatorlarning o'zini taqsimlaydi, bitta qator ichini esa `align-items`.

## flex-qoliplari
Kartochkalar bo'yi teng, tugmalar tubda turishi kerak. Kartochka uchun qolip?
+ Ustunli flex va tugmaga `margin-top: auto`
- Hammasiga bir xil `height: 400px`
- Tugmaga `position: fixed; bottom: 0`
- Matnga `overflow: hidden`
> Qat'iy balandlik uzun matnda toshadi, `fixed` esa tugmani ekranga yopishtiradi.

## flex-qoliplari
Kartochkalar **ustunlari ham** bir chiziqda turishi kerak, oxirgi qatorda esa bittasi qolgan. Nima ma'qul?
+ Grid
- `flex: 1` va `flex-wrap`
- `inline-block` va foizli en
- `float` va `clear`
> Flex'da oxirgi qatordagi element cho'zilib ketadi: u ustunlarni bilmaydi.
