## css-ulash
`p { font-size: 20; color: green; }` yozildi. Nima bo'ladi?
+ Rang o'zgaradi, o'lcham qatori esa jim tashlab yuboriladi
- Ikkala qator ham ishlamaydi va konsolda xato chiqadi
- Matn 20 piksel bo'ladi, chunki `px` sukut bo'yicha olinadi
- Brauzer butun uslub faylini o'qishdan to'xtaydi
> Noldan boshqa uzunlikka birlik kerak. Xato e'lon xabarsiz tashlanadi, qolganlari ishlayveradi.

## css-ulash
Styles bo'limida qoida ko'rinib turibdi, lekin ustidan chizilgan. Bu nima degani?
+ Boshqa qoida uni yenggan
- Xossa nomi xato yozilgan
- CSS fayli sahifaga ulanmagan
- Selektor hech qaysi elementga mos kelmagan
> Xato qatorda ogohlantirish belgisi bo'ladi, mos kelmagan qoida esa umuman ko'rinmaydi.

## selektorlar
`.karta.yangi` va `.karta .yangi` farqi nimada?
+ Birinchisi bitta elementdagi ikki klass, ikkinchisi ichma-ich
- Birinchisi ichma-ich, ikkinchisi bitta elementdagi ikki klass
- Farqi yo'q, bo'sh joy faqat o'qishga qulaylik uchun qo'yiladi
- Birinchisi bevosita bolani, ikkinchisi istalgan avlodni tanlaydi
> Bo'sh joy — «ichida» degan belgi.

## selektorlar
Faqat `.menyu` ning bevosita bolasi bo'lgan `li` larni qaysi selektor tanlaydi?
+ `.menyu > li`
- `.menyu li`
- `.menyu + li`
- `.menyu ~ li`
> `+` va `~` qo'shnilarni, bo'sh joy esa istalgan chuqurlikni bildiradi.

## psevdoklasslar
`p:nth-child(2)` qaysi elementni tanlaydi?
+ Otasining ikkinchi bolasi bo'lsa va u `p` bo'lsa
- Otasi ichidagi ikkinchi `p` ni, oldida nima bo'lsa ham
- Sahifadagi ikkinchi paragrafni
- Har bir `p` ning ikkinchi bolasini
> Teg bo'yicha sanash uchun `:nth-of-type(2)`.

## psevdoklasslar
Fokus ramkasi klaviaturada ko'rinsin, sichqoncha bilan bosilgan tugmada chiqmasin. Qaysi biri?
+ `:focus-visible`
- `:focus`
- `:active`
- `:focus-within`
> `outline: none` bilan butunlay o'chirish esa klaviaturada ishlaydigan odamni adashtiradi.

## psevdoelementlar
`.b::before { width: 10px; height: 10px; background: red; }` hech narsa chizmadi. Birinchi navbatda nima yetishmaydi?
+ `content`
- `position`
- `z-index`
- `border`
> `content` bo'lmasa, quti yaratilmaydi. Undan keyin `display` ham kerak, aks holda o'lcham ishlamaydi.

## psevdoelementlar
Qaysi elementda `::before` chiqmaydi?
+ `<img>`
- `<a>`
- `<li>`
- `<button>`
> `<img>` va `<input>` ning ichi yo'q, qutini joylashtirgani joy bo'lmaydi.

## kaskad
Qaysi selektor eng kuchli?
+ `#menyu`
- `.sahifa .bosh .menyu a.faol`
- `body main nav ul li a`
- `nav a:hover`
> Ustunlar chapdan solishtiriladi: bitta id istalgancha klassdan kuchli.

## kaskad
`.a { color: red }`, keyin `.b { color: blue }`. HTML'da `class="b a"`. Matn qanday rangda?
+ Ko'k, chunki `.b` CSS'da keyin yozilgan
- Qizil, chunki HTML'da `a` klassi oxirida turibdi
- Qizil, chunki CSS'dagi birinchi qoida asosiy hisoblanadi
- Ikkisi teng, shuning uchun rang brauzerga bog'liq
> HTML'dagi klasslar tartibi hech narsani o'zgartirmaydi.

## kaskad
Qoida yutqazyapti. Eng yaxshi birinchi qadam qaysi?
+ Yutgan ortiqcha kuchli selektorni soddalashtirish
- O'z qoidamizga `!important` qo'shib, muammoni yopish
- Elementga yangi `id` berib, selektorni kuchaytirish
- Qiymatni `style` atributiga ko'chirib qo'yish
> Kuchaytirish poygasi doim keyingi muammoni tug'diradi.

## meros
Qaysi xossa bolalarga o'zi o'tadi?
+ `font-family`
- `border`
- `padding`
- `background-color`
> Matnga tegishlisi o'tadi, qutiga tegishlisi yo'q.

## meros
`.quti { color: white }`, ichidagi havola baribir ko'k. Nega?
+ Havolaning brauzer uslubida o'z rangi bor, u merosdan ustun
- `color` xossasi `<a>` elementiga umuman ta'sir qilmaydi
- Meros faqat bevosita bolaga o'tadi, havola esa chuqurroqda
- Havola rangini faqat `:link` psevdoklassi orqali berish mumkin
> Yechim: `color: inherit`.

## birliklar
Foydalanuvchi brauzer sozlamasida shriftni kattalashtirdi. Qaysi matn kattalashmaydi?
+ `font-size: 16px`
- `font-size: 1rem`
- `font-size: 100%`
- `font-size` umuman yozilmagan
> `rem` va foiz foydalanuvchi tanlagan asosga tayanadi.

## birliklar
`padding: 0.5em 1em` li tugmada nima uchun `em` qulay?
+ Shrift kattalashsa, oraliq ham mos ravishda o'sadi
- Oraliq ekran kengligiga qarab o'zgarib turadi
- Oraliq hamma tugmada doim bir xil pikselda qoladi
- Brauzer `em` ni pikselga qaraganda tezroq hisoblaydi
> `em` elementning o'z shriftiga nisbatan olinadi.
