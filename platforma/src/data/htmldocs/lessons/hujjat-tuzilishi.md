Oldingi mavzuda bir-ikki teg yozib ham natija oldik: brauzer yetishmagan qismlarni o'zi qo'shib qo'ydi. Haqiqiy saytda esa hujjat to'liq yoziladi, chunki shu bir necha satr matnning to'g'ri chiqishi, telefondagi o'lcham va Google'dagi ko'rinishni belgilaydi.

## To'liq hujjat

```html
<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Non do'koni — bosh sahifa</title>
  </head>
  <body>
    <h1>Non do'koni</h1>
    <p>Har kuni soat 6:00 dan issiq non.</p>
  </body>
</html>
```

Bu qolipni VS Code'da `!` yozib `Tab` bosib ham chiqarish mumkin. Lekin har satrining vazifasini bilish kerak.

## DOCTYPE: qaysi qoidalar bilan chizish

1990-yillarda brauzerlar sahifani turlicha chizgan. Eski saytlar buzilmasligi uchun brauzerlarda hozir ham **eski rejim** (quirks mode) saqlangan. `<!DOCTYPE html>` «bu zamonaviy sahifa» degani. U bo'lmasa, brauzer eski rejimga o'tadi va o'lchamlar kutilmagan tarzda hisoblanadi.

- Faylning **birinchi satri** bo'lishi kerak.
- Bu teg emas, yopilmaydi. Katta-kichik harfi farqsiz.

Sahifa qaysi rejimda ekanini `document.compatMode` aytadi: `CSS1Compat` — zamonaviy, `BackCompat` — eski.

## html va lang

`<html>` — ildiz element, hammasi uning ichida. `lang` atributi sahifa tilini bildiradi:

- ekran o'quvchi dastur matnni **qaysi tilda talaffuz qilishni** shundan biladi;
- brauzer «sahifani tarjima qilaymi?» deb so'rashda shunga qaraydi;
- imlo tekshiruvi va satr ko'chirish shunga bog'liq.

O'zbekcha uchun `uz`, ruscha uchun `ru`, inglizcha uchun `en`. Tayyor qolipda ko'pincha `lang="en"` turadi, uni almashtirishni unutmang.

## head va body

- **`<head>`** — sahifa **haqida** ma'lumot. Ko'rinmaydi: sarlavha, kodirovka, uslub fayllari, qidiruv uchun tavsif.
- **`<body>`** — sahifaning **o'zi**. Ko'rinadigan hamma narsa shu yerda.

`<h1>` ni `<head>` ichiga yozib qo'ysangiz, brauzer uni `<body>` ga ko'chirib oladi va `head` ni o'sha joyda yopadi. Undan keyin yozilgan `<meta>` va `<title>` ham `body` ga tushib qoladi, ba'zilari ishlamay qolishi mumkin.

## charset: harflar to'g'ri chiqishi uchun

Fayl diskda harf emas, raqamlar bo'lib yotadi. **Kodirovka** qaysi raqam qaysi harf ekanini aytadi. `<meta charset="utf-8">` dunyodagi deyarli hamma alifbo va emojini qamraydi.

U bo'lmasa, brauzer taxmin qiladi va `oʻzbek` o'rniga `oÊ»zbek` kabi belgilar chiqadi. Ikki shart bor:

1. `meta charset` `head` ning **boshida** tursin: brauzer uni birinchi 1024 bayt ichidan qidiradi.
2. Faylning o'zi ham UTF-8 da saqlangan bo'lsin. VS Code'da pastki o'ng burchakda `UTF-8` yozuvi turadi.

## viewport: telefonda o'qiladigan sahifa

Birinchi smartfonlar chiqqanda saytlar faqat kompyuterga mo'ljallangan edi. Telefon brauzeri «ekranim 980 piksel» deb yolg'on gapirib, sahifani chizib, keyin kichraytirib ko'rsatgan. Bu odat hozir ham bor.

```html
<meta name="viewport" content="width=device-width, initial-scale=1">
```

- `width=device-width` — sahifa kengligi telefonning haqiqiy kengligiga teng bo'lsin;
- `initial-scale=1` — boshida kattalashtirmasdan ko'rsatilsin.

Bu satrsiz telefonda mayda, o'qib bo'lmaydigan sahifa chiqadi va moslashuvchan CSS ishlamaydi. Ba'zi qo'llanmalarda `user-scalable=no` yoki `maximum-scale=1` qo'shiladi. **Qo'shmang**: u foydalanuvchining matnni barmoq bilan kattalashtirishini taqiqlaydi, ko'zi zaif odam sahifangizni o'qiy olmaydi.

## title

`<title>` uch joyda ko'rinadi: brauzer ichki oynasi (tab) nomida, xatcho'pda va Google natijasida **bosiladigan ko'k satr** bo'lib. Yaxshi sarlavha:

- har sahifada **har xil**;
- avval sahifa mazmuni, keyin sayt nomi: `Narxlar — Non do'koni`;
- taxminan 60 belgigacha, uzuni Google'da qirqiladi.

