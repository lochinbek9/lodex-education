Vazifalar ro'yxati oddiy ko'rinadi, lekin unda har bir veb-dasturda uchraydigan ish bor: ma'lumotni saqlash, ekranga chizish, foydalanuvchi amaliga javob berish va sahifa yangilanganda hech narsani yo'qotmaslik. Bu loyihada kodni shunday tuzamizki, unga keyin yangi imkoniyat qo'shish oson bo'lsin.

## Bitta haqiqat manbai

Yangi boshlovchi ko'pincha ma'lumotni sahifaning **o'zida** saqlaydi: nechta vazifa qolganini `li` larni sanab biladi, tayyorligini klassdan o'qiydi. Dastur kattalashsa, sanoq bir joyda yangilanib, boshqa joyda eskicha qoladi.

Ishonchli tuzilish boshqacha. Ma'lumot **bitta** obyektda turadi, sahifa esa uning aksi:

| Qism | Vazifasi | Nimani bilmaydi |
| --- | --- | --- |
| Holat | Vazifalar, tanlangan filtr | Sahifa borligini |
| `chiz()` | Holatni ekranga chiqaradi | Nima sababdan o'zgarganini |
| Hodisalar | Holatni o'zgartirib, `chiz()` ni chaqiradi | Ekran qanday chizilishini |

Oqim doim bir tomonga: **hodisa → holat → chizish**. React, Vue va boshqa kutubxonalar ham shu fikr ustiga qurilgan.

## Holatni o'zgartiradigan funksiyalar

Ularni sahifadan ajratib yozsangiz, brauzersiz ham tekshirasiz:

```js run
const boshi = { vazifalar: [], keyingiId: 1 };

function qosh(holat, matn) {
  const yangi = { id: holat.keyingiId, matn, tayyor: false };
  return { vazifalar: [...holat.vazifalar, yangi], keyingiId: holat.keyingiId + 1 };
}
function almashtir(holat, id) {
  const vazifalar = holat.vazifalar.map(v => (v.id === id ? { ...v, tayyor: !v.tayyor } : v));
  return { ...holat, vazifalar };
}

let h = qosh(qosh(boshi, "Non olish"), "Dars tayyorlash");
h = almashtir(h, 1);
console.log(h.vazifalar.map(v => `${v.id}:${v.tayyor}`).join(" ")); // 1:true 2:false
console.log(boshi.vazifalar.length); // 0 — eski holat o'zgarmadi
```

Har vazifaga `id` kerak. Massivdagi tartib raqami `id` o'rnini bosmaydi: birinchi vazifa o'chirilsa, qolganlarining raqami suriladi va bosilgan tugma boshqa vazifaga tegishli bo'lib qoladi. `Math.max(...idlar) + 1` ham xavfli: oxirgi vazifa o'chirilsa, uning raqami yangisiga beriladi.

Hisoblab topsa bo'ladigan narsani holatga **qo'shmang**. Qolgan vazifalar soni har safar `filter` bilan topiladi, shunda u ro'yxatga hech qachon zid kelmaydi.

## Chizish

Eng sodda yo'l — ro'yxatni har safar qaytadan qurish. Bir necha yuz qatorgacha bu sezilmaydi:

```html run height=150
<ul id="royxat"></ul>
<button id="qosh">Qo'shish</button>

<script>
  const vazifalar = [{ id: 1, matn: "Non olish" }, { id: 2, matn: "<b>Kitob</b> o'qish" }];

  function qator(v) {
    const li = document.createElement("li");
    li.dataset.id = v.id;
    li.textContent = v.matn;
    return li;
  }
  function chiz() {
    royxat.replaceChildren(...vazifalar.map(qator));
  }

  document.getElementById("qosh").onclick = () => {
    vazifalar.push({ id: vazifalar.length + 1, matn: "Yangi vazifa" });
    chiz();
  };
  chiz();
</script>
```
<!-- sinov: document.getElementById("qosh").click(); await kut(50); -->

Ikkinchi vazifadagi `<b>` qalin bo'lib chiqmadi, chunki matn `textContent` orqali yozildi. Foydalanuvchi yozgan matnni `innerHTML` ga qo'ysangiz, u sahifangizda o'z kodini ishga tushira oladi.

### Fokus yo'qoladi

