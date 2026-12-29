`Blob` — xotiradagi fayl: baytlar va ularning **turi** (MIME). Uni yuklab olishga berish, rasm qilib ko'rsatish, serverga yuborish mumkin. `File` ham `Blob` ning davomi.

## Yaratish

```js run
const b = new Blob(["<b>Salom</b>", " dunyo"], { type: "text/html" });
console.log(b.size, b.type); // 18 text/html
```

Birinchi argument — **massiv**: satrlar, `ArrayBuffer`, typed array va boshqa Blob'lar aralash bo'lishi mumkin.

Blob o'zgarmaydi. Qismini olish uchun `slice(boshi, oxiri, turi)`, u yangi Blob beradi:

```js run
const b = new Blob(["0123456789"]);
const qism = b.slice(2, 5);
qism.text().then(matn => console.log(qism.size, matn)); // 3 234
```

## O'qish

Hammasi asinxron, promise qaytaradi:

- `await b.text()` — UTF-8 matn;
- `await b.arrayBuffer()` — baytlar;
- `b.stream()` — katta fayl uchun oqim, bo'lak-bo'lak o'qiladi.

```js run
const b = new Blob(["Aa"]);
b.arrayBuffer().then(x => console.log(new Uint8Array(x))); // Uint8Array(2) [ 65, 97 ]
```

## Vaqtinchalik havola

`URL.createObjectURL(blob)` Blob'ga `blob:https://...` ko'rinishidagi manzil beradi. Uni `src` yoki `href` ga qo'yish mumkin. Serversiz fayl yuklab olish shunday qilinadi:

```html run height=60
<button id="olish">CSV yuklab olish</button>
<script>
  olish.onclick = () => {
    const blob = new Blob(["\uFEFFism,ball\nAziza,92\nBobur,85"], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "natijalar.csv";
    console.log(a.href.startsWith("blob:")); // true
    a.click();
    URL.revokeObjectURL(a.href);
  };
</script>
```
<!-- sinov: HTMLAnchorElement.prototype.click = () => {}; olish.click(); -->

Darslik oynasida brauzer yuklab olishni to'sishi mumkin, o'z faylingizda sinab ko'ring. `\uFEFF` — Excel kirill va `ʻ` belgilarini to'g'ri o'qishi uchun qo'yiladigan boshlang'ich belgi.

Diqqat: havola bor ekan, Blob **xotiradan o'chmaydi**. Kerak bo'lmaganda `URL.revokeObjectURL(url)` ni chaqiring. Rasmda — `img.onload` dan keyin.

## base64 va data: manzil

Ikkinchi yo'l — baytlarni matnga aylantirish: `data:image/png;base64,iVBOR...`. Hech narsani bo'shatish shart emas, JSON ichida yuborsa bo'ladi, lekin hajmi taxminan **33 % katta** va hammasi satr bo'lib xotirada turadi.

```js run
const baytlar = new TextEncoder().encode("Oʻ");
console.log(btoa(String.fromCharCode(...baytlar))); // T8q7
```

`btoa("Oʻ")` ning o'zi xato beradi: u faqat 0–255 oralig'idagi belgilarni biladi. Shuning uchun avval baytlarga aylantirdik. Brauzerda Blob uchun tayyor yo'l — `FileReader.readAsDataURL`.

| | `blob:` havola | `data:` (base64) |
| --- | --- | --- |
| Tezligi | Darhol | Butun faylni aylantirish kerak |
| Xotira | Qo'lda bo'shatiladi | O'zi bo'shaydi |
| Boshqa sahifada | Ishlamaydi | Ishlaydi |

Odatda birinchisi yaxshiroq.

## Rasm yaratish

`canvas` ga chizib, natijani Blob qilib olish mumkin:

```html run height=70
<canvas id="c" width="60" height="40"></canvas>
<script>
  const k = c.getContext("2d");
  k.fillStyle = "#2563eb";
  k.fillRect(0, 0, 60, 40);
  c.toBlob(blob => {
    console.log(blob.type, blob.size > 0); // image/png true
  });
</script>
```

