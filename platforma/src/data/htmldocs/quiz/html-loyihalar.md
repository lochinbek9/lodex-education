
## dasturchi-asboblari
Menyu telefonda buziladi. Kompyuterning o'zida buni eng tez qanday ko'rasiz?
+ DevTools'da qurilma rejimini yoqib
- Sahifa kodini `Ctrl+U` bilan ochib
- Brauzer kattalashtirishini 50% qilib
- CSS faylni validatorga yuborib
> Qurilma rejimi oyna enini, piksel zichligini va barmoq bilan bosishni taqlid qiladi.

## hujjat-tuzilishi
Kirill va lotin aralash sahifada harflar o'rnida g'alati belgilar chiqdi. Birinchi navbatda nimani tekshirasiz?
+ `<meta charset="utf-8">` bormi
- `<html lang="uz">` yozilganmi
- `<title>` sahifada bittami
- `<body>` da `dir` atributi bormi
> Kodirovka noto'g'ri bo'lsa, brauzer baytlarni boshqa harflarga aylantiradi.

## sarlavha-paragraf
Sahifada `<h1>`, keyin darhol `<h4>` turibdi, chunki dizaynda u kichik. Nima noto'g'ri?
+ Daraja ko'rinish uchun tanlangan
- `<h4>` faqat `<aside>` ichida yoziladi
- `<h1>` dan keyin albatta `<p>` turadi
- `<h4>` ni qidiruv tizimi umuman o'qimaydi
> Daraja mazmun tuzilishini bildiradi, o'lchamni CSS beradi. Bu yerda `<h2>` kerak.

## havolalar
Qaysi havola matni eng yaxshi?
+ Narxlar jadvali
- Bu yerga bosing
- Batafsil ma'lumot olish uchun havola
- `https://misol.uz/n?id=4`
> Ekran o'quvchi havolalarni ro'yxat qilib o'qiydi, matn yolg'iz o'zi ham tushunarli bo'lsin.

## rasmlar
Rasm havola ichida va u yerda boshqa matn yo'q: `<a href="/"><img src="logo.svg" alt="..."></a>`. `alt` da nima turadi?
+ Havola qayerga olib borishi
- Hech narsa: rasm bezak
- Rasmning fayl nomi va turi
- Logotip ranglari va shakli tasviri
> Bu yerda `alt` havolaning yagona matni. Bo'sh qolsa, havola nomsiz bo'lib qoladi.

## jadvallar
Kartochkalarni uch ustunga terish uchun `<table>` ishlatildi. Asosiy zarar nimada?
+ Ma'lumot emas, joylashuv uchun ishlatilgan
- `<table>` ichida rasm qo'yib bo'lmaydi
- `<table>` ga CSS `padding` ta'sir qilmaydi
- `<table>` faqat ikki ustunli bo'la oladi
> Ekran o'quvchi uni jadval deb o'qiydi, telefonda esa ustunlar ustma-ust tusha olmaydi. Buning uchun grid bor.

## maydon-turlari
Telefonda raqam klaviaturasi chiqsin, lekin qiymat boshidagi nol yo'qolmasin (tasdiqlash kodi). Nima yoziladi?
+ `type="text" inputmode="numeric"`
- `type="number" step="1"`
- `type="tel" min="0"`
- `type="number" pattern="[0-9]*"`
> `number` qiymatni son deb biladi. Kod esa raqamlardan iborat matn.

## formalar
Formada `<input name="narx" type="hidden" value="9000">` bor. Bu nega xavfli?
+ Qiymatni foydalanuvchi o'zgartira oladi
- Yashirin maydon serverga umuman ketmaydi
- Yashirin maydon formani yuborishni to'xtatadi
- Qidiruv tizimi narxni natijada ko'rsatadi
> DevTools'da bir soniyada o'zgaradi. Narxni server o'zi bilishi kerak.

## qulaylik
Radio tugmalarni bezash uchun `input { display: none }` yozildi, `label` esa chiroyli. Nima buzildi?
+ Klaviatura bilan tanlab bo'lmaydi
- Sichqoncha bilan bosib bo'lmaydi
- Qiymat serverga ikki marta ketadi
- `label` matni ekranda ko'rinmaydi
> Yo'q qilingan element fokus olmaydi. `opacity: 0` bilan yashirib, joyida qoldirish kerak.