Qayta qurishning bitta narxi bor: eski elementlar yo'qoladi, ular bilan birga **fokus** ham. Klaviatura bilan ishlayotgan odam belgini bosadi-yu, keyingi `Tab` da sahifaning boshiga qaytib qoladi. Sichqoncha bilan sinasangiz, buni sezmaysiz. Yechim: chizishdan oldin fokus qaysi vazifada ekanini eslab qoling, keyin yangi elementga qaytaring.

```js
const id = document.activeElement.closest("li")?.dataset.id;
chiz();
if (id) royxat.querySelector(`[data-id="${id}"] input`)?.focus();
```

## Hodisalar

Qatorlar har safar yangidan tug'iladi, shuning uchun ishlovchini ularga emas, ro'yxatning o'ziga qo'yasiz. Bu [hodisalarni topshirish](/javascript/delegatsiya). Qaysi vazifa ekanini `closest("li").dataset.id` aytadi. `dataset` doim **satr** beradi, `id` esa son: solishtirishdan oldin `Number()` bilan o'giring.

Vazifa qo'shish uchun tugmaning `click` ini emas, formaning `submit` ini tinglang: shunda Enter ham ishlaydi.

## Saqlash va qayta o'qish

`localStorage` dagi yozuvga **ishonmang**. Uni dasturning eski versiyasi yozgan, foydalanuvchi qo'lda o'zgartirgan yoki kengaytma buzgan bo'lishi mumkin:

```js run
function oqi(matn) {
  try {
    const x = JSON.parse(matn);
    return Array.isArray(x) ? x.filter(v => typeof v?.matn === "string") : [];
  } catch {
    return [];
  }
}

console.log(oqi('[{"matn":"Non"},null,{"matn":5}]').length); // 1
console.log(oqi("{buzuq").length); // 0
console.log(oqi(null).length); // 0 — birinchi marta ochilganda
```

Bu tekshiruvsiz bitta buzuq yozuv dasturni **har safar** ochilishda to'xtatadi va foydalanuvchi uni o'zi tuzata olmaydi.

## Kengaytirish

- vazifani joyida tahrirlash: ikki marta bosilsa, matn o'rnida `input` chiqadi, `Escape` bekor qiladi;
- muddat va muddati o'tganlarni ajratish: [sana va vaqt](/javascript/sana-vaqt);
- ikki oynada bir vaqtda ochilsa, `storage` hodisasi bilan moslash: [localStorage](/javascript/localstorage);
- sudrab tartiblash: [pointer hodisalari](/javascript/pointer).

--- task
Vazifalar daftarini yozing. HTML tayyor, uni o'zgartirmang.

