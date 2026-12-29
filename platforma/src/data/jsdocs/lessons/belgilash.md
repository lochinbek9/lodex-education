Foydalanuvchi matnni belgilaganda brauzer uni **Selection** obyektida saqlaydi. Belgilangan joyni o'qish, o'zgartirish yoki kod bilan belgilash mumkin: iqtibos olish, matn muharriri, «Nusxalash» tugmasi shunga quriladi.

## Range — oraliq

`Range` — ikki chegara nuqta. Har nuqta (tugun, siljish) juftligi:

- tugun **matn** bo'lsa, siljish — belgi raqami;
- **element** bo'lsa, siljish — bola raqami.

```html run height=60
<p id="p">Salom, <b>qadrli</b> do'st</p>
<script>
  const p = document.getElementById("p");
  const r = new Range();
  r.setStart(p.firstChild, 2);             // "Salom, " da 2 ta belgidan keyin
  r.setEnd(p.querySelector("b").firstChild, 4); // "qadrli" da 4 ta belgidan keyin
  console.log(r.toString()); // lom, qadr
  r.selectNodeContents(p);
  console.log(r.toString().length); // 19
</script>
```

Foydali metodlari: `selectNode(tugun)`, `selectNodeContents(tugun)`, `cloneContents()`, `deleteContents()`, `insertNode(tugun)`, `surroundContents(tugun)`, `getBoundingClientRect()`.

`surroundContents` oraliq elementni **yarmidan** kesib o'tsa, xato beradi (`<b>` ning yarmi belgilangan holat).

## Selection

`Range` ekranda ko'rinmaydi. Belgilangan joy — `document.getSelection()`:

```html run height=90
<p id="p">Bu gapni kod belgilaydi</p>
<button id="b">Belgilash</button>
<script>
  document.getElementById("b").onclick = () => {
    const s = document.getSelection();
    s.selectAllChildren(document.getElementById("p"));
    console.log(s.toString(), s.rangeCount, s.isCollapsed); // Bu gapni kod belgilaydi 1 false
  };
</script>
```
<!-- sinov: document.getElementById("b").click(); -->

- `anchorNode` — belgilash boshlangan, `focusNode` — tugagan joy. Orqaga qarab belgilansa, `anchor` hujjatda **keyin** turadi. `Range` da esa boshi doim oldin.
- `isCollapsed` — hech narsa belgilanmagan, faqat kursor.
- `getRangeAt(0)` — oraliq, `removeAllRanges()` — bekor qilish, `addRange(r)` — qo'yish.

O'zgarishni `document` dagi `selectionchange` bildiradi.

## Belgilangan joy yonida tugma

`Range` da ham koordinata bor, shu bilan matn ustida menyu chiqarish mumkin:

```js
document.addEventListener("selectionchange", () => {
  const s = document.getSelection();
  menyu.hidden = s.isCollapsed;
  if (s.isCollapsed) return;
  const r = s.getRangeAt(0).getBoundingClientRect();
  menyu.style.left = `${r.left}px`;
  menyu.style.top = `${r.top - menyu.offsetHeight - 6}px`;
});
```

## input va textarea

Ular ichidagi matn DOM tugunlari emas, shuning uchun o'z xossalari bor:

```html run height=80
<textarea id="t" rows="2">Bugun havo yaxshi</textarea>
<script>
  const t = document.getElementById("t");
  t.setSelectionRange(6, 10);
  console.log(t.value.slice(t.selectionStart, t.selectionEnd)); // havo
  t.setRangeText("**havo**", t.selectionStart, t.selectionEnd, "select");
  console.log(t.value); // Bugun **havo** yaxshi
</script>
```

`selectionStart === selectionEnd` bo'lsa, bu — kursor. `setRangeText` ning to'rtinchi argumenti qo'yilgandan keyin belgilash qayerda qolishini aytadi: `"select"`, `"start"`, `"end"`, `"preserve"`.

Fokus boshqa tugmaga o'tganda ham maydon o'z `selectionStart` ini eslab qoladi, asboblar paneli shuning uchun ishlaydi.

## Belgilashni o'chirish

`user-select: none` tugma va sudraladigan elementlar uchun. Matnga qo'ymang: odamlar nusxalashdan tashqari o'qiyotganda, tarjimon ishlatganda ham belgilaydi.