## selektorlar
`<a class="tugma katta">` ni qaysi selektor tanlamaydi?
+ `.tugma .katta`
- `.tugma.katta`
- `a.katta`
- `[class~="tugma"]`
> Bo'sh joy «ichidagi» degani: `.tugma` ning ichida `.katta` qidiriladi.

## kaskad
`<p id="a" class="b">`. CSS: `p.b { color: red }`, `.b { color: blue }`, `:where(#a) { color: green }`. Rang?
+ Qizil
- Ko'k
- Yashil
- Qora
> `:where()` ichidagisi kuchga qo'shilmaydi. `p.b` esa `.b` dan bitta tegga kuchli.

## birliklar
`html` shrifti 16px, `.a { font-size: 20px }`, ichidagi `.b { font-size: 1.5em; padding: 1rem }`. `.b` ning shrifti va paddingi?
+ 30px va 16px
- 24px va 16px
- 30px va 30px
- 24px va 20px
> Shriftda `em` otanikidan: 20 × 1,5. `rem` har doim ildizdan.

## quti-modeli
`box-sizing: border-box; width: 300px; padding: 20px; border: 2px solid`. Mazmunga qancha en qoladi?
+ 256px
- 300px
- 260px
- 344px
> 300 dan ikki tomondagi 20 va 2 ayiriladi: 300 − 44.

## ranglar
Och kulrang matn oq fonda chiroyli ko'rinyapti, kontrasti 2,8 : 1. Oddiy matn uchun bu yetadimi?
+ Yo'q, kamida 4,5 : 1 kerak
- Ha, 2 : 1 dan yuqorisi yetadi
- Ha, agar shrift qalinligi 400 bo'lsa
- Yo'q, kamida 21 : 1 kerak
> 3 : 1 faqat yirik matnga yetadi. 21 : 1 esa oq-qora orasidagi eng yuqori qiymat.

## margin-birikishi
Flex ustunidagi ikki blok: birida `margin-bottom: 20px`, ikkinchisida `margin-top: 30px`. Orasi qancha?
+ 50px
- 30px
- 20px
- 25px
> Flex va grid ichida margin birikmaydi, qo'shiladi. Oddiy oqimda 30px bo'lar edi.

## position
`position: sticky; top: 0` li yon panel grid katagida yopishmayapti. Katak balandligi panel bilan teng. Nima yetishmaydi?
+ Unga `align-self: start`
- Otasiga `overflow: hidden`
- Unga `z-index: 1`
- Otasiga `position: relative`
> Grid bolani qator bo'yicha cho'zadi, siljishga joy qolmaydi. `overflow: hidden` esa aksincha buzadi.

## qatlamlar
Kartochkaga `:hover` da `opacity: 0.99` berildi va ichidagi ochiladigan menyu qo'shni kartochka ostida qoldi. Sababi?
+ `opacity` yangi qatlam konteksti ochdi
- `opacity` menyuning `z-index` ini o'chirdi
- `opacity` menyuni oqimdan chiqarib yubordi
- `opacity` 1 dan kichikda menyu chizilmaydi
> Endi menyuning `z-index` i faqat shu kartochka ichida hisoblanadi.

## flex-olchami
Idish 600px, uch bola: `flex: 1`, `flex: 1`, `flex: 0 0 200px`, oraliq yo'q. Birinchi bola eni?
+ 200px
- 300px
- 150px
- 100px
> Avval qat'iy 200 ayiriladi, qolgan 400 teng ikkiga bo'linadi.

## flex-tekislash
`flex-direction: column` li kartochkada bolalar gorizontal o'rtaga kelishi kerak. Qaysi xossa?
+ `align-items: center`
- `justify-content: center`
- `align-content: center`
- `text-align: center`
> Ustunda ko'ndalang o'q gorizontal bo'ladi, uni `align-items` boshqaradi.

## grid-moslashuvchan
Media so'rovsiz: ustunlar kamida 16rem, sig'ganicha, 320px ekranda ham toshmasin. Qaysi biri?
+ `repeat(auto-fill, minmax(min(16rem, 100%), 1fr))`
- `repeat(auto-fill, minmax(16rem, 1fr))`
- `repeat(auto-fill, 1fr)`
- `repeat(3, minmax(16rem, 100%))`
> `min(16rem, 100%)` idish tor bo'lsa, ustunni idish enigacha kichraytiradi.

