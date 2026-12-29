Shu paytgacha sahifa faqat gapirdi. Forma orqali u tinglaydi: qidiruv, ro'yxatdan o'tish, buyurtma, izoh. Bu mavzuda formaning ichki ishlashini ko'ramiz: nima yuboriladi, qanday ko'rinishda va qayerga.

## Eng oddiy forma

```html run height=130
<form action="/qidiruv" method="get">
  <label for="q">Nimani qidiramiz?</label>
  <input id="q" name="soz" type="text" value="issiq non">
  <button>Qidirish</button>
</form>
```
<!-- sinov: document.querySelector("button").click(); teng(__lodex.lines.at(-1), "[yuborildi] GET /qidiruv?soz=issiq+non", "yuborilgan"); -->

Tugmani bosing. Haqiqiy saytda brauzer boshqa sahifaga o'tardi, bu yerda esa nima yuborilgani pastda yoziladi.

- `<form>` — maydonlarni birlashtiradi;
- `action` — qayerga yuboriladi. Yozilmasa, shu sahifaning o'ziga;
- `method` — qanday yuboriladi;
- `<button>` — bosilganda formani yuboradi. Matn maydonida `Enter` ham shuni qiladi.

## name: serverga ketadigan nom

Server faqat `nom=qiymat` juftliklarini oladi. Nom — **`name`** atributi. U bo'lmasa, maydon **yuborilmaydi**:

```html run height=170
<form action="/buyurtma">
  <p><label>Mahsulot <input name="mahsulot" value="patir"></label></p>
  <p><label>Izoh <input id="izoh" value="issiq bo'lsin"></label></p>
  <button>Yuborish</button>
</form>
```
<!-- sinov: document.querySelector("button").click(); teng(__lodex.lines.at(-1), "[yuborildi] GET /buyurtma?mahsulot=patir", "yuborilgan"); -->

Izoh yo'qoldi: unda `id` bor, `name` yo'q. Yangi boshlovchilarning birinchi forma xatosi deyarli doim shu.

| Atribut | Kim uchun |
| --- | --- |
| `name` | Server uchun: yuboriladigan nom |
| `id` | Sahifa uchun: `label`, CSS va JavaScript shu bilan topadi |
| `value` | Boshlang'ich qiymat |

`disabled` maydon ham yuborilmaydi. O'zgartirib bo'lmasin, lekin yuborilsin desangiz — `readonly`.

## label: maydon nomi

`<label>` ikki xil bog'lanadi:

```html run height=130
<p>
  <label for="email">Pochta</label>
  <input id="email" name="email" type="email">
</p>
<p>
  <label><input type="checkbox" name="rozi"> Yangiliklarni olishga roziman</label>
</p>
```
<!-- sinov: document.querySelectorAll("label")[1].click(); tekshir(document.querySelector("[name=rozi]").checked, "label katakchani belgilamadi"); -->

- `for` qiymati maydonning `id` siga teng, yoki maydon `<label>` ning ichida.
- Yozuvni bossangiz, fokus maydonga o'tadi, katakcha esa belgilanadi. Telefonda mayda katakchani bosish oson bo'ladi.
- Ekran o'quvchi maydonga kirganda shu yozuvni aytadi. `label` bo'lmasa, «matn maydoni» deydi, xolos.

**`placeholder` — `label` o'rnini bosmaydi.** U yozish boshlanishi bilan yo'qoladi, och rangda yomon o'qiladi va to'ldirilgan maydonga o'xshab adashtiradi. Undan faqat namuna uchun foydalaning: `placeholder="+998 90 123 45 67"`.

## GET va POST

| | GET | POST |
| --- | --- | --- |
| Ma'lumot qayerda | Manzilda: `?soz=non` | So'rov tanasida |
| Havolasini ulashish | Mumkin | Yo'q |
| Hajmi | Cheklangan | Katta, fayl ham bo'ladi |
| Qachon | Qidiruv, filtr: **hech narsa o'zgarmaydi** | Buyurtma, ro'yxatdan o'tish, to'lov: **nimadir o'zgaradi** |

```html run height=150
<form action="/kirish" method="post">
  <p><label>Login <input name="login" value="aziza"></label></p>
  <p><label>Parol <input name="parol" type="password" value="sinov"></label></p>
  <button>Kirish</button>
</form>
```
<!-- sinov: document.querySelector("button").click(); tekshir(__lodex.lines.join("\n").includes("POST /kirish") && __lodex.lines.join("\n").includes("login=aziza&parol=sinov"), "POST: " + __lodex.lines.join("|")); -->

Parolni hech qachon GET bilan yubormang: manzil brauzer tarixida va server jurnallarida qoladi. POST ma'lumotni **shifrlamaydi**, shunchaki manzildan olib tashlaydi. Shifrlashni `https` bajaradi.

Fayl yuborilsa, `method="post" enctype="multipart/form-data"` shart, aks holda faqat fayl nomi ketadi.

## Tugma turlari

```html run height=80
<form action="/saqlash">
  <input name="nom" value="Reja" aria-label="Nomi">
  <button type="button" onclick="console.log('Faqat JavaScript ishladi')">Ko'rish</button>
  <button type="submit" name="amal" value="qoralama">Qoralama</button>
  <button type="submit" name="amal" value="chop">Chop etish</button>
</form>
```
<!-- sinov: const b = document.querySelectorAll("button"); b[0].click(); teng(__lodex.lines.at(-1), "Faqat JavaScript ishladi", "button"); b[2].click(); teng(__lodex.lines.at(-1), "[yuborildi] GET /saqlash?nom=Reja&amal=chop", "submit"); -->

