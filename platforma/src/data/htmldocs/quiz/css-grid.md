## grid-asoslari
Idish 620px, `grid-template-columns: 200px 1fr 1fr`, `gap: 10px`. Ikkinchi ustun eni?
+ 200px
- 210px
- 207px
- 310px
> 620 − 200 − ikkita oraliq (20) = 400, ikki ulushga 200 dan.

## grid-asoslari
Uzun havola `1fr` ustunni kengaytirib yubordi. Ustunlar aniq teng qolishi uchun?
+ `minmax(0, 1fr)`
- `minmax(1fr, 0)`
- `auto`
- `max-content`
> `1fr` aslida `minmax(auto, 1fr)`: mazmunidan tor bo'lmaydi.

## grid-joylashtirish
`grid-column: 1 / 3` element nechta ustunni egallaydi?
+ Ikkita
- Uchta
- Bitta
- To'rtta
> Raqamlar ustunlar emas, chiziqlar: birinchidan uchinchisigacha ikki ustun.

## grid-joylashtirish
Matnni rasm ustiga `position` siz qo'yish uchun nima qilinadi?
+ Ikkalasi bitta katakka joylanadi: `grid-area: 1 / 1`
- Matnga `z-index: 999`, rasmga esa `z-index: 1` beriladi
- Rasmga `float: left` beriladi
- Otaga `grid-auto-flow: dense` beriladi
> Bir katakdagi elementlar ustma-ust tushadi va matn oqimda qoladi.

## grid-maydonlar
Qaysi xarita **noto'g'ri**?
+ `"a a" "a b"`
- `"a a" "b c"`
- `"a ." "a b"`
- `"a" "b"`
> `a` «G» shaklida chiqdi. Maydon faqat to'g'ri to'rtburchak bo'lishi mumkin.

## grid-maydonlar
Elementga `grid-area: menu` yozilgan, xaritada esa `menyu`. Nima bo'ladi?
+ Element to'rdan tashqarida, ortiqcha ustun va qatorga tushadi
- Brauzer eng o'xshash nomni topib, o'sha yerga qo'yadi
- Element sahifadan butunlay yo'qoladi
- Xarita tashlanadi, hamma narsa bitta ustunda qoladi
> Topilmagan nom uchun yangi chiziqlar yaratiladi. Xarita esa o'z kuchida qoladi.

## grid-moslashuvchan
`auto-fill` o'rniga `auto-fit` qo'yilsa, farq qachon ko'rinadi?
+ Elementlar bir qatorni to'ldirmaganda
- Elementlar juda ko'p bo'lganda
- Faqat telefon ekranida, bitta ustun qolganda
- Ustunlar `px` da yozilganda
> `auto-fit` bo'sh ustunlarni yig'adi va borlarini cho'zadi, `auto-fill` saqlaydi.

## grid-moslashuvchan
`minmax(300px, 1fr)` 280px li ekranda toshib chiqdi. Tuzatish?
+ `minmax(min(300px, 100%), 1fr)`
- `minmax(max(300px, 100%), 1fr)`
- `minmax(1fr, 300px)`
- To'rga `overflow-x: scroll` berib, shunday qoldirish
> `min()` 300 ni idishdan oshirmaydi. `minmax` ning birinchi qiymati `fr` bo'lolmaydi.

## subgrid
Kartochkaga `display: grid; grid-template-rows: subgrid` yozildi, lekin hamma qismlar ustma-ust tushib qoldi. Nima unutilgan?
+ `grid-row: span N`
- `position: relative`
- `align-items: start`
- `grid-template-columns: subgrid`
> `span` siz kartochka tashqarida bitta qator oladi, ichida ham bitta qator bo'ladi.

## subgrid
Subgrid nimani hal qiladi?
+ Turli kartochkalar ichidagi qismlarni bir chiziqqa keltiradi
- Ichma-ich to'rlarni tezroq chizadi
- Kartochkalar sonini ekran eniga qarab avtomatik moslaydi
- Bo'sh kataklarni avtomatik to'ldiradi
> Ichki to'r tashqi to'rning chiziqlarini oladi, shuning uchun balandliklar umumiy bo'ladi.
