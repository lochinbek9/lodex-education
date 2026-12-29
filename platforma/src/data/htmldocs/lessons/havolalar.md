Vebni veb qilgan narsa — havola. Texnik jihatdan u bitta teg va bitta atribut, lekin yo'llarni noto'g'ri yozish yangi boshlovchilarda eng ko'p uchraydigan `404` sababi.

## Asosi

```html run height=60
<p>Batafsil <a href="https://uz.wikipedia.org/wiki/HTML">HTML haqidagi maqolada</a> yozilgan.</p>
```

`<a>` — havola, `href` — qayerga. `href` yo'q bo'lsa, u havola emas: bosilmaydi va klaviaturadan ham tanlanmaydi.

Bu kursdagi misollarda havola bosilsa, sahifa almashmaydi, qaysi manzil ochilishi pastda yoziladi.

## Mutlaq va nisbiy yo'l

| Yozilishi | Nomi | Qayerga olib boradi |
| --- | --- | --- |
| `https://misol.uz/narxlar` | To'liq manzil | Istalgan sayt |
| `/narxlar` | Ildizdan | Shu saytning ildizidan `narxlar` |
| `narxlar.html` | Nisbiy | **Hozirgi papkadagi** `narxlar.html` |
| `rasm/non.jpg` | Nisbiy | Hozirgi papka ichidagi `rasm` papkasi |
| `../index.html` | Nisbiy | Bir papka **yuqorida** |

Masalan, papkalar shunday bo'lsin:

```text
sayt/
  index.html
  aloqa.html
  kurslar/
    html.html
    rasm/
      belgi.png
```

`kurslar/html.html` ichidan turib:

- `rasm/belgi.png` — yonidagi `rasm` papkasidan;
- `../aloqa.html` — bir daraja yuqoriga chiqib, `aloqa.html`;
- `aloqa.html` — **xato**: brauzer `kurslar/aloqa.html` ni qidiradi va `404` oladi.

Eng ko'p uchraydigan uch xato:

- `C:\Users\Ali\sayt\rasm.jpg` — bu sizning diskingiz, boshqa odamda bunday joy yo'q;
- `rasm\belgi.png` — teskari chiziq. Vebda har doim `/`;
- `www.misol.uz` — protokolsiz yozilgan manzil **nisbiy** hisoblanadi va brauzer `www.misol.uz` degan faylni qidiradi. `https://` shart.

`/narxlar` ko'rinishi sayt ichida ishonchli: sahifa qaysi papkada bo'lsa ham bir xil ishlaydi. Lekin faylni ikki marta bosib ochsangiz, u disk ildizidan qidiradi, shuning uchun bunday saytni Live Server bilan oching.

## Sahifa ichidagi joyga

`#` bilan boshlangan havola shu sahifadagi `id` li elementga suradi:

```html run height=130
<p id="bosh"><a href="#tolov">To'lov haqida</a></p>
<h2>Yetkazib berish</h2>
<p>Toshkent bo'ylab bir kunda.</p>
<p>Viloyatlarga uch kunda.</p>
<h2 id="tolov">To'lov</h2>
<p>Karta yoki naqd.</p>
<p><a href="#bosh">Boshiga qaytish</a></p>
```
<!-- sinov: document.querySelector("a").click(); await kut(100); tekshir(document.scrollingElement.scrollTop > 40, "to'lov bo'limiga surilmadi"); -->

- `id` sahifada **takrorlanmaydi**, unda bo'sh joy bo'lmaydi.
- Boshqa sahifaning ichiga ham olib borish mumkin: `/savollar#qaytarish`.

## Yangi oynada ochish

`target="_blank"` havolani yangi ichki oynada ochadi. Uni kam ishlating: foydalanuvchi xohlasa, o'zi yangi oynada ochadi, siz ochib bersangiz «orqaga» tugmasi ishlamay qoladi. O'rinli holat — sahifadan chiqib ketsa, to'ldirilgan forma yo'qoladigan joy.

```html
<a href="https://misol.uz/shartlar" target="_blank" rel="noopener">Shartlar (yangi oynada)</a>
```

`rel="noopener"` yangi sahifaning sizning oynangizni boshqarishiga yo'l qo'ymaydi. Hozirgi brauzerlar buni `_blank` da o'zi qiladi, eskilar uchun yoziladi. Yangi oynada ochilishini matnda aytish — odob.

## Telefon, xat va fayl

```html run height=130
<p><a href="tel:+998712000000">+998 71 200 00 00</a></p>
<p><a href="mailto:salom@misol.uz?subject=Buyurtma">salom@misol.uz</a></p>
<p><a href="/narxlar.pdf" download>Narxlar ro'yxati (PDF, 240 KB)</a></p>
```
<!-- sinov: document.querySelectorAll("a")[2].click(); teng(__lodex.lines.at(-1), "[havola] /narxlar.pdf yuklab olinadi", "yuklash"); -->

- `tel:` — raqam xalqaro ko'rinishda, bo'sh joysiz. Telefonda bosilsa, qo'ng'iroq oynasi ochiladi.
- `mailto:` — pochta dasturini ochadi. Ochiq yozilgan manzilni spam yig'uvchilar ham topadi.
- `download` — faylni ochish o'rniga saqlaydi. Faqat **o'z saytingizdagi** fayl uchun ishlaydi. Turi va hajmini yozib qo'ying: odam nimani bosayotganini bilsin.

## Havola matni

Ekran o'quvchida havolalarni alohida ro'yxat qilib eshitish mumkin. O'shanda «bu yerda, bu yerda, batafsil, batafsil» eshitilsa, hech narsa tushunarli bo'lmaydi.

