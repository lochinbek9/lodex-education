Element **fokusda** bo'lsa, klaviaturada yozilgani unga boradi. Foydalanuvchi maydonni bosganda yoki Tab bilan o'tganda fokus tushadi. Maydondan chiqish payti — kiritilganini tekshirish uchun eng qulay lahza.

## focus va blur

`focus` — fokus tushdi, `blur` — ketdi:

```html run height=90
<input id="e" placeholder="Email"> <span id="xato" style="color: crimson"></span>
<script>
  const e = document.getElementById("e"), xato = document.getElementById("xato");
  e.onblur = () => {
    if (!e.value.includes("@")) { xato.textContent = "@ belgisi yo'q"; e.classList.add("xato"); }
    console.log("matn:", xato.textContent); // matn: @ belgisi yo'q
  };
  e.onfocus = () => { xato.textContent = ""; e.classList.remove("xato"); };
</script>
```
<!-- sinov: e.value = "aziza"; hodisa(e, "blur"); -->

Xatoni yozish **jarayonida** emas, maydondan chiqqanda ko'rsating: odam emailining birinchi harfida «noto'g'ri» degan yozuv faqat asabga tegadi. Tuzata boshlaganda esa xatoni darhol oling.

`el.focus()` va `el.blur()` metodlari fokusni kod bilan boshqaradi. Fokusdagi element — `document.activeElement`.

`blur` da `preventDefault` foydasiz: fokus **ketib bo'lgan**. Unda `el.focus()` bilan qaytarib, odamni maydonga «qamab» qo'yish ham yomon: u sahifadan foydalana olmay qoladi.

`alert` ham fokusni olib qo'yadi, shuning uchun `blur` ichida `alert` chaqirish kutilmagan zanjir beradi.

## tabindex

Odatda fokusni `button`, `input`, `select`, `textarea` va `a[href]` oladi. Boshqalariga `tabindex` kerak:

| Qiymat | Natija |
| --- | --- |
| `0` | Tab bilan, sahifadagi tartibida |
| `-1` | Faqat kod bilan (`el.focus()`) yoki bosib |
| `1` va katta | Hammadan oldin. **Ishlatmang**: tartibni buzadi |

```html run height=80
<div id="d" tabindex="0" role="button">Men tugmaga o'xshayman</div>
<script>
  const d = document.getElementById("d");
  d.focus();
  console.log(document.activeElement.id, d.tabIndex); // d 0
</script>
```

Bunday `div` ga Enter va Bo'shliq tugmasini ham o'zingiz ulashingiz kerak. `<button>` da hammasi tayyor.

## focusin va focusout

`focus` va `blur` **ko'tarilmaydi**. Butun formani bitta joydan kuzatish uchun ko'tariladigan juftligi bor:

```html run height=80
<form id="f"><input name="a"> <input name="b"></form>
<script>
  const f = document.getElementById("f");
  f.addEventListener("focus", () => console.log("focus")); // — chiqmaydi
  f.addEventListener("focusin", e => console.log("focusin:", e.target.name)); // focusin: b
</script>
```
<!-- sinov: f.elements.b.focus(); if (!document.hasFocus()) hodisa(f.elements.b, "focusin"); -->

`e.relatedTarget` — fokus qayerdan kelgani yoki qayerga ketayotgani. Guruhdan butunlay chiqqanini shu bilan bilamiz: `if (!guruh.contains(e.relatedTarget))`.

## Fokus ko'rinishi

`outline: none` yozib, fokus chegarasini o'chirmang: klaviatura bilan ishlovchi odam qayerdaligini bilmay qoladi. Sichqoncha bilan bosilganda chegara xalaqit bersa, `:focus-visible` ishlating, u asosan klaviatura bilan kelganda ishlaydi.

Oyna (modal) ochilganda fokus uning ichiga o'tishi, yopilganda ochgan tugmaga qaytishi kerak. `<dialog>` ning `showModal()` metodi buni o'zi bajaradi.

## Xulosa

- `blur` — tekshirish uchun qulay payt, `focus` — xatoni tozalash uchun.
- `focus`/`blur` ko'tarilmaydi, `focusin`/`focusout` ko'tariladi.
- `tabindex="0"` va `-1` yetadi, kattasi kerak emas.

