Brauzer HTML matnini o'qib, undan **obyektlar daraxti** quradi. Har teg — obyekt, ichidagi teglar — uning bolalari, matn ham alohida obyekt. JavaScript HTML matni bilan emas, shu daraxt bilan ishlaydi.

## Daraxt ko'rinishi

```html
<!DOCTYPE html>
<html>
<head>
  <title>Kiyiklar</title>
</head>
<body>
  Kiyik haqida.
</body>
</html>
```

Undan shunday daraxt chiqadi:

```
document
└─ html
   ├─ head
   │  ├─ #text  "\n  "
   │  ├─ title
   │  │  └─ #text  "Kiyiklar"
   │  └─ #text  "\n"
   ├─ #text  "\n"
   └─ body
      └─ #text  "\n  Kiyik haqida.\n\n\n"
```

Daraxtdagi har nuqta **tugun** (node) deyiladi. Teglar — element tugunlar, matnlar — matn tugunlari.

## Bo'shliqlar ham tugun

Teglar orasidagi bo'shliq va yangi qator ham matn, ular uchun ham tugun yaratiladi:

```html run height=70
<ul id="r">
  <li>Non</li>
  <li>Sut</li>
</ul>
<script>
  const r = document.getElementById("r");
  console.log(r.childNodes.length); // 5
  console.log(r.children.length); // 2
  console.log([...r.childNodes].map(x => x.nodeName).join(" ")); // #text LI #text LI #text
</script>
```

Ikki istisno: `<head>` dan oldingi bo'shliqlar tashlanadi, `</body>` dan keyingi hamma narsa `body` oxiriga ko'chiriladi.

## Brauzer HTML'ni tuzatadi

Noto'g'ri yozilgan HTML xato bermaydi, brauzer uni o'zi to'ldiradi:

```html run height=90
<table id="t"><tr><td>1</td></tr></table>
<p>Birinchi
<p>Ikkinchi
<script>
  console.log(document.getElementById("t").innerHTML); // <tbody><tr><td>1</td></tr></tbody>
  console.log(document.querySelectorAll("p").length); // 2
  console.log(document.querySelector("p p")); // null
</script>
```

`<tbody>` hech qayerda yozilmagan, lekin DOM'da **bor**. Jadval bilan ishlaganda shuni eslang: `table > tr` selektori hech narsa topmaydi. Yopilmagan `<p>` lar esa yonma-yon turadi, ichma-ich emas.

Bitta `Salom` so'zidan iborat faylda ham `html`, `head` va `body` bo'ladi.

## Tugun turlari

Standartda 12 tur bor, amalda to'rttasi bilan ishlaymiz:

| Tur | `nodeType` | Nima |
| --- | --- | --- |
| Hujjat | 9 | `document`, kirish eshigi |
| Element | 1 | Teglar |
| Matn | 3 | Faqat matn, bolasi bo'lmaydi |
| Izoh | 8 | `<!-- ... -->` |

```html run height=50
<div id="d">Matn<!-- izoh --><b>qalin</b></div>
<script>
  for (const x of document.getElementById("d").childNodes) {
    console.log(x.nodeType, x.nodeName); // 8 #comment
  }
</script>
```

Izoh ekranda ko'rinmasa ham daraxtda turadi: HTML'da nima bo'lsa, DOM'da ham bor.

## Dasturchi vositalari

`F12` (Mac'da `Cmd+Option+I`) oynasidagi **Elements** varag'i jonli DOM'ni ko'rsatadi. «Sahifa manbasi» esa server yuborgan dastlabki matn, skript qilgan o'zgarishlar unda ko'rinmaydi.

Uch qulaylik:

- elementni o'ng tugma bilan bosib «Inspect» — uni daraxtda topadi;
- konsolda `$0` — Elements'da tanlangan element;
- `inspect(element)` — konsoldan elementga qaytish.

## Xulosa

- HTML → DOM daraxti: elementlar, matnlar, izohlar.
- Bo'shliqlar ham matn tuguni, `childNodes` ularni ko'rsatadi, `children` esa faqat elementlarni.
- Brauzer yetishmaganini qo'shadi, ayniqsa `<tbody>`.

--- task
`daraxt(tugun)` funksiyasini yozing: u tugun va uning butun ichini satrlar massivi qilib qaytarsin. Har satr — chuqurlikka qarab **ikki bo'shliqdan** surilgan nom: elementda kichik harfli teg nomi, matnda qo'shtirnoq ichida chetlari tozalangan matn, izohda `<!>`. Faqat bo'shliqdan iborat matn tugunlari tushib qolsin. Natijani sahifadagi `<pre>` ga chiqaring.
--- page
height=150
--- starter
<div id="manba">Salom, <b>dunyo</b>!<!-- izoh --></div>
<pre id="natija"></pre>

<script>
  function daraxt(tugun, chuqurlik = 0) {
    return [];
  }

  document.getElementById("natija").textContent =
    daraxt(document.getElementById("manba")).join("\n");
</script>
--- checks
teng(document.getElementById("natija").textContent, 'div\n  "Salom,"\n  b\n    "dunyo"\n  "!"\n  <!>', "#natija matni");
const q = document.createElement("div");
q.innerHTML = "\n <ul>\n<li>Bir</li>\n<li></li></ul> ";
teng(daraxt(q), ["div", "  ul", "    li", '      "Bir"', "    li"], "Ichma-ich ro'yxat");
teng(daraxt(document.createTextNode("  x ")), ['"x"'], "Matn tugunining o'zi");
--- solution
<div id="manba">Salom, <b>dunyo</b>!<!-- izoh --></div>
<pre id="natija"></pre>

<script>
  function daraxt(tugun, chuqurlik = 0) {
    const chet = "  ".repeat(chuqurlik);

    if (tugun.nodeType === Node.TEXT_NODE) {
      const matn = tugun.data.trim();
      return matn ? [`${chet}"${matn}"`] : [];
    }
    if (tugun.nodeType === Node.COMMENT_NODE) return [`${chet}<!>`];

    const satrlar = [chet + tugun.nodeName.toLowerCase()];
    for (const bola of tugun.childNodes) {
      satrlar.push(...daraxt(bola, chuqurlik + 1));
    }
    return satrlar;
  }

  document.getElementById("natija").textContent =
    daraxt(document.getElementById("manba")).join("\n");
</script>
--- hints
- Tugun turini nodeType bilan ajrating: 1 — element, 3 — matn, 8 — izoh.
- Matn tugunining mazmuni data xossasida. trim() dan keyin bo'sh bo'lsa, [] qaytaring.
- childNodes ni aylanib, har bola uchun funksiyani chuqurlik + 1 bilan chaqiring.
