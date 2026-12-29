Forma va uning maydonlarida oddiy elementlarda yo'q qulay xossalar bor. Ularni bilsangiz, har maydonni `getElementById` bilan qidirish kerak bo'lmaydi.

## Forma va elements

`document.forms` — sahifadagi formalar, `forma.elements` — formaning maydonlari, `name` bo'yicha:

```html run height=80
<form name="kirish">
  <input name="login" value="aziza">
  <input name="rol" type="radio" value="oquvchi" checked> O'quvchi
  <input name="rol" type="radio" value="ustoz"> Ustoz
</form>
<script>
  const f = document.forms.kirish;
  console.log(f.elements.login.value); // aziza
  console.log(f.elements.rol.length, f.elements.rol.value); // 2 oquvchi
  console.log(f.elements.login.form === f); // true
</script>
```

- Bir xil `name` li bir necha maydon bo'lsa, **to'plam** qaytadi. Radio guruhida uning `value` si — tanlangan qiymat.
- `forma.login` qisqa yozuvi ham ishlaydi, lekin maydon nomi `submit` yoki `action` bo'lsa, formaning o'z xossasini yopib qo'yadi. `elements` ishonchli.
- Har maydonda teskari havola bor: `maydon.form`.

`elements` ga forma ichidagi hamma maydon, hatto ichki `div` dagisi ham kiradi. `<fieldset>` ham o'z `elements` iga ega va `disabled` qilinsa, ichidagi hammasi o'chadi.

## Qiymatlar

| Maydon | Xossa |
| --- | --- |
| `input`, `textarea` | `value` — doim satr |
| `checkbox`, `radio` | `checked` — bor yoki yo'q |
| `input type="number"` | `valueAsNumber` — son, bo'sh bo'lsa `NaN` |
| `input type="date"` | `valueAsDate`, `value` — `"2026-12-29"` |
| `select` | `value`, `selectedIndex`, `selectedOptions` |
| `input type="file"` | `files` |

`textarea` da ham `innerHTML` emas, `value`: `innerHTML` faqat boshlang'ich matnni saqlaydi.

## select

```html run height=110
<select id="s">
  <option value="uz">O'zbekcha</option>
  <option value="ru">Ruscha</option>
</select>
<select id="k" multiple size="3"><option selected>HTML</option><option>CSS</option><option selected>JS</option></select>
<script>
  const s = document.getElementById("s"), k = document.getElementById("k");
  s.append(new Option("Inglizcha", "en"));
  s.value = "en";
  console.log(s.selectedIndex, s.selectedOptions[0].text); // 2 Inglizcha
  console.log([...k.selectedOptions].map(o => o.value).join(" ")); // HTML JS
</script>
```

- `new Option(matn, qiymat, defaultSelected, selected)` — yangi band.
- `multiple` ro'yxatda `value` faqat **birinchi** tanlanganini beradi, hammasi — `selectedOptions`.
- `value` ga yo'q qiymat yozilsa, hech narsa tanlanmaydi (`selectedIndex` −1).

## FormData

Butun formani yig'ishning eng qisqa yo'li:

```html run height=80
<form id="f">
  <input name="ism" value="Bobur">
  <label><input type="checkbox" name="til" value="js" checked>JS</label>
  <label><input type="checkbox" name="til" value="py" checked>Python</label>
  <label><input type="checkbox" name="xabar">Xabar olish</label>
</form>
<script>
  const d = new FormData(document.getElementById("f"));
  console.log(d.get("ism"), d.getAll("til").join("+")); // Bobur js+py
  console.log(d.has("xabar")); // false
  console.log(JSON.stringify(Object.fromEntries(d))); // {"ism":"Bobur","til":"py"}
</script>
```

Uch qoidani eslang:

1. `name` i yo'q yoki `disabled` maydon **kirmaydi**.
2. Belgilanmagan `checkbox` umuman yo'q (`false` emas).
3. `Object.fromEntries` takroriy nomning **oxirgisini** qoldiradi, ko'p tanlov uchun `getAll` kerak.

## Xulosa

- `document.forms.nom.elements.maydon`.
- `value` satr, `checkbox` da `checked`, ko'p tanlovda `selectedOptions`.
- Hammasini birdan — `new FormData(forma)`.

