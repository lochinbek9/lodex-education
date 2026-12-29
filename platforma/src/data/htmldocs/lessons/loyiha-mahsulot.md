Do'kon sahifasida odam bir necha soniyada qaror qiladi: bu nima, necha pul, menga mosmi, qanday olaman. Bu loyihada **mahsulot sahifasini** yasaysiz: rasm va ma'lumot yonma-yon, tanlov formasi, xususiyatlar jadvali. Bu yerda eng ko'p e'tibor **forma**ga: ma'lumot serverga to'g'ri yetib borishi kerak.

## Sahifani bo'laklash

| Qism | Nega shu yerda |
| --- | --- |
| Rasm | Birinchi qaraladigan narsa |
| Nom, narx, borligi | Uchta asosiy savolga javob |
| Tanlov va «Savatga» | Bitta aniq amal |
| Xususiyatlar | Solishtirayotganlar uchun |
| Savol-javob | Ikkilanayotganlar uchun |

Telefonda shu tartibda ustma-ust, monitorda rasm chapda, qolgani o'ngda.

## Rasm bilan birga yuradigan yon tomon

O'ng tomon uzunroq bo'lsa, rasm ekranda qolib tursin:

```html run height=300 en
<style>
  .m { display: grid; gap: 16px; }
  .m img { width: 100%; height: auto; display: block; border-radius: 12px; }
  @media (min-width: 700px) {
    .m { grid-template-columns: 1fr 1fr; align-items: start; }
    .rasm { position: sticky; top: 12px; }
  }
  .uzun { height: 420px; background: linear-gradient(#e0f2fe, #bae6fd); padding: 12px; }
</style>
<div class="m">
  <div class="rasm"><img src="/darslik/tog.jpg" alt="Mahsulot surati" width="800" height="450"></div>
  <div class="uzun">Uzun ma'lumot. Oynani pastga aylantiring.</div>
</div>
```
<!-- sinov: const r = document.querySelector(".rasm"); document.documentElement.scrollTop = 100; await kut(50); if (innerWidth >= 700) teng(Math.round(r.getBoundingClientRect().top), 12, "yopishgan rasm"); -->

`align-items: start` **shart**: usiz rasm bloki qator bo'yicha cho'ziladi va yopishishga joy qolmaydi.

## Narx

Eski narxni ustiga chizib qo'yishning o'zi ekran o'quvchi uchun «12 000 9 000» bo'lib eshitiladi. Matn bilan ayting:

```html run height=90
<style>
  .faqat-ovoz { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .narx { font-size: 1.5rem; font-weight: bold; }
  .eski { color: #64748b; }
</style>
<p><span class="faqat-ovoz">Eski narx:</span> <s class="eski">12 000 so'm</s>
<span class="faqat-ovoz">Yangi narx:</span> <strong class="narx">9 000 so'm</strong></p>
```

Raqamlar bo'linib ketmasin: `9 000` orasiga `&nbsp;` yoki `white-space: nowrap`.

## Tanlov — radio tugmalar

O'lcham tanlash `<div>` lardan yasalsa, klaviatura ishlamaydi va qiymat serverga ketmaydi. Haqiqiy `radio` ni **ko'rinmas** qilib, `label` ni bezang:

```html run height=170
<style>
  fieldset { border: 0; padding: 0; margin: 0; }
  .tanlov { display: inline-block; position: relative; }
  .tanlov input { position: absolute; opacity: 0; inset: 0; margin: 0; width: 100%; height: 100%; cursor: pointer; }
  .tanlov span { display: block; padding: 10px 18px; border: 2px solid #cbd5e1; border-radius: 10px; }
  .tanlov input:checked + span { border-color: #1d4ed8; background: #dbeafe; }
  .tanlov input:focus-visible + span { outline: 3px solid #1d4ed8; outline-offset: 2px; }
  .tanlov input:disabled + span { opacity: 0.45; text-decoration: line-through; }
</style>
<form action="/savat" method="post">
  <fieldset>
    <legend>Og'irligi</legend>
    <label class="tanlov"><input type="radio" name="ogirlik" value="400" checked><span>400 g</span></label>
    <label class="tanlov"><input type="radio" name="ogirlik" value="600"><span>600 g</span></label>
    <label class="tanlov"><input type="radio" name="ogirlik" value="900" disabled><span>900 g</span></label>
  </fieldset>
  <p><button>Savatga</button></p>
</form>
```

Strelkalar bilan yurish, bitta guruhdan bittasini tanlash, yuborish — hammasi **bepul** ishlaydi. `display: none` yozsangiz, bularning hammasi yo'qoladi.

## Miqdor va cheklov

```html
<label for="soni">Soni</label>
<input id="soni" name="soni" type="number" min="1" max="10" value="1" required inputmode="numeric">
```

Brauzer tekshiruvi foydalanuvchiga **qulaylik**, himoya emas. Narxni hech qachon formadan olmang: `<input type="hidden" name="narx" value="9000">` ni istalgan odam o'zgartira oladi. Serverga mahsulot raqami yuboriladi, narxni server biladi.

## Xususiyatlar jadvali

