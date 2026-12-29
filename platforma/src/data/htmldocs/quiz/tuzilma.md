## semantik-teglar
Parchani olib boshqa saytga qo'ysangiz ham o'zicha ma'no beradi. Qaysi teg mos?
+ `<article>`
- `<section>`
- `<aside>`
- `<div>`
> Maqola, izoh, mahsulot kartochkasi — mustaqil parchalar.

## semantik-teglar
Ikki kartochkani yonma-yon qo'yish uchun o'rash kerak. Nima ishlatasiz?
+ `<div>`
- `<section>`
- `<main>`
- `<nav>`
> Faqat uslub uchun kerak bo'lsa, ma'nosiz quti to'g'ri tanlov.

## semantik-teglar
`<main>` haqida qaysi gap to'g'ri?
+ Ko'rinadigani sahifada bitta bo'ladi
- Unga menyu va footer ham kiradi
- Har `<article>` ichida o'ziniki bo'ladi
- U `<header>` ichida turadi
> `<main>` shu sahifaning o'ziga xos mazmunini o'raydi.

## formalar
Foydalanuvchi maydonni to'ldirdi, server esa uni olmadi. Birinchi navbatda nimani tekshirasiz?
+ Maydonda `name` bormi
- Maydonda `id` bormi
- Maydonda `placeholder` bormi
- Formada `<fieldset>` bormi
> Serverga faqat `name` li maydonlar ketadi.

## formalar
Kirish formasi (login va parol) qaysi usul bilan yuboriladi?
+ `post`
- `get`
- Farqi yo'q, ikkalasi ham shifrlaydi
- `get`, lekin `type="password"` bilan
> GET'da parol manzilga, tarixga va jurnallarga tushadi. Shifrlashni esa `https` bajaradi.

## formalar
Forma ichidagi "Parolni ko'rsatish" tugmasi bosilganda forma yuborilib ketyapti. Yechim?
+ `type="button"` yozish
- `type="submit"` yozish
- Tugmani `<label>` ga o'rash
- `disabled` qo'yish
> Turi yozilmagan tugma — `submit`.

## maydon-turlari
Karta raqami uchun qaysi maydon to'g'ri?
+ `type="text" inputmode="numeric"`
- `type="number"`
- `type="range"`
- `type="tel" step="1"`
> Karta raqami sanaladigan son emas, boshidagi nol va aniqlik muhim.

## maydon-turlari
Uchta `radio` ning uchalasi ham birdan belgilanib qolyapti. Sabab nima?
+ Ularning `name` lari har xil
- Ularning `value` lari har xil
- `<legend>` yozilmagan
- `checked` hech qaysisida yo'q
> Guruhni bir xil `name` hosil qiladi.

## forma-tekshiruvi
Maydonda `pattern="[0-9]{6}"` bor, `required` yo'q. Bo'sh qoldirilsa nima bo'ladi?
+ Forma yuboriladi
- Brauzer xato ko'rsatadi
- Maydon formadan o'chadi
- Serverga `000000` ketadi
> Bo'sh va ixtiyoriy maydon doim to'g'ri hisoblanadi.

## forma-tekshiruvi
Brauzer hamma maydonni tekshirdi. Serverda qayta tekshirish kerakmi?
+ Ha, brauzer tekshiruvini chetlab o'tish oson
- Yo'q, `required` buning oldini oladi
- Faqat `get` bilan yuborilganda
- Faqat fayl yuklanganda
> Brauzer tekshiruvi — qulaylik, himoya emas.

## qulaylik
`<div role="button" onclick="...">` ga `Enter` bosildi. Nima bo'ladi?
+ Hech narsa
- `onclick` ishlaydi
- Forma yuboriladi
- Brauzer uni `<button>` ga aylantiradi
> ARIA faqat e'lonni o'zgartiradi. Fokus va klaviatura uchun haqiqiy `<button>` kerak.

## qulaylik
Fokus ramkasi dizaynga mos emas. Nima qilasiz?
+ `:focus-visible` uchun o'z ramkangizni berasiz
- Hammasiga `outline: none` yozasiz
- `tabindex="-1"` qo'yib chiqasiz
- `aria-hidden="true"` qo'shasiz
> Ramkasiz klaviaturadagi odam qayerda turganini bilmaydi.

## sahifa-malumoti
Telegram'da havola rasmi chiqmayapti. Kodda `<meta property="og:image" content="/rasm/a.jpg">`. Nima noto'g'ri?
+ Manzil to'liq emas, `https://` kerak
- `property` o'rniga `name` kerak
- Rasm faqat PNG bo'lishi kerak
- Teg `<body>` ichida turishi kerak
> Tashqi xizmat uchun nisbiy manzil yetarli emas.

## sahifa-malumoti
Rahmat sahifasi Google natijasida chiqmasligi kerak. Nima yozasiz?
+ `<meta name="robots" content="noindex">`
- `<link rel="canonical" href="/">`
- `<meta name="keywords" content="">`
- `<title></title>`
> Robot bu satrni o'qiy olishi kerak, shuning uchun sahifani `robots.txt` da yopmang.
