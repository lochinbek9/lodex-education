`body` ga shrift berdingiz, u butun sahifaga tarqaldi. `body` ga ramka berdingiz, u faqat `body` da qoldi. Birinchisi **meros** bo'lib o'tadi, ikkinchisi yo'q. Bu farq tasodifiy emas va uni yodlash shart emas, mantig'ini tushunish yetadi.

## Nima o'tadi

```html run height=130
<style>
  .maqola { color: #1d4ed8; font-family: Georgia, serif; border: 2px solid #f59e0b; padding: 10px; }
</style>
<div class="maqola">
  Matn, <em>urg'uli so'z</em>
  <ul><li>va ro'yxat ham ko'k, Georgia'da</li></ul>
</div>
```

Rang va shrift ichkaridagi hamma elementga o'tdi, ramka va oraliq faqat tashqi qutida.

| O'tadi | O'tmaydi |
| --- | --- |
| `color` | `background` |
| `font-*`, `line-height` | `border`, `padding`, `margin` |
| `text-align`, `letter-spacing`, `text-transform` | `width`, `height`, `display` |
| `list-style`, `cursor`, `visibility` | `position`, `overflow`, `opacity` |
| `--o'zgaruvchi` lar | `box-shadow`, `transform` |

Mantig'i: **matnga** tegishlisi o'tadi, **qutiga** tegishlisi yo'q. Ramka o'tganida har so'z atrofida chiziq bo'lardi.

Fon «o'tgandek» ko'rinadi, chunki ichki elementlar **shaffof**: ular orqali otaning foni ko'rinadi.

## Meros eng zaif

Meros bo'lib kelgan qiymatning aniqligi yo'q. Elementning o'ziga tegishli **istalgan** qoida, hatto `*` ham uni yengadi:

```html run height=130
<style>
  #quti { color: crimson; }
  p { color: green; }
</style>
<div id="quti">
  Quti matni qizil
  <p>Paragraf yashil: o'z qoidasi merosdan ustun</p>
</div>
```

Ko'p uchraydigan savol: «kartochkaga oq rang berdim, havola baribir ko'k». Sababi shu: brauzer uslubida `a { color: ... }` bor, ya'ni havolaning **o'z** qoidasi. Uni aytib o'zgartirish kerak:

```html run height=90
<style>
  .kartochka { background: #1e3a8a; color: white; padding: 10px; }
  .kartochka .ozgargan { color: inherit; }
</style>
<div class="kartochka">Oq matn, <a href="/a">oddiy havola</a>, <a class="ozgargan" href="/b">inherit havola</a></div>
```

## Forma elementlari ham o'jar

`<button>`, `<input>`, `<select>`, `<textarea>` ga brauzer o'z shrifti va rangini beradi. Shuning uchun saytning shrifti ularga **o'tmaydi**:

```html run height=90
<style>
  body { font-family: Georgia, serif; font-size: 20px; }
  .togri { font: inherit; }
</style>
<button>Oddiy tugma</button>
<button class="togri">font: inherit</button>
```

Har loyihaning boshida yoziladigan qator:

```css
button, input, select, textarea { font: inherit; color: inherit; }
```

iPhone'da yana bir sabab bor: maydon shrifti 16 pikseldan kichik bo'lsa, Safari unga kirganda sahifani kattalashtirib yuboradi.

## To'rtta kalit so'z

Ular istalgan xossaga mos keladi:

| Qiymat | Ma'nosi |
| --- | --- |
| `inherit` | Otadagi qiymatni ol |
| `initial` | CSS standartidagi boshlang'ich qiymat. Brauzer uslubi **emas** |
| `unset` | O'tadigan xossa bo'lsa `inherit`, bo'lmasa `initial` |
| `revert` | Mening qoidalarim yo'qdek: brauzer uslubiga qayt |

`initial` ko'p odamni adashtiradi: `div` ga `display: initial` bersangiz, u `block` emas, `inline` bo'ladi, chunki standartdagi boshlang'ich qiymat — `inline`. Odatda kutilgani — `revert`:

```html run height=170
<style>
  h3 { font-size: 14px; font-weight: normal; }
  .initial { font-size: initial; font-weight: initial; }
  .revert { font-size: revert; font-weight: revert; }
</style>
<h3>O'zgartirilgan h3</h3>
<h3 class="initial">initial: oddiy matndek</h3>
<h3 class="revert">revert: brauzerning h3 si</h3>
```

`all: unset` hamma xossani birdan tozalaydi. Tugmani «yalang'och» qilishda ishlatiladi, lekin u **fokus ramkasini ham** o'chiradi: qaytarib qo'yishni unutmang.

## Meros va hisoblangan qiymat

Bolaga **hisoblangan** qiymat o'tadi. Ota `font-size: 20px` va `line-height: 1.5em` bo'lsa, bolaga `1.5em` emas, tayyor `30px` o'tadi:

