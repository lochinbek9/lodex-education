Maslahat oynasini tugma ustida ko'rsatish yoki elementni sichqoncha ortidan yurgizish uchun koordinatalar bilan ishlash kerak. Ikki hisob tizimi bor:

| Tizim | Boshi | Aylantirilganda |
| --- | --- | --- |
| **Oynaga** nisbatan (`clientX/clientY`) | Ko'rinadigan maydonning chap yuqori burchagi | O'zgaradi |
| **Hujjatga** nisbatan (`pageX/pageY`) | Hujjatning chap yuqori burchagi | O'zgarmaydi |

`position: fixed` birinchisiga, hujjat boshiga bog'langan `position: absolute` ikkinchisiga o'xshaydi. O'tkazish oddiy: `pageY = clientY + scrollY`.

## getBoundingClientRect

Element egallagan to'g'ri to'rtburchakni **oynaga** nisbatan beradi:

```html run height=130
<div id="q" style="position: absolute; left: 30px; top: 20px; width: 100px; height: 40px; background: #bfdbfe"></div>
<script>
  const r = document.getElementById("q").getBoundingClientRect();
  console.log(r.left, r.top, r.width, r.height); // 30 20 100 40
  console.log(r.right, r.bottom); // 130 60
</script>
```

- `right` va `bottom` ham chap va yuqori chetdan hisoblanadi, CSS'dagi `right`, `bottom` dan farqi shu.
- Qiymatlar kasr bo'lishi mumkin, yaxlitlash shart emas.
- Yuqoriga surilib ketgan elementda `top` manfiy.
- `transform` hisobga olinadi, `offsetWidth` da esa yo'q.

## Nuqtadagi element

`document.elementFromPoint(x, y)` shu nuqtada eng ustda turgan elementni beradi, nuqta ko'rinadigan maydondan tashqarida bo'lsa `null`:

```html run height=90
<div id="q" style="position: absolute; left: 10px; top: 10px; width: 80px; height: 50px; background: #fde68a"></div>
<script>
  console.log(document.elementFromPoint(20, 20).id); // q
  console.log(document.elementFromPoint(-5, 20)); // null
</script>
```

## Yonida ko'rsatish

`position: fixed` bilan maslahat oynasi:

```html run height=170
<button id="b" style="margin: 20px 60px">Saqlash</button>
<script>
  function maslahat(el, matn) {
    const x = document.createElement("div");
    x.textContent = matn;
    x.style.cssText = "position: fixed; padding: 6px 10px; background: #1e293b; color: #fff; border-radius: 6px";
    document.body.append(x);
    const r = el.getBoundingClientRect();
    x.style.left = `${r.left}px`;
    x.style.top = `${r.bottom + 6}px`;
    return x;
  }
  const x = maslahat(document.getElementById("b"), "Ctrl + S");
  const farq = x.getBoundingClientRect().top - document.getElementById("b").getBoundingClientRect().bottom;
  console.log(Math.round(farq)); // 6
</script>
```

Avval sahifaga **qo'shib**, keyin o'lchamini so'raymiz: qo'shilmagan elementning o'lchami 0.

Sahifa aylantirilsa, `fixed` oyna tugmadan ajralib qoladi. U tugma bilan birga surilishi kerak bo'lsa, `absolute` va **hujjat** koordinatasi ishlatiladi:

```js
function hujjatda(el) {
  const r = el.getBoundingClientRect();
  return { top: r.top + window.scrollY, left: r.left + window.scrollX };
}
```

Bu `body` yoki boshqa ota `position: relative` bo'lmaganda to'g'ri. Bo'lsa, o'sha otaga nisbatan hisoblanadi.

## Xulosa

- `getBoundingClientRect` — oynaga nisbatan; hujjatga o'tish uchun `scrollX/scrollY` qo'shiladi.
- `fixed` — oyna koordinatasi, `absolute` — hujjat koordinatasi.
- O'lchashdan oldin element sahifada bo'lsin.

