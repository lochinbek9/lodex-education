Bir xil matn, bir xil shrift: birini o'qish yoqimli, ikkinchisi charchatadi. Farq — qator balandligi, uzunligi va oraliqlarda. Bular bezak emas, o'qish tezligi.

## line-height

```html run height=290
<style>
  p { max-width: 42ch; }
  .zich { line-height: 1.1; }
  .qulay { line-height: 1.6; }
</style>
<p class="zich">Zich qatorlarda ko'z keyingi qator boshini topolmay, bitta qatorni ikki marta o'qib qo'yadi. Uzun matnda bu juda charchatadi.</p>
<p class="qulay">Qulay oraliqda har qator alohida ko'rinadi, ko'z yengil sirg'alib o'tadi. Matn bir xil, faqat bitta son o'zgardi.</p>
```

- Asosiy matn — **1.5–1.7**, sarlavha — **1.1–1.3**: harf qancha katta bo'lsa, nisbat shuncha kichik.
- **Birliksiz** yozing, sababi [Meros](/html-css/meros) mavzusida.
- `ў`, `ʻ` kabi ustida belgisi bor harflar zich qatorda qo'shni qatorga tegib qoladi.

## Qator uzunligi va tekislash

Qator 45–75 belgi bo'lsin: `max-width: 65ch`.

| `text-align` | Qachon |
| --- | --- |
| `start` | Uzun matn. Chapdan yoziladigan tilda chap tomon |
| `center` | Bir-ikki qatorli sarlavha |
| `end` | Jadvaldagi sonlar |
| `justify` | Vebda deyarli hech qachon: so'zlar orasida «daryolar» ochiladi |

`text-align` **satr ichidagi** mazmunni tekislaydi va blokning o'zini siljitmaydi. Blokni markazga qo'yish — `margin-inline: auto` ([Oqim](/html-css/oqim)).

Uzun matnni markazlashtirmang: har qator boshqa joydan boshlanadi, ko'z har safar qidiradi.

## Sarlavhani chiroyli bo'lish

```html run height=210
<style>
  h3 { font-size: 24px; width: 330px; line-height: 1.2; background: #f1f5f9; }
  .teng { text-wrap: balance; }
</style>
<h3>Toshkent bo'ylab bepul yetkazib berish shartlari</h3>
<h3 class="teng">Toshkent bo'ylab bepul yetkazib berish shartlari</h3>
```

`text-wrap: balance` qatorlarni tenglashtiradi, oxirgi qatorda yolg'iz so'z qolmaydi. Uzun paragraf uchun shunga o'xshash `pretty` bor. Eski brauzer ularni shunchaki o'tkazib yuboradi.

## Havola chizig'i

```html run height=130
<style>
  .a { text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 4px; text-decoration-color: #93c5fd; }
  .a:hover { text-decoration-color: currentColor; }
</style>
<p>Batafsil <a class="a" href="/shartlar">yetkazib berish shartlari</a> sahifasida.</p>
```

Matn ichidagi havoladan tag chizig'ini olib tashlamang: rang farqini hamma ko'rmaydi. Menyuda esa havola ekani joyidan bilinadi, u yerda `text-decoration: none` joiz.

## Harflar

| Xossa | Vazifasi |
| --- | --- |
| `letter-spacing: 0.05em` | Harflar orasi. Kichik **bosh** harfli yozuvga musbat, yirik sarlavhaga ozgina manfiy |
| `text-transform: uppercase` | KO'RINISHI bosh harf, nusxalanganda asl matn |
| `font-variant-caps` | Kichik bosh harflar |
| `text-indent: 2em` | Paragraf boshidagi chekinish |

```html run height=90
<style>
  .kicker { font-size: 0.8rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: #2563eb; }
</style>
<p class="kicker">Yangi mavsum</p>
```

`uppercase` tilga bog'liq: `lang="tr"` da `i` → `İ` bo'ladi. HTML'da matnni bosh harf bilan yozib qo'ymang, ko'rinishni CSS'ga qoldiring.

## Sig'magan matn: uch nuqta

Bir qatorda qolsin, ortig'i `…` bo'lsin. Uch xossa **birga** kerak:

```html run height=190
<style>
  .bir { width: 220px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: #f1f5f9; }
  .ikki { width: 220px; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; background: #f1f5f9; }
</style>
<p class="bir">Kunjutli va sedanali issiq patir, 600 gramm</p>
<p class="ikki">Kunjutli va sedanali issiq patir, 600 gramm, tandirdan yangi uzilgan, o'ramda</p>
```

Bir necha qatorli kesish uchun g'alati ko'rinsa ham aynan shu to'rtlik ishlatiladi, hamma brauzer uni tushunadi. Kesilgan matnning davomini ko'rish yo'li ham bo'lsin: mahsulot sahifasi yoki «Ko'proq» tugmasi.

## Bo'sh joylar: white-space