`<title>` bilan `<h1>` ni aralashtirmang: birinchisi brauzer oynasi uchun, ikkinchisi sahifa ichida.

## CSS va JavaScript qayerda ulanadi

```html
<head>
  <meta charset="utf-8">
  <title>Narxlar</title>
  <link rel="stylesheet" href="uslub.css">
  <script src="dastur.js" defer></script>
</head>
```

- `<link rel="stylesheet">` `head` da turadi: uslub kelguncha brauzer sahifani chizmay turadi, shuning uchun «yalang'och» sahifa ko'rinib ketmaydi.
- `<script>` ga `defer` qo'shiladi: skript sahifani to'xtatmay yuklanadi va hujjat o'qib bo'lingach ishlaydi. Batafsil: [async va defer](/javascript/async-defer).

## Brauzer o'zi to'ldiradi

Qismlar yozilmasa ham, brauzer hujjatni to'liq qilib yig'adi. Quyida bitta `<p>` yozilgan, `html`, `head` va `body` esa baribir bor:

```html run height=50
<p>Faqat paragraf yozdim</p>
<script>
  const ota = document.querySelector("p").parentElement;
  console.log(ota.tagName, ota.parentElement.tagName, !!document.head); // BODY HTML true
</script>
```

Bu qulaylik emas, ehtiyot chorasi: `lang`, `charset`, `viewport` va `title` ni brauzer siz uchun **o'ylab topa olmaydi**.

## Tekshirib ko'rish

[validator.w3.org](https://validator.w3.org) sahifadagi HTML xatolarini satr raqami bilan ko'rsatadi: yopilmagan teg, noto'g'ri joydagi element, takrorlangan `id`. Ishni topshirishdan oldin shu tekshiruvdan o'tkazish yaxshi odat.

## Xulosa

- `<!DOCTYPE html>` — birinchi satr, zamonaviy rejim.
- `lang` — til, `charset` — harflar, `viewport` — telefon, `title` — oyna va Google sarlavhasi.
- `head` — sahifa haqida, `body` — sahifaning o'zi.

--- task
Mazmun yozilgan, lekin hujjat to'liq emas. Uni to'g'ri hujjatga aylantiring:

- birinchi satrda DOCTYPE;
- sahifa tili — o'zbekcha;
- `head` ichida **birinchi** bo'lib `utf-8` kodirovkasi, keyin telefon uchun `viewport` (kattalashtirishni taqiqlamasdan) va `<title>`: `Aloqa — Non do'koni`;
- `<h1>` va paragraf `body` ichida.
--- page
height=130
--- starter
<h1>Aloqa</h1>
<p>Telefon: 71 200 00 00</p>
--- checks
const d = new DOMParser().parseFromString(kod, "text/html");
tekshir(/^\s*<!doctype html>/i.test(kod), "Birinchi satr <!DOCTYPE html> bo'lsin");
teng(d.documentElement.getAttribute("lang"), "uz", "<html> ning lang atributi");
for (const t of ["head", "body"]) tekshir(new RegExp(`<${t}[\\s>]`, "i").test(kod) && new RegExp(`</${t}>`, "i").test(kod), `<${t}> ochilgan va yopilgan bo'lsin`);
const c = d.head.querySelector("meta[charset]");
tekshir(c && /^utf-8$/i.test(c.getAttribute("charset")), "head ichida <meta charset=\"utf-8\"> bo'lsin");
tekshir(d.head.firstElementChild === c, "Kodirovka head ichida birinchi tursin");
const v = d.head.querySelector("meta[name=viewport]");
tekshir(v, "head ichida viewport yo'q");
const vc = (v.getAttribute("content") || "").replace(/\s/g, "");
tekshir(/width=device-width/.test(vc), "viewport da width=device-width bo'lsin");
tekshir(!/user-scalable=(no|0)|maximum-scale/.test(vc), "Kattalashtirishni taqiqlamang: user-scalable va maximum-scale kerak emas");
tekshir(d.head.querySelector("title"), "head ichida <title> yo'q");
teng(d.title.replace(/[’‘ʻ]/g, "'").replace(/\s*[-–]\s*/, " — "), "Aloqa — Non do'koni", "<title>");
tekshir(d.body.querySelector("h1") && d.body.querySelector("p"), "<h1> va <p> body ichida qolsin");
tekshir(kod.search(/<h1/i) > kod.search(/<body/i), "<h1> ni <body> dan keyin yozing");
--- solution
<!DOCTYPE html>
<html lang="uz">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Aloqa — Non do'koni</title>
  </head>
  <body>
    <h1>Aloqa</h1>
    <p>Telefon: 71 200 00 00</p>
  </body>
</html>
--- hints
- Tartib: DOCTYPE, keyin html, uning ichida avval head, keyin body.
- viewport ham meta teg: name="viewport" va content="width=device-width, initial-scale=1".
- title matni ochiluvchi va yopiluvchi teg orasida yoziladi, atributda emas.
