Ro'yxat — bir xil turdagi narsalar guruhi: ingredientlar, qadamlar, menyu bandlari. Uni chiziqcha va `<br>` bilan yasash ham mumkin, lekin unda brauzer bu ro'yxat ekanini bilmaydi. Haqiqiy ro'yxatda ekran o'quvchi «ro'yxat, 5 ta band» deb aytadi va foydalanuvchi uni butunlay o'tkazib yubora oladi.

## Uch xil ro'yxat

| Teg | Qachon | Belgisi |
| --- | --- | --- |
| `<ul>` | Tartibi **ahamiyatsiz**: joyini almashtirsangiz ma'no o'zgarmaydi | Nuqta |
| `<ol>` | Tartibi **muhim**: qadamlar, reyting | Raqam |
| `<dl>` | Nom va uning izohi juftliklari | Yo'q |

```html run height=290
<h2>Kerakli narsalar</h2>
<ul>
  <li>Un</li>
  <li>Suv</li>
  <li>Tuz</li>
</ul>
<h2>Tayyorlash</h2>
<ol>
  <li>Xamir qoring.</li>
  <li>Bir soat tindiring.</li>
</ol>
```

`<ul>` va `<ol>` ning **bevosita bolasi faqat `<li>`** bo'ladi. `<li>` ning ichida esa hamma narsa turishi mumkin: paragraf, rasm, hatto boshqa ro'yxat.

```html
<!-- Noto'g'ri: h3 to'g'ridan-to'g'ri ul ichida -->
<ul>
  <h3>Mevalar</h3>
  <li>Olma</li>
</ul>

<!-- To'g'ri: sarlavha ro'yxatdan oldin -->
<h3>Mevalar</h3>
<ul>
  <li>Olma</li>
</ul>
```

## Ichma-ich ro'yxat

Ichki ro'yxat **`<li>` ning ichiga** yoziladi, uning yopilishidan oldin. Bu joyda deyarli hamma bir marta adashadi:

```html run height=190
<ol>
  <li>Hujjat tayyorlash</li>
  <li>Topshirish
    <ul>
      <li>onlayn</li>
      <li>markazda</li>
    </ul>
  </li>
  <li>Javobni kutish</li>
</ol>
```

```html
<!-- Noto'g'ri: ichki ro'yxat li dan tashqarida, hech qaysi bandga tegishli emas -->
<ul>
  <li>Topshirish</li>
  <ul>
    <li>onlayn</li>
  </ul>
</ul>
```

Uch darajadan chuqur ro'yxatni o'qish qiyin. Shunday bo'lib qolsa, bo'limlarga ajratish yaxshiroq.

## Raqamlashni boshqarish

`<ol>` ning uch atributi bor:

- `start="5"` — sanash 5 dan boshlanadi, masalan ro'yxat rasm bilan bo'lingan bo'lsa;
- `reversed` — teskari sanaydi: «eng yaxshi 3 ta» kabi reytinglar uchun;
- `type="a"` — raqam o'rniga harf (`a`, `A`, `i`, `I`), hujjat bandlariga matnda ishora qilinsa.

Alohida bandga raqam `<li value="10">` bilan beriladi.

```html run height=200
<ol reversed>
  <li>Uchinchi o'rin</li>
  <li>Ikkinchi o'rin</li>
  <li>Birinchi o'rin</li>
</ol>
<ol start="4" type="a">
  <li>to'rtinchi band</li>
  <li>beshinchi band</li>
</ol>
```