## grid-asoslari
Keng jadvalli panelda `grid-template-columns: 200px 1fr` sahifani yonga suryapti. Asosiy ustun bolasiga nima yoziladi?
+ `min-width: 0`
- `width: 100vw`
- `flex-shrink: 1`
- `max-width: auto`
> `1fr` ustun mazmunning eng kichik enidan torayolmaydi. Nol qilinsa, jadvalning o'z idishi suriladi.

## moslashuvchan-rasm
CSS'da `width: 300px; height: 200px`. Rasm cho'zilmasin, chetlari kesilsa mayli. Nima qo'shiladi?
+ `object-fit: cover`
- `object-fit: contain`
- `object-fit: fill`
- `background-size: cover`
> `contain` da bo'sh joy qoladi, `fill` cho'zadi, `background-size` esa `<img>` ga aloqasiz.

## mobile-first
Asosiy qoida `display: block`, `@media (min-width: 800px)` da `display: grid`. 800px li oynada nima bo'ladi?
+ Grid
- Block
- Grid, faqat 801px dan
- Ikkalasi navbat bilan
> `min-width: 800px` ning o'zi ham kiradi: «800 va undan keng».

## clamp
`clamp(1rem, 0.5rem + 2vw, 2rem)`, ildiz 16px. 400px oynada qancha?
+ 16px
- 8px
- 24px
- 32px
> O'rtadagi qiymat: 8 + 8 = 16px, chegaralar ichida.

## konteyner-sorovlari
Kartochka oynaga emas, o'zi turgan ustun eniga moslashishi kerak. Ikki qadam qaysi?
+ Ustunga `container-type`, kartochkaga `@container`
- Ustunga `position: relative`, kartochkaga `@media`
- Kartochkaga `container-type` va o'ziga `@container`
- Ustunga `display: grid`, kartochkaga `@supports`
> So'rov eng yaqin konteyner-otani o'lchaydi, elementning o'zini emas.

## otishlar
`transition: height 0.3s` li blok `height: 0` dan `height: auto` ga silliq ochilmayapti. Nega?
+ `auto` ga oraliq qiymat hisoblanmaydi
- `transition` faqat ranglarga ta'sir qiladi
- 0.3s juda qisqa, ko'z ilg'amaydi
- `height` uchun `@keyframes` yozish shart
> Oraliq qadam uchun ikki aniq son kerak. Eng keng tarqalgan yo'l — grid'da `0fr` dan `1fr` ga.

## ozgaruvchilar
`:root { --x: 10px }`, `.a { --x: 20px }`, `.a .b { width: var(--x) }`. `.b` ning eni?
+ 20px
- 10px
- 30px
- `auto`
> O'zgaruvchi meros bo'ladi, eng yaqin otaning qiymati olinadi.

## css-xatolari
`width: calc(100%-20px)` Styles panelida sariq uchburchak bilan turibdi. Nima noto'g'ri?
+ Ayirish atrofida bo'sh joy yo'q
- Foiz bilan pikselni aralashtirib bo'lmaydi
- `calc` faqat `padding` da ishlaydi
- Oldiga `-webkit-` prefiksi kerak
> `calc(100% - 20px)`. Bo'sh joysiz brauzer butun qatorni tashlaydi.

## sayt-tezligi
`<head>` da `<script src="menyu.js"></script>` bor, u sahifa elementlarini qidiradi. Eng to'g'ri o'zgarish?
+ `defer` qo'shish
- `async` qo'shish
- `<style>` dan oldinga ko'chirish
- `loading="lazy"` qo'shish
> `defer` HTML'ni to'xtatmaydi va u o'qib bo'lingach, tartib bilan ishlaydi. `async` vaqti noma'lum.

## brauzer-mosligi
Yarim shaffof fon va `backdrop-filter: blur()` birga yoziladi. Blur'ni bilmagan brauzerda matn o'qilishi uchun nima qilinadi?
+ To'liq fon, ikkalasi `@supports` ichida
- `backdrop-filter` ga `!important` qo'shiladi
- Shaffof fon qoladi, blur `@media` ga olinadi
- `-moz-` prefiksli nusxasi ham yoziladi
> Faqat birgalikda yaxshi ko'rinadigan xossalar bitta shart ichida bo'lishi kerak.
