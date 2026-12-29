Tungi rejim — ranglarni teskari qilish emas. To'g'ri yasalsa, u bir nechta o'zgaruvchini almashtirish bilan bo'ladi va birorta elementning uslubi qayta yozilmaydi. Noto'g'ri boshlansa, har tugma uchun ikkinchi qoida yozib chiqasiz.

## Foydalanuvchi sozlamasi

Telefon va kompyuterda «tungi» rejim tanlangan bo'lsa, brauzer buni biladi:

```css
:root { --fon: #ffffff; --matn: #0f172a; }

@media (prefers-color-scheme: dark) {
  :root { --fon: #0f172a; --matn: #e2e8f0; }
}

body { background: var(--fon); color: var(--matn); }
```

Sinash uchun tizim sozlamasini almashtirish shart emas: DevTools → **Rendering → Emulate CSS media feature prefers-color-scheme**.

## color-scheme: brauzerning o'z qismlari

Yuqoridagi kod aylantirish chizig'i, `<select>`, `<input>` va sana tanlagichni o'zgartirmaydi: ular oq bo'lib qoladi. Brauzerga «sahifam ikkala rejimni biladi» deyish kerak:

```html run height=170
<style>
  div { padding: 12px; }
  .kun { color-scheme: light; background: white; color: black; }
  .tun { color-scheme: dark; background: #0f172a; color: white; }
</style>
<div class="kun">light: <input aria-label="Kunduzgi" value="matn"> <button>Tugma</button> <input type="date" aria-label="Sana, kunduzgi"></div>
<div class="tun">dark: <input aria-label="Tungi" value="matn"> <button>Tugma</button> <input type="date" aria-label="Sana, tungi"></div>
```

`:root { color-scheme: light dark; }` — «ikkalasini ham bilaman, foydalanuvchi tanlaganini ishlat».

HTML'da `<meta name="color-scheme" content="light dark">` ham yozilsa, sahifa CSS kelguncha ham to'q fon bilan ochiladi va tunda oq «chaqnash» bo'lmaydi.

## light-dark()

Ikki qiymatni bir joyda yozish:

```html run height=150
<style>
  .oyna { color-scheme: light; background: light-dark(#ffffff, #0f172a); color: light-dark(#0f172a, #e2e8f0); padding: 16px; border: 1px solid light-dark(#cbd5e1, #334155); }
  .oyna:has(:checked) { color-scheme: dark; }
</style>
<div class="oyna">
  <label><input type="checkbox"> Tungi rejim</label>
  <p>Birinchi rang kunduzgi, ikkinchisi tungi.</p>
</div>
```

Funksiya elementning `color-scheme` iga qaraydi. U bo'lmasa, doim birinchi rang olinadi. Faqat **ranglar** uchun, 2024-yildan hamma brauzerda bor.

## Tugma bilan almashtirish

Ko'p saytda foydalanuvchi rejimni o'zi tanlaydi. Uch holat kerak: tizimdagidek, kunduzgi, tungi. Tanlov `<html>` atributida turadi:

```html run height=210
<style>
  :root { color-scheme: light dark; --fon: light-dark(#f8fafc, #0f172a); --yuza: light-dark(#ffffff, #1e293b); --matn: light-dark(#0f172a, #e2e8f0); --urgu: light-dark(#1d4ed8, #93c5fd); }
  :root[data-rejim="kun"] { color-scheme: light; }
  :root[data-rejim="tun"] { color-scheme: dark; }
  body { background: var(--fon); color: var(--matn); }
  .karta { background: var(--yuza); padding: 14px; border-radius: 10px; }
  a { color: var(--urgu); }
</style>
<label>Rejim: <select id="r"><option value="">Tizimdagidek</option><option value="kun">Kunduzgi</option><option value="tun">Tungi</option></select></label>
<div class="karta"><p>Kartochka fondan <a href="/a">ajralib</a> turibdi.</p></div>
<script>
  r.addEventListener("change", () => {
    if (r.value) document.documentElement.dataset.rejim = r.value;
    else delete document.documentElement.dataset.rejim;
  });
</script>
```

CSS'da rejim uchun **ikki qator** yetdi, qolgani `light-dark()` ga bog'langan.

Tanlov keyingi kirishda ham saqlanishi uchun `localStorage` ishlatiladi. Muhimi — uni o'qiydigan kod `<head>` da, uslublardan **oldin** tursin, aks holda sahifa avval oq bo'lib chaqnaydi:

```html
<script>
  const r = localStorage.getItem("rejim");
  if (r) document.documentElement.dataset.rejim = r;
</script>
```

## Yaxshi tungi ranglar

Kunduzgi palitrani teskari qilsangiz, natija ko'zni og'ritadi. Qoidalar:

- **Fon sof qora emas**: `#0f172a`, `#121212`. Sof qorada oq harf «yonib» turadi.
- **Matn sof oq emas**: `#e2e8f0`.
- **Balandlik yorug'lik bilan**: ustki qatlam (kartochka, oyna) fondan **ochroq**. Soya qorong'ida ko'rinmaydi.
- **To'yingan ranglar yumshoqroq**: kunduzgi `#1d4ed8` to'q fonda o'qilmaydi, `#93c5fd` kerak.
- Kontrastni ikkala rejimda **alohida** tekshiring: 4,5 : 1.