- `submit` — yuboradi. `type` yozilmasa, **shu bo'ladi**.
- `button` — o'zi hech narsa qilmaydi, JavaScript uchun.
- `reset` — hammasini boshlang'ich holatga qaytaradi. Deyarli kerak emas: adashib bosgan odam yozganini yo'qotadi.

Forma ichidagi «parolni ko'rsatish» tugmasiga `type="button"` yozilmasa, bosilganda forma yuborilib ketadi.

Bir nechta `submit` bo'lsa, faqat **bosilganining** `name` va `value` si ketadi: server qaysi tugma bosilganini shundan biladi.

## Guruhlash: fieldset

Bir savolga bir nechta tugmacha tegishli bo'lsa, ular `<fieldset>` ga, savolning o'zi `<legend>` ga yoziladi:

```html run height=170
<form action="/yetkazish">
  <fieldset>
    <legend>Qanday olib ketasiz?</legend>
    <label><input type="radio" name="usul" value="uy" checked> Uyga yetkazish</label>
    <label><input type="radio" name="usul" value="dokon"> Do'kondan</label>
  </fieldset>
  <button>Davom etish</button>
</form>
```
<!-- sinov: document.querySelector("[value=dokon]").click(); document.querySelector("button").click(); teng(__lodex.lines.at(-1), "[yuborildi] GET /yetkazish?usul=dokon", "radio"); -->

`<legend>` bo'lmasa, ekran o'quvchi faqat «uyga yetkazish» deydi, savolning o'zi eshitilmaydi. `<fieldset disabled>` ichidagi hamma maydonni birdan o'chiradi.

## Formani kim qabul qiladi

HTML faqat **yuboradi**. Qabul qilish, saqlash, xat jo'natish uchun server kerak. Portfolio kabi oddiy saytda tayyor xizmatga ulanish mumkin (masalan, Formspree yoki hosting beradigan forma xizmati). Sahifani almashtirmay yuborish — JavaScript ishi: [Formani yuborish](/javascript/forma-yuborish).

## Xulosa

- `name` bo'lmasa, maydon yuborilmaydi.
- Har maydonga `<label>`, `placeholder` uning o'rnini bosmaydi.
- Qidiruv — GET, o'zgartiradigan amal — POST, parol hech qachon GET'da emas.
- `<button>` turi yozilmasa `submit`. Tanlov guruhi — `fieldset` va `legend`.

--- task
Aloqa formasini ishlaydigan qiling:

1. `/xabar` ga `post` bilan yuborilsin.
2. Uch maydonning har biriga `<label>`: `Ism`, `Telefon`, `Xabar`. `placeholder` faqat telefonda qolsin.
3. Yuboriladigan nomlar: `ism`, `telefon`, `xabar`.
4. `Tozalamay ko'rish` tugmasi formani yubormasin, `Yuborish` esa yuborsin.
--- page
height=270
--- starter
<form>
  <p><input id="ism" placeholder="Ism"></p>
  <p><input id="telefon" placeholder="+998 90 123 45 67"></p>
  <p><textarea id="xabar" placeholder="Xabar"></textarea></p>
  <button>Tozalamay ko'rish</button>
  <button>Yuborish</button>
</form>
--- checks
const f = document.querySelector("form");
tekshir(f, "<form> joyida qolsin");
teng([f.getAttribute("action"), (f.getAttribute("method") || "").toLowerCase()], ["/xabar", "post"], "action va method");
for (const [nom, yozuv] of [["ism", "Ism"], ["telefon", "Telefon"], ["xabar", "Xabar"]]) {
  const x = f.querySelector(`[name="${nom}"]`);
  tekshir(x, `name="${nom}" li maydon yo'q: usiz serverga hech narsa bormaydi`);
  tekshir(x.labels && x.labels.length, `${nom}: <label> bog'lanmagan (for va id bir xilmi?)`);
  teng(x.labels[0].textContent.trim().replace(/[:*]\s*$/, ""), yozuv, `${nom} maydonining <label> matni`);
  if (nom !== "telefon") tekshir(!x.getAttribute("placeholder"), `${nom}: label bor, placeholder kerak emas`);
}
tekshir(f.querySelector('[name="telefon"]').placeholder, "Telefondagi namuna (placeholder) qolsin");
const b = [...f.querySelectorAll("button")], k = b.find(x => /ko['’‘ʻ]rish/i.test(x.textContent)), y = b.find(x => /yuborish/i.test(x.textContent));
tekshir(k && y, "Ikkala tugma ham qolsin");
teng(k.type, "button", "Ko'rish tugmasi turi");
teng(y.type, "submit", "Yuborish tugmasi turi");
f.elements.ism.value = "Aziza";
teng([...new FormData(f).keys()], ["ism", "telefon", "xabar"], "Yuboriladigan nomlar");
--- solution
<form action="/xabar" method="post">
  <p>
    <label for="ism">Ism</label>
    <input id="ism" name="ism">
  </p>
  <p>
    <label for="telefon">Telefon</label>
    <input id="telefon" name="telefon" placeholder="+998 90 123 45 67">
  </p>
  <p>
    <label for="xabar">Xabar</label>
    <textarea id="xabar" name="xabar"></textarea>
  </p>
  <button type="button">Tozalamay ko'rish</button>
  <button type="submit">Yuborish</button>
</form>
--- hints
- id label uchun, name server uchun. Ikkalasi bir xil bo'lishi mumkin.
- label ning for qiymati maydon id siga teng bo'lsin.
- Turi yozilmagan tugma formani yuboradi.