```html run height=230
<style>
  .em { font-size: 14px; line-height: 1.5em; }
  .son { font-size: 14px; line-height: 1.5; }
  h2 { font-size: 34px; margin: 0; width: 280px; }
</style>
<div class="em"><h2>Qatorlar yopishib qoldi</h2></div>
<hr>
<div class="son"><h2>Qatorlar oralig'i joyida</h2></div>
<script>
  console.log([...document.querySelectorAll("h2")].map(h => getComputedStyle(h).lineHeight).join(" ")); // 21px 51px
</script>
```

Shuning uchun `line-height` ga doim **birliksiz son** beriladi: u bolaga son holida o'tib, har elementda o'z shriftiga ko'paytiriladi.

## Amalda

Yaxshi uslub fayli merosdan foydalanishdan boshlanadi: umumiy narsa bir marta, yuqorida.

```css
body {
  font-family: system-ui, sans-serif;
  font-size: 1rem;
  line-height: 1.6;
  color: #1e293b;
}
```

`p`, `li`, `td` ning har biriga alohida shrift yozilgan bo'lsa, bu merosni bilmaslik belgisi.

DevTools'da Styles bo'limining pastida **Inherited from …** sarlavhasi ostida qaysi xossa qaysi otadan kelgani turadi.

## Xulosa

- Matn xossalari o'tadi, quti xossalari o'tmaydi.
- Merosni elementning istalgan o'z qoidasi yengadi.
- Havola va forma elementlariga `inherit` ni aytib berish kerak.
- `line-height` birliksiz. `initial` — standart, `revert` — brauzer uslubi.

--- task
Kartochka uslubini merosdan foydalanib tartibga keltiring:

1. Shrift (`Georgia, serif`) va rang (`white`) faqat **bir marta**, `.kartochka` da yozilsin. `h3`, `p` va `li` dagi takrorlarni olib tashlang.
2. Havola ham oq bo'lsin: `inherit` yordamida.
3. Tugma va maydon kartochka shriftini olsin (`font: inherit`), tugma matni qora qolsin.
4. `line-height` birliksiz `1.5` bo'lsin.
--- page
height=300
--- starter
<style>
  .kartochka { background: #1e3a8a; padding: 16px; line-height: 24px; }
  .kartochka h3 { font-family: Georgia, serif; color: white; }
  .kartochka p { font-family: Georgia, serif; color: white; }
  .kartochka li { font-family: Georgia, serif; color: white; }
  .kartochka button { color: black; }
</style>

<div class="kartochka">
  <h3>Obuna</h3>
  <p>Batafsil <a href="/shartlar">shartlarda</a>.</p>
  <ul><li>Haftada bitta xat</li></ul>
  <input aria-label="Pochta" value="aziza@misol.uz">
  <button>Yuborish</button>
</div>
--- checks
const g = s => { const e = document.querySelector(".kartochka" + s); tekshir(e, `HTML o'zgarmasin: .kartochka${s}`); return getComputedStyle(e); };
const css = kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "", oq = "rgb(255, 255, 255)";
tekshir(css.trim(), "<style> bloki qolsin");
for (const s of ["", " h3", " p", " li", " a"]) teng(g(s).color, oq, `.kartochka${s} rangi`);
for (const s of ["", " h3", " p", " li", " button", " input"]) tekshir(/Georgia/.test(g(s).fontFamily), `.kartochka${s} shrifti Georgia emas`);
teng((css.match(/Georgia/g) || []).length, 1, "Georgia necha marta yozilgan");
teng((css.match(/color\s*:\s*(white|#fff(fff)?)\b/gi) || []).length, 1, "Oq rang necha marta yozilgan");
tekshir(/inherit/.test(css), "Havola uchun color: inherit ishlating");
teng(g(" button").color, "rgb(0, 0, 0)", "Tugma matni rangi");
tekshir(/line-height\s*:\s*1\.5\s*[;}]/.test(css), "line-height birliksiz 1.5 bo'lsin");
--- solution
<style>
  .kartochka { background: #1e3a8a; padding: 16px; line-height: 1.5; font-family: Georgia, serif; color: white; }
  .kartochka a { color: inherit; }
  .kartochka button, .kartochka input { font: inherit; }
  .kartochka button { color: black; }
</style>

<div class="kartochka">
  <h3>Obuna</h3>
  <p>Batafsil <a href="/shartlar">shartlarda</a>.</p>
  <ul><li>Haftada bitta xat</li></ul>
  <input aria-label="Pochta" value="aziza@misol.uz">
  <button>Yuborish</button>
</div>
--- hints
- Shrift va rangni .kartochka ga ko'chirsangiz, h3, p va li uni o'zi oladi.
- Havolaning brauzerdagi o'z rangi bor, shuning uchun unga color: inherit kerak.
- font: inherit shrift, o'lcham va qalinlikni birga oladi.