Ikki ustunli «nomi — qiymati» jadvalida birinchi ustun — **sarlavha**: `<th scope="row">`. Ekran o'quvchi har qiymat oldidan nomini aytadi.

```html run height=170
<style>
  table { border-collapse: collapse; width: 100%; }
  caption { text-align: left; font-weight: bold; margin-bottom: 6px; }
  th, td { text-align: left; padding: 8px; border-bottom: 1px solid #e2e8f0; }
  th { width: 40%; font-weight: normal; color: #475569; }
</style>
<table>
  <caption>Xususiyatlari</caption>
  <tr><th scope="row">Tarkibi</th><td>Bug'doy uni, suv, kunjut</td></tr>
  <tr><th scope="row">Saqlash</th><td>Ikki kun</td></tr>
</table>
```

## Telefonda doim ko'rinadigan tugma

```css
@media (max-width: 699px) {
  .olish { position: sticky; bottom: 0; padding-bottom: max(12px, env(safe-area-inset-bottom)); }
}
```

`fixed` emas, `sticky`: forma tugagach, tugma o'z joyida qoladi va pastdagi matnni yopmaydi.

## Kengaytirish

- bir necha rasm: gorizontal suriladigan qator, `scroll-snap-type: x mandatory` bilan;
- savol-javob: [`<details>`](/html-css/semantik-teglar) lar, `name` atributi bir xil bo'lsa, bittasi ochilganda oldingisi yopiladi;
- o'xshash mahsulotlar: [o'zi moslashadigan to'r](/html-css/grid-moslashuvchan);
- JavaScript bilan: tanlovga qarab narxni yangilash.

--- task
Mahsulot sahifasini tugating. Rasm va matnlar tayyor, `.mahsulot`, `.rasm`, `.malumot` klasslari qolsin.

**Forma** (`.malumot` ichida):

1. `method="post"`, `action="/savat"`.
2. `fieldset` va `legend` ichida `ogirlik` nomli kamida ikki radio: qiymatlari `400` va `600`, biri oldindan tanlangan. Har biri o'z `label` ida.
3. `soni` nomli son maydoni, `label` bilan: 1 dan 10 gacha, boshlang'ichi `1`, majburiy.
4. Yashirin `id` maydoni, qiymati `patir-1`, va yuborish tugmasi. Tugma balandligi kamida `44px`.

**Jadval:** `caption` va kamida ikki qator, har qator boshida `th scope="row"`.

**Joylashuv:**

5. `700px` dan tor oynada ustma-ust: avval rasm. `700px` dan boshlab ikki teng ustun, orasi `24px`, rasm yopishqoq (`sticky`).
6. Rasm idishidan chiqmasin, nisbati saqlansin.
--- page
height=640 en
--- starter
<style>
  .mahsulot { display: block; }
</style>

<main class="mahsulot">
  <div class="rasm"><img src="/darslik/tog.jpg" alt="Kunjutli patir" width="800" height="450"></div>
  <div class="malumot">
    <h1>Kunjutli patir</h1>
    <p><strong>9 000 so'm</strong></p>
    <div>Og'irligi: 400 g, 600 g</div>
    <div>Soni: 1</div>
    <div>Savatga</div>
    <p>Tarkibi: bug'doy uni, suv, kunjut</p>
    <p>Saqlash: ikki kun</p>
  </div>
