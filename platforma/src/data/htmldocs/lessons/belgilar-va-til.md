Sahifada `<p>` so'zining o'zini ko'rsatmoqchisiz. Yozdingiz — yo'qolib qoldi: brauzer uni teg deb o'ylab, bajarib yubordi. Shunday belgilar uchun maxsus yozuv bor.

## Uch xavfli belgi

| Belgi | Yozilishi | Nega |
| --- | --- | --- |
| `<` | `&lt;` | Teg boshlanishi deb o'qiladi |
| `>` | `&gt;` | Shart emas, lekin juftligi uchun yoziladi |
| `&` | `&amp;` | Maxsus yozuvning boshlanishi |

```html run height=130
<p>5 &lt; 7 va 7 &gt; 5</p>
<p>Sarlavha <code>&lt;h1&gt;</code> bilan yoziladi.</p>
<p>Tom &amp; Jerri</p>
```

Bunday yozuv **belgi havolasi** (entity) deyiladi: `&` bilan boshlanadi, `;` bilan tugaydi. Nuqtali vergulni unutmang.

Atribut qiymati ichida qo'shtirnoq kerak bo'lsa, `&quot;` yoziladi, yoki tashqi qo'shtirnoq almashtiriladi: `title='U "ha" dedi'`.

## Nega bu xavfsizlik masalasi

Saytga foydalanuvchi izoh yozdi: `<script>...</script>`. Dastur uni sahifaga o'zidek qo'ysa, begona kod **boshqa odamlarning brauzerida** ishlaydi. Bu hujum XSS deyiladi. Himoyasi oddiy: foydalanuvchidan kelgan matndagi `<` va `&` doim `&lt;` va `&amp;` ga almashtiriladi. Zamonaviy freymvorklar buni o'zi qiladi, lekin sababini bilish kerak.

## Uzilmas bo'sh joy

`&nbsp;` — oddiy bo'sh joyga o'xshaydi, lekin brauzer satrni **shu yerda uzmaydi**. Raqam va birligi ajralib qolmasligi uchun:

```html run height=130
<p style="width: 170px">Masofa jami roppa-rosa 25&nbsp;km bo'ldi.</p>
<p style="width: 170px">Masofa jami roppa-rosa 25 km bo'ldi.</p>
```

Ikkinchi paragrafda oyna eniga qarab «25» va «km» ikki satrga tushib qolishi mumkin, birinchisida hech qachon.

`&nbsp;` ni oraliq ochish uchun qatorlashtirmang (`&nbsp;&nbsp;&nbsp;`). Oraliq — CSS.

Teskari yordamchi ham bor: juda uzun so'zda «shu yerda uzsa bo'ladi» deyish uchun `<wbr>` yoki `&shy;` (uzilganda chiziqcha chiqadi).

## Ko'p kerak bo'ladigan belgilar

| Belgi | Yozilishi | Nomi |
| --- | --- | --- |
| — | `&mdash;` | Tire |
| – | `&ndash;` | Qisqa tire: 9:00–18:00 |
| « » | `&laquo;` `&raquo;` | Qo'shtirnoq |
| © | `&copy;` | Mualliflik huquqi |
| × | `&times;` | Ko'paytirish |
| ° | `&deg;` | Gradus |
| … | `&hellip;` | Uch nuqta |

Hujjat UTF-8 da bo'lsa, bularni to'g'ridan-to'g'ri yozish mumkin: `—`, `©`. Maxsus yozuv faqat klaviaturada topish qiyin bo'lganda qulay. Shart bo'lganlari — `&lt;`, `&amp;` va ko'zga ko'rinmaydigan `&nbsp;`.

Istalgan belgini raqami bilan ham yozsa bo'ladi: `&#8212;` yoki o'n oltilikda `&#x2014;`.

## O'zbekcha tutuq belgisi

O'zbek lotinida `oʻ` va `gʻ` dagi belgi oddiy apostrof emas. Vebda to'rt xil yozuv aralash uchraydi:

| Belgi | Kodi | Qayerda |
| --- | --- | --- |
| `ʻ` | U+02BB | `oʻ`, `gʻ` uchun imloga eng mosi |
| `ʼ` | U+02BC | Tutuq belgisi: `maʼno` |
| `'` | U+0027 | Klaviaturadagi oddiy apostrof |
| `’` | U+2019 | Word o'zi qo'yadigan qiyshiq apostrof |

Kompyuter uchun bular **to'rtta har xil belgi**:

```html run height=60
<p>Bir so'z, ikki yozilish.</p>
<script>
  console.log("oʻzbek" === "o'zbek"); // false
  console.log("oʻzbek".replace(/[ʻʼ’‘`]/g, "'") === "o'zbek"); // true
</script>
```

Bundan ikki amaliy qoida chiqadi:

- Bitta saytda **bitta** belgini tanlang va oxirigacha shuni ishlating.
- Qidiruv yoki solishtirish bo'lsa, avval hamma ko'rinishni bittasiga keltiring. Aks holda `o'qituvchi` deb qidirgan odam `oʻqituvchi` ni topmaydi.

