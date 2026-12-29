Saytingizga ko'zi ojiz odam ekran o'quvchi bilan, qo'li singan odam faqat klaviatura bilan, keksa odam kattalashtirilgan harf bilan, yana kimdir quyoshda xira ekranda kiradi. **Qulaylik** (accessibility, qisqacha a11y) — shularning hammasi ishini bitira olishi. Yaxshi xabar: bu ishning katta qismi to'g'ri HTML yozishning o'zi.

## Ekran o'quvchi nimani eshittiradi

Ekran o'quvchi sahifani uch narsa bo'yicha aytadi: **nomi**, **turi**, **holati**. Masalan: «Yangiliklarni olishga roziman, katakcha, belgilangan».

```html run height=90
<label><input type="checkbox" checked> Yangiliklarni olishga roziman</label>
<button aria-expanded="false">Menyu</button>
```

Uchalasini brauzer HTML'dan oladi: turi — tegdan, nomi — `<label>` yoki ichidagi matndan, holati — atributdan. `<div>` da uchalasi ham yo'q.

O'zingiz eshitib ko'ring: Mac'da **VoiceOver** (`⌘+F5`), Windows'da bepul **NVDA** yoki **Narrator**, telefonda **TalkBack** yoki **VoiceOver**. O'n daqiqalik sinov ko'p maqoladan foydaliroq. Chrome DevTools'da Elements → **Accessibility** bo'limi ham nom va turni ko'rsatadi.

## Klaviatura

Oynani bosib, `Tab` bilan yurib ko'ring. Har elementda ramka paydo bo'lishi kerak:

```html run height=150
<p>
  <button onclick="console.log('tugma ishladi')">Haqiqiy tugma</button>
  <span class="soxta" onclick="console.log('span ishladi')">Soxta tugma</span>
  <a href="/narxlar">Havola</a>
</p>
<style>
  .soxta { border: 1px solid #64748b; background: #f1f5f9; padding: 2px 8px; border-radius: 4px; }
</style>
```
<!-- sinov: tekshir(document.querySelector("button").tabIndex === 0 && document.querySelector(".soxta").tabIndex === -1, "tabIndex"); -->

Ko'zga ikkalasi tugma, lekin `Tab` soxtasidan sakrab o'tadi va `Enter` ishlamaydi. `<button>` da fokus, `Enter`, `Bo'sh joy`, «tugma» degan e'lon — hammasi tayyor.

- `tabindex="0"` — elementni `Tab` yo'liga qo'shadi. Kamdan-kam kerak: haqiqiy tugma va havola o'zi u yerda.
- `tabindex="-1"` — `Tab` bilan borilmaydi, lekin JavaScript fokus bera oladi.
- `tabindex="1"` va undan kattasini **ishlatmang**: butun sahifaning tartibini buzadi.
- `Tab` tartibi **koddagi tartib** bilan bir xil. CSS bilan joyini almashtirsangiz, fokus ekranda sakrab yuradi.

**Fokus ramkasini o'chirmang.** `outline: none` — klaviaturadagi odam uchun sichqoncha ko'rsatkichini yashirish bilan barobar. Yoqmasa, o'zinikini bering: `button:focus-visible { outline: 3px solid #2563eb; }`.

## ARIA: birinchi qoidasi — ishlatmaslik

ARIA — ekran o'quvchiga qo'shimcha ma'lumot beradigan atributlar. Ular **faqat e'lonni** o'zgartiradi, ishlashini emas: `<div role="button">` «tugma» deb aytiladi, lekin `Enter` baribir ishlamaydi.

Shuning uchun qoida: mos HTML tegi bo'lsa, ARIA kerak emas. Noto'g'ri ARIA yo'qligidan **yomonroq**: ekran o'quvchi yolg'on gapira boshlaydi.

Haqiqatan kerak bo'ladiganlari:

