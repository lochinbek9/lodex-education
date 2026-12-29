## oqim
Blokka `width: 100%` va `margin: 0 20px` berildi. Nima bo'ladi?
+ Blok otasidan chetga chiqib ketadi
- Blok `margin` ni hisobga olib torayadi
- `margin` e'tiborsiz qoldiriladi
- Blok otasining o'rtasida turadi
> `margin` kenglikka qo'shiladi. `width: auto` bo'lsa, qolgan joyni o'zi oladi.

## oqim
`margin-inline: auto` blokni o'rtaga qo'yishi uchun nima kerak?
+ Blok kengligi otasidan kichik bo'lishi
- Otada `text-align: center` bo'lishi
- Blokda `display: inline` bo'lishi
- Otaning balandligi aniq berilgan bo'lishi
> Bo'sh joy bo'lmasa, bo'ladigan narsa ham yo'q.

## oqim
Bola `height: 50%` ishlamayapti. Eng ehtimoliy sabab?
+ Otaning balandligi aniq berilmagan
- Otaning kengligi foizda berilgan
- Bolada `margin` yozilmagan
- Balandlikka foiz berish umuman mumkin emas
> Ota balandligi mazmundan kelib chiqadi, foizni hisoblaydigan son yo'q.

## position
Yorliqqa `position: absolute; top: 0; right: 0` berildi, u sahifaning burchagiga ketib qoldi. Nima yetishmaydi?
+ Kartochkada `position: relative`
- Yorliqda `z-index`
- Kartochkada `overflow: hidden`
- Yorliqda `display: block`
> `absolute` eng yaqin `position` li otaga bog'lanadi.

## position
`position: sticky` ishlamayapti. Qaysi biri bunga sabab **bo'la olmaydi**?
+ Elementga fon rangi berilgani
- `top` yozilmagani
- Otalaridan birida `overflow: hidden` borligi
- Ota balandligi elementniki bilan tengligi
> Fon rangi joylashuvga ta'sir qilmaydi, qolgan uchtasi odatiy sabablar.

## position
Qaysi qiymat elementni oqimdan chiqaradi?
+ `fixed`
- `relative`
- `sticky`
- `static`
> `absolute` ham chiqaradi. `relative` va `sticky` o'rnini saqlab qoladi.

## qatlamlar
Menyuda `z-index: 9999`, lekin u `z-index: 2` li banner ostida. Nega?
+ Menyuning otasi `z-index` i kichik alohida qatlam konteksti
- `z-index` ning eng katta ruxsat etilgan qiymati 999
- Banner HTML'da keyin yozilgan, tartib har doim sondan ustun
- Katta sonlar faqat `position: fixed` da ishlaydi
> Ichki son guruhdan tashqariga chiqmaydi. Otalarning qatlamini solishtiring.

## qatlamlar
Qaysi xossa yangi qatlam konteksti yaratadi?
+ `opacity: 0.9`
- `color: red`
- `margin: 10px`
- `overflow: hidden`
> `transform`, `filter` va `isolation: isolate` ham yaratadi.

## toshib-chiqish
Telefonda sahifa yonga surilyapti. To'g'ri birinchi qadam?
+ Ekrandan chiqib turgan elementni topib, sababini tuzatish
- `body` ga `overflow-x: hidden` yozib, chiziqni yo'qotish
- Hamma elementga `width: 100vw` berib chiqish
- Shriftni kichraytirib, mazmunni sig'dirish
> `hidden` sababni emas, ko'rinishini yopadi va mazmunning bir qismi o'qilmay qoladi.

## toshib-chiqish
Izohdagi juda uzun havola qutini yorib chiqdi. Nima yordam beradi?
+ `overflow-wrap: anywhere`
- `white-space: nowrap`
- `text-align: justify`
- `line-height: 2`
> Sig'magan so'zni bo'lib, keyingi qatorga o'tkazadi, oddiy so'zlarga tegmaydi.

## float
Bugun `float` qaysi ish uchun eng o'rinli?
+ Matn rasm atrofidan aylanib o'tishi uchun
- Sahifani uch teng ustunga bo'lish uchun
- Tugmani blok o'rtasiga qo'yish uchun
- Menyuni ekran tepasiga yopishtirish uchun
> Ustunlar uchun grid, bir qatorga terish uchun flex bor.

## float
Hamma bolasi `float: left` bo'lgan otaning balandligi nol chiqdi. Zamonaviy yechim?
+ Otaga `display: flow-root`
- Otaga `float: none`
- Bolalarga `clear: both`
- Bolalarga `z-index: 1`
> `flow-root` ota `float` bolalarini ham o'z ichiga oladi.
