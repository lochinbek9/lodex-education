Oddiy `<script src>` sahifani **to'xtatadi**: brauzer uni yuklab, bajarib bo'lguncha quyidagi HTML o'qilmaydi. `defer` va `async` atributlari shuni hal qiladi.

## Muammo

```html
<p>Bu ko'rinadi</p>
<script src="/katta.js"></script>
<p>Bu katta.js yuklanib, ishlab bo'lguncha ko'rinmaydi</p>
```

Eski yechim — skriptni `</body>` oldiga qo'yish. Lekin unda brauzer faylni HTML to'liq o'qilgandan keyingina bajarishga kirishadi, `<head>` dagi `defer` esa yuklashni erta boshlaydi va sahifani to'smaydi.

## defer

```html
<head>
  <script defer src="/kutubxona.js"></script>
  <script defer src="/ilova.js"></script>
</head>
```

- Fonda yuklanadi, sahifani to'xtatmaydi;
- DOM tayyor bo'lgach, `DOMContentLoaded` dan **oldin** bajariladi;
- **tartib saqlanadi**: `ilova.js` kichik va tez yuklansa ham `kutubxona.js` ni kutadi;
- faqat `src` bor skriptda ishlaydi, ichki kodda e'tiborsiz qoladi.

## async

```html
<script async src="https://statistika.uz/hisob.js"></script>
```

- Fonda yuklanadi va tayyor bo'lgan **zahoti** ishlaydi;
- hech kimni kutmaydi va tartib yo'q: qaysi biri oldin yuklansa, o'sha oldin;
- DOM tayyor bo'lishiga ham, `DOMContentLoaded` ga ham bog'liq emas.

Boshqa kodga bog'liq bo'lmagan narsalar uchun: statistika, reklama, chat oynachasi.

## Solishtirish

| | Oddiy | `defer` | `async` | `type="module"` |
| --- | --- | --- | --- | --- |
| HTML o'qilishini to'xtatadi | Ha | Yo'q | Faqat bajarilayotganda | Yo'q |
| Tartib | Bor | Bor | Yo'q | Bor |
| DOM tayyormi | Yuqoridagi qismi | Ha | Noma'lum | Ha |

Modul o'zi `defer` kabi ishlaydi, hatto ichki kod bo'lsa ham. Unga `async` qo'shilsa, tartib kutilmaydi.

```html run height=60
<script type="module">
  console.log("modul:", document.getElementById("p") !== null); // modul: true
</script>
<script>
  console.log("oddiy:", document.getElementById("p") !== null); // oddiy: false
</script>
<p id="p">Matn</p>
```

Oddiy skript avval turmasa ham, birinchi bo'lib ishladi: modul DOM'ni kutdi.

## Kod bilan qo'shish

`createElement` bilan qo'shilgan skript sukut bo'yicha `async` kabi ishlaydi. Tartib muhim bo'lsa, `async = false` qo'ying:

```js
for (const manzil of ["/kutubxona.js", "/ilova.js"]) {
  const s = document.createElement("script");
  s.src = manzil;
  s.async = false; // qo'shilgan tartibda bajarilsin
  document.head.append(s);
}
```

`innerHTML` bilan qo'yilgan `<script>` esa umuman ishlamaydi.

## Sahifa skriptsiz ham ko'rinsin

`defer` da foydalanuvchi sahifani kod tayyor bo'lishidan **oldin** ko'radi. Hali ishlamaydigan tugma bo'lsa, uni `disabled` qilib qo'ying yoki yuklanish belgisini ko'rsating, odam «buzilgan» deb o'ylamasin.

## Xulosa

- O'z kodingiz — `<head>` da `defer` yoki `type="module"`.
- Mustaqil begona skript — `async`.
- Kod bilan qo'shilganda tartib uchun `async = false`.

--- task
`yuklaHammasi(manzillar)` skriptlarni yuklasin: hammasi **birga** yuklansin, lekin berilgan **tartibda** bajarilsin. Va'da hammasi bajarilgandan keyin tugasin; birortasi yuklanmasa, `Error` bilan rad etilsin va matnida o'sha manzil bo'lsin. Bir xil manzil ikkinchi marta so'ralganda (boshqa chaqiruvda ham) qayta yuklanmasin.
--- page
height=80
--- starter
<p id="holat">Yuklanmoqda…</p>

<script>
  const fayl = kod => URL.createObjectURL(new Blob([kod], { type: "text/javascript" }));
  const iz = [];

  function yuklaHammasi(manzillar) {

  }

  yuklaHammasi([fayl("iz.push('kutubxona')"), fayl("iz.push('ilova')")])
    ?.then(() => { document.getElementById("holat").textContent = iz.join(" → "); });
</script>
--- checks
await kut(100);
iz.length = 0;
const A = fayl("iz.push('A')" + " ".repeat(3e6)), B = fayl("iz.push('B')"), C = fayl("iz.push('C')");
const v = yuklaHammasi([A, B, C]);
tekshir(v instanceof Promise, "yuklaHammasi va'da qaytarsin");
teng([...document.scripts].filter(s => [A, B, C].includes(s.src)).length, 3, "Darhol qo'shilgan script teglari soni (hammasi birga yuklansin)");
await v;
teng([...iz], ["A", "B", "C"], "Bajarilish tartibi");
await yuklaHammasi([B, C]);
teng([...iz], ["A", "B", "C"], "Ikkinchi marta so'ralganda qayta bajarilmasin");
await Promise.all([yuklaHammasi([fayl("iz.push('D')")]), kut(1)]);
teng(iz.at(-1), "D", "Yangi manzil");
const yoq = "blob:null/yoq-fayl";
const x = await yuklaHammasi([yoq]).then(() => null, e => e);
tekshir(x instanceof Error && x.message.includes(yoq), "Yuklanmagan fayl uchun matnida manzili bor Error bilan rad etilsin");
--- solution
<p id="holat">Yuklanmoqda…</p>

<script>
  const fayl = kod => URL.createObjectURL(new Blob([kod], { type: "text/javascript" }));
  const iz = [];

  const yuklanganlar = new Map();

  function yuklaBittasi(manzil) {
    if (!yuklanganlar.has(manzil)) {
      yuklanganlar.set(manzil, new Promise((bajar, rad) => {
        const skript = document.createElement("script");
        skript.src = manzil;
        skript.async = false; // tartibda bajarilsin
        skript.onload = () => bajar();
        skript.onerror = () => rad(new Error(`Yuklanmadi: ${manzil}`));
        document.head.append(skript);
      }));
    }
    return yuklanganlar.get(manzil);
  }

  function yuklaHammasi(manzillar) {
    return Promise.all(manzillar.map(yuklaBittasi));
  }

  yuklaHammasi([fayl("iz.push('kutubxona')"), fayl("iz.push('ilova')")])
    ?.then(() => { document.getElementById("holat").textContent = iz.join(" → "); });
</script>
--- hints
- Har skriptga async = false qo'ying: birga yuklanadi, tartibda bajariladi.
- onload va onerror ni va'daga o'rang, hammasini Promise.all bilan kuting.
- Manzil → va'da juftligini Map da saqlang, takror so'ralganda o'sha va'dani qaytaring.
