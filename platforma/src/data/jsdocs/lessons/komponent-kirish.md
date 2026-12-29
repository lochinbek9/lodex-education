Katta interfeysni bitta fayl qilib yozib bo'lmaydi. Uni **komponentlarga** ajratiladi: har birining o'z tuzilmasi, uslubi va xatti-harakati bor, tashqariga esa kichik va aniq «eshik» ko'rsatadi.

## G'oya

Kosmik stansiya minglab qismdan iborat, ularni turli davlatlar yasaydi, lekin birga ishlaydi. Siri: har qism alohida sinovdan o'tadi, boshqalar bilan esa kelishilgan ulagich orqali bog'lanadi. Dasturda ham shunday:

- xabar yozish oynasi bitta komponent, u ichida tugma, matn maydoni, fayl tanlagich — yana komponentlar;
- xabarlar ro'yxati uning ichini bilmaydi, faqat «xabar yuborildi» hodisasini tinglaydi.

## Yaxshi komponent

1. **O'z tuzilmasi** — ichki DOM'ini faqat o'zi o'zgartiradi. Tashqi kod uning ichidan `querySelector` qilmaydi.
2. **O'z uslubi** — CSS'i tashqariga oqib chiqmaydi, tashqarisi uni buzmaydi.
3. **Ochiq API** — xossa va metodlar bilan boshqariladi, natijani hodisa bilan bildiradi.

Birinchi qoida buzilsa nima bo'lishini ko'raylik. Hisoblagichni begona kod to'g'ridan-to'g'ri o'zgartirdi:

```html run height=60
<div id="h"><button>+</button> <b>0</b></div>
<script>
  let son = 0;
  h.querySelector("button").onclick = () => {
    h.querySelector("b").textContent = ++son;
  };

  h.querySelector("b").textContent = 10; // boshqa joydagi kod
  h.querySelector("button").click();
  console.log(h.querySelector("b").textContent); // 1
</script>
```

Ekranda 10 edi, bosganda 11 emas, 1 bo'ldi. Komponent holati `son` da, uni o'zgartirishning rasmiy yo'li bo'lmagani uchun begona kod faqat ko'rinishni o'zgartirdi.

## Yechim yo'llari

**Kelishuv.** Klass va nom qo'yish qoidalari (BEM): `hisob__tugma`. Oson, lekin hech narsa majburlamaydi.

**Freymvorklar.** React, Vue, Svelte, Angular — komponent asosidagi kutubxonalar. Katta ilovalarda asosiy tanlov.

**Veb-komponentlar.** Brauzerning o'z imkoniyati, kutubxonasiz:

- **Custom Elements** — o'z teglaringiz: `<lodex-taymer>`;
- **Shadow DOM** — tashqaridan ajratilgan ichki tuzilma va uslub;
- **`<template>`** va **slotlar** — qolip va tashqi mazmun.

Brauzerning o'zi ham shundan foydalanadi: `<video>` tugmalari, `<input type="date">` taqvimi — yashirin ichki tuzilma.

## Qachon veb-komponent

Turli loyiha va freymvorklarda ishlaydigan **umumiy** qismlar uchun: tugmalar to'plami, xarita, begona saytga joylanadigan vidjet. Bitta React ilovasi ichida esa React komponentlari qulayroq. Ikkalasi birga ham ishlaydi.

## Xulosa

- Komponent: o'z DOM'i, o'z uslubi, ochiq API.
- Tashqi kod ichkariga aralashmaydi, API va hodisalar bilan gaplashadi.
- Brauzerda buning uchun Custom Elements, Shadow DOM, template va slotlar bor.