Rasmlar tunda juda yorqin ko'rinsa, biroz pasaytirish mumkin:

```css
@media (prefers-color-scheme: dark) {
  img:not([src$=".svg"]) { filter: brightness(0.85); }
}
```

Shaffof fonli qora logotip to'q fonda yo'qoladi. SVG'da `fill="currentColor"` ishlating yoki `<picture>` ichida `media="(prefers-color-scheme: dark)"` bilan boshqa fayl bering.

## Ko'p uchraydigan xatolar

- Element ichida **qattiq rang** qolib ketgan: `color: #333`. To'q fonda yo'qoladi. Qidiruvda `#` ni qidirib, hammasini o'zgaruvchiga oling.
- Faqat `background` yozilgan, `color` yo'q (yoki teskarisi). Ikkalasi doim **birga**.
- `filter: invert(1)` butun sahifaga: rasmlar ham teskari bo'ladi.

## Xulosa

- Ranglar vazifa nomli o'zgaruvchida, rejim faqat ularni almashtiradi.
- `color-scheme` forma va chiziqlar uchun, `light-dark()` ikki rang uchun.
- Tanlov `<html>` atributida, skript `<head>` da.
- Fon sof qora emas, ustki qatlam ochroq, kontrast alohida tekshiriladi.

--- task
Sahifaga tungi rejim qo'shing, HTML o'zgarmasin:

1. `:root` da `--fon: #ffffff`, `--yuza: #f1f5f9`, `--matn: #0f172a` bo'lsin. `body`, `.karta` va `.tugma` shulardan foydalansin.
2. `prefers-color-scheme: dark` bo'lganda: `--fon: #0f172a`, `--yuza: #1e293b`, `--matn: #e2e8f0`.
3. `<html>` da `data-rejim="tun"` bo'lsa, tizim sozlamasidan qat'i nazar xuddi shu tungi ranglar.
4. Brauzer ikkala rejimni bilishini ayting: `color-scheme: light dark`.

`.karta` va `.tugma` qoidalari rejim uchun **qayta yozilmasin**.
--- page
height=220
--- starter
<style>
  body { background: #ffffff; color: #0f172a; }
  .karta { background: #f1f5f9; color: #333333; padding: 14px; }
  .tugma { background: transparent; color: black; border: 1px solid black; padding: 6px 14px; }
</style>

<div class="karta">
  <p>Dars soat o'nda boshlanadi.</p>
  <button class="tugma">Eslatma qo'yish</button>
</div>
--- checks
const g = s => { const e = document.querySelector(s); tekshir(e, `HTML o'zgarmasin: ${s}`); return getComputedStyle(e); }, R = document.documentElement;
const css = (kod.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || "").replace(/\/\*[\s\S]*?\*\//g, "");
const holat = () => [g("body").backgroundColor, g("body").color, g(".karta").backgroundColor, g(".karta").color, g(".tugma").color, g(".tugma").borderTopColor];
const kun = ["rgb(255, 255, 255)", "rgb(15, 23, 42)", "rgb(241, 245, 249)", "rgb(15, 23, 42)", "rgb(15, 23, 42)", "rgb(15, 23, 42)"];
const tun = ["rgb(15, 23, 42)", "rgb(226, 232, 240)", "rgb(30, 41, 59)", "rgb(226, 232, 240)", "rgb(226, 232, 240)", "rgb(226, 232, 240)"];
const nima = "(body foni, matni, karta foni, matni, tugma matni, chegarasi)";
g("body"); g(".karta"); g(".tugma");
tekshir(/color-scheme\s*:\s*(light dark|dark light)/.test(css), ":root ga color-scheme: light dark yozing");
await oyna({ tungi: false }); teng(holat(), kun, "Kunduzgi ranglar " + nima);
await oyna({ tungi: true }); teng(holat(), tun, "Tizimda tungi rejim " + nima);
await oyna({ tungi: false }); R.dataset.rejim = "tun"; const q = holat(); delete R.dataset.rejim;
teng(q, tun, "data-rejim=\"tun\" bo'lganda " + nima);
await oyna();
teng([(css.match(/\.karta\b/g) || []).length, (css.match(/\.tugma\b/g) || []).length], [1, 1], ".karta va .tugma qoidalari soni");
--- solution
<style>
  :root { color-scheme: light dark; --fon: #ffffff; --yuza: #f1f5f9; --matn: #0f172a; }
  @media (prefers-color-scheme: dark) {
    :root { --fon: #0f172a; --yuza: #1e293b; --matn: #e2e8f0; }
  }
  :root[data-rejim="tun"] { color-scheme: dark; --fon: #0f172a; --yuza: #1e293b; --matn: #e2e8f0; }

  body { background: var(--fon); color: var(--matn); }
  .karta { background: var(--yuza); color: var(--matn); padding: 14px; }
  .tugma { background: transparent; color: var(--matn); border: 1px solid var(--matn); padding: 6px 14px; }
</style>

<div class="karta">
  <p>Dars soat o'nda boshlanadi.</p>
  <button class="tugma">Eslatma qo'yish</button>
</div>
--- hints
- Avval uchta o'zgaruvchi, keyin qattiq ranglarning hammasini var() ga almashtiring.
- @media (prefers-color-scheme: dark) ichida faqat :root qayta yoziladi.
- Tugma bilan tanlash uchun: :root[data-rejim="tun"] { ... }.