| Qiymat | Bo'sh joylar | Satrga bo'linadimi |
| --- | --- | --- |
| `normal` | Birlashadi | Ha |
| `nowrap` | Birlashadi | **Yo'q** |
| `pre` | Saqlanadi | Yo'q |
| `pre-wrap` | Saqlanadi | Ha |
| `pre-line` | Faqat yangi satrlar saqlanadi | Ha |

Foydalanuvchi `<textarea>` ga yozgan izohni abzaslari bilan ko'rsatish uchun `white-space: pre-line` yoki `pre-wrap` yetadi.

## Matn soyasi

```html run height=170
<style>
  .banner { background: url("/darslik/tog.jpg") center / cover; padding: 30px 20px; }
  .banner p { color: white; font-size: 28px; font-weight: bold; margin: 0; text-shadow: 0 1px 6px rgb(0 0 0 / 70%); }
</style>
<div class="banner"><p>Chimyonga sayohat</p></div>
```

`text-shadow` — rasm ustidagi matnni o'qiladigan qilish usuli. Oddiy fonda esa u matnni xiralashtiradi, xolos.

## Xulosa

- Matn: `line-height` 1.5–1.7, qator 45–75 belgi, tekislash `start`.
- Matndagi havola tagi chizilgan qolsin.
- Uch nuqta: `nowrap`, `overflow: hidden`, `text-overflow: ellipsis` birga.
- Bosh harf ko'rinishi — CSS'da, HTML'da emas.

--- task
Maqola kartochkasini o'qiladigan qiling, HTML o'zgarmasin:

1. `.matn`: qator balandligi `1.6` (birliksiz), kengligi ko'pi bilan `60ch`, chapga tekislangan.
2. `.nom` bir qatorda qolsin, sig'magani `…` bilan tugasin.
3. `.yorliq` bosh harflarda **ko'rinsin**, harflar orasi `0.1em`.
4. Matndagi havolaning tag chizig'i qaytsin, matndan `3px` pastda tursin.
--- page
height=270
--- starter
<style>
  .kartochka { width: 300px; border: 1px solid #cbd5e1; padding: 12px; }
  .matn { line-height: 18px; text-align: justify; }
  .matn a { text-decoration: none; }
</style>

<div class="kartochka">
  <p class="yorliq">Retsept</p>
  <h3 class="nom">Tandirda yopilgan kunjutli patir tayyorlash sirlari</h3>
  <p class="matn">Xamir ikki marta oshiriladi. Batafsil <a href="/xamir">xamir haqidagi maqolada</a>. Tandir obdon qizigan bo'lsin.</p>
</div>
--- checks
const g = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return getComputedStyle(e); };
const m = g(".matn");
tekshir(/\.matn\s*\{[^}]*line-height\s*:\s*1\.6\s*[;}]/.test(kod), ".matn line-height birliksiz 1.6 bo'lsin");
tekshir(/max-width\s*:\s*60ch/.test(kod) && m.maxWidth !== "none", ".matn max-width 60ch bo'lsin");
tekshir(["start", "left"].includes(m.textAlign), ".matn chapga tekislansin (start)");
const n = g(".nom"), e = document.querySelector(".nom");
teng([n.whiteSpace, n.overflowX, n.textOverflow], ["nowrap", "hidden", "ellipsis"], ".nom: white-space, overflow, text-overflow");
tekshir(e.scrollWidth > e.clientWidth, ".nom kartochkadan keng bo'lmasin");
const y = g(".yorliq");
teng(y.textTransform, "uppercase", ".yorliq text-transform");
teng(document.querySelector(".yorliq").textContent, "Retsept", "HTML'dagi yorliq matni");
tekshir(Math.abs(parseFloat(y.letterSpacing) - parseFloat(y.fontSize) * 0.1) < 0.05, ".yorliq letter-spacing 0.1em bo'lsin");
const a = g(".matn a");
teng([a.textDecorationLine, a.textUnderlineOffset], ["underline", "3px"], "Havola: chiziq va uzoqligi");
--- solution
<style>
  .kartochka { width: 300px; border: 1px solid #cbd5e1; padding: 12px; }
  .yorliq { text-transform: uppercase; letter-spacing: 0.1em; }
  .nom { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .matn { line-height: 1.6; max-width: 60ch; text-align: start; }
  .matn a { text-decoration: underline; text-underline-offset: 3px; }
</style>

<div class="kartochka">
  <p class="yorliq">Retsept</p>
  <h3 class="nom">Tandirda yopilgan kunjutli patir tayyorlash sirlari</h3>
  <p class="matn">Xamir ikki marta oshiriladi. Batafsil <a href="/xamir">xamir haqidagi maqolada</a>. Tandir obdon qizigan bo'lsin.</p>
</div>
--- hints
- Uch nuqta uchun uch xossa birga kerak: white-space, overflow, text-overflow.
- Bosh harfni HTML'da emas, text-transform bilan bering.
- Chiziq uzoqligi: text-underline-offset.