--- task
Hisoblagichni oddiy (veb-komponentsiz) komponent qilib yozing: `hisoblagich(ildiz, { boshi, eng })` `ildiz` ichiga `−` tugma, `<b>` va `+` tugma joylab, `{ qiymat }` obyektini qaytarsin (`qiymat` — o'qiladigan va **yoziladigan** xossa). Qiymat 0 va `eng` oralig'ida qolsin (yozilganda ham siqilsin), chegarada tegishli tugma `disabled` bo'lsin. Qiymat haqiqatan o'zgargandagina `ildiz` da `ozgardi` hodisasi chiqsin: `bubbles: true`, `detail` — yangi qiymat. Bir sahifada bir nechta hisoblagich bir-biriga xalaqit bermasin.
--- page
height=110
--- starter
<div id="bir"></div>
<div id="ikki"></div>
<p id="holat"></p>

<script>
  function hisoblagich(ildiz, { boshi = 0, eng = 10 } = {}) {

  }

  document.addEventListener("ozgardi", e => { holat.textContent = `${e.target.id}: ${e.detail}`; });
  hisoblagich(bir, { boshi: 2, eng: 3 });
  hisoblagich(ikki);
</script>
--- checks
const q = document.createElement("div"), w = document.createElement("div"); q.id = "q"; document.body.append(q, w);
const h = []; const f = e => h.push([e.target.id, e.detail]); document.addEventListener("ozgardi", f);
const a = hisoblagich(q, { boshi: 1, eng: 3 }), b = hisoblagich(w);
const t = [...q.querySelectorAll("button")], son = () => q.querySelector("b")?.textContent;
teng([t.length, son(), a?.qiymat, h.length], [2, "1", 1, 0], "Boshida [tugmalar, matn, qiymat, hodisalar]");
t[1].click(); t[1].click();
teng([son(), a.qiymat, t[1].disabled, t[0].disabled, h], ["3", 3, true, false, [["q", 2], ["q", 3]]], "+ ikki marta [matn, qiymat, + disabled, − disabled, hodisalar]");
a.qiymat = -5; teng([son(), a.qiymat, t[0].disabled, t[1].disabled, h.length], ["0", 0, true, false, 3], "qiymat = -5 [matn, qiymat, − disabled, + disabled, hodisalar soni]");
a.qiymat = 0; teng(h.length, 3, "Qiymat o'zgarmaganda hodisalar soni");
a.qiymat = 99; teng(a.qiymat, 3, "qiymat = 99"); t[0].click(); teng(a.qiymat, 2, "− bosilganda");
teng([b.qiymat, w.querySelector("b").textContent], [0, "0"], "Ikkinchi hisoblagich o'zgarmasin");
document.removeEventListener("ozgardi", f); q.remove(); w.remove();
--- solution
<div id="bir"></div>
<div id="ikki"></div>
<p id="holat"></p>

<script>
  function hisoblagich(ildiz, { boshi = 0, eng = 10 } = {}) {
    ildiz.innerHTML = `<button>−</button> <b></b> <button>+</button>`;
    const [kam, matn, kop] = ildiz.children;
    let qiymat = boshi;

    function chiz() {
      matn.textContent = qiymat;
      kam.disabled = qiymat === 0;
      kop.disabled = qiymat === eng;
    }

    const komponent = {
      get qiymat() {
        return qiymat;
      },
      set qiymat(yangi) {
        yangi = Math.min(eng, Math.max(0, yangi));
        if (yangi === qiymat) return;
        qiymat = yangi;
        chiz();
        ildiz.dispatchEvent(new CustomEvent("ozgardi", { bubbles: true, detail: qiymat }));
      },
    };
    kam.onclick = () => komponent.qiymat--;
    kop.onclick = () => komponent.qiymat++;
    chiz();
    return komponent;
  }

  document.addEventListener("ozgardi", e => { holat.textContent = `${e.target.id}: ${e.detail}`; });
  hisoblagich(bir, { boshi: 2, eng: 3 });
  hisoblagich(ikki);
</script>
--- hints
- Holat bitta joyda (qiymat o'zgaruvchisi) tursin, ekran undan chizilsin: chiz() funksiyasi.
- set qiymat ichida siqish, solishtirish, chizish va hodisa. Tugmalar ham shu setter orqali ishlasin.
- Ichki elementlarni document dan emas, ildiz dan qidiring, shunda komponentlar aralashmaydi.
