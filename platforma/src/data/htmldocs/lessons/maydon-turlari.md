Telefon raqamini yozayotganda harfli klaviatura chiqsa, sana uchun «kk.oo.yyyy» deb qo'lda yozish kerak bo'lsa, odam formani tashlab ketadi. To'g'ri `type` tanlash bir so'z, lekin foydalanuvchiga eng ko'p yordam beradigan so'z.

## Matnga o'xshash turlar

```html run height=290
<form action="/royxat">
  <p><label>Ism <input type="text" name="ism" autocomplete="name"></label></p>
  <p><label>Pochta <input type="email" name="email" autocomplete="email"></label></p>
  <p><label>Telefon <input type="tel" name="tel" autocomplete="tel"></label></p>
  <p><label>Sayt <input type="url" name="sayt" placeholder="https://"></label></p>
  <p><label>Parol <input type="password" name="parol" autocomplete="new-password"></label></p>
  <button>Yuborish</button>
</form>
```

| `type` | Nima beradi |
| --- | --- |
| `text` | Oddiy bir qatorli matn. Yozilmasa ham shu |
| `email` | Telefonda `@` li klaviatura, ko'rinishini tekshiradi |
| `tel` | Raqamli klaviatura. Hech narsani **tekshirmaydi**: raqamlar har davlatda har xil |
| `url` | `https://` bilan boshlanishini talab qiladi |
| `search` | Tozalash tugmasi chiqishi mumkin |
| `password` | Yozilgani nuqta bo'lib ko'rinadi. Shifrlamaydi |

Brauzer `type` ni tanimasa, `text` deb oladi, ya'ni xavfsiz.

## Son

```html run height=130
<p><label>Nechta non? <input type="number" name="soni" min="1" max="20" step="1" value="2"></label></p>
<p><label>Baho <input type="range" name="baho" min="0" max="10" value="7" oninput="n.value = this.value"></label> <output id="n">7</output></p>
```
<!-- sinov: const r = document.querySelector("[type=range]"); r.value = 3; r.oninput(); teng(document.getElementById("n").value, "3", "output"); -->

- `number` — **sanaladigan** narsa uchun: miqdor, yosh. `step="0.01"` bo'lmasa, kasr son xato hisoblanadi.
- Karta raqami, pochta indeksi, tasdiqlash kodi — son **emas**: ularni qo'shib-ayirib bo'lmaydi, boshidagi nol muhim. Ular uchun `type="text" inputmode="numeric"`: klaviatura raqamli, lekin qiymat matn.
- `range` — aniq qiymat muhim bo'lmagan joyda. Yoniga hozirgi qiymatni yozib qo'ying.

## Sana va vaqt

```html run height=170
<p><label>Sana <input type="date" name="sana" min="2027-01-01" value="2027-03-21"></label></p>
<p><label>Vaqt <input type="time" name="vaqt" value="15:00"></label></p>
<p><label>Ikkalasi <input type="datetime-local" name="uchrashuv"></label></p>
```

Ko'rinishi foydalanuvchining tiliga qarab o'zgaradi, serverga esa doim `2027-03-21` ko'rinishida boradi. Tug'ilgan sana uchun kalendar noqulay: o'ttiz yil orqaga varaqlash kerak. U yerda kun, oy va yil uchun uch alohida maydon yaxshiroq.

## Belgilash: checkbox va radio

```html run height=260
<form action="/filtr">
  <fieldset>
    <legend>Qo'shimchalar</legend>
    <label><input type="checkbox" name="qoshimcha" value="kunjut" checked> Kunjut</label>
    <label><input type="checkbox" name="qoshimcha" value="sedana" checked> Sedana</label>
  </fieldset>
  <fieldset>
    <legend>O'lchami</legend>
    <label><input type="radio" name="olcham" value="kichik"> Kichik</label>
    <label><input type="radio" name="olcham" value="katta" checked> Katta</label>
  </fieldset>
  <button>Qo'llash</button>
</form>
```
<!-- sinov: document.querySelector("button").click(); teng(__lodex.lines.at(-1), "[yuborildi] GET /filtr?qoshimcha=kunjut&qoshimcha=sedana&olcham=katta", "filtr"); -->