Raqamni hech qachon qo'lda yozmang (`<li>1. Xamir qoring</li>`): ikki marta chiqadi va yangi qadam qo'shilsa, hammasini qayta raqamlash kerak bo'ladi. Belgining **ko'rinishini** (nuqta, kvadrat, umuman yo'q) CSS'dagi `list-style` hal qiladi, bu uchun ro'yxat turi almashtirilmaydi.

## Nom va izoh: dl

Lug'at, mahsulot xususiyatlari, savol-javob — nom va qiymat juftliklari. `<dt>` — nom, `<dd>` — izoh:

```html run height=200
<dl>
  <dt>Ekran</dt>
  <dd>14 dyuym</dd>
  <dt>Xotira</dt>
  <dd>16 GB</dd>
  <dt>Ranglar</dt>
  <dd>Kulrang</dd>
  <dd>Ko'k</dd>
</dl>
```

- Bitta nomga bir nechta izoh, bir nechta nomga bitta izoh berish mumkin.
- Uslub berish uchun har juftlikni `<div>` ga o'rash ruxsat etilgan: `<dl>` da `<div>` — istisno.
- Juftlikda ikkidan ko'p ustun kerak bo'lsa (masalan, uch noutbukni solishtirish), bu endi [jadval](/html-css/jadvallar).

## Menyu ham ro'yxat

Sayt menyusi — havolalar ro'yxati, shuning uchun u `<ul>` bilan yoziladi. Nuqtalarni CSS olib tashlaydi:

```html run height=60
<nav aria-label="Asosiy">
  <ul class="menyu">
    <li><a href="/">Bosh sahifa</a></li>
    <li><a href="/narxlar">Narxlar</a></li>
    <li><a href="/aloqa">Aloqa</a></li>
  </ul>
</nav>
<style>
  .menyu { display: flex; gap: 20px; list-style: none; margin: 0; padding: 0; }
</style>
```
<!-- sinov: document.querySelectorAll("a")[1].click(); teng(__lodex.lines.at(-1), "[havola] /narxlar ochiladi", "havola"); -->

Safari'da `list-style: none` berilgan ro'yxatni VoiceOver ro'yxat deb aytmay qo'yadi. `<nav>` ichida bu muammo yo'q, boshqa joyda muhim bo'lsa, `<ul role="list">` yoziladi.

## Qachon ro'yxat kerak emas

- Bitta band bo'lsa — paragraf.
- Bandlar uzun, har biri bir necha paragraf bo'lsa — sarlavhali bo'limlar.
- Fikrlar bir-biriga «chunki», «shuning uchun» bilan bog'langan bo'lsa — oddiy matn: ro'yxat bog'lanishni yo'qotadi.

## Xulosa

- Tartib muhim bo'lsa `ol`, bo'lmasa `ul`, juftlik bo'lsa `dl`.
- `ul` va `ol` ichida faqat `li`, ichki ro'yxat `li` ichida.
- Raqamni brauzer qo'yadi: `start`, `reversed`, `value` bilan boshqariladi.

--- task
Retseptni to'g'ri ro'yxatlarga aylantiring:

1. `Masalliqlar` ostida — tartibi ahamiyatsiz uch band: `Guruch`, `Sabzi`, `Go'sht`.
2. `Tayyorlash` ostida — raqamlangan uch qadam: `Zirvakni tayyorlang`, `Guruch soling`, `Damlang`. Raqamlar matnda qolmasin.
3. Birinchi qadamning **ichida** ikki bandli `<ul>`: `go'shtni qovuring`, `sabzini qo'shing`.
4. `Vaqti` va `Kishi soni` — `<dl>` da: qiymatlari `2 soat` va `6 kishi`.
--- page
height=470
--- starter
<h2>Masalliqlar</h2>
<p>- Guruch<br>- Sabzi<br>- Go'sht</p>

<h2>Tayyorlash</h2>
<p>1. Zirvakni tayyorlang<br>
   * go'shtni qovuring<br>
   * sabzini qo'shing<br>
2. Guruch soling<br>
3. Damlang</p>

<h2>Ma'lumot</h2>
<p>Vaqti: 2 soat<br>Kishi soni: 6 kishi</p>
--- checks
const toza = s => s.trim().replace(/\s+/g, " ").replace(/[’‘ʻ]/g, "'");
const ozi = li => toza([...li.childNodes].filter(n => n.nodeType === 3 || (n.nodeType === 1 && !/^(UL|OL)$/.test(n.tagName))).map(n => n.textContent).join(" "));
const uls = [...document.querySelectorAll("ul")].filter(u => !u.closest("li"));
tekshir(uls.length === 1, `Masalliqlar uchun bitta tashqi <ul> kerak, hozir ${uls.length} ta`);
teng([...uls[0].children].map(ozi), ["Guruch", "Sabzi", "Go'sht"], "Masalliqlar");
const ol = document.querySelector("ol");
tekshir(ol, "Tayyorlash uchun <ol> kerak");
tekshir([...ol.children].every(x => x.tagName === "LI"), "<ol> ning bevosita bolalari faqat <li> bo'lsin. Ichki ro'yxatni birinchi <li> ichiga oling");
teng([...ol.children].map(ozi), ["Zirvakni tayyorlang", "Guruch soling", "Damlang"], "Qadamlar");
const ich = ol.children[0].querySelector("ul");
tekshir(ich, "Birinchi qadamning ichida <ul> bo'lsin");
teng([...ich.children].map(ozi), ["go'shtni qovuring", "sabzini qo'shing"], "Ichki bandlar");
const dl = document.querySelector("dl");
tekshir(dl, "Vaqti va Kishi soni uchun <dl> kerak");
teng([...dl.querySelectorAll("dt")].map(x => toza(x.textContent).replace(/:$/, "")), ["Vaqti", "Kishi soni"], "<dt> lar");
teng([...dl.querySelectorAll("dd")].map(x => toza(x.textContent)), ["2 soat", "6 kishi"], "<dd> lar");
teng(document.querySelectorAll("br").length, 0, "Qolgan <br> soni");
--- solution
<h2>Masalliqlar</h2>
<ul>
  <li>Guruch</li>
  <li>Sabzi</li>
  <li>Go'sht</li>
</ul>

<h2>Tayyorlash</h2>
<ol>
  <li>Zirvakni tayyorlang
    <ul>
      <li>go'shtni qovuring</li>
      <li>sabzini qo'shing</li>
    </ul>
  </li>
  <li>Guruch soling</li>
  <li>Damlang</li>
</ol>

<h2>Ma'lumot</h2>
<dl>
  <dt>Vaqti</dt>
  <dd>2 soat</dd>
  <dt>Kishi soni</dt>
  <dd>6 kishi</dd>
</dl>
--- hints
- Chiziqcha, yulduzcha va raqamlarni o'chiring: belgini brauzer qo'yadi.
- Birinchi qadamning li tegini ichki ul tugagandan keyin yoping.
- dl ichida nom dt, qiymat dd: ikki juftlik, jami to'rt element.