1. Forma yuborilganda matn (chetlaridagi bo'shliqsiz) ro'yxat oxiriga qo'shilsin va maydon tozalansin. Bo'sh matn qo'shilmasin.
2. Har vazifa: `li` (`data-id` bilan), ichida `input type="checkbox"`, `span` da matn va `button.ochir`. Tayyor vazifaning `li` sida `tayyor` klassi bo'lsin. `id` lar takrorlanmasin, o'chirilganidan keyin ham.
3. `data-filtr` tugmalari ro'yxatni saralasin, tanlanganida `aria-pressed="true"`, qolganida `"false"` tursin.
4. `#qoldi` da filtrdan qat'i nazar bajarilmagan vazifalar **soni** tursin.
5. Belgi bosilgandan keyin fokus o'sha belgida qolsin.
6. Har o'zgarishda vazifalar `localStorage` dagi `vazifalar` kalitiga yozilsin. `boshla()` ularni o'qib, sahifani chizsin; yozuv buzuq bo'lsa, ro'yxat bo'sh bo'lsin. Tekshiruv `boshla()` ni bir necha marta chaqiradi, shuning uchun ishlovchilarni uning **tashqarisida** ulang.
--- page
height=300
--- starter
<style>
  li { display: flex; gap: 8px; align-items: center; padding: 4px 0; }
  .tayyor span { text-decoration: line-through; color: #64748b; }
  [aria-pressed="true"] { font-weight: bold; }
  ul { padding: 0; }
</style>
<form id="forma"><input id="matn" aria-label="Yangi vazifa"> <button>Qo'shish</button></form>
<p>
  <button data-filtr="hammasi" aria-pressed="true">Hammasi</button>
  <button data-filtr="faol" aria-pressed="false">Faol</button>
  <button data-filtr="tayyor" aria-pressed="false">Tayyor</button>
</p>
<ul id="royxat"></ul>
<p>Qoldi: <b id="qoldi">0</b></p>

<script>
  let vazifalar = [], filtr = "hammasi";

  function chiz() {

  }

  function boshla() {

  }

  boshla();
</script>
--- checks
const el = s => document.querySelector(s), li = () => [...document.querySelectorAll("#royxat > li")];
const matnlar = () => li().map(x => x.querySelector("span")?.textContent), qoldi = () => el("#qoldi").textContent.trim();
const qosh = async m => { el("#matn").value = m; el("#forma").requestSubmit(); await kut(10); };
const belgi = i => li()[i].querySelector('input[type="checkbox"]');
const filtrla = async f => { el(`[data-filtr="${f}"]`).click(); await kut(10); };
localStorage.clear(); boshla(); await filtrla("hammasi");
teng([li().length, qoldi()], [0, "0"], "Bo'sh xotirada [vazifalar, #qoldi]");
await qosh("  Non olish "); await qosh("   "); await qosh("<img src=x>"); await qosh("Dars");
teng(matnlar(), ["Non olish", "<img src=x>", "Dars"], "Qo'shilgan vazifalar matni");
teng([el("#matn").value, qoldi()], ["", "3"], "Qo'shgandan keyin [maydon, #qoldi]");
tekshir(li().every(x => x.dataset.id && belgi(li().indexOf(x)) && x.querySelector("button.ochir")), "Har li da data-id, checkbox va button.ochir bo'lsin");
belgi(1).focus(); belgi(1).click(); await kut(10);
teng([li().map(x => x.classList.contains("tayyor")), li().map((_, i) => belgi(i).checked), qoldi()], [[false, true, false], [false, true, false], "2"], "2-vazifa belgilangach [tayyor klassi, checked, #qoldi]");
tekshir(document.activeElement === belgi(1), "Belgi bosilgandan keyin fokus o'sha belgida qolsin");
await filtrla("faol"); teng([matnlar(), qoldi()], [["Non olish", "Dars"], "2"], "«Faol» filtri [vazifalar, #qoldi]");
teng([...document.querySelectorAll("[data-filtr]")].map(x => x.getAttribute("aria-pressed")), ["false", "true", "false"], "aria-pressed qiymatlari");
belgi(1).click(); await kut(10); teng([matnlar(), qoldi()], [["Non olish"], "1"], "«Faol» filtrida Dars belgilangach");
await filtrla("tayyor"); teng(matnlar(), ["<img src=x>", "Dars"], "«Tayyor» filtri");
const oxirgi = li()[1].dataset.id; li()[1].querySelector(".ochir").click(); await kut(10);
teng(matnlar(), ["<img src=x>"], "O'chirilgandan keyin"); await filtrla("hammasi"); await qosh("Yangi");
teng(new Set(li().map(x => x.dataset.id)).size, 3, "Har xil id lar soni");
tekshir(li()[2].dataset.id !== oxirgi, "O'chirilgan vazifaning id si yangisiga berilib qoldi");
boshla(); await kut(10);
teng([matnlar(), li().map(x => x.classList.contains("tayyor")), qoldi()], [["Non olish", "<img src=x>", "Yangi"], [false, true, false], "2"], "boshla() xotiradan o'qigach [matn, tayyor, #qoldi]");
belgi(0).click(); await kut(10); teng(qoldi(), "1", "boshla() qayta chaqirilgandan keyin belgi (ishlovchi ikki marta ulanmasin)");
await qosh("Yana"); teng([li().length, new Set(li().map(x => x.dataset.id)).size], [4, 4], "Qayta o'qilgandan keyin qo'shilganda [soni, har xil id lar]");
for (const b of ["{buzuq", "null", '{"a":1}']) { localStorage.setItem("vazifalar", b); boshla(); await kut(5); teng([li().length, qoldi()], [0, "0"], `Xotirada ${b} bo'lganda`); }
await qosh("Oxirgi"); teng(matnlar(), ["Oxirgi"], "Buzuq yozuvdan keyin ham qo'shish ishlashi");
--- solution
<style>
  li { display: flex; gap: 8px; align-items: center; padding: 4px 0; }
  .tayyor span { text-decoration: line-through; color: #64748b; }
  [aria-pressed="true"] { font-weight: bold; }
  ul { padding: 0; }
</style>
<form id="forma"><input id="matn" aria-label="Yangi vazifa"> <button>Qo'shish</button></form>
<p>
  <button data-filtr="hammasi" aria-pressed="true">Hammasi</button>
  <button data-filtr="faol" aria-pressed="false">Faol</button>
  <button data-filtr="tayyor" aria-pressed="false">Tayyor</button>
</p>
<ul id="royxat"></ul>
<p>Qoldi: <b id="qoldi">0</b></p>

<script>
  const forma = document.getElementById("forma");
  const maydon = document.getElementById("matn");
  const royxat = document.getElementById("royxat");
  const tugmalar = document.querySelectorAll("[data-filtr]");
  const FILTR = { hammasi: () => true, faol: v => !v.tayyor, tayyor: v => v.tayyor };
  let vazifalar = [], filtr = "hammasi";

  function qator(v) {
    const li = document.createElement("li");
    li.dataset.id = v.id;
    li.classList.toggle("tayyor", v.tayyor);
    li.innerHTML = '<input type="checkbox"><span></span><button class="ochir">✕</button>';
    const [belgi, matn, ochir] = li.children;
    belgi.checked = v.tayyor;
    belgi.setAttribute("aria-label", v.matn);
    matn.textContent = v.matn;
    ochir.setAttribute("aria-label", `O'chirish: ${v.matn}`);
    return li;
  }

  function chiz() {
    const fokus = document.activeElement.matches("#royxat input")
      ? document.activeElement.closest("li").dataset.id : null;
    royxat.replaceChildren(...vazifalar.filter(FILTR[filtr]).map(qator));
    if (fokus) royxat.querySelector(`[data-id="${fokus}"] input`)?.focus();
    document.getElementById("qoldi").textContent = vazifalar.filter(FILTR.faol).length;
    for (const t of tugmalar) t.setAttribute("aria-pressed", t.dataset.filtr === filtr);
  }

  function ozgartir(yangi) {
    vazifalar = yangi;
    try {
      localStorage.setItem("vazifalar", JSON.stringify(vazifalar));
    } catch {
      console.warn("Xotira to'lgan, vazifalar saqlanmadi");
    }
    chiz();
  }

  function boshla() {
    try {
      const x = JSON.parse(localStorage.getItem("vazifalar"));
      vazifalar = Array.isArray(x) ? x.filter(v => v?.id && typeof v.matn === "string") : [];
    } catch {
      vazifalar = [];
    }
    chiz();
  }

  forma.addEventListener("submit", e => {
    e.preventDefault();
    const matn = maydon.value.trim();
    if (!matn) return;
    const id = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    maydon.value = "";
    ozgartir([...vazifalar, { id, matn, tayyor: false }]);
  });

  royxat.addEventListener("change", e => {
    const { id } = e.target.closest("li").dataset;
    ozgartir(vazifalar.map(v => (v.id === id ? { ...v, tayyor: e.target.checked } : v)));
  });

  royxat.addEventListener("click", e => {
    if (!e.target.closest(".ochir")) return;
    const { id } = e.target.closest("li").dataset;
    ozgartir(vazifalar.filter(v => v.id !== id));
  });

  for (const t of tugmalar) {
    t.addEventListener("click", () => {
      filtr = t.dataset.filtr;
      chiz();
    });
  }

  boshla();
</script>
--- hints
- Avval chiz() ni yozing: vazifalar massivini filtrlab, har biridan li yasang. Keyin har hodisa massivni o'zgartirib, uni chaqiradi.
- Belgi uchun ro'yxatning o'zida change hodisasini, o'chirish uchun click ni tinglang. Vazifani closest("li").dataset.id bilan toping.
- id takrorlanmasligi uchun vaqt va tasodifiy sondan satr yasang. Shunda sahifa yangilangandan keyin ham hisoblagichni tiklash kerak bo'lmaydi.
- boshla() da JSON.parse ni try/catch ga oling va natija massiv ekanini Array.isArray bilan tekshiring.