| Atribut | Qachon |
| --- | --- |
| `aria-label="..."` | Ko'rinadigan matn yo'q: ikonkali tugma, bir necha `<nav>` |
| `aria-labelledby="id"` | Nomi sahifaning boshqa joyida yozilgan |
| `aria-describedby="id"` | Qo'shimcha izoh: maydon qoidasi, xato |
| `aria-hidden="true"` | Bezakni ekran o'quvchidan yashirish |
| `aria-expanded="true"` | Tugma ochadigan qism hozir ochiqmi |
| `aria-current="page"` | Menyudagi hozirgi sahifa |
| `aria-live="polite"` | O'zi o'zgaradigan xabar aytilsin |

`aria-hidden="true"` ni fokus oladigan elementga qo'ymang: `Tab` bilan borasiz, lekin jimlik.

## O'zgargan xabar

Forma yuborildi, ekranda «Saqlandi» chiqdi. Ko'zi ojiz odam buni bilmaydi, chunki fokus boshqa joyda. `aria-live` shu bo'shliqni to'ldiradi:

```html run height=90
<button id="saqla">Saqlash</button>
<p id="xabar" role="status"></p>
<script>
  saqla.onclick = () => { xabar.textContent = "O'zgarishlar saqlandi"; };
</script>
```
<!-- sinov: saqla.click(); teng(xabar.textContent, "O'zgarishlar saqlandi", "xabar"); -->

`role="status"` — `aria-live="polite"` bilan bir xil: gap tugaguncha kutib, keyin aytadi. Shoshilinch xato uchun — `role="alert"`. Element sahifada **oldindan** bo'sh turishi kerak, matn keyin yoziladi.

## Rang va kontrast

- Oddiy matn fon bilan kamida **4,5 : 1** kontrastda bo'lsin, yirik matn — 3 : 1. DevTools'da rang kvadratchasini bossangiz, nisbatni ko'rasiz.
- Ma'noni **faqat rang** bilan bermang: «qizil maydonlarni to'ldiring» deyish 12 erkakdan bittasiga yaxshi ko'rinmaydi. Belgi yoki matn qo'shing.

```html run height=110
<p style="color: #b0b8c4">Kontrast past: 2 : 1 atrofida, o'qish qiyin</p>
<p style="color: #475569">Kontrast yetarli: 7 : 1 dan yuqori</p>
```

## Ko'rinmaydigan, lekin eshitiladigan matn

Ba'zan ko'z uchun tushunarli narsa quloq uchun yetarli emas: kartochkadagi «Batafsil» — nima haqida? Shunday joyda matn ko'zdan yashiriladi, ekran o'quvchida qoladi:

```html run height=80
<a href="/kurs/html">Batafsil<span class="faqat-ovoz">: HTML kursi</span></a>
<style>
  .faqat-ovoz { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
</style>
```

`display: none` yoki `hidden` atributi bunga yaramaydi: ular elementni **hammadan**, ekran o'quvchidan ham yashiradi.

## Tez tekshiruv ro'yxati

1. Sichqonchani chetga qo'ying: `Tab`, `Enter`, `Esc` bilan butun ishni bajarib bo'ladimi, fokus ko'rinib turadimi?
2. Sahifani 200% gacha kattalashtiring: matn qirqilmadimi?
3. Rasmlarda `alt`, maydonlarda `<label>` bormi?
4. Sarlavhalar tartibi mundarija bo'lib o'qiladimi?
5. DevTools'da **Lighthouse → Accessibility** ni ishga tushiring.

Lighthouse 100 ball bersa ham, ish tugamaydi: avtomatik tekshiruv `alt` **borligini** ko'radi, uning ma'nosini emas. Birinchi to'rt bandni dastur emas, siz tekshirasiz.

Xalqaro talablar **WCAG** deb ataladi, odatda **AA** darajasi so'raladi. Ko'p davlatda davlat va yirik kompaniya saytlari uchun bu — qonun talabi, ya'ni ishga olishda ham so'raladigan bilim.

## Xulosa

