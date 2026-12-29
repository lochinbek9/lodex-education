`File` — nomi va o'zgartirilgan vaqti bor `Blob`. Odatda foydalanuvchidan keladi: `<input type="file">`, sudrab tashlash yoki nusxa qo'yish. Sahifa kompyuterdagi fayllarga **o'zi** kira olmaydi, faqat foydalanuvchi tanlaganini ko'radi.

## Tanlangan fayl

```html run height=90
<input type="file" id="tanla">
<p id="malumot"></p>
<script>
  tanla.onchange = () => {
    const f = tanla.files[0];
    if (!f) return;
    malumot.textContent = `${f.name}: ${f.size} bayt, turi ${f.type || "noma'lum"}`;
    console.log(malumot.textContent); // eslatma.txt: 5 bayt, turi text/plain
  };
</script>
```
<!-- sinov: const d = new DataTransfer(); d.items.add(new File(["Salom"], "eslatma.txt", { type: "text/plain" })); tanla.files = d.files; tanla.dispatchEvent(new Event("change")); -->

- `input.files` — massivga o'xshash `FileList`, bittasi tanlansa ham. Ko'pini tanlash uchun `multiple`.
- `f.name`, `f.size`, `f.type`, `f.lastModified`. To'liq yo'l **berilmaydi**.
- `accept="image/*"` faqat tanlash oynasini filtrlaydi, tekshiruv emas.
- `type` kengaytmaga qarab qo'yiladi, ishonch uchun fayl boshidagi baytlarni (imzoni) o'qing.

Bir faylni qayta tanlasa `change` ishlamaydi. Kerak bo'lsa, o'qigach `tanla.value = ""` qiling.

## O'qish

`File` Blob bo'lgani uchun `await f.text()`, `await f.arrayBuffer()`, `f.stream()` ishlaydi. Yangi kodda shular yetadi:

```js run
const f = new File(["salom\ndunyo"], "a.txt", { type: "text/plain" });

async function qatorSoni(fayl) {
  const matn = await fayl.text();
  return matn.split("\n").length;
}

qatorSoni(f).then(n => console.log(f.name, n)); // a.txt 2
```

## FileReader

Eski, hodisalarga asoslangan usul. Ikki narsada hali kerak: `data:` manzil olish va **o'qish jarayonini** ko'rsatish:

```html run height=40
<script>
  const f = new File(["Salom"], "a.txt", { type: "text/plain" });
  const r = new FileReader();
  r.onprogress = e => console.log(`${e.loaded} / ${e.total}`); // 5 / 5
  r.onload = () => console.log(r.result); // data:text/plain;base64,U2Fsb20=
  r.onerror = () => console.log(r.error.name);
  r.readAsDataURL(f);
</script>
```

Metodlari: `readAsText(f, kodlash)`, `readAsArrayBuffer`, `readAsDataURL`, to'xtatish — `abort()`. Natija `result` da, xato `error` da. Bitta `FileReader` bir vaqtda bitta faylni o'qiydi.

`readAsText(f, "windows-1251")` eski kodlashdagi fayllar uchun qulay, `f.text()` esa doim UTF-8.

## Sudrab tashlash

```html run height=110
<div id="joy" style="border:2px dashed #94a3b8;padding:20px;border-radius:8px">Faylni shu yerga tashlang</div>
<script>
  joy.ondragover = e => e.preventDefault(); // busiz drop ishlamaydi
  joy.ondrop = e => {
    e.preventDefault(); // busiz brauzer faylni ochib yuboradi
    joy.textContent = [...e.dataTransfer.files].map(f => f.name).join(", ");
  };
</script>
```

## Rasmni ko'rsatish

Yuklamasdan oldin ko'rsatish uchun `img.src = URL.createObjectURL(f)`, `onload` da `revokeObjectURL`.

## Xulosa

- `input.files` — `FileList`, elementi `File` (`Blob` ning davomi).
- O'qish — `f.text()` va `f.arrayBuffer()`, jarayon yoki `data:` kerak bo'lsa `FileReader`.
- Nomi, turi va hajmini tekshiring, server ham tekshirishi shart.

