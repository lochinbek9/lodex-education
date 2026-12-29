Kompyuteringizdagi sahifani faqat siz ko'rasiz. Uni havola qilib yuborish uchun fayllar doim yoqiq turgan **serverga** qo'yilishi kerak. HTML, CSS va rasmdan iborat (*statik*) saytni bepul joylash mumkin. Eng oson yo'llardan biri — GitHub Pages: u ayni paytda ish beruvchiga ko'rsatadigan kod omboringiz ham bo'ladi.

## Papka tuzilishi

```text
portfolio/
  index.html
  aloqa.html
  404.html
  css/uslub.css
  rasm/tog.jpg
```

- Bosh sahifa aynan **`index.html`**. Manzil papkaga olib borsa, server shu faylni beradi.
- Fayl nomlari: kichik lotin harflari, raqam va chiziqcha. Bo'sh joy, `o'` dagi tutuq belgisi va kirill harfi bo'lmasin: manzilda ular `%20` kabi kodlarga aylanadi.

## Yo'llar: birinchi tuzoq

Kompyuterda ishlagan sayt internetda ko'pincha **uslubsiz** ochiladi. Ikki sababi bor.

**1. Boshidagi `/`.** GitHub Pages loyihani ichki papkada ochadi: `https://ism.github.io/portfolio/`. `/` esa **domen boshini** bildiradi:

| Yozuv | Qayerdan qidiriladi |
| --- | --- |
| `css/uslub.css` | `ism.github.io/portfolio/css/uslub.css` ✓ |
| `./css/uslub.css` | Xuddi shu ✓ |
| `/css/uslub.css` | `ism.github.io/css/uslub.css` — 404 |
| `C:\Users\...` | Faqat sizning kompyuteringizda |

**2. Katta-kichik harf.** Windows va Mac uchun `Rasm.JPG` bilan `rasm.jpg` bitta fayl, server uchun **ikki xil**. Fayl nomini va yo'lni harfma-harf solishtiring.

Brauzer yo'lni qanday yechishini konsolda ko'rish mumkin:

```html run height=90
<p>Natija pastda</p>
<script>
  const sahifa = "https://ism.github.io/portfolio/index.html";
  console.log(new URL("css/uslub.css", sahifa).pathname); // /portfolio/css/uslub.css
  console.log(new URL("/css/uslub.css", sahifa).pathname); // /css/uslub.css
  console.log(new URL("../rasm.jpg", sahifa).pathname); // /rasm.jpg
</script>
```

## Joylash: brauzer orqali

Git'ni bilmasangiz ham bo'ladi:

1. [github.com](https://github.com) da hisob oching. Foydalanuvchi nomi manzilga kiradi, jiddiy nom tanlang.
2. **New repository** → nomi `portfolio`, **Public** → **Create repository**.
3. **uploading an existing file** havolasi → papka **ichidagi** fayllarni sudrab tashlang → **Commit changes**. `index.html` omborning eng yuqorisida tursin, ichki papkada emas.
4. **Settings → Pages** → *Source*: **Deploy from a branch** → *Branch*: `main`, papka `/ (root)` → **Save**.
5. Bir-ikki daqiqadan keyin shu sahifada manzil chiqadi: `https://ism.github.io/portfolio/`.

Ombor nomi aynan `ism.github.io` bo'lsa (`ism` — foydalanuvchi nomingiz), sayt papkasiz, `https://ism.github.io/` da ochiladi. Portfolio uchun shu yaxshiroq.

## Joylash: Git bilan

```bash
git init
git add .
git commit -m "Birinchi nusxa"
git branch -M main
git remote add origin https://github.com/ism/portfolio.git
git push -u origin main
```

Keyingi o'zgarishlar uch buyruq: `git add .`, `git commit -m "..."`, `git push`. Sayt o'zi yangilanadi. Jarayonni **Actions** bo'limida ko'rasiz.

## Maxfiy narsa tushmasin

Ommaviy ombordagi hamma narsani **har kim** o'qiydi, o'chirilgan fayl esa tarixda qoladi. Parol, API kalit, mijozlar ro'yxati, pasport nusxasi hech qachon qo'yilmaydi. Kalit tushib ketgan bo'lsa, faylni o'chirish yetmaydi: kalitni **bekor qilib**, yangisini oling.

Portfolioda uy manzilingizni ham yozmang: shahar yetarli.

## 404 va o'z domeningiz

- `404.html` fayli noto'g'ri manzilda ko'rsatiladi. Unda bosh sahifaga havola bo'lsin. Bu sahifa istalgan chuqurlikda ochilgani uchun ichidagi yo'llar `/portfolio/css/uslub.css` ko'rinishida to'liq yoziladi.
- O'z domeningiz bo'lsa: **Settings → Pages → Custom domain**, domen sotuvchisida esa `CNAME` yozuvi. **Enforce HTTPS** belgilansin.
- Nomi `_` bilan boshlanadigan papkalar chiqmay qolsa, omborga bo'sh `.nojekyll` faylini qo'shing.

## Boshqa joylar

| Xizmat | Qachon |
| --- | --- |
| GitHub Pages | Statik sayt, hujjat, portfolio |
| Netlify, Vercel, Cloudflare Pages | Yig'iladigan loyiha (Vite, React), har o'zgarishga sinov manzili |
| Hosting, VPS | O'z serveringiz, ma'lumotlar bazasi |

GitHub Pages formani **qabul qilmaydi**: unda server kodi yo'q. Forma uchun alohida xizmat kerak yoki oddiygina `mailto:` va Telegram havolasi.

## Chiqarishdan oldin

- [Sahifa ma'lumoti](/html-css/sahifa-malumoti): har sahifada `<title>`, `description`, `viewport`, `lang`.
- Ulashganda chiroyli chiqishi uchun `og:title` va `og:image`. Rasm manzili **to'liq**, `https://` bilan.
- Hamma havola bosib chiqilgan, konsolda qizil qator yo'q, Network'da 404 yo'q.
- HTML validatordan o'tgan, Lighthouse'da qizil baho yo'q.
- Telefonda va faqat klaviatura bilan ochib ko'rilgan.
- Rasmlar kichraytirilgan: birortasi ham bir necha megabayt emas.

## Yangilandi, lekin eskisi ko'rinyapti

Avval **Actions** da jarayon tugaganini ko'ring. Tugagan bo'lsa, bu kesh: `Ctrl+Shift+R` yoki yashirin oyna. Boshqalarda ham eskisi qolsa, faylga versiya qo'shiladi: `css/uslub.css?v=2`.

## Xulosa

- `index.html` omborning yuqorisida, yo'llar `/` siz va harfma-harf aniq.
- Settings → Pages → `main` → manzil tayyor.
- Ommaviy ombor — hamma uchun ochiq, tarix bilan birga.
- Forma uchun server kerak, GitHub Pages uni bermaydi.

--- task
Sayt `https://ism.github.io/portfolio/` da **uslubsiz** ochildi. Omborda shu fayllar bor:

```text
index.html
aloqa.html
css/uslub.css
rasm/tog.jpg
```

1. Uslub, rasm va aloqa sahifasi yo'llarini **nisbiy** qilib tuzating.
2. `<html>` tiliga `uz`, `viewport` tegi va 50–160 belgili `description` qo'shing.
3. `og:image` ga rasmning to'liq manzilini yozing.
--- page
height=150
--- starter
<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Aziza Karimova: veb-dasturchi</title>
  <link rel="stylesheet" href="/css/uslub.css">
  <meta property="og:image" content="rasm/tog.jpg">
</head>
<body>
  <h1>Aziza Karimova</h1>
  <img src="Rasm/Tog.JPG" alt="Tog' manzarasi" width="80" height="45">
  <a href="C:\Users\aziza\portfolio\aloqa.html">Aloqa</a>
</body>
</html>
--- checks
const q = (s, n) => { const e = document.querySelector(s); tekshir(e, `Element topilmadi: ${n || s}`); return e; };
const yol = (v, nom, kutilgan) => {
  tekshir(v && !/^([a-z]:|https?:|\/)/i.test(v), `${nom}: yo'l nisbiy bo'lsin, boshida /, C: yoki https siz (hozir: ${v})`);
  teng(new URL(v, "https://ism.github.io/portfolio/index.html").pathname, `/portfolio/${kutilgan}`, `${nom} qayerdan ochiladi`);
};
const css = q('link[rel="stylesheet"]', "uslub fayli"), rasm = q("img"), a = q("a");
yol(css.getAttribute("href"), "Uslub", "css/uslub.css");
yol(rasm.getAttribute("src"), "Rasm", "rasm/tog.jpg");
yol(a.getAttribute("href"), "Aloqa havolasi", "aloqa.html");
tekshir(/<html[^>]*\slang\s*=\s*["']uz["']/i.test(kod), "<html> ga lang=\"uz\" yozing");
tekshir(/width\s*=\s*device-width/.test(q('meta[name="viewport"]', "viewport tegi").content), "viewport: width=device-width");
const d = q('meta[name="description"]', "description tegi").content.trim();
tekshir(d.length >= 50 && d.length <= 160, `description uzunligi ${d.length} belgi, 50–160 kerak`);
teng(q('meta[property="og:image"]', "og:image tegi").content, "https://ism.github.io/portfolio/rasm/tog.jpg", "og:image");
--- solution
<!doctype html>
<html lang="uz">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Aziza Karimova: veb-dasturchi</title>
  <meta name="description" content="Toshkentlik veb-dasturchi Aziza Karimovaning ishlari: kafe, maktab va do'kon uchun qilingan saytlar.">
  <link rel="stylesheet" href="css/uslub.css">
  <meta property="og:image" content="https://ism.github.io/portfolio/rasm/tog.jpg">
</head>
<body>
  <h1>Aziza Karimova</h1>
  <img src="rasm/tog.jpg" alt="Tog' manzarasi" width="80" height="45">
  <a href="aloqa.html">Aloqa</a>
</body>
</html>
--- hints
- Boshidagi / ni olib tashlang: css/uslub.css.
- Server katta va kichik harfni farqlaydi: rasm/tog.jpg.
- og:image boshqa saytdan o'qiladi, shuning uchun u to'liq manzil bo'ladi.