- `checkbox` — bir nechtasi. Bir xil `name` bilan bir necha qiymat ketadi.
- `radio` — faqat bittasi. Guruh **bir xil `name`** dan hosil bo'ladi. Nomlari har xil bo'lsa, hammasini belgilab bo'laveradi.
- Belgilanmagan katakcha **umuman yuborilmaydi**, «yo'q» degan qiymat ham bormaydi.
- `value` yozilmasa, `on` ketadi va server qaysi biri ekanini bilmaydi.

## Ro'yxatdan tanlash

```html run height=170
<p>
  <label for="shahar">Shahar</label>
  <select id="shahar" name="shahar">
    <option value="">Tanlang</option>
    <optgroup label="Vodiy">
      <option value="and">Andijon</option>
      <option value="far">Farg'ona</option>
    </optgroup>
    <option value="tosh">Toshkent</option>
  </select>
</p>
<p>
  <label for="kasb">Kasbingiz</label>
  <input id="kasb" name="kasb" list="kasblar">
  <datalist id="kasblar">
    <option value="O'qituvchi"></option>
    <option value="Dasturchi"></option>
    <option value="Shifokor"></option>
  </datalist>
</p>
```

- `<select>` — faqat ro'yxatdagilardan. Serverga `value` ketadi, ko'rinadigan matn emas.
- `<datalist>` — maslahat beradi, lekin **o'zinikini yozish** ham mumkin.
- Beshtagacha variant bo'lsa, `<select>` o'rniga `radio` qulay: hammasi ko'rinib turadi.

## Uzun matn

```html run height=130
<label for="izoh">Izoh</label><br>
<textarea id="izoh" name="izoh" rows="3" cols="30" maxlength="200">Eshik oldida qoldiring</textarea>
```

`<textarea>` — bo'sh element emas: boshlang'ich matn `value` da emas, teglar **orasida**. Shuning uchun `</textarea>` ni yangi satrga tushirsangiz, maydonda ortiqcha bo'sh joylar paydo bo'ladi.

## Fayl

```html
<form action="/rezyume" method="post" enctype="multipart/form-data">
  <label>Rezyume (PDF, 5 MB gacha) <input type="file" name="fayl" accept=".pdf,application/pdf"></label>
</form>
```

- `accept` faqat tanlash oynasini filtrlaydi, **himoya emas**: turini server tekshiradi.
- `multiple` — bir nechta fayl.
- `accept="image/*" capture="environment"` telefonda orqa kamerani ochadi.

## Boshqalari

- `hidden` — ko'rinmaydi, lekin yuboriladi: masalan, mahsulot raqami. Foydalanuvchi uni DevTools'da o'zgartira oladi, shuning uchun **narxni bu yerda saqlamang**.
- `color` — rang tanlash.

## autocomplete: brauzer to'ldirsin

Brauzer foydalanuvchi ismi, manzili va parollarini eslab qoladi, faqat qaysi maydon nima ekanini aytish kerak:

| Qiymat | Maydon |
| --- | --- |
| `name`, `given-name`, `family-name` | To'liq ism, ism, familiya |
| `email`, `tel` | Pochta, telefon |
| `street-address`, `postal-code` | Manzil, indeks |
| `current-password`, `new-password` | Kirish, ro'yxatdan o'tish |
| `one-time-code` | SMS kod: telefon uni xabardan o'zi taklif qiladi |

Parol maydonida `autocomplete="off"` yozmang: parol menejerlari ishlamay, odamlar oddiy parol tanlaydi.

## Xulosa

- `type` klaviatura, tanlash oynasi va tekshiruvni belgilaydi.
- Sanaladigan narsa — `number`, kod va raqamlar — `text` va `inputmode="numeric"`.
- `radio` guruhi bir xil `name` bilan, har biriga `value`.
- `autocomplete` odamni qayta yozishdan qutqaradi.

