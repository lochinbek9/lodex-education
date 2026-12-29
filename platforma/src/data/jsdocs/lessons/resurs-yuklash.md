Rasm, skript, uslub kabi tashqi resurslarning yuklangani yoki yuklanmaganini kuzatish mumkin. Har birida ikki hodisa bor: `load` va `error`.

## Skript

```js
const s = document.createElement("script");
s.src = "https://kutubxona.uz/grafik.js";
s.onload = () => chiz();      // yuklandi va bajarildi
s.onerror = () => xabarBer(); // yuklanmadi
document.head.append(s);
```

`onload` skript **bajarilgandan** keyin keladi, demak, undagi funksiyalar tayyor. `onerror` esa faqat yuklash xatosini bildiradi: sababi (404 yoki tarmoq) noma'lum. Skript **ichidagi** xato bu yerga tushmaydi, u `window` dagi `error` hodisasiga boradi.

Yangi kodda kutubxonani `await import("...")` bilan yuklash qulayroq, xatosi ham `try/catch` ga tushadi.

## Rasm

Rasm yuklanishni `src` **berilganda** boshlaydi, sahifaga qo'yilishini kutmaydi. Shundan foydalanib, rasmni oldindan yuklab qo'yish mumkin:

```html run height=90
<div id="d"></div>
<script>
  const rasm = new Image();
  rasm.onload = () => {
    document.getElementById("d").append(rasm);
    console.log("yuklandi:", rasm.naturalWidth); // yuklandi: 80
  };
  rasm.onerror = () => console.log("yuklanmadi");
  rasm.alt = "To'q sariq doira";
  rasm.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="80" height="60"><circle cx="40" cy="30" r="28" fill="orange"/></svg>');
</script>
```

- Ishlovchilarni `src` dan **oldin** qo'ying.
- Allaqachon yuklangan rasmda hodisa qayta kelmaydi: `img.complete` va `img.naturalWidth > 0` ni tekshiring. Yuklanmagan rasmda ham `complete` — `true`, `naturalWidth` esa 0.
- Va'da ko'rinishi tayyor: `await rasm.decode()` rasm chizishga tayyor bo'lganda bajariladi, yuklanmasa rad etiladi.

## Yuklanmagan rasm o'rniga

```html run height=70
<img src="data:image/png;base64,buzilgan" alt="Kitob muqovasi" id="r">
<script>
  const r = document.getElementById("r");
  r.onerror = () => {
    r.onerror = null; // zaxira rasm ham yuklanmasa, cheksiz aylanmasin
    r.src = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="40"><rect width="60" height="40" fill="#94a3b8"/></svg>');
    console.log("zaxira rasm qo'yildi"); // zaxira rasm qo'yildi
  };
</script>
```

`error` va `load` ko'tarilmaydi, lekin **cho'kish** bosqichida otada tutiladi: `document.addEventListener("error", f, true)` sahifadagi hamma rasmni bitta joydan kuzatadi.

## Boshqa sayt resurslari (CORS)

Boshqa domendagi skriptda xato bo'lsa, `window.onerror` tafsilotsiz `"Script error."` ni ko'radi. Bu himoya: begona saytning ichki ma'lumoti chiqib ketmasin. Tafsilot kerak bo'lsa, ikki tomon rozi bo'lishi shart:

1. HTML'da `crossorigin` atributi: `<script crossorigin="anonymous" src="...">`;
2. server `Access-Control-Allow-Origin` sarlavhasi bilan ruxsat beradi.

`crossorigin` qo'yilib, server ruxsat bermasa, fayl umuman yuklanmaydi. Shu qoida rasm uchun ham bor: begona rasm chizilgan `canvas` dan piksellarni o'qib bo'lmaydi.

Begona CDN'dan skript ulaganda `integrity` ham qo'ying: fayl o'zgartirilgan bo'lsa, brauzer uni bajarmaydi.

```html
<script src="https://cdn.uz/lib.js" integrity="sha384-..." crossorigin="anonymous"></script>
```

## Xulosa

- Skript, rasm, uslubda `load` va `error` bor, ular ko'tarilmaydi.
- `new Image()` bilan rasm oldindan yuklanadi, `decode()` va'da beradi.
- Zaxira rasmda avval `onerror = null`.

--- task
`rasmlar(manzillar, jarayon)` rasmlarni oldindan yuklasin. Va'da **hammasi** tugagach (yuklangan yoki yo'q) berilgan tartibda natijalar bilan bajarilsin: yuklangani `{ manzil, eni, boyi }` (haqiqiy o'lchami), yuklanmagani `{ manzil, xato: true }`. Bittasi yuklanmasa, qolganlari to'xtamasin. Har rasm tugaganda `jarayon(tugagan, jami)` chaqirilsin; `jarayon` berilmasa ham ishlasin. Bo'sh ro'yxatda darhol `[]`.
--- page
height=120
--- starter
<p id="holat"></p>
<div id="joy"></div>

<script>
  const svg = (w, h, rang) => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${rang}"/></svg>`);

  function rasmlar(manzillar, jarayon) {

  }

  rasmlar([svg(60, 40, "teal"), svg(80, 30, "orange")], (n, jami) => {
    document.getElementById("holat").textContent = `${n} / ${jami}`;
  })?.then(natija => console.log(natija));
</script>
--- checks
await kut(60);
const a = svg(33, 44, "red"), b = "data:image/png;base64,buzilgan", c = svg(10, 20, "blue"), iz = [];
const v = rasmlar([a, b, c], (n, j) => iz.push([n, j]));
tekshir(v instanceof Promise, "rasmlar va'da qaytarsin");
const n = await Promise.race([v, kut(3000).then(() => "va'da tugamadi")]);
teng(n, [{ manzil: a, eni: 33, boyi: 44 }, { manzil: b, xato: true }, { manzil: c, eni: 10, boyi: 20 }], "Natija");
teng(iz, [[1, 3], [2, 3], [3, 3]], "jarayon chaqiruvlari");
teng(await Promise.race([rasmlar([]), kut(500).then(() => "va'da tugamadi")]), [], "Bo'sh ro'yxat");
teng((await Promise.race([rasmlar([c]), kut(1500).then(() => [])])).length, 1, "jarayon berilmaganda natijalar soni");
--- solution
<p id="holat"></p>
<div id="joy"></div>

<script>
  const svg = (w, h, rang) => "data:image/svg+xml," + encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="${rang}"/></svg>`);

  function yuklaRasm(manzil) {
    return new Promise(bajar => {
      const rasm = new Image();
      rasm.onload = () => bajar({ manzil, eni: rasm.naturalWidth, boyi: rasm.naturalHeight });
      rasm.onerror = () => bajar({ manzil, xato: true });
      rasm.src = manzil;
    });
  }

  function rasmlar(manzillar, jarayon) {
    let tugagan = 0;
    return Promise.all(manzillar.map(async manzil => {
      const natija = await yuklaRasm(manzil);
      jarayon?.(++tugagan, manzillar.length);
      return natija;
    }));
  }

  rasmlar([svg(60, 40, "teal"), svg(80, 30, "orange")], (n, jami) => {
    document.getElementById("holat").textContent = `${n} / ${jami}`;
  })?.then(natija => console.log(natija));
</script>
--- hints
- Bitta rasm uchun va'da yozing: onerror da ham rad etmang, { manzil, xato: true } bilan bajaring.
- Promise.all natijalarni berilgan tartibda qaytaradi va bo'sh massivda darhol tugaydi.
- jarayon?.(...) funksiya berilmagan holatni ham qamraydi.
