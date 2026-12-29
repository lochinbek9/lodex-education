Matn ichidagi bir so'z nega ajratilgan? U muhimmi, chet tilidami, kodmi yoki kitob nomimi? Ko'zga hammasi «qalin» yoki «qiya» bo'lib ko'rinadi, HTML esa sababini aytadi.

## Muhim va urg'uli

```html run height=110
<p><strong>Diqqat:</strong> dorini bolalardan saqlang.</p>
<p>Men choyni <em>bugun</em> olib keling dedim, ertaga emas.</p>
```

- `<strong>` — **muhim, jiddiy yoki shoshilinch**. Ogohlantirish, muddat, «majburiy».
- `<em>` — **gap urg'usi**: ovoz chiqarib o'qiganda bosib aytiladigan so'z. Urg'u ko'chsa, gap ma'nosi o'zgaradi: «choyni *bugun* olib keling» va «*choyni* bugun olib keling».

## b va i nimaga qoldi

Ular «eskirgan strong va em» emas, o'z vazifasi bor:

- `<b>` — ko'zga tashlansin, lekin **muhimroq emas**: maqoladagi kalit so'z, mahsulot nomi.
- `<i>` — matndan **ajralib turadigan** so'z: atama, chet tilidagi ibora, kema nomi.

```html run height=80
<p>Bu usul <i lang="la">in vitro</i> deb ataladi. Bizning <b>Nonvoy 200</b> pechida ham shunday.</p>
```

Oddiy sinov: ovoz chiqarib o'qing. Ovozingiz jiddiylashsa — `strong`, so'zni bosib aytsangiz — `em`, hech narsa o'zgarmasa — `b` yoki `i`. Shunchaki bezak bo'lsa — CSS'dagi `font-weight` va `font-style`.

`<u>` ishlatmang: tagi chizilgan matnni hamma havola deb o'ylab bosadi.

## Kod va klaviatura

```html run height=130
<p>Paragraf <code>&lt;p&gt;</code> tegi bilan yoziladi.</p>
<p>Saqlash uchun <kbd>Ctrl</kbd> + <kbd>S</kbd> ni bosing.</p>
<p>Ekranda <samp>Fayl topilmadi</samp> chiqadi.</p>
```

- `<code>` — kod parchasi. Ko'p qatorli bo'lsa, `<pre><code>`.
- `<kbd>` — foydalanuvchi bosadigan yoki yozadigan narsa.
- `<samp>` — dastur chiqargan natija, `<var>` — formuladagi o'zgaruvchi.

`<code>` bo'sh joylarni saqlamaydi va belgilarni o'zi almashtirmaydi: `<` o'rniga `&lt;` yozish kerak. Bu haqda [keyingi mavzuda](/html-css/belgilar-va-til).

## Iqtibos

Uzun iqtibos — `<blockquote>`, gap ichidagi qisqasi — `<q>`:

```html run height=190
<figure>
  <blockquote cite="https://www.w3.org/WAI/fundamentals/accessibility-intro/">
    <p>Vebning kuchi — hammaga ochiqligida.</p>
  </blockquote>
  <figcaption>Tim Berners-Li fikrining erkin tarjimasi, <cite>W3C sayti</cite></figcaption>
</figure>
<p>U <q lang="uz">ertaga kelaman</q> dedi.</p>
```

- `cite` atributi — manba manzili, sahifada **ko'rinmaydi**. O'quvchi ko'rishi kerak bo'lsa, matnda ham yozing.
- `<cite>` elementi — **asar nomi**: kitob, film, maqola. Odam ismi emas.
- `<q>` atrofiga qo'shtirnoqni brauzer o'zi qo'yadi, o'zingiz yozmang.
- `<blockquote>` ni matnni ichkariga surish uchun ishlatmang, bu CSS'dagi `margin`.

## Sana va vaqt

Odam uchun «ertaga soat uchda» tushunarli, dastur uchun esa yo'q. `<time>` ikkalasini birlashtiradi:

```html run height=80
<p>Dars <time datetime="2027-03-21T15:00+05:00">21-mart, soat 15:00</time> da boshlanadi.</p>
```

`datetime` qat'iy ko'rinishda: yil-oy-kun, `T`, soat va mintaqa. Faqat sana ham bo'ladi: `2027-03-21`. Davomiylik: `PT1H30M` — bir yarim soat.

## Qisqartma va atama

```html run height=110
<p><dfn><abbr title="Cascading Style Sheets">CSS</abbr></dfn> — sahifa ko'rinishini belgilaydigan til.</p>
<p>Keyingi mavzularda CSS bilan ishlaymiz.</p>
```

- `<abbr>` — qisqartma. `title` faqat sichqoncha ustiga kelganda chiqadi, telefonda va klaviaturada **ko'rinmaydi**. Shuning uchun birinchi marta to'liq nomini matnda ham yozing.
- `<dfn>` — atama **birinchi marta tushuntirilgan** joy.

## O'zgarish, indeks va mayda matn