Rasmni yuklashdan oldin kichraytirish ham shu usulda: `drawImage` bilan kichik canvas'ga chizib, `toBlob(callback, "image/jpeg", 0.8)`.

## Xulosa

- `Blob` = baytlar + tur, o'zgarmaydi, `slice` bilan bo'linadi.
- `text()`, `arrayBuffer()`, `stream()` — o'qish.
- `createObjectURL` tez, lekin `revokeObjectURL` ni unutmang.

--- task
`csvBlob(qatorlar)` obyektlar massividan CSV Blob yasasin: turi `text/csv`, boshida `\uFEFF`, birinchi qatorda ustun nomlari (birinchi obyekt kalitlari), qatorlar `\n` bilan ajratiladi. Qiymatda vergul, qo'shtirnoq yoki yangi qator bo'lsa, u `"..."` ichiga olinib, ichidagi `"` ikkilantirilsin; `null` va `undefined` — bo'sh. `bolaklar(blob, hajm)` esa Blob'ni `hajm` baytdan (oxirgisi kamroq) bo'laklarga ajratgan massiv qaytarsin.
--- starter
function csvBlob(qatorlar) {

}

function bolaklar(blob, hajm) {

}

const b = csvBlob([{ ism: "Aziza", izoh: 'a, "b"' }, { ism: "Bobur", izoh: null }]);
b?.text().then(matn => {
  console.log(b.type, matn);
  console.log(bolaklar(b, 20)?.map(x => x.size));
});
--- checks
const oqi = async b => new TextDecoder("utf-8", { ignoreBOM: true }).decode(await b.arrayBuffer());
const b1 = csvBlob([{ ism: "Aziza", izoh: 'a, "b"' }, { ism: "Bobur", izoh: null }]);
tekshir(b1 instanceof Blob, "csvBlob Blob qaytarmadi");
teng(b1.type, "text/csv", "Blob turi");
teng(await oqi(b1), '\uFEFFism,izoh\nAziza,"a, ""b"""\nBobur,', "CSV matni");
teng(await oqi(csvBlob([{ a: 1, b: "x\ny" }, { a: 0 }])), '\uFEFFa,b\n1,"x\ny"\n0,', "Yangi qator, 0 va yetishmagan ustun");
const k = bolaklar(new Blob(["0123456789"]), 4);
teng(await Promise.all(k.map(x => x.text())), ["0123", "4567", "89"], "bolaklar natijasi");
teng(bolaklar(new Blob(["abcd"]), 2).length, 2, "Teng bo'linadigan Blob");
teng(bolaklar(new Blob([]), 5).length, 0, "Bo'sh Blob");
--- solution
function csvBlob(qatorlar) {
  const ustunlar = Object.keys(qatorlar[0] ?? {});
  const katak = x => {
    const s = String(x ?? "");
    return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
  };
  const matn = [ustunlar, ...qatorlar.map(q => ustunlar.map(u => q[u]))]
    .map(q => q.map(katak).join(","))
    .join("\n");
  return new Blob(["\uFEFF", matn], { type: "text/csv" });
}

function bolaklar(blob, hajm) {
  const natija = [];
  for (let i = 0; i < blob.size; i += hajm) natija.push(blob.slice(i, i + hajm));
  return natija;
}

const b = csvBlob([{ ism: "Aziza", izoh: 'a, "b"' }, { ism: "Bobur", izoh: null }]);
b?.text().then(matn => {
  console.log(b.type, matn);
  console.log(bolaklar(b, 20)?.map(x => x.size));
});
--- expected
text/csv ism,izoh
Aziza,"a, ""b"""
Bobur,
[ 20, 15 ]
--- hints
- x ?? "" null va undefined ni bo'sh satrga aylantiradi, 0 esa qoladi. x || "" 0 ni ham yo'qotadi.
- Qo'shtirnoqni replaceAll('"', '""') bilan ikkilantiring, keyin butunini qo'shtirnoqqa oling.
- slice(i, i + hajm) oxirida ortiqcha chegarani o'zi kesadi.