Harf bilan yozilgan `ʻ` va `ʼ` ning yana bir foydasi bor: ikki marta bosib tanlaganda so'z butunligicha belgilanadi.

## Kodirovka buzilsa

`oʻzbek` o'rniga `oÊ»zbek` ko'rinsa, fayl UTF-8 da saqlangan, lekin brauzer uni boshqa kodirovkada o'qigan. Tekshirish tartibi:

1. `head` boshida `<meta charset="utf-8">` bormi?
2. Fayl muharrirda UTF-8 da saqlanganmi?
3. Server javobidagi `Content-Type` da boshqa `charset` yo'qmi? U `meta` dan **ustun** turadi, Network bo'limida ko'rinadi.

## Til: lang

Butun sahifa tili `<html lang="uz">` da beriladi. Ichida boshqa tildagi parcha bo'lsa, o'sha joyga alohida:

```html run height=80
<p>Inglizlar buni <i lang="en">user experience</i> deydi, ruslar — <span lang="ru">пользовательский опыт</span>.</p>
```

- Ekran o'quvchi shu so'zni to'g'ri talaffuz bilan o'qiydi.
- `lang="uz-Cyrl"` — kirill yozuvidagi o'zbekcha, `uz-Latn` — lotin.
- Boshqa tildagi sahifaga havolada `hreflang="ru"` qo'yiladi.

Arab va ibroniy kabi o'ngdan chapga yoziladigan tillarda yo'nalish ham beriladi: `<p lang="ar" dir="rtl">`.

## Emoji

Emoji — oddiy belgi, UTF-8 da o'zidek yoziladi. Ekran o'quvchi uning nomini o'qiydi, shuning uchun:

- ma'no tashisa, so'z bilan ham yozing;
- faqat bezak bo'lsa, yashiring: `<span aria-hidden="true">🎉</span>`.

## Xulosa

- `<` va `&` matnda doim `&lt;` va `&amp;`.
- Foydalanuvchi matnini almashtirmasdan qo'yish — XSS xavfi.
- `&nbsp;` — uzilmas bo'sh joy, oraliq ochish uchun emas.
- Tutuq belgisi to'rt xil yoziladi: bittasini tanlang, qidiruvda bittasiga keltiring.
- Boshqa tildagi parchaga `lang` bering.

--- task
HTML qo'llanmasidan bir parcha. Brauzer teglarni «yeb qo'ygan». Sahifada aynan shu matn ko'rinsin:

1. `Rasm <img> tegi bilan qo'yiladi.` — `<img>` yozuvi `<code>` ichida.
2. `Shart: a < b & b < c`
3. `Og'irligi 5 kg` — `5` va `kg` hech qachon ajralmasin.
4. Uchinchi paragrafdagi `machine learning` inglizcha ekani belgilansin (`<i>` da).
--- page
height=190
--- starter
<p>Rasm <code><img alt=""></code> tegi bilan qo'yiladi.</p>
<p>Shart: a <b & b <c</p>
<p>Og'irligi 5 kg</p>
<p>Bu soha machine learning deb ataladi.</p>
--- checks
const matn = [...document.querySelectorAll("p")].map(p => p.textContent.trim().replace(/[ \n\t]+/g, " ").replace(/[’‘ʻ]/g, "'"));
tekshir(!document.querySelector("img"), "Sahifada haqiqiy rasm elementi paydo bo'lyapti: < o'rniga &lt; yozing");
const c = document.querySelector("code");
tekshir(c, "<img> yozuvi <code> ichida bo'lsin");
teng(c.textContent.trim(), "<img>", "<code> matni");
teng(matn[0], "Rasm <img> tegi bilan qo'yiladi.", "Birinchi paragraf");
teng(matn[1], "Shart: a < b & b < c", "Ikkinchi paragraf");
tekshir(!document.querySelector("b"), "Sahifada <b> elementi paydo bo'lyapti");
tekshir(/&lt;\s*b\s*&amp;\s*b\s*&lt;/.test(kod), "Ikkinchi paragrafda < va & ham maxsus yozuvda bo'lsin");
tekshir((matn[2] || "").includes("5\u00a0kg"), "5 va kg orasiga uzilmas bo'sh joy qo'ying");
const i = document.querySelector("i");
tekshir(i && i.textContent.trim() === "machine learning", "machine learning <i> ichida bo'lsin");
teng(i.getAttribute("lang"), "en", "<i> ning lang atributi");
--- solution
<p>Rasm <code>&lt;img&gt;</code> tegi bilan qo'yiladi.</p>
<p>Shart: a &lt; b &amp; b &lt; c</p>
<p>Og'irligi 5&nbsp;kg</p>
<p>Bu soha <i lang="en">machine learning</i> deb ataladi.</p>
--- hints
- Kichik belgisi — &lt; katta belgisi — &gt; va belgisi — &amp;
- Birinchi paragrafda alt kerak emas: faqat teg nomi ko'rinsin.
- Uzilmas bo'sh joy — &nbsp; u oddiy bo'sh joy O'RNIGA yoziladi, yoniga emas.
- Til parchaning o'ziga beriladi: lang="en".
