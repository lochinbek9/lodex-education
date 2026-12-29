Maydondagi qiymat o'zgarganini bir necha hodisa bildiradi. Ular bir-biridan **qachon** kelishi bilan farq qiladi.

## input

Qiymat har o'zgarganda, darhol: yozish, o'chirish, qo'yish (paste), sudrab tashlash, ovoz bilan kiritish. Harf sanagich va qidiruv uchun shu kerak:

```html run height=100
<textarea id="t" maxlength="50" rows="2"></textarea>
<p><span id="n">50</span> ta belgi qoldi</p>
<script>
  const t = document.getElementById("t");
  t.addEventListener("input", () => {
    const qoldi = t.maxLength - t.value.length;
    document.getElementById("n").textContent = qoldi;
    console.log(qoldi); // 44
  });
</script>
```
<!-- sinov: t.value = "Salom!"; hodisa(t, "input"); -->

- Kod `t.value = "..."` deb yozsa, hodisa **kelmaydi**. U faqat foydalanuvchi amali uchun.
- Bekor qilib bo'lmaydi, qiymat allaqachon o'zgargan. Bekor qilinadigani — oldinroq keladigan `beforeinput`.

## change

O'zgarish **yakunlanganda**:

| Element | Qachon |
| --- | --- |
| Matn maydoni | Fokus ketganda, qiymat o'zgargan bo'lsa |
| `select`, `checkbox`, `radio`, fayl | Tanlangan zahoti |
| `range` | Slayder qo'yib yuborilganda (`input` esa surish davomida) |

```html run height=70
<select id="s"><option value="1">1 oy</option><option value="12">12 oy</option></select>
<script>
  document.getElementById("s").addEventListener("change", e => {
    console.log("tanlandi:", e.target.value); // tanlandi: 12
  });
</script>
```
<!-- sinov: const s = document.getElementById("s"); s.value = "12"; hodisa(s, "change"); -->

Ikkalasi ham ko'tariladi, demak, bitta ishlovchini `form` ga qo'yish mumkin.

## Nusxalash va qo'yish

`copy`, `cut`, `paste` hodisalari `clipboardData` ni beradi. Standart amalni bekor qilib, o'zgartirilgan matnni qo'yish mumkin:

```html run height=80
<input id="tel" placeholder="Telefon raqamini qo'ying">
<script>
  const tel = document.getElementById("tel");
  tel.addEventListener("paste", e => {
    e.preventDefault();
    const toza = e.clipboardData.getData("text/plain").replace(/[^\d+]/g, "");
    tel.setRangeText(toza, tel.selectionStart, tel.selectionEnd, "end");
    console.log(tel.value); // +998901234567
  });
</script>
```
<!-- sinov: const d = new DataTransfer(); d.setData("text/plain", "+998 (90) 123-45-67"); tel.dispatchEvent(new ClipboardEvent("paste", { clipboardData: d, bubbles: true, cancelable: true })); -->

`setRangeText` matnni kursor turgan joyga qo'yadi, `value` ni butunlay almashtirmaydi. `paste` ni bekor qilganda `input` hodisasi ham **kelmaydi**, kerak bo'lsa o'zingiz yuborasiz.

Tugma bosilganda nusxalash uchun `await navigator.clipboard.writeText(matn)` bor. U faqat HTTPS'da va foydalanuvchi amalidan keyin ishlaydi.

Parol yoki email qo'yishni (paste) taqiqlamang: parol menejeridan foydalanadigan odamga zarar qiladi.

## Qidiruvni sekinlashtirish

`input` har harfda keladi. Serverga so'rov yuborish uchun foydalanuvchi to'xtashini kutamiz (debounce), «Dekoratorlar» mavzusidagi kabi:

```js
let taymer;
maydon.addEventListener("input", () => {
  clearTimeout(taymer);
  taymer = setTimeout(() => qidir(maydon.value), 300);
});
```

## Xulosa

- `input` — har o'zgarishda, `change` — yakunida.
- Kod bilan yozilgan `value` hodisa bermaydi.
- `paste` da `clipboardData.getData`.