--- task
Mehmonxona bronini to'g'ri maydonlar bilan yig'ing. `<label>` lar tayyor, faqat maydonlarni tuzating:

1. `email` — pochta turi va brauzer o'zi to'ldirishi uchun `autocomplete`.
2. `sana` — sana turi, `2027-01-01` dan oldin bo'lmasin.
3. `mehmon` — son, `1` dan `6` gacha.
4. `kod` (chegirma kodi, `007341` kabi) — matn, lekin telefonda raqamli klaviatura.
5. Xona turi — faqat **bittasi** tanlansin: `name="xona"`, qiymatlari `oddiy` va `lyuks`, boshida `oddiy` belgilangan.
6. `izoh` — bir necha qatorli maydon.
--- page
height=340
--- starter
<form action="/bron">
  <p><label>Pochta <input name="email"></label></p>
  <p><label>Kelish sanasi <input name="sana"></label></p>
  <p><label>Mehmonlar <input name="mehmon"></label></p>
  <p><label>Chegirma kodi <input name="kod" type="number"></label></p>
  <fieldset>
    <legend>Xona turi</legend>
    <label><input type="checkbox" name="oddiy"> Oddiy</label>
    <label><input type="checkbox" name="lyuks"> Lyuks</label>
  </fieldset>
  <p><label>Izoh <input name="izoh"></label></p>
  <button>Bron qilish</button>
</form>
--- checks
const m = n => { const x = document.querySelector(`[name="${n}"]`); tekshir(x, `name="${n}" li maydon yo'q`); return x; };
teng([m("email").type, m("email").getAttribute("autocomplete")], ["email", "email"], "email: type va autocomplete");
teng([m("sana").type, m("sana").getAttribute("min")], ["date", "2027-01-01"], "sana: type va min");
teng([m("mehmon").type, m("mehmon").getAttribute("min"), m("mehmon").getAttribute("max")], ["number", "1", "6"], "mehmon: type, min, max");
tekshir(m("kod").type !== "number", "kod son emas: 007341 dagi nollar yo'qoladi. type=\"text\"");
teng([m("kod").type, m("kod").getAttribute("inputmode")], ["text", "numeric"], "kod: type va inputmode");
const r = [...document.querySelectorAll('[name="xona"]')];
teng(r.length, 2, "name=\"xona\" li maydonlar soni");
tekshir(r.every(x => x.type === "radio"), "Faqat bittasi tanlanishi uchun type=\"radio\"");
teng(r.map(x => x.getAttribute("value")), ["oddiy", "lyuks"], "xona qiymatlari");
tekshir(r[0].checked, "Boshida oddiy belgilangan bo'lsin");
teng(m("izoh").tagName, "TEXTAREA", "izoh elementi");
for (const x of document.querySelectorAll("input, textarea")) tekshir(x.labels && x.labels.length, `${x.name}: <label> yo'qoldi`);
r[1].click();
teng(new FormData(document.querySelector("form")).getAll("xona"), ["lyuks"], "Lyuks tanlanganda yuboriladigan qiymat");
--- solution
<form action="/bron">
  <p><label>Pochta <input name="email" type="email" autocomplete="email"></label></p>
  <p><label>Kelish sanasi <input name="sana" type="date" min="2027-01-01"></label></p>
  <p><label>Mehmonlar <input name="mehmon" type="number" min="1" max="6"></label></p>
  <p><label>Chegirma kodi <input name="kod" type="text" inputmode="numeric"></label></p>
  <fieldset>
    <legend>Xona turi</legend>
    <label><input type="radio" name="xona" value="oddiy" checked> Oddiy</label>
    <label><input type="radio" name="xona" value="lyuks"> Lyuks</label>
  </fieldset>
  <p><label>Izoh <textarea name="izoh" rows="3"></textarea></label></p>
  <button>Bron qilish</button>
</form>
--- hints
- Radio guruhini bir xil name hosil qiladi, farqi value da.
- Eng kichik sana min atributida, yil-oy-kun ko'rinishida.
- textarea alohida yopiladi: <textarea ...></textarea>.
