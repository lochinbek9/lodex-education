Havolani Telegram'ga tashladingiz: birida chiroyli rasm, sarlavha va izoh chiqadi, boshqasida quruq manzil. Google'da ham biri aniq tavsif bilan, biri tasodifiy matn parchasi bilan turadi. Farq — `<head>` dagi bir necha satrda.

## Google uchun ikki satr

```html
<title>HTML kursi: noldan 20 mavzu — Misol</title>
<meta name="description" content="HTML'ni noldan o'rganing: 20 mavzu, jonli misollar va avtomatik tekshiriladigan mashqlar. Hisob ochish shart emas.">
```

- **`title`** — natijadagi bosiladigan satr. Har sahifada har xil, taxminan 60 belgigacha, eng muhim so'z boshida.
- **`description`** — uning ostidagi izoh. 150 belgi atrofida, sahifada **haqiqatan bor** narsani aytsin. U o'ringa bevosita ta'sir qilmaydi, lekin odam bosish-bosmaslikni shunga qarab hal qiladi.

Google ikkalasini ham sahifaga mos kelmaydi deb topsa, o'zicha almashtiradi. `<meta name="keywords">` ni esa ko'p yildan beri hisobga olmaydi, yozmang.

## Ijtimoiy tarmoqlar: Open Graph

```html
<meta property="og:title" content="HTML kursi: noldan 20 mavzu">
<meta property="og:description" content="Jonli misollar va avtomatik tekshiriladigan mashqlar.">
<meta property="og:image" content="https://misol.uz/rasm/html-kursi.jpg">
<meta property="og:url" content="https://misol.uz/kurslar/html">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
```

Telegram, Facebook, LinkedIn va boshqalar shularni o'qiydi. Ko'p xato shu yerda:

- bu teglarda `name` emas, **`property`** ishlatiladi (`twitter:` dan tashqari);
- `og:image` — **to'liq manzil**, `https://` bilan. `/rasm/a.jpg` ko'p xizmatda ishlamaydi;
- rasm 1200×630 atrofida, asosiy yozuv o'rtada: chetlari qirqilishi mumkin;
- teglar **serverdan kelgan HTML'da** bo'lishi kerak. Ko'p xizmatlar JavaScript'ni ishga tushirmaydi, skript qo'shgan teglarni ko'rmaydi.

Tarmoqlar natijani keshlaydi: rasmni almashtirsangiz ham eskisi chiqib turadi. Telegram'da `@WebpageBot` ga havolani yuborsangiz yangilaydi, Facebook'da Sharing Debugger bor.

## Belgi: favicon

```html
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

Tabda, xatcho'pda va Google natijasida ko'rinadi. SVG hamma o'lchamda tiniq, `.ico` eskilar uchun, 180×180 lik PNG — iPhone ekraniga qo'shilganda.

## Bir sahifa, ikki manzil: canonical

`/narxlar`, `/narxlar?manba=telegram` va `/narxlar/` — bitta sahifa, lekin qidiruv uchun uch xil manzil. Asosiysini ko'rsatib qo'yasiz:

```html
<link rel="canonical" href="https://misol.uz/narxlar">
```

Bir necha tildagi sahifalar bir-biriga `hreflang` bilan bog'lanadi, har biri **o'zini ham** ko'rsatadi:

```html
<link rel="alternate" hreflang="uz" href="https://misol.uz/narxlar">
<link rel="alternate" hreflang="ru" href="https://misol.uz/ru/narxlar">
```

## Qidiruvga chiqmasin

```html
<meta name="robots" content="noindex">
```

Rahmat sahifasi, savat, ichki sinov sahifalari uchun. Ikki narsani aralashtirmang:

- `robots.txt` — «bu yerga **kirma**». Sahifaga boshqa joydan havola bo'lsa, manzili baribir natijada chiqishi mumkin.
- `noindex` — «kirdingmi, **natijaga qo'shma**». Buni o'qish uchun robot sahifaga kira olishi kerak, shuning uchun uni bir vaqtda `robots.txt` da ham yopmang.

Hech biri **himoya emas**: maxfiy ma'lumot parol ortida turadi.

## Tuzilgan ma'lumot

Google natijasida narx, yulduzcha yoki «savol-javob» chiqishi uchun sahifa mazmuni mashina tushunadigan ko'rinishda ham beriladi. Eng qulay shakli — JSON-LD:

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "HTML kursi",
  "description": "Noldan 20 mavzu",
  "provider": { "@type": "Organization", "name": "Misol" }
}
</script>
```

Bu skript ishga tushmaydi, u shunchaki ma'lumot. Unda sahifada **ko'rinmaydigan** narsani yozmang: yolg'on baho yoki narx uchun Google jazolaydi. Tekshirish: Google'ning Rich Results Test sahifasi.

## Telefonda manzil satri rangi

```html
<meta name="theme-color" content="#1d4ed8">
```

Ba'zi brauzerlar yuqori panelni shu rangga bo'yaydi.

## Nima qidiruvda ko'taradi