--- task
Rasm tanlash maydonini yozing. Fayl tanlanganda: rasm bo'lmasa (`type` `image/` bilan boshlanmasa) — `#xabar` da `Faqat rasm tanlang`; 1 MB (`1024 * 1024` bayt) dan katta bo'lsa — `Rasm 1 MB dan oshmasin`; ikkalasida ham `#rasm` yashirin (`hidden`) bo'lsin va tanlov tozalansin (`value = ""`). To'g'ri bo'lsa, `#rasm` ga `blob:` manzil qo'yilsin va ko'rinsin, xabar `nom (N KB)` bo'lsin (yaxlitlangan, kamida 1). Avvalgi `blob:` manzil yangi tanlovda bo'shatilsin.
--- page
height=170
--- starter
<input type="file" id="tanla" accept="image/*">
<p id="xabar"></p>
<img id="rasm" hidden style="max-height:80px" alt="Tanlangan rasm">

<script>
  tanla.onchange = () => {

  };
</script>
--- checks
const tanlaFayl = f => { const d = new DataTransfer(); d.items.add(f); tanla.files = d.files; hodisa(tanla, "change"); };
const png = (nom, n) => new File([new Uint8Array(n)], nom, { type: "image/png" });
const asl = URL.revokeObjectURL, boshatildi = [];
URL.revokeObjectURL = u => { boshatildi.push(u); asl.call(URL, u); };
tanlaFayl(png("a.png", 3000));
teng([xabar.textContent, rasm.hidden, rasm.src.startsWith("blob:")], ["a.png (3 KB)", false, true], "Rasm tanlanganda [xabar, hidden, blob: manzil]");
const birinchi = rasm.src;
tanlaFayl(png("b.png", 10));
teng(xabar.textContent, "b.png (1 KB)", "Kichik rasm xabari");
tekshir(boshatildi.includes(birinchi), "Avvalgi blob: manzil revokeObjectURL bilan bo'shatilmadi");
tanlaFayl(new File(["x"], "c.txt", { type: "text/plain" }));
teng([xabar.textContent, rasm.hidden, tanla.value], ["Faqat rasm tanlang", true, ""], "Matn fayli tanlanganda [xabar, hidden, value]");
tanlaFayl(png("d.png", 1024 * 1024 + 1));
teng([xabar.textContent, rasm.hidden, tanla.value], ["Rasm 1 MB dan oshmasin", true, ""], "Katta rasm [xabar, hidden, value]");
tanlaFayl(png("e.png", 1024 * 1024));
teng([xabar.textContent, rasm.hidden], ["e.png (1024 KB)", false], "Aniq 1 MB rasm");
URL.revokeObjectURL = asl;
--- solution
<input type="file" id="tanla" accept="image/*">
<p id="xabar"></p>
<img id="rasm" hidden style="max-height:80px" alt="Tanlangan rasm">

<script>
  let manzil = null;

  function xato(f) {
    if (!f.type.startsWith("image/")) return "Faqat rasm tanlang";
    if (f.size > 1024 * 1024) return "Rasm 1 MB dan oshmasin";
    return null;
  }

  tanla.onchange = () => {
    const f = tanla.files[0];
    if (!f) return;
    if (manzil) URL.revokeObjectURL(manzil);
    manzil = null;

    const sabab = xato(f);
    rasm.hidden = Boolean(sabab);
    if (sabab) {
      xabar.textContent = sabab;
      tanla.value = "";
      return;
    }
    manzil = URL.createObjectURL(f);
    rasm.src = manzil;
    xabar.textContent = `${f.name} (${Math.max(1, Math.round(f.size / 1024))} KB)`;
  };
</script>
--- hints
- Joriy manzilni tashqi o'zgaruvchida saqlab, yangi tanlovda URL.revokeObjectURL(manzil) ni chaqiring.
- Hajm: Math.max(1, Math.round(f.size / 1024)).
- tanla.value = "" tanlovni tozalaydi. f ni undan oldin o'zgaruvchiga olib qo'ying.
