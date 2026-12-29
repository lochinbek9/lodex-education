Ko'rsatkich element ustiga kelganda maslahat chiqarish yoki qatorni ajratib ko'rsatish oddiy ish bo'lib tuyuladi. Lekin ikki juft hodisa bor va noto'g'risi tanlansa, maslahat «miltillaydi».

## mouseover va mouseout

`mouseover` — ko'rsatkich elementga kirdi, `mouseout` — chiqdi. Ularda qo'shimcha xossa bor: `relatedTarget`.

| Hodisa | `target` | `relatedTarget` |
| --- | --- | --- |
| `mouseover` | Kirilgan element | Qayerdan kelindi |
| `mouseout` | Chiqilgan element | Qayerga ketildi |

`relatedTarget` **`null`** bo'lishi mumkin: ko'rsatkich oyna tashqarisidan kelgan yoki tashqariga chiqqan. `e.relatedTarget.tagName` deb yozishdan oldin tekshiring.

## Bolaga o'tish — «chiqish»

Bu juftlikning asosiy nozikligi: ko'rsatkich har doim **bitta**, eng ichki elementda turadi. Shuning uchun otadan bolaga o'tilganda otada `mouseout` sodir bo'ladi. Buning ustiga bolaning `mouseover` hodisasi otaga ko'tariladi:

```html run height=110
<div id="ota" style="padding: 20px; background: #dbeafe">ota <b id="bola">bola</b></div>
<script>
  const ota = document.getElementById("ota");
  const yoz = e => console.log(e.type, e.target.id); // mouseover bola
  ota.addEventListener("mouseover", yoz);
  ota.addEventListener("mouseout", yoz);
</script>
```
<!-- sinov: const b = document.getElementById("bola"); hodisa(ota, "mouseout", { relatedTarget: b }); hodisa(b, "mouseover", { relatedTarget: ota }); -->

Ota ishlovchisi buni «chiqdi va yana kirdi» deb ko'radi. Maslahatni `mouseout` da yashirsangiz, u bola ustida o'chib-yonadi.

## mouseenter va mouseleave

Bu juftlik ikki jihati bilan farq qiladi:

1. ichki elementlar orasidagi o'tish hisobga olinmaydi;
2. hodisa **ko'tarilmaydi**.

```html run height=110
<div id="ota" style="padding: 20px; background: #dcfce7">ota <b>bola</b></div>
<script>
  const ota = document.getElementById("ota");
  ota.addEventListener("mouseenter", () => console.log("kirdi")); // kirdi
  ota.addEventListener("mouseleave", () => console.log("chiqdi")); // chiqdi
</script>
```
<!-- sinov: hodisa(ota, "mouseenter"); hodisa(ota, "mouseleave"); -->

Bitta element uchun deyarli doim shu juftlik qulay. Faqat ko'rinish o'zgarsa, JavaScript ham kerak emas: CSS'dagi `:hover` yetadi.

## Topshirish bilan

`mouseenter` ko'tarilmagani uchun jadvalning mingta katagini bitta ishlovchi bilan kuzatib bo'lmaydi. Unda `mouseover` va `mouseout` olinadi, ichki o'tishlar esa `relatedTarget` orqali chiqarib tashlanadi:

```html run height=120
<table id="t" border="1" cellpadding="8"><tr><td>Oddiy</td><td>Ichida <b>qalin</b></td></tr></table>
<script>
  const t = document.getElementById("t");
  t.addEventListener("mouseover", e => {
    const td = e.target.closest("td");
    if (!td || td.contains(e.relatedTarget)) return; // katak ichidagi o'tish
    td.style.background = "#fef08a";
    console.log("kirdi:", td.textContent); // kirdi: Ichida qalin
  });
  t.addEventListener("mouseout", e => {
    const td = e.target.closest("td");
    if (!td || td.contains(e.relatedTarget)) return;
    td.style.background = "";
  });
</script>
```
<!-- sinov: const [a, b] = t.querySelectorAll("td"); hodisa(b, "mouseover", { relatedTarget: a }); hodisa(b.querySelector("b"), "mouseover", { relatedTarget: b }); -->

`contains(null)` — `false`, shuning uchun oyna tashqarisidan kirish ham to'g'ri ishlaydi.

## Elementlar «sakrab» o'tiladi

Brauzer ko'rsatkich o'rnini har pikselda emas, vaqti-vaqti bilan tekshiradi. Tez surilganda oraliqdagi elementlar **hech qanday hodisa olmaydi**. Kafolat bitta: elementda `mouseover` bo'lgan bo'lsa, undan chiqilganda `mouseout` ham bo'ladi.

