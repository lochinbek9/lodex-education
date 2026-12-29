## rasmlar
Matn yonidagi bezak ikonka uchun `alt` qanday bo'lishi kerak?
+ `alt=""`
- Atribut umuman yozilmaydi
- `alt="ikonka"`
- `alt="belgi.svg"`
> Bo'sh `alt` — "o'tkazib yubor" degani. Atribut bo'lmasa, ekran o'quvchi fayl nomini o'qishi mumkin.

## rasmlar
`<img>` ga `width` va `height` nima uchun yoziladi?
+ Rasm kelguncha joy qoldirilib, sahifa sakramasligi uchun
- Fayl hajmini kamaytirish uchun
- Rasmni istalgan ekranda tiniq qilish uchun
- Rasm brauzer keshida boshqa fayllardan uzoqroq saqlanishi uchun
> Brauzer ulardan nisbatni oladi va bo'yini oldindan hisoblaydi.

## rasmlar
Qaysi rasmga `loading="lazy"` qo'yilmaydi?
+ Sahifa ochilishi bilan ko'rinadigan asosiy rasmga
- Uzun galereyaning oxirgi rasmiga
- Footer yonidagi hamkorlar logotiplariga
- Maqola o'rtasidagi sxemaga
> Birinchi ko'rinadigan rasm kechiksa, sahifa sekin tuyuladi.

## moslashuvchan-rasm
`srcset="a.jpg 400w, b.jpg 800w"` dagi `400w` nimani bildiradi?
+ Fayl haqiqatan 400 piksel enli ekanini
- Rasm sahifada 400 pikselda ko'rinishini
- Ekran 400 pikseldan keng bo'lishi kerakligini
- Fayl hajmi 400 KB ekanini
> Sahifada qancha joy egallashini `sizes` aytadi.

## moslashuvchan-rasm
Telefonda butunlay boshqa kadr ko'rsatish kerak. Nima ishlatiladi?
+ `<picture>` va `media` li `<source>`
- `<img>` da `srcset` va `sizes`
- `<img>` da `1x` va `2x`
- `<img>` da `loading="lazy"` va `fetchpriority`
> `srcset` da tanlov brauzerda, `<picture>` da siz buyurasiz.

## moslashuvchan-rasm
`<picture>` ichida `<img>` bo'lmasa, nima chiqadi?
+ Hech narsa
- Birinchi `<source>` dagi rasm
- Oxirgi `<source>` dagi rasm
- Buzilgan rasm belgisi
> Rasmni `<img>` ko'rsatadi, `<source>` lar unga faqat fayl tanlaydi.

## video-audio
`<video src="dars.mp4"></video>` ko'rindi, lekin ijro tugmasi yo'q. Nega?
+ `controls` yozilmagan
- `poster` berilmagan
- Fayl WebM emas
- `preload` yozilmagan
> `controls` bo'lmasa, brauzer hech qanday boshqaruv ko'rsatmaydi.

## video-audio
Fon videosi o'zi boshlanishi uchun `autoplay` yoniga nima shart?
+ `muted`
- `controls`
- `loop`
- `poster`
> Brauzerlar ovozli avtomatik ijroni to'xtatadi. iPhone uchun `playsinline` ham kerak.

## svg
SVG ikonkaga `width="48"` berildi, lekin chizma kattalashmadi, bo'sh joy ko'paydi. Nima yetishmaydi?
+ `viewBox`
- `fill`
- `role="img"`
- `stroke-width`
> `viewBox` bo'lmasa, ichki koordinatalar ekran o'lchamiga cho'zilmaydi.

## svg
Ikonka tugma matni rangini o'zi olishi uchun nima yoziladi?
+ `stroke="currentColor"`
- `stroke="inherit-text"`
- `stroke="auto"`
- `stroke="black"`
> `currentColor` — elementning `color` qiymati.

## jadvallar
Qatorda `rowspan="2"` li katak bor. Keyingi qatorda nechta katak yoziladi, agar jadval 3 ustunli bo'lsa?
+ 2 ta
- 3 ta
- 1 ta
- 4 ta
> Yuqoridan tushgan katak bir ustunni egallab turibdi.

## jadvallar
Nega ustun nomi `<td><b>` emas, `<th scope="col">` bo'lishi kerak?
+ Ekran o'quvchi har katakda ustun nomini ayta oladi
- `<b>` jadval ichida ishlamaydi
- `<th>` ustunni avtomatik tartiblaydi
- `scope` ustun enini mazmunga qarab o'zi belgilaydi
> `<th>` — ma'no, qalinlik esa shunchaki ko'rinish.