Teglar mazmun o'rnini bosmaydi. Tartibi shunday:

1. Sahifa odamning savoliga to'liq javob beradimi?
2. Tez ochiladimi, telefonda qulaymi, `https` dami?
3. Sarlavhalar, havola matnlari va `alt` mazmunlimi?
4. Boshqa sahifalar unga havola qiladimi?
5. `title` va `description` aniqmi?

Saytni [Google Search Console](https://search.google.com/search-console) ga qo'shib, `sitemap.xml` yuborsangiz, qaysi sahifa topilgani, qaysi so'z bilan kirilgani va xatolar ko'rinadi.

## Tayyor head

```html
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Narxlar — Non do'koni</title>
  <meta name="description" content="Oq non, patir va shirin kulchalar narxi. Toshkent bo'ylab yetkazib beramiz.">
  <link rel="canonical" href="https://misol.uz/narxlar">
  <meta property="og:title" content="Narxlar — Non do'koni">
  <meta property="og:description" content="Oq non, patir va shirin kulchalar narxi.">
  <meta property="og:image" content="https://misol.uz/rasm/ulashish.jpg">
  <meta property="og:url" content="https://misol.uz/narxlar">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="/uslub.css">
</head>
```

## Xulosa

- `title` va `description` har sahifada o'ziniki.
- Open Graph: `property`, to'liq manzilli rasm, serverdan kelgan HTML'da.
- `canonical` — asosiy manzil, `noindex` — natijaga chiqmasin, hech biri himoya emas.
- Avval mazmun va tezlik, keyin teglar.

--- task
Kurs sahifasining `head` qismini to'ldiring. Sayt manzili — `https://misol.uz`, sahifaniki — `https://misol.uz/kurslar/sql`:

1. `<title>` da avval sahifa, keyin sayt nomi: `SQL kursi — Misol`.
2. `description`: 50–160 belgi, ichida `SQL` so'zi bo'lsin.
3. `canonical` — sahifaning to'liq manzili.
4. Open Graph: `og:title`, `og:url` va `og:image` (fayl `/rasm/sql.jpg`, lekin to'liq manzil bilan).
5. Ortiqcha `keywords` ni va sahifani qidiruvdan yashirib qo'ygan satrni olib tashlang.
--- page
height=100
--- starter
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Misol</title>
  <meta name="keywords" content="sql, kurs, bepul, eng yaxshi">
  <meta name="robots" content="noindex">
  <meta name="og:image" content="/rasm/sql.jpg">
</head>
<body>
  <h1>SQL kursi</h1>
</body>
</html>
--- checks
const h = new DOMParser().parseFromString(kod, "text/html").head;
const q = s => h.querySelector(s), c = s => (q(s)?.getAttribute("content") || "").trim();
tekshir(q("meta[charset]") && q('meta[name="viewport"]'), "charset va viewport joyida qolsin");
teng((q("title")?.textContent || "").trim().replace(/\s+[-–]\s+/, " — "), "SQL kursi — Misol", "<title>");
const d = c('meta[name="description"]');
tekshir(d, "<meta name=\"description\" content=\"...\"> qo'shing");
tekshir(d.length >= 50 && d.length <= 160, `description 50–160 belgi bo'lsin, hozir ${d.length} ta`);
tekshir(/SQL/.test(d), "description da SQL so'zi bo'lsin");
teng((q('link[rel="canonical"]')?.getAttribute("href") || "").trim(), "https://misol.uz/kurslar/sql", "canonical manzili");
tekshir(!q('meta[name^="og:"]'), "Open Graph teglarida name emas, property yoziladi");
tekshir(/SQL/.test(c('meta[property="og:title"]')), "og:title qo'shing, unda SQL so'zi bo'lsin");
teng(c('meta[property="og:url"]'), "https://misol.uz/kurslar/sql", "og:url");
teng(c('meta[property="og:image"]'), "https://misol.uz/rasm/sql.jpg", "og:image");
tekshir(!q('meta[name="keywords"]'), "keywords kerak emas, olib tashlang");
tekshir(!/noindex/i.test(c('meta[name="robots"]')), "noindex sahifani Google'dan yashiradi, olib tashlang");
--- solution
<!DOCTYPE html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>SQL kursi — Misol</title>
  <meta name="description" content="SQL'ni noldan o'rganing: so'rovlar, jadvallarni bog'lash va hisobotlar. Har mavzuda amaliy mashq bor.">
  <link rel="canonical" href="https://misol.uz/kurslar/sql">
  <meta property="og:title" content="SQL kursi — Misol">
  <meta property="og:url" content="https://misol.uz/kurslar/sql">
  <meta property="og:image" content="https://misol.uz/rasm/sql.jpg">
</head>
<body>
  <h1>SQL kursi</h1>
</body>
</html>
--- hints
- description: name="description", matni content atributida.
- canonical — link teg: rel="canonical" va href.
- og: bilan boshlanadigan teglarda name o'rniga property yoziladi, rasm manzili https:// dan boshlanadi.