## Xulosa

- `Range` — oraliq, `Selection` — foydalanuvchi belgilagani.
- Maydonlarda `selectionStart`, `selectionEnd`, `setRangeText`.
- `selectionchange` — belgilash o'zgarganda.

--- task
`textarea` uchun matn bezash funksiyasini yozing. `ora(maydon, belgi)` belgilangan matnni belgi bilan o'rasin: `ora(m, "**")` → `**matn**`, keyin **o'sha matnning o'zi** belgilangan qolsin. Belgilangan joy allaqachon o'ralgan bo'lsa, belgilar olib tashlansin. Hech narsa belgilanmagan bo'lsa, ikki belgi qo'yilib, kursor ularning **orasida** tursin. Belgilangan joyning chetidagi bo'shliqlar o'ralmasin. Har safar `input` hodisasi (ko'tariladigan) yuborilsin.
--- page
height=150
--- starter
<button id="qalin"><b>B</b></button> <button id="ogma"><i>I</i></button><br>
<textarea id="m" rows="3" cols="30">Bugun havo yaxshi</textarea>

<script>
  const m = document.getElementById("m");

  function ora(maydon, belgi) {

  }

  document.getElementById("qalin").onclick = () => { ora(m, "**"); m.focus(); };
  document.getElementById("ogma").onclick = () => { ora(m, "_"); m.focus(); };
</script>
--- checks
const t = document.getElementById("m");
let hodisalar = 0; document.addEventListener("input", () => hodisalar++);
const sina = (matn, a, b, belgi) => { t.value = matn; t.setSelectionRange(a, b); ora(t, belgi); return [t.value, t.selectionStart, t.selectionEnd]; };
teng(sina("Bugun havo yaxshi", 6, 10, "**"), ["Bugun **havo** yaxshi", 8, 12], "O'rash: [matn, boshi, oxiri]");
teng(hodisalar, 1, "input hodisalari soni");
ora(t, "**");
teng([t.value, t.selectionStart, t.selectionEnd], ["Bugun havo yaxshi", 6, 10], "Ikkinchi marta: olib tashlash");
teng(sina("ab", 1, 1, "**"), ["a****b", 3, 3], "Belgilanmaganda");
teng(sina("Bugun havo yaxshi", 5, 11, "_"), ["Bugun _havo_ yaxshi", 7, 11], "Chetidagi bo'shliqlar bilan belgilanganda");
teng(sina("havo", 0, 4, "_"), ["_havo_", 1, 5], "Butun matn");
teng(sina("a*b", 2, 3, "*"), ["a**b*", 3, 4], "Faqat bir tomonida belgi bor");
--- solution
<button id="qalin"><b>B</b></button> <button id="ogma"><i>I</i></button><br>
<textarea id="m" rows="3" cols="30">Bugun havo yaxshi</textarea>

<script>
  const m = document.getElementById("m");

  function ora(maydon, belgi) {
    const n = belgi.length;
    let { selectionStart: a, selectionEnd: b, value } = maydon;

    const tanlangan = value.slice(a, b);
    if (tanlangan.trim()) {
      a += tanlangan.length - tanlangan.trimStart().length;
      b -= tanlangan.length - tanlangan.trimEnd().length;
    }

    const matn = value.slice(a, b);
    const oralgan = matn && value.slice(Math.max(0, a - n), a) === belgi && value.slice(b, b + n) === belgi;

    if (oralgan) {
      maydon.setRangeText(matn, a - n, b + n);
      maydon.setSelectionRange(a - n, b - n);
    } else {
      maydon.setRangeText(belgi + matn + belgi, a, b);
      maydon.setSelectionRange(a + n, b + n);
    }
    maydon.dispatchEvent(new Event("input", { bubbles: true }));
  }

  document.getElementById("qalin").onclick = () => { ora(m, "**"); m.focus(); };
  document.getElementById("ogma").onclick = () => { ora(m, "_"); m.focus(); };
</script>
--- hints
- selectionStart va selectionEnd dan boshlang, chetdagi bo'shliqlar soniga ularni suring.
- O'ralganmi: belgilangan joydan oldingi va keyingi n ta belgi `belgi` ga tengmi?
- setRangeText matnni almashtiradi, keyin setSelectionRange bilan belgilashni qo'ying: o'raganda ikkala chegara n ga suriladi.
