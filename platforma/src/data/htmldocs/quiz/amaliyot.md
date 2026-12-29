
## bem
Aksiyadagi kartochka BEM'da qanday yoziladi?
+ `class="karta karta--aksiya"`
- `class="karta--aksiya"`
- `class="karta aksiya"`
- `class="karta__aksiya--karta"`
> Modifikator faqat farqni yozadi, asosiy uslub blok klassida qoladi.

## bem
Kartochka ichida `<div>`, uning ichida sarlavha bor. Sarlavha klassi qanday bo'ladi?
+ `karta__nom`
- `karta__ichi__nom`
- `karta--nom`
- `karta__ichi--nom`
> Nom HTML chuqurligini emas, element qaysi blokniki ekanini bildiradi.

## sass-tailwind
Tugma bosilganda JavaScript mavzu rangini o'zgartirishi kerak. Rang qayerda turadi?
+ CSS o'zgaruvchisida: `--urgu`
- Sass o'zgaruvchisida: `$urgu`
- Sass `@mixin` ida, `@include` bilan
- `@use` bilan ulangan alohida faylda
> Sass o'zgaruvchisi yig'ishda qiymatga almashadi, brauzerda u yo'q.

## sass-tailwind
Tailwind'da `"bg-" + rang + "-600"` bilan yasalgan klass ishlamayapti. Nega?
+ To'liq nom kodda yozilmagan, CSS yaratilmagan
- Tailwind faqat `<style>` ichidagi klasslarni o'qiydi
- 600 raqami palitrada yo'q, eng kattasi 500
- JavaScript klassni sahifa yuklangach qo'sha olmaydi
> Tailwind fayllarni matn sifatida o'qiydi va topgan to'liq nomlarigagina CSS yozadi.

## sayt-tezligi
Lighthouse LCP yomon dedi, eng katta element — tepadagi rasm, unda `loading="lazy"` bor. Birinchi qadam?
+ `lazy` ni olib tashlash
- Rasmni CSS `background` ga ko'chirish
- Rasmga `decoding="async"` va `alt` qo'shish
- Rasmni sahifaning pastiga ko'chirish
> `lazy` yuqoridagi rasmni ataylab kechiktiradi. Fon rasmi esa undan ham kech topiladi.

## sayt-tezligi
Matn o'qilayotganda rasm yuklanib, hammasini pastga surib yuboryapti. Qaysi o'lchov yomonlashadi va nima yordam beradi?
+ CLS; rasmga `width` va `height`
- LCP; rasmga `loading="lazy"`
- INP; skriptga `defer`
- CLS; shriftga `font-display: block`
> O'lcham atributlari nisbatni beradi, brauzer joyni oldindan ajratadi.

## css-xatolari
Faylning o'rtasidan pastda hech bir qoida ishlamayapti, yuqorisi joyida. Eng ehtimoliy sabab?
+ Yopilmagan `}` yoki `/*`
- Fayl `<link>` bilan ulanmagan
- Hamma selektorlar juda kuchsiz
- Brauzer keshida eski fayl qolgan
> Fayl ulanmaganda yuqorisi ham ishlamas edi. Chegara xato joyini ko'rsatadi.

## css-xatolari
Chegaralarni ko'rish uchun hamma elementga `border` emas, `outline` beriladi. Nega?
+ U joy egallamaydi
- U faqat xato elementda chiqadi
- U `!important` siz ham yutadi
- U bolalarga meros bo'lib o'tadi
> `border` o'lchamni o'zgartirib, tekshirayotgan muammoni ham o'zgartirib yuboradi.

## brauzer-mosligi
Chrome, Edge va Opera'da sinab ko'rdingiz. Eng muhim qaysi biri qoldi?
+ iPhone'dagi Safari
- Yandex Browser
- Samsung Internet
- Chrome'ning yashirin oynasi
> Sanalganlarning hammasi bitta dvigatelda, Blink'da. Safari — boshqa dvigatel, WebKit.

## brauzer-mosligi
`100dvh` ni bilmaydigan brauzer uchun zaxira qanday yoziladi?
+ `min-height: 100vh; min-height: 100dvh;`
- `min-height: 100dvh; min-height: 100vh;`
- `min-height: var(--h, 100dvh, 100vh);`
- `min-height: min(100vh, 100dvh);`
> Bilmagan brauzer ikkinchi qatorni tashlaydi. Tartib teskari bo'lsa, `100vh` hammada yutadi.

## github-pages
Kompyuterda chiroyli sayt `https://ism.github.io/portfolio/` da uslubsiz ochildi. Kodda `href="/css/uslub.css"`. Nega?
+ `/` domen boshidan qidiradi
- GitHub CSS fayllarni qabul qilmaydi
- `css` papkasi nomi katta harfda bo'lishi kerak
- Uslub `style.css` deb nomlanishi shart
> Brauzer `ism.github.io/css/uslub.css` ni so'raydi. Nisbiy `css/uslub.css` kerak.

## github-pages
Ommaviy omborga adashib API kalit yuklandi. Nima qilish kerak?
+ Kalitni bekor qilib, yangisini olish
- Faylni o'chirib, yangi commit qilish
- Omborning nomini tezda o'zgartirish
- Faylni `.gitignore` ga yozib qo'yish
> O'chirilgan fayl tarixda qoladi va uni allaqachon ko'chirib olishgan bo'lishi mumkin.