```html
<!-- Noto'g'ri: matn qayerga borishini aytmaydi -->
<p>Narxlarni ko'rish uchun <a href="/narxlar">bu yerni bosing</a>.</p>

<!-- To'g'ri -->
<p>Barcha <a href="/narxlar">narxlar ro'yxati</a> har oy yangilanadi.</p>
```

Google ham havola matnidan u olib boradigan sahifa mavzusini tushunadi.

## Butun kartochka havola bo'lsa

`<a>` ichiga sarlavha, paragraf, rasm qo'yish mumkin, shunda butun kartochka bosiladi. Faqat ichida **boshqa havola, tugma yoki maydon** bo'lmasin.

```html run height=130
<a href="/kurslar/html">
  <h3>HTML kursi</h3>
  <p>20 mavzu, hisob ochish shart emas</p>
</a>
```

## Havolami yoki tugma

- **Joyga olib borsa** — `<a href>`: boshqa sahifa, bo'lim, fayl.
- **Shu joyda ish bajarsa** — `<button>`: menyuni ochish, savatga qo'shish, yuborish.

`<a href="#">` ni tugma o'rnida ishlatmang: bosilganda sahifa boshiga sakraydi, «yangi oynada ochish» ma'nosiz bo'ladi, ekran o'quvchi uni noto'g'ri ataydi.

## Xulosa

- `/yo'l` ildizdan, `yo'l` hozirgi papkadan, `../` bir daraja yuqoridan.
- Boshqa sayt uchun `https://` shart.
- `#id` — shu sahifadagi joy, `tel:`, `mailto:`, `download` — amallar.
- Matn qayerga borishini aytsin. Joyga olib borsa havola, ish bajarsa tugma.

--- task
Sahifa `kurslar/html.html` faylida turibdi, papkalar yuqoridagi misoldagidek. Havolalarni to'g'rilang:

1. `Aloqa` — ildizdagi `aloqa.html` ga, **nisbiy** yo'l bilan (`../` ishlatib).
2. `MDN` — `https://developer.mozilla.org` ga.
3. `Narxlar bo'limi` — shu sahifadagi `Narxlar` sarlavhasiga. Kerakli `id` ni o'zingiz qo'ying.
4. Telefon — `+998712000000` ga qo'ng'iroq havolasi.
5. Oxirgi gapni qayta yozing: havola matni `kurs dasturi` bo'lsin, manzili `/dastur.pdf` qolsin va fayl saqlansin.
--- page
height=260
--- starter
<p><a href="aloqa.html">Aloqa</a></p>
<p><a href="developer.mozilla.org">MDN</a></p>
<p><a href="Narxlar">Narxlar bo'limi</a></p>
<p>Telefon: +998 71 200 00 00</p>
<h2>Narxlar</h2>
<p>To'liq ro'yxatni yuklab olish uchun <a href="/dastur.pdf">bu yerni bosing</a>.</p>
--- checks
const top = m => [...document.querySelectorAll("a")].find(a => a.textContent.trim().replace(/[’‘ʻ]/g, "'").toLowerCase() === m.toLowerCase());
const a1 = top("Aloqa"), a2 = top("MDN"), a3 = top("Narxlar bo'limi"), a5 = top("kurs dasturi");
tekshir(a1 && a2 && a3, "\"Aloqa\", \"MDN\" va \"Narxlar bo'limi\" havolalari joyida qolsin");
teng(a1.getAttribute("href"), "../aloqa.html", "Aloqa manzili");
tekshir(/^https:\/\/developer\.mozilla\.org\/?$/.test(a2.getAttribute("href")), "MDN manzili https:// bilan boshlansin");
const h = document.querySelector("h2");
tekshir(h && h.id, "Narxlar sarlavhasiga id bering");
tekshir(!/\s/.test(h.id), "id ichida bo'sh joy bo'lmasin");
teng(a3.getAttribute("href"), "#" + h.id, "Narxlar bo'limi manzili");
const tel = document.querySelector('a[href^="tel:"]');
tekshir(tel, "Telefon raqami tel: havolasi bo'lsin");
teng(tel.getAttribute("href"), "tel:+998712000000", "Telefon manzili");
tekshir(tel.textContent.replace(/\D/g, "") === "998712000000", "Telefon havolasining matnida raqam ko'rinib tursin");
tekshir(a5, "Havola matni \"kurs dasturi\" bo'lsin");
tekshir(a5.getAttribute("href") === "/dastur.pdf" && a5.hasAttribute("download"), "kurs dasturi: manzili /dastur.pdf, download atributi bilan");
tekshir(!/bu yerni bosing/i.test(document.body.textContent), "\"bu yerni bosing\" qolmasin");
--- solution
<p><a href="../aloqa.html">Aloqa</a></p>
<p><a href="https://developer.mozilla.org">MDN</a></p>
<p><a href="#narxlar">Narxlar bo'limi</a></p>
<p>Telefon: <a href="tel:+998712000000">+998 71 200 00 00</a></p>
<h2 id="narxlar">Narxlar</h2>
<p>To'liq <a href="/dastur.pdf" download>kurs dasturi</a> PDF ko'rinishida.</p>
--- hints
- Sahifa kurslar papkasida, aloqa.html esa bir daraja yuqorida.
- Sahifa ichidagi havola ikki qismdan iborat: sarlavhada id, havolada # va o'sha id.
- tel: dan keyin raqam bo'sh joysiz yoziladi, ko'rinadigan matnda bo'sh joy qolishi mumkin.
- Faylni saqlash uchun download atributini qo'shing, qiymati shart emas.