Shundan kelib chiqib, «avval A dan, keyin B dan o'tadi» degan taxminga kod qurmang.

## Telefonda hover yo'q

Sensorli ekranda ko'rsatkich yo'q, brauzer bu hodisalarni bosishda taqlid qiladi. Muhim ma'lumot faqat hover'da ko'rinsa, telefon foydalanuvchisi va klaviatura bilan ishlovchi uni ko'rmaydi. Shu ishni `focusin` va bosishga ham bog'lang.

## Xulosa

- Bitta element — `mouseenter` / `mouseleave`.
- Topshirish — `mouseover` / `mouseout` va `closest`, `contains(relatedTarget)`.
- `relatedTarget` `null` bo'lishi mumkin, tez harakatda elementlar tashlab ketiladi.

--- task
`data-maslahat` atributi bor istalgan element uchun maslahat yozing. Ko'rsatkich kirganda sahifaga `<div class="maslahat">` qo'shilsin (matni atributdan, xavfsiz), chiqqanda olib tashlansin. Element **ichidagi** harakatda maslahat qayta yaratilmasin. Ichma-ich maslahatlarda eng ichkisi ko'rinsin, undan otaga qaytilganda otaniki chiqsin. Bir vaqtda bittadan ortiq maslahat bo'lmasin. Keyin qo'shilgan elementlar ham ishlasin.
--- page
height=190
--- starter
<style>
  .uy { padding: 16px; background: #e2e8f0; }
  .maslahat { position: fixed; right: 8px; bottom: 8px; padding: 6px 10px; background: #1e293b; color: #fff; }
</style>
<div class="uy" id="uy" data-maslahat="Uy haqida">
  Uy <button id="eshik" data-maslahat="Eshikni ochish"><b>Eshik</b></button>
</div>
<p id="oddiy">Maslahatsiz matn</p>

<script>

</script>
--- checks
const el = id => document.getElementById(id), m = () => [...document.querySelectorAll(".maslahat")];
const ot = (a, b) => { if (a) hodisa(a, "mouseout", { relatedTarget: b }); if (b) hodisa(b, "mouseover", { relatedTarget: a }); return m().map(x => x.textContent); };
teng(ot(null, el("uy")), ["Uy haqida"], "Uyga kirilganda");
teng(ot(el("uy"), el("eshik")), ["Eshikni ochish"], "Uydan eshikka o'tilganda");
const bir = m()[0];
teng(ot(el("eshik"), el("eshik").firstElementChild), ["Eshikni ochish"], "Eshik ichidagi b ga o'tilganda");
tekshir(m()[0] === bir, "Element ichidagi harakatda maslahat qayta yaratilmasin");
teng(ot(el("eshik").firstElementChild, el("uy")), ["Uy haqida"], "Eshikdan uyga qaytilganda");
teng(ot(el("uy"), el("oddiy")), [], "Maslahatsiz matnga chiqilganda");
el("oddiy").dataset.maslahat = "<i>yangi</i>";
teng(ot(null, el("oddiy")), ["<i>yangi</i>"], "Keyin qo'shilgan maslahat");
teng(ot(el("oddiy"), null), [], "Oyna tashqarisiga chiqilganda");
--- solution
<style>
  .uy { padding: 16px; background: #e2e8f0; }
  .maslahat { position: fixed; right: 8px; bottom: 8px; padding: 6px 10px; background: #1e293b; color: #fff; }
</style>
<div class="uy" id="uy" data-maslahat="Uy haqida">
  Uy <button id="eshik" data-maslahat="Eshikni ochish"><b>Eshik</b></button>
</div>
<p id="oddiy">Maslahatsiz matn</p>

<script>
  let egasi = null;
  let oyna = null;

  function korsat(yangi) {
    if (yangi === egasi) return;
    oyna?.remove();
    oyna = null;
    egasi = yangi;
    if (!egasi) return;

    oyna = document.createElement("div");
    oyna.className = "maslahat";
    oyna.textContent = egasi.dataset.maslahat;
    document.body.append(oyna);
  }

  const egasiniTop = el => el?.closest?.("[data-maslahat]") ?? null;

  document.addEventListener("mouseover", e => korsat(egasiniTop(e.target)));
  document.addEventListener("mouseout", e => korsat(egasiniTop(e.relatedTarget)));
</script>
--- hints
- Hozir qaysi elementning maslahati ochiqligini o'zgaruvchida saqlang. O'sha elementning o'zi bo'lsa, hech narsa qilmang.
- closest("[data-maslahat]") eng ichki egasini topadi. mouseover da e.target dan, mouseout da e.relatedTarget dan boshlang.
- relatedTarget null bo'lganda closest chaqirib bo'lmaydi: ?. ishlating.