- Har elementning nomi, turi va holati bo'lsin, buni to'g'ri HTML beradi.
- Hammasi klaviatura bilan ishlasin, fokus ko'rinsin.
- Mos teg bo'lsa, ARIA kerak emas.
- Ma'no faqat rangda emas, kontrast kamida 4,5 : 1.

--- task
Savat kartochkasini hamma uchun ishlaydigan qiling:

1. O'chirish «tugmasi» — `<span>`. Haqiqiy `<button>` qiling, `onclick` va `id="ochir"` saqlansin. `✕` belgisi ekran o'quvchidan yashirilsin, tugma nomi esa `Patirni o'chirish` bo'lsin.
2. Soni maydonining nomi yo'q: unga `Soni` degan `<label>` bog'lang.
3. `tabindex="3"` ni olib tashlang.
4. `#xabar` o'zgarganda ekran o'quvchi aytsin.
5. Fokus ramkasini o'chiradigan CSS qoidasini olib tashlang.
--- page
height=190
--- starter
<h2>Patir</h2>
<p>Soni <input id="soni" type="number" value="1" min="1" tabindex="3"></p>
<span id="ochir" onclick="document.getElementById('xabar').textContent = 'Patir savatdan olindi'">✕</span>
<p id="xabar"></p>

<style>
  :focus { outline: none; }
  #ochir { cursor: pointer; }
</style>
--- checks
const o = document.getElementById("ochir"), s = document.getElementById("soni"), x = document.getElementById("xabar");
tekshir(o && s && x, "id=\"ochir\", id=\"soni\" va id=\"xabar\" li elementlar qolsin");
teng(o.tagName, "BUTTON", "O'chirish elementi");
const yash = [...o.querySelectorAll('[aria-hidden="true"]')].map(e => e.textContent).join("");
tekshir(/✕/.test(o.textContent), "✕ belgisi ko'rinib tursin");
tekshir(yash.includes("✕"), "✕ belgisini aria-hidden=\"true\" li <span> ichiga oling");
tekshir(o.getAttribute("aria-hidden") !== "true", "aria-hidden tugmaning o'ziga emas, faqat ✕ belgisiga beriladi");
const nom = (o.getAttribute("aria-label") || o.textContent.replace(/✕/g, "")).trim().replace(/\s+/g, " ").replace(/[’‘ʻ]/g, "'");
teng(nom, "Patirni o'chirish", "Tugma nomi");
tekshir(s.labels && s.labels.length, "Soni maydoniga <label> bog'lang");
teng(s.labels[0].textContent.trim().replace(/:$/, ""), "Soni", "<label> matni");
tekshir(!(s.tabIndex > 0), "tabindex=\"3\" ni olib tashlang");
tekshir(["status", "alert"].includes(x.getAttribute("role")) || ["polite", "assertive"].includes(x.getAttribute("aria-live")), "#xabar ga role=\"status\" yoki aria-live=\"polite\" bering");
tekshir(!/outline\s*:\s*(none|0)/i.test(kod), "outline: none fokusni ko'rinmas qiladi, olib tashlang");
o.click();
teng(x.textContent.trim(), "Patir savatdan olindi", "Tugma bosilgandan keyingi xabar");
--- solution
<h2>Patir</h2>
<p><label for="soni">Soni</label> <input id="soni" type="number" value="1" min="1"></p>
<button id="ochir" type="button" aria-label="Patirni o'chirish" onclick="document.getElementById('xabar').textContent = 'Patir savatdan olindi'">
  <span aria-hidden="true">✕</span>
</button>
<p id="xabar" role="status"></p>

<style>
  #ochir { cursor: pointer; }
</style>
--- hints
- Tugma nomini aria-label bilan bering, belgini esa ichkarida aria-hidden="true" li span ga oling.
- label ning for qiymati soni bo'lsin.
- role="status" bo'sh paragrafga oldindan yoziladi, matn keyin tushadi.