--- task
`oqi(forma)` funksiyasini yozing: formadan `{ ism, yosh, tillar, tarif, xabar }` obyektini qaytarsin. `ism` — chetidagi bo'shliqlarsiz satr, `yosh` — **son** yoki bo'sh bo'lsa `null`, `tillar` — belgilangan `checkbox` lar qiymatlari massivi, `tarif` — `select` qiymati, `xabar` — `true`/`false`. Yana `toldir(forma, malumot)` shunday obyektni formaga qaytarib yozsin. Tarif ro'yxatda bo'lmasa, birinchi band tanlansin.
--- page
height=210
--- starter
<form name="anketa">
  <p><input name="ism" value="  Aziza " placeholder="Ism"> <input name="yosh" type="number" value="24" placeholder="Yosh"></p>
  <p>
    <label><input type="checkbox" name="tillar" value="js" checked>JS</label>
    <label><input type="checkbox" name="tillar" value="py">Python</label>
    <label><input type="checkbox" name="tillar" value="go" checked>Go</label>
  </p>
  <p><select name="tarif"><option value="bepul">Bepul</option><option value="pro" selected>Pro</option></select>
  <label><input type="checkbox" name="xabar">Xabar olish</label></p>
</form>

<script>
  function oqi(forma) {

  }

  function toldir(forma, malumot) {

  }

  console.log(oqi(document.forms.anketa));
</script>
--- checks
const f = document.forms.anketa;
teng(oqi(f), { ism: "Aziza", yosh: 24, tillar: ["js", "go"], tarif: "pro", xabar: false }, "oqi(forma)");
toldir(f, { ism: "Bobur", yosh: null, tillar: ["py"], tarif: "bepul", xabar: true });
teng([...f.elements.tillar].map(x => x.checked), [false, true, false], "toldir dan keyingi til belgilari");
teng(oqi(f), { ism: "Bobur", yosh: null, tillar: ["py"], tarif: "bepul", xabar: true }, "toldir, keyin oqi");
toldir(f, { ism: "", yosh: 0, tillar: [], tarif: "yo'q", xabar: false });
teng(oqi(f), { ism: "", yosh: 0, tillar: [], tarif: "bepul", xabar: false }, "yosh: 0, noma'lum tarif");
--- solution
<form name="anketa">
  <p><input name="ism" value="  Aziza " placeholder="Ism"> <input name="yosh" type="number" value="24" placeholder="Yosh"></p>
  <p>
    <label><input type="checkbox" name="tillar" value="js" checked>JS</label>
    <label><input type="checkbox" name="tillar" value="py">Python</label>
    <label><input type="checkbox" name="tillar" value="go" checked>Go</label>
  </p>
  <p><select name="tarif"><option value="bepul">Bepul</option><option value="pro" selected>Pro</option></select>
  <label><input type="checkbox" name="xabar">Xabar olish</label></p>
</form>

<script>
  function oqi(forma) {
    const { ism, yosh, tarif, xabar } = forma.elements;
    return {
      ism: ism.value.trim(),
      yosh: yosh.value === "" ? null : yosh.valueAsNumber,
      tillar: new FormData(forma).getAll("tillar"),
      tarif: tarif.value,
      xabar: xabar.checked,
    };
  }

  function toldir(forma, malumot) {
    const { ism, yosh, tillar, tarif, xabar } = forma.elements;
    ism.value = malumot.ism;
    yosh.value = malumot.yosh ?? "";
    for (const belgi of tillar) belgi.checked = malumot.tillar.includes(belgi.value);
    tarif.value = malumot.tarif;
    if (tarif.selectedIndex === -1) tarif.selectedIndex = 0;
    xabar.checked = malumot.xabar;
  }

  console.log(oqi(document.forms.anketa));
</script>
--- hints
- FormData da getAll("tillar") faqat belgilanganlarni beradi.
- Bo'sh maydonni Number ga aylantirsangiz 0 chiqadi: avval value === "" ni tekshiring.
- toldir da yosh uchun ?? ishlating: 0 qiymati || bilan yo'qolib qoladi.