--- task
`joyla(langar, oyna, masofa = 5)` funksiyasini yozing: `oyna` (`position: fixed`, sahifada bor) `langar` elementining **ustida**, `masofa` piksel tirqish bilan, o'rtasi langar o'rtasiga to'g'ri kelib tursin. Ustida joy yetmasa (yuqori chetdan chiqib ketsa), **ostiga** qo'yilsin. Chap va o'ng chetdan chiqib ketmasin. Qo'yilgan tomonni qaytarsin: `"ust"` yoki `"ost"`.
--- page
height=220
--- starter
<style>
  #oyna { position: fixed; width: 120px; height: 30px; background: #1e293b; color: #fff; text-align: center; }
  .l { position: absolute; width: 60px; height: 24px; }
</style>
<button class="l" id="orta" style="left: 200px; top: 100px">O'rta</button>
<button class="l" id="tepa" style="left: 200px; top: 10px">Tepa</button>
<button class="l" id="chap" style="left: 0; top: 100px">Chap</button>
<button class="l" id="ong" style="right: 0; top: 160px">O'ng</button>
<div id="oyna">Maslahat</div>

<script>
  const oyna = document.getElementById("oyna");

  function joyla(langar, oyna, masofa = 5) {

  }

  document.querySelectorAll(".l").forEach(l => { l.onclick = () => joyla(l, oyna); });
  joyla(document.getElementById("orta"), oyna);
</script>
--- checks
const el = id => document.getElementById(id), o = el("oyna");
const R = x => { const r = x.getBoundingClientRect(); return { l: Math.round(r.left), t: Math.round(r.top), r: Math.round(r.right), b: Math.round(r.bottom) }; };
teng(joyla(el("orta"), o), "ust", "O'rtadagi tugma: qaytgan tomon");
teng([R(o).l, R(o).t], [170, 65], "O'rtadagi tugma: oynaning [left, top] joyi");
teng(joyla(el("tepa"), o, 10), "ost", "Tepadagi tugma: qaytgan tomon");
teng([R(o).l, R(o).t], [170, 44], "Tepadagi tugma (masofa 10): [left, top]");
joyla(el("chap"), o);
teng(R(o).l, 0, "Chap chetdagi tugma: left");
joyla(el("ong"), o);
teng(R(o).r, document.documentElement.clientWidth, "O'ng chetdagi tugma: right");
--- solution
<style>
  #oyna { position: fixed; width: 120px; height: 30px; background: #1e293b; color: #fff; text-align: center; }
  .l { position: absolute; width: 60px; height: 24px; }
</style>
<button class="l" id="orta" style="left: 200px; top: 100px">O'rta</button>
<button class="l" id="tepa" style="left: 200px; top: 10px">Tepa</button>
<button class="l" id="chap" style="left: 0; top: 100px">Chap</button>
<button class="l" id="ong" style="right: 0; top: 160px">O'ng</button>
<div id="oyna">Maslahat</div>

<script>
  const oyna = document.getElementById("oyna");

  function joyla(langar, oyna, masofa = 5) {
    const r = langar.getBoundingClientRect();
    const { offsetWidth: eni, offsetHeight: boyi } = oyna;

    const eng = document.documentElement.clientWidth - eni;
    const orta = r.left + r.width / 2 - eni / 2;
    const left = Math.max(0, Math.min(orta, eng));

    const ustida = r.top - masofa - boyi;
    const tomon = ustida >= 0 ? "ust" : "ost";
    const top = tomon === "ust" ? ustida : r.bottom + masofa;

    oyna.style.left = `${left}px`;
    oyna.style.top = `${top}px`;
    return tomon;
  }

  document.querySelectorAll(".l").forEach(l => { l.onclick = () => joyla(l, oyna); });
  joyla(document.getElementById("orta"), oyna);
</script>
--- hints
- Ustida: top = r.top - masofa - oyna.offsetHeight. Manfiy chiqsa, ostiga: r.bottom + masofa.
- O'rtaga: left = r.left + r.width / 2 - oyna.offsetWidth / 2.
- Chetdan chiqmasligi: Math.max(0, Math.min(left, clientWidth - offsetWidth)).