--- task
Omonat hisoblagichini yozing. Summa yoki muddat o'zgargan **zahoti** natija yangilansin: `summa * (1 + foiz / 100) ** (oy / 12)`, butun so'mga yaxlitlangan. Natija `#natija` ga, foyda (`natija - summa`) `#foyda` ga yozilsin. `#foiz` slayderi surilganda `#foizmatn` va natija ham o'zgarsin. Summa bo'sh yoki 0 dan kichik bo'lsa, ikkalasida `—` tursin. Natija sahifa ochilganda ham hisoblangan bo'lsin. Bitta hisoblash funksiyasi va formaga bitta ishlovchi yetadi.
--- page
height=230
--- starter
<form id="f">
  <p>Summa: <input name="summa" type="number" value="1000000"></p>
  <p>Muddat: <select name="oy"><option value="6">6 oy</option><option value="12" selected>12 oy</option><option value="24">24 oy</option></select></p>
  <p>Yillik foiz: <input name="foiz" id="foiz" type="range" min="1" max="30" value="20"> <span id="foizmatn"></span></p>
</form>
<p>Natija: <b id="natija"></b>, foyda: <b id="foyda"></b></p>

<script>
  const f = document.getElementById("f");

</script>
--- checks
const el = id => document.getElementById(id), F = el("f").elements;
const son = id => { const t = el(id).textContent.trim(); return t === "—" ? t : Number(t.replace(/\D/g, "")); };
const yoz = (n, v, tur = "input") => { F[n].value = v; hodisa(F[n], tur); return [son("natija"), son("foyda")]; };
teng([son("natija"), son("foyda")], [1200000, 200000], "Sahifa ochilganda: [natija, foyda]");
tekshir(el("foizmatn").textContent.includes("20"), "#foizmatn da boshida 20 ko'rinsin");
teng(yoz("summa", "2000000"), [2400000, 400000], "Summa yozilganda (input)");
F.oy.value = "24"; hodisa(F.oy, "input"); hodisa(F.oy, "change");
teng([son("natija"), son("foyda")], [2880000, 880000], "24 oy tanlanganda");
teng(yoz("foiz", "10"), [2420000, 420000], "Slayder surilganda (input)");
tekshir(el("foizmatn").textContent.includes("10"), "Slayder surilganda #foizmatn ham yangilansin");
F.oy.value = "6"; hodisa(F.oy, "input"); hodisa(F.oy, "change");
teng([son("natija"), son("foyda")], [2097618, 97618], "6 oy: yaxlitlangan [natija, foyda]");
teng(yoz("summa", ""), ["—", "—"], "Bo'sh summa");
teng(yoz("summa", "-5"), ["—", "—"], "Manfiy summa");
--- solution
<form id="f">
  <p>Summa: <input name="summa" type="number" value="1000000"></p>
  <p>Muddat: <select name="oy"><option value="6">6 oy</option><option value="12" selected>12 oy</option><option value="24">24 oy</option></select></p>
  <p>Yillik foiz: <input name="foiz" id="foiz" type="range" min="1" max="30" value="20"> <span id="foizmatn"></span></p>
</form>
<p>Natija: <b id="natija"></b>, foyda: <b id="foyda"></b></p>

<script>
  const f = document.getElementById("f");
  const yoz = (id, matn) => { document.getElementById(id).textContent = matn; };

  function hisobla() {
    const summa = f.elements.summa.valueAsNumber;
    const oy = Number(f.elements.oy.value);
    const foiz = Number(f.elements.foiz.value);
    yoz("foizmatn", `${foiz}%`);

    if (!(summa >= 0)) { // NaN ham shu yerga tushadi
      yoz("natija", "—");
      yoz("foyda", "—");
      return;
    }

    const natija = Math.round(summa * (1 + foiz / 100) ** (oy / 12));
    yoz("natija", natija.toLocaleString("uz"));
    yoz("foyda", (natija - summa).toLocaleString("uz"));
  }

  f.addEventListener("input", hisobla);
  hisobla();
</script>
--- hints
- input hodisasi matn maydoni, select va slayderda ham keladi va formaga ko'tariladi.
- Bo'sh maydonda valueAsNumber — NaN. !(summa >= 0) sharti NaN ni ham, manfiyni ham ushlaydi.
- Sahifa ochilganda natija bo'lishi uchun hisobla() ni bir marta o'zingiz chaqiring.