```html run height=225
<p>Narxi: <del>120 000</del> <ins>95 000</ins> so'm.</p>
<p><s>Bepul yetkazib berish</s> aksiyasi tugagan.</p>
<p>Suv — H<sub>2</sub>O, maydon — 25 m<sup>2</sup>.</p>
<p><mark>Qidirilgan so'z</mark> shunday belgilanadi.</p>
<p><small>Aksiya 31-martgacha amal qiladi.</small></p>
```

| Teg | Ma'nosi |
| --- | --- |
| `<del>`, `<ins>` | Hujjatdan o'chirilgan va qo'shilgan matn |
| `<s>` | Endi to'g'ri emas yoki kuchini yo'qotgan |
| `<sub>`, `<sup>` | Pastki va yuqori indeks: formula, daraja |
| `<mark>` | Hozir o'quvchiga kerakli joy: qidiruv natijasi |
| `<small>` | Izoh, mualliflik huquqi, shartlar |

Ekran o'quvchilarning ko'pi `<del>` va `<s>` ni **aytmaydi**: yuqoridagi narx «120 000 95 000 so'm» deb eshitiladi. Muhim joyda so'z bilan ham yozing: «Eski narxi 120 000, hozir 95 000 so'm».

## address

`<address>` — sahifa yoki maqola **muallifining** aloqa ma'lumoti. Istalgan pochta manzili uchun emas: yetkazib berish manzili oddiy paragraf bo'ladi.

## Hamma so'zga teg kerakmi?

Yo'q. Tegning ma'nosi kimgadir kerak bo'lganda qo'ying: ogohlantirish, kod, sana, chet tilidagi so'z. Bir paragrafda to'rtta `<strong>` bo'lsa, hech biri muhim emas.

## Xulosa

- `strong` — muhim, `em` — urg'u, `b` va `i` — shunchaki ajratilgan.
- `code`, `kbd`, `time`, `abbr`, `sub`, `sup` — aniq ma'noli teglar.
- `blockquote` va `q` — iqtibos, `cite` — asar nomi.
- Ma'no teg bilan, ko'rinish CSS bilan.

--- task
Matndagi so'zlarni ma'nosiga qarab belgilang, matnning o'zini o'zgartirmang:

1. `Diqqat!` — muhim ogohlantirish.
2. `Ctrl` va `P` — bosiladigan tugmalar, har biri alohida.
3. `window.print()` — kod.
4. `21-mart` — mashina o'qiydigan sana bilan: `2027-03-21`.
5. `m2` dagi `2` — yuqori indeks.
6. `Veb dizayn asoslari` — kitob nomi.
--- page
height=210
--- starter
<p>Diqqat! Printerda qog'oz borligini tekshiring.</p>
<p>Chop etish uchun Ctrl + P ni bosing yoki window.print() ni chaqiring.</p>
<p>Ko'rgazma 21-mart kuni, 40 m2 zalda ochiladi.</p>
<p>Bu haqda Veb dizayn asoslari kitobida o'qing.</p>
--- checks
const toza = s => s.trim().replace(/\s+/g, " ").replace(/[’‘ʻ]/g, "'");
const matn = t => [...document.querySelectorAll(t)].map(x => toza(x.textContent));
teng(matn("p"), ["Diqqat! Printerda qog'oz borligini tekshiring.", "Chop etish uchun Ctrl + P ni bosing yoki window.print() ni chaqiring.", "Ko'rgazma 21-mart kuni, 40 m2 zalda ochiladi.", "Bu haqda Veb dizayn asoslari kitobida o'qing."], "Paragraflar matni");
tekshir(!matn("b").includes("Diqqat!"), "\"Diqqat!\" muhim, shunchaki ajratilgan emas: <b> o'rniga boshqa teg");
tekshir(matn("strong").some(x => /^Diqqat!?$/.test(x)), "\"Diqqat!\" muhim ogohlantirish: <strong>");
teng(matn("kbd"), ["Ctrl", "P"], "<kbd> lar");
teng(matn("code"), ["window.print()"], "<code>");
const t = document.querySelector("time");
tekshir(t && toza(t.textContent) === "21-mart", "21-mart <time> ichida bo'lsin");
teng(t.getAttribute("datetime"), "2027-03-21", "datetime");
teng(matn("sup"), ["2"], "<sup>");
teng(matn("cite"), ["Veb dizayn asoslari"], "<cite>");
--- solution
<p><strong>Diqqat!</strong> Printerda qog'oz borligini tekshiring.</p>
<p>Chop etish uchun <kbd>Ctrl</kbd> + <kbd>P</kbd> ni bosing yoki <code>window.print()</code> ni chaqiring.</p>
<p>Ko'rgazma <time datetime="2027-03-21">21-mart</time> kuni, 40 m<sup>2</sup> zalda ochiladi.</p>
<p>Bu haqda <cite>Veb dizayn asoslari</cite> kitobida o'qing.</p>
--- hints
- Klaviatura uchun kbd, plyus belgisi tegdan tashqarida qoladi.
- Sana odam uchun teg orasida, dastur uchun datetime atributida yoziladi.
- Asar nomi uchun cite elementi bor.