--- task
Joyida tahrirlash. `#ism` bosilganda (yoki fokusda turib `Enter` bosilganda) uning o'rnida `<input id="maydon">` chiqsin: ichida joriy matn va fokus bo'lsin. `Enter` yoki maydondan chiqish — **saqlash**, `Escape` — bekor qilish. Bo'sh matn saqlanmasin, eskisi qolsin. Tugagach, `#ism` qaytsin; `Enter` va `Escape` dan keyin fokus unga qaytsin. `#ism` Tab bilan ham topilsin. `saqlandi` massiviga faqat haqiqatan o'zgargan qiymat **bir marta** qo'shilsin.
--- page
height=130
--- starter
<p>Ism: <b id="ism">Aziza</b></p>
<button>Boshqa tugma</button>

<script>
  const saqlandi = [];
  const ism = document.getElementById("ism");

</script>
--- checks
const m = () => document.getElementById("maydon"), i = document.getElementById("ism");
const tugma = (el, key) => hodisa(el, "keydown", { key, code: key });
const chiq = el => { const oldin = document.activeElement === el && document.hasFocus(); el.blur(); if (!oldin) { hodisa(el, "blur", { bubbles: false }); hodisa(el, "focusout"); } };
teng(i.tabIndex, 0, "#ism.tabIndex");
i.click();
tekshir(m(), "#ism bosilganda <input id=\"maydon\"> chiqsin");
teng([m().value, i.isConnected && !i.hidden, document.activeElement === m()], ["Aziza", false, true], "Ochilganda: [qiymat, #ism ko'rinadimi, fokus maydondami]");
m().value = "Bobur"; tugma(m(), "Enter");
await kut(20);
teng([m(), i.isConnected && !i.hidden, i.textContent, [...saqlandi], document.activeElement === i], [null, true, "Bobur", ["Bobur"], true], "Enter dan keyin: [maydon, #ism ko'rinadimi, matni, saqlandi, fokus #ism dami]");
tugma(i, "Enter");
tekshir(m(), "Fokusdagi #ism da Enter ham tahrirni ochsin");
m().value = "Xato"; tugma(m(), "Escape");
await kut(20);
teng([m(), i.textContent, saqlandi.length], [null, "Bobur", 1], "Escape dan keyin: [maydon, matn, saqlashlar soni]");
i.click(); m().value = "Umid"; chiq(m());
await kut(20);
teng([m(), i.textContent, [...saqlandi]], [null, "Umid", ["Bobur", "Umid"]], "Maydondan chiqilganda");
i.click(); m().value = "   "; tugma(m(), "Enter");
await kut(20);
teng([i.textContent, saqlandi.length], ["Umid", 2], "Bo'sh matn");
i.click(); tugma(m(), "Enter"); await kut(20);
teng(saqlandi.length, 2, "O'zgarmagan qiymat saqlanganlar soni");
--- solution
<p>Ism: <b id="ism" tabindex="0">Aziza</b></p>
<button>Boshqa tugma</button>

<script>
  const saqlandi = [];
  const ism = document.getElementById("ism");

  function tahrirla() {
    const maydon = document.createElement("input");
    maydon.id = "maydon";
    maydon.value = ism.textContent;
    let tugadi = false;

    function tugat(saqlansinmi, fokusQaytsin) {
      if (tugadi) return; // maydon olib tashlanganda blur yana keladi
      tugadi = true;
      const yangi = maydon.value.trim();
      if (saqlansinmi && yangi && yangi !== ism.textContent) {
        ism.textContent = yangi;
        saqlandi.push(yangi);
      }
      maydon.replaceWith(ism);
      if (fokusQaytsin) ism.focus();
    }

    maydon.addEventListener("blur", () => tugat(true, false));
    maydon.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); tugat(true, true); }
      if (e.key === "Escape") tugat(false, true);
    });

    ism.replaceWith(maydon);
    maydon.focus();
    maydon.select();
  }

  ism.addEventListener("click", tahrirla);
  ism.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); tahrirla(); }
  });
</script>
--- hints
- replaceWith bilan #ism o'rniga maydonni, keyin maydon o'rniga #ism ni qo'ying.
- Fokusdagi maydon olib tashlanganda blur ham keladi, shuning uchun saqlash ikki marta ishlaydi. «tugadi» belgisi bilan to'xtating.
- #ism ga tabindex="0" bering, shunda focus() ham, Tab ham ishlaydi.
