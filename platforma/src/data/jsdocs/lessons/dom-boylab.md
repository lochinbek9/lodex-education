Bitta tugun qo'lingizda bo'lsa, undan otasiga, bolalariga va qo'shnilariga o'tish mumkin.

## Eng yuqoridagilar

| Teg | Xossa |
| --- | --- |
| `<html>` | `document.documentElement` |
| `<head>` | `document.head` |
| `<body>` | `document.body` |

Skript `<head>` da tursa, u ishlagan paytda `body` hali o'qilmagan va `document.body` — `null`. Bu «nega `null`?» degan savolning eng ko'p uchraydigan sababi.

DOM'da `null` — «bunday tugun yo'q» degani.

## Hamma tugunlar bo'ylab

- `childNodes`, `firstChild`, `lastChild` — bolalar;
- `parentNode` — ota;
- `previousSibling`, `nextSibling` — qo'shnilar.

Ular matn va izohlarni ham qaytaradi, shuning uchun amalda kam ishlatiladi.

## Faqat elementlar bo'ylab

| Hamma tugun | Faqat element |
| --- | --- |
| `childNodes` | `children` |
| `firstChild`, `lastChild` | `firstElementChild`, `lastElementChild` |
| `previousSibling`, `nextSibling` | `previousElementSibling`, `nextElementSibling` |
| `parentNode` | `parentElement` |

```html run height=100
<ul id="r">
  <li>Non</li>
  <li id="sut">Sut</li>
  <li>Olma</li>
</ul>
<script>
  const sut = document.getElementById("sut");
  console.log(sut.previousElementSibling.textContent); // Non
  console.log(sut.nextElementSibling.textContent); // Olma
  console.log(sut.parentElement.id, sut.parentElement.children.length); // r 3
  console.log(sut.nextSibling.nodeName); // #text
  console.log(sut.parentElement.firstElementChild.previousElementSibling); // null
</script>
```

`parentNode` va `parentElement` farqi faqat tepada bilinadi: `<html>` ning otasi `document`, u esa element emas:

```html run height=0
<script>
  const html = document.documentElement;
  console.log(html.parentNode === document, html.parentElement); // true null
</script>
```

## To'plamlar massiv emas

`children` va `childNodes` — massivga o'xshash **to'plam**:

- `for..of` bilan aylansa bo'ladi, `for..in` bilan aylanmang (ortiqcha xossalar chiqadi);
- `map`, `filter` yo'q, avval `Array.from(...)` yoki `[...]`;
- faqat o'qish uchun: `children[0] = ...` ishlamaydi;
- **jonli**: DOM o'zgarsa, to'plam ham o'zgaradi.

Jonlilik siklda xato keltiradi:

```html run height=60
<div id="d"><i>1</i><i>2</i><i>3</i><i>4</i></div>
<script>
  const d = document.getElementById("d");
  for (const x of d.children) x.remove();
  console.log(d.children.length); // 2
  for (const x of [...d.children]) x.remove();
  console.log(d.children.length); // 0
</script>
```

Birinchi sikl har ikkinchi elementni o'tkazib yuboradi: element o'chgach, qolganlari oldinga suriladi. Nusxa (`[...]`) olinsa, muammo yo'q.

## Jadvallar

`<table>` uchun qulay qo'shimchalar bor:

- `table.rows`, `table.tBodies`, `table.caption`, `table.tHead`;
- `tr.cells` — qatordagi `<td>` va `<th>` lar;
- `tr.rowIndex`, `tr.sectionRowIndex`, `td.cellIndex`.

```html run height=100
<table id="t" border="1">
  <tr><td>bir</td><td>ikki</td></tr>
  <tr><td>uch</td><td>to'rt</td></tr>
</table>
<script>
  const t = document.getElementById("t");
  const katak = t.rows[1].cells[0];
  katak.style.background = "#fde68a";
  console.log(katak.textContent, katak.parentElement.rowIndex, katak.cellIndex); // uch 1 0
</script>
```

Formalarda ham shunday qulayliklar bor, ular alohida bo'limda.

## Xulosa

- Kundalik ishda `children`, `parentElement`, `nextElementSibling` oilasi.
- To'plamlar jonli: o'zgartirib aylansangiz, avval nusxa oling.
- Jadvalda `rows` va `cells`.

--- task
`diagonal(jadval)` funksiyasini yozing: jadvalning **bosh diagonalidagi** kataklarga (1-qator 1-ustun, 2-qator 2-ustun...) `rgb(254, 202, 202)` fonini bersin va shu kataklar matnini massiv qilib qaytarsin. Qatorda bunday katak bo'lmasa, o'tkazib yuborilsin. Uni `#t` jadvali uchun chaqiring.
--- page
height=170
--- starter
<table id="t" border="1" cellpadding="8">
  <tr><td>1:1</td><td>2:1</td><td>3:1</td></tr>
  <tr><td>1:2</td><td>2:2</td><td>3:2</td></tr>
  <tr><td>1:3</td><td>2:3</td><td>3:3</td></tr>
</table>

<script>
  function diagonal(jadval) {

  }

  diagonal(document.getElementById("t"));
</script>
--- checks
const t = document.getElementById("t");
const boyalgan = j => [...j.rows].map(r => [...r.cells].map(c => +(getComputedStyle(c).backgroundColor === "rgb(254, 202, 202)")).join("")).join(" ");
teng(boyalgan(t), "100 010 001", "#t dagi bo'yalgan kataklar (1 — bo'yalgan)");
const q = document.createElement("table");
q.innerHTML = "<thead><tr><th>a</th><th>b</th></tr></thead><tbody><tr><td>c</td></tr><tr><td>d</td><td>e</td><td>f</td></tr></tbody>";
document.body.append(q);
const r = diagonal(q);
const rang = boyalgan(q);
q.remove();
teng(r, ["a", "f"], "Qaytgan matnlar (thead bor, qatorlar har xil uzunlikda)");
teng(rang, "10 0 001", "Shu jadvaldagi bo'yalgan kataklar");
--- solution
<table id="t" border="1" cellpadding="8">
  <tr><td>1:1</td><td>2:1</td><td>3:1</td></tr>
  <tr><td>1:2</td><td>2:2</td><td>3:2</td></tr>
  <tr><td>1:3</td><td>2:3</td><td>3:3</td></tr>
</table>

<script>
  function diagonal(jadval) {
    const matnlar = [];
    for (const qator of jadval.rows) {
      const katak = qator.cells[qator.rowIndex];
      if (!katak) continue;
      katak.style.backgroundColor = "rgb(254, 202, 202)";
      matnlar.push(katak.textContent);
    }
    return matnlar;
  }

  diagonal(document.getElementById("t"));
</script>
--- hints
- jadval.rows — hamma qatorlar (thead dagisi ham), qator.cells — uning kataklari.
- Qatorning tartib raqami rowIndex da, shu raqamli katak diagonalda turadi.