</main>
--- checks
await kut(150);
const q = (s, n) => { const e = document.querySelector(s); tekshir(e, `Element topilmadi: ${n || s}`); return e; }, r = e => e.getBoundingClientRect();
const M = q(".mahsulot"), R = q(".rasm"), I = q(".rasm img"), D = q(".malumot"), f = q(".malumot form", ".malumot ichidagi form");
teng([f.method, f.getAttribute("action")], ["post", "/savat"], "form method va action");
const rd = [...f.querySelectorAll('input[type="radio"][name="ogirlik"]')];
teng(rd.map(x => x.value).slice(0, 2), ["400", "600"], "ogirlik radiolarining qiymatlari");
tekshir(rd.every(x => x.closest("fieldset")?.querySelector("legend")?.textContent.trim()), "Radiolar fieldset ichida, legend matni bilan bo'lsin");
tekshir([...f.querySelectorAll("input:not([type=hidden])")].every(x => x.labels.length && x.labels[0].textContent.trim()), "Har maydonning label i bo'lsin");
teng(rd.filter(x => x.checked).length, 1, "Oldindan tanlangan radio soni");
const s = q('form input[name="soni"]', "soni nomli maydon");
teng([s.type, s.min, s.max, s.value, s.required], ["number", "1", "10", "1", true], "soni: turi, min, max, boshlang'ich qiymati, majburiymi");
const b = [...f.querySelectorAll("button, input[type=submit]")].find(x => x.type === "submit");
tekshir(b, "Yuborish tugmasi yo'q");
tekshir(r(b).height >= 44, `Tugma balandligi ${Math.round(r(b).height)}px, kamida 44 kerak`);
teng([...new FormData(f)].map(x => x.join("=")).sort(), [`id=patir-1`, `ogirlik=${rd.find(x => x.checked).value}`, "soni=1"], "Serverga ketadigan ma'lumot");
rd[1].click(); teng(new FormData(f).getAll("ogirlik"), ["600"], "600 g tanlanganda ogirlik");
tekshir(getComputedStyle(rd[0]).display !== "none" && getComputedStyle(rd[0]).visibility !== "hidden", "Radioni display: none qilmang: klaviatura ishlamay qoladi");
const t = q(".malumot table, .mahsulot table", "table");
tekshir(t.caption?.textContent.trim(), "Jadvalga caption yozing");
tekshir(t.rows.length >= 2 && [...t.rows].every(x => x.cells[0].tagName === "TH" && x.cells[0].scope === "row" && x.cells[1]?.tagName === "TD"), "Har qator <th scope=\"row\"> bilan boshlansin, keyin <td>");
document.body.style.margin = "0";
await oyna({ en: 360 });
tekshir(r(D).top >= r(R).bottom - 1, "360px oynada ma'lumot rasmdan pastda bo'lsin");
tekshir(r(I).right <= r(M).right + 1 && Math.abs(r(I).width / r(I).height - 800 / 450) < 0.03, "Rasm idishdan chiqmasin va nisbati buzilmasin: max-width: 100%, height: auto");
tekshir([...document.querySelectorAll("body *")].every(e => r(e).right <= 361), "360px oynada biror element chiqib ketdi");
await oyna({ en: 900 });
const joy = R.style.position; R.style.position = "static"; // yopishqoqlik siljitmagan joyi
teng([Math.round(r(D).left - r(R).right), Math.round(r(D).top - r(R).top)], [24, 0], "900px oynada ustunlar orasi va balandlik farqi");
tekshir(Math.abs(r(D).width - r(R).width) <= 1, "900px oynada ustunlar teng bo'lsin");
R.style.position = joy;
teng(getComputedStyle(R).position, "sticky", "900px oynada .rasm position");
tekshir(getComputedStyle(R).top !== "auto", ".rasm ga top yozing, aks holda yopishmaydi");
tekshir(r(R).height < r(D).height - 20 || r(D).height <= r(I).height + 1, ".rasm qator bo'yicha cho'zilib ketgan: align-items: start");
document.body.style.margin = ""; await oyna();
--- solution
<style>
  *, *::before, *::after { box-sizing: border-box; }
  .mahsulot { display: grid; gap: 24px; line-height: 1.5; }
  .rasm img { display: block; width: 100%; height: auto; border-radius: 12px; }
  .malumot h1 { margin: 0; line-height: 1.2; }
  fieldset { border: 0; padding: 0; margin: 0 0 12px; }

  .tanlov { display: inline-block; position: relative; }
  .tanlov input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: pointer; }
  .tanlov span { display: block; padding: 10px 18px; border: 2px solid #cbd5e1; border-radius: 10px; }
  .tanlov input:checked + span { border-color: #1d4ed8; background: #dbeafe; }
  .tanlov input:focus-visible + span { outline: 3px solid #1d4ed8; outline-offset: 2px; }

  .soni { width: 5rem; padding: 8px; font: inherit; }
  .olish { display: block; width: 100%; min-height: 48px; margin-top: 12px; border: 0; border-radius: 10px; background: #1d4ed8; color: white; font: inherit; }

  table { width: 100%; margin-top: 20px; border-collapse: collapse; }
  caption { text-align: left; font-weight: bold; }
  th, td { padding: 8px; text-align: left; border-bottom: 1px solid #e2e8f0; }

  @media (min-width: 700px) {
    .mahsulot { grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: start; }
    .rasm { position: sticky; top: 16px; }
  }
</style>

<main class="mahsulot">
  <div class="rasm"><img src="/darslik/tog.jpg" alt="Kunjutli patir" width="800" height="450"></div>
  <div class="malumot">
    <h1>Kunjutli patir</h1>
    <p><strong>9 000 so'm</strong></p>
    <form action="/savat" method="post">
      <input type="hidden" name="id" value="patir-1">
      <fieldset>
        <legend>Og'irligi</legend>
        <label class="tanlov"><input type="radio" name="ogirlik" value="400" checked><span>400 g</span></label>
        <label class="tanlov"><input type="radio" name="ogirlik" value="600"><span>600 g</span></label>
      </fieldset>
      <label for="soni">Soni</label>
      <input class="soni" id="soni" name="soni" type="number" min="1" max="10" value="1" required>
      <button class="olish">Savatga</button>
    </form>
    <table>
      <caption>Xususiyatlari</caption>
      <tr><th scope="row">Tarkibi</th><td>Bug'doy uni, suv, kunjut</td></tr>
      <tr><th scope="row">Saqlash</th><td>Ikki kun</td></tr>
    </table>
  </div>
</main>
--- hints
- Avval forma: radio lar bitta name bilan, har biri label ichida, hammasi fieldset da.
- Yashirin maydon: <input type="hidden" name="id" value="patir-1">.
- Ikki ustun: repeat(2, minmax(0, 1fr)), align-items: start, .rasm ga position: sticky va top.
