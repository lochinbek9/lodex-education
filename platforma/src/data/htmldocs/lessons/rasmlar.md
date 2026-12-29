Sahifa hajmining katta qismi odatda rasmlarga to'g'ri keladi. Shuning uchun rasmni qo'yishni bilish — faqat uni ko'rsatish emas: sahifa tez ochilsin, sakramasin va rasmni ko'rmaydigan odam ham mazmunni tushunsin.

## Asosi

```html run height=250
<img src="/darslik/tog.jpg" alt="Quyosh ostidagi uch qator tog', oldida yashil adir" width="400" height="225">
```

- `src` — rasm manzili. Yo'llar [havolalardagi](/html-css/havolalar) kabi yoziladi.
- `alt` — rasm o'rnini bosadigan matn.
- `width`, `height` — rasmning piksellardagi o'lchami, birligisiz.

`<img>` bo'sh element: yopiluvchi tegi yo'q. U satr ichida turadi, ya'ni matn oqimida harf kabi joylashadi.

## alt: ko'rmaydiganlar uchun matn

`alt` uch holatda ishlaydi: ekran o'quvchi uni o'qiydi, rasm yuklanmasa o'rnida chiqadi, qidiruv tizimi rasm mazmunini undan biladi.

```html run height=70
<img src="/darslik/bunday-fayl-yoq.jpg" alt="Non do'konining kirish eshigi">
```

Yaxshi `alt` yozish uchun o'zingizdan so'rang: «Rasmni telefonda birovga aytib bersam, nima degan bo'lardim?»

| Rasm vazifasi | alt |
| --- | --- |
| Mazmun beradi | Nimani ko'rsatishi: `alt="Xamirni qo'lda yoyish"` |
| Havola yoki tugma ichida yolg'iz turadi | Qayerga olib borishi: `alt="Bosh sahifa"` |
| Diagramma | Asosiy xulosasi: `alt="Sotuv yanvardan mayga ikki barobar o'sgan"` |
| Bezak yoki yonidagi matnni takrorlaydi | Bo'sh: `alt=""` |

- `alt=""` va `alt` ning **yo'qligi** boshqa narsa. Bo'sh `alt` — «bu bezak, o'tkazib yubor». Atribut umuman bo'lmasa, ekran o'quvchi fayl nomini o'qib beradi: «IMG 20260412 jpg».
- «Rasm», «surat» deb boshlamang: ekran o'quvchi bu rasm ekanini o'zi aytadi.
- Muhim matnni rasm qilib qo'ymang: uni nusxalab, tarjima qilib yoki kattalashtirib bo'lmaydi.

`title` atributi `alt` o'rnini bosmaydi: u faqat sichqoncha bilan ko'rinadi.

## width va height: sahifa sakramasin

O'lcham yozilmasa, brauzer rasm kelguncha uning bo'yini bilmaydi va joy qoldirmaydi. Rasm kelganda pastdagi matn birdan surilib ketadi. Siz o'qiyotgan satr qochadi yoki boshqa tugmani bosib yuborasiz. Google bu sakrashni o'lchaydi (CLS) va qidiruvda hisobga oladi.

Shuning uchun **faylning haqiqiy o'lchamini** yozing. Kichikroq ko'rsatish kerak bo'lsa, CSS qo'shiladi:

```html run height=210
<img class="moslash" src="/darslik/tog.jpg" alt="Tog' manzarasi" width="800" height="450">
<style>
  .moslash { max-width: 320px; height: auto; }
</style>
<script>
  const r = document.querySelector("img");
  r.onload = () => console.log(r.naturalWidth, r.clientWidth, r.clientHeight); // 800 320 180
</script>
```

Brauzer `width` va `height` dan **nisbatni** oladi (800 : 450) va CSS bergan 320 piksel uchun bo'yni 180 deb oldindan hisoblab qo'yadi. `height: auto` bo'lmasa, rasm cho'zilib ketadi.

Katta faylni CSS bilan kichraytirish hajmini **kamaytirmaydi**: 4000 pikselli foto 300 pikselda ko'rinsa ham, to'liq yuklanadi.

## Format tanlash

| Format | Qachon | Shaffof fon |
| --- | --- | --- |
| **JPEG** | Foto. Hamma joyda ishlaydi | Yo'q |
| **WebP** | Foto va chizma, odatda JPEG'dan kichikroq. Hamma zamonaviy brauzerda bor | Bor |
| **AVIF** | Yana ham kichik, tayyorlanishi sekin | Bor |
| **PNG** | Skrinshot, o'tkir chiziqli chizma, sifat yo'qolmasligi kerak bo'lsa | Bor |
| **SVG** | Logotip, ikonka, sxema: istalgan o'lchamda tiniq | Bor |
| **GIF** | Yangi ishda kerak emas: qisqa video ancha kichik | Qisman |

Bu darsdagi tog' rasmi: JPEG'da 12 KB, WebP'da 5 KB. Haqiqiy fotoda farq foizda kamroq bo'lishi mumkin, lekin yuzlab kilobaytga chiqadi.

Internetga qo'yishdan oldin rasmni kerakli o'lchamga keltiring va siqing. [Squoosh](https://squoosh.app) brauzerning o'zida farqini ko'rsatib siqadi. Mo'ljal: oddiy foto uchun 100–200 KB atrofida.

## Keyin yuklash

```html
<img src="galereya-12.jpg" alt="Ko'rgazma zali" width="800" height="600" loading="lazy">
```

`loading="lazy"` — rasm ekranga yaqinlashganda yuklansin. Uzun sahifada trafik va vaqtni tejaydi.

- Ekran **pastidagi** rasmlarga qo'ying.
- Sahifa ochilishi bilan ko'rinadigan asosiy rasmga **qo'ymang**: uni kechiktiradi. Unga teskarisi, `fetchpriority="high"` yordam beradi.

## Izohli rasm: figure

Rasm ostida izoh bo'lsa, ikkalasi `<figure>` bilan bog'lanadi:

```html run height=260
<figure>
  <img src="/darslik/tog.webp" alt="Uch qator tog' tizmasi, osmonda ikki bulut" width="320" height="180">
  <figcaption>1-rasm. Bahorgi manzara, soat 7:00</figcaption>
</figure>
```

`alt` va `<figcaption>` bir-birini takrorlamaydi: birinchisi rasmda **nima borligini** aytadi, ikkinchisi hammaga **qo'shimcha ma'lumot** beradi. `<figure>` ichida kod parchasi, jadval yoki iqtibos ham turishi mumkin.

## HTML rasm yoki CSS foni

- Rasm **mazmun** bo'lsa (mahsulot, odam, sxema) — `<img>`.
- Faqat **bezak** bo'lsa (naqsh, fon) — CSS'dagi `background-image`.

Sinov: rasmni olib tashlasangiz, ma'lumot yo'qoladimi? Ha bo'lsa — `<img>`.

## Boshqa saytdagi rasm

`src` ga boshqa saytdagi rasm manzilini yozsangiz ishlaydi, lekin bunday qilmang: egasi uni o'chirishi yoki almashtirishi mumkin, siz uning trafigini sarflaysiz va mualliflik huquqini buzasiz. Bepul foto uchun Unsplash yoki Pexels'dan **shartini o'qib** yuklab oling va o'z saytingizga qo'ying.

## Xulosa

- `alt` har doim yoziladi, bezak uchun bo'sh.
- `width` va `height` — haqiqiy o'lcham, CSS'da `height: auto`.
- Foto — WebP yoki JPEG, logotip — SVG.
- Pastdagi rasmga `loading="lazy"`, birinchisiga emas.
- Izoh — `figure` va `figcaption`.

--- task
Mahsulot sahifasida uchta rasm bor. Tartibga keltiring:

1. Asosiy rasm (`tog.jpg`, haqiqiy o'lchami 800×450): `alt`, `width` va `height` bering. U ekranda birinchi ko'rinadi, demak `loading="lazy"` kerak emas.
2. Uni `<figure>` ga oling, ostidagi izoh `<figcaption>` bo'lsin.
3. `belgi.svg` — matn yonidagi bezak: ekran o'quvchi uni o'tkazib yuborsin.
4. Pastdagi `tog-tik.jpg` (400×500): `alt`, o'lchamlari va ekranga yaqinlashganda yuklanishi.
--- page
height=520
--- starter
<style>
  img { max-width: 260px; height: auto; }
</style>

<img src="/darslik/tog.jpg" loading="lazy">
<p>Chimyon, may oyi</p>

<p><img src="/darslik/belgi.svg" width="24" height="24"> Bepul yetkazib berish</p>

<img src="/darslik/tog-tik.jpg">
--- checks
const r = n => [...document.images].find(i => (i.getAttribute("src") || "").endsWith("/" + n));
const a = r("tog.jpg"), b = r("belgi.svg"), c = r("tog-tik.jpg");
tekshir(a && b && c, "Uchala rasm ham sahifada qolsin: tog.jpg, belgi.svg, tog-tik.jpg");
const yaxshi = (i, n) => {
  tekshir(i.hasAttribute("alt") && i.alt.trim().length >= 5, `${n}: alt da rasmda nima borligini yozing`);
  tekshir(!/^(rasm|surat|foto)\b/i.test(i.alt.trim()) && !/\.(jpg|png|svg)/i.test(i.alt), `${n}: alt "rasm" so'zi yoki fayl nomi emas, mazmun bo'lsin`);
};
yaxshi(a, "tog.jpg");
teng([a.getAttribute("width"), a.getAttribute("height")], ["800", "450"], "tog.jpg o'lchamlari");
tekshir(a.getAttribute("loading") !== "lazy", "tog.jpg birinchi ko'rinadi, unda loading=\"lazy\" bo'lmasin");
const f = a.closest("figure"), fc = f && f.querySelector("figcaption");
tekshir(f, "tog.jpg <figure> ichida bo'lsin");
tekshir(fc && fc.textContent.trim() === "Chimyon, may oyi", "Izoh <figcaption> ichida bo'lsin");
tekshir(a.alt.trim() !== fc.textContent.trim(), "alt izohni takrorlamasin");
tekshir(b.hasAttribute("alt") && b.alt === "", "belgi.svg bezak: alt=\"\"");
yaxshi(c, "tog-tik.jpg");
teng([c.getAttribute("width"), c.getAttribute("height")], ["400", "500"], "tog-tik.jpg o'lchamlari");
teng(c.getAttribute("loading"), "lazy", "tog-tik.jpg loading");
--- solution
<style>
  img { max-width: 260px; height: auto; }
</style>

<figure>
  <img src="/darslik/tog.jpg" alt="Quyosh ostidagi tog'lar va yashil adir" width="800" height="450">
  <figcaption>Chimyon, may oyi</figcaption>
</figure>

<p><img src="/darslik/belgi.svg" alt="" width="24" height="24"> Bepul yetkazib berish</p>

<img src="/darslik/tog-tik.jpg" alt="Tog' cho'qqisi va bulutlar, tik kadr" width="400" height="500" loading="lazy">
--- hints
- O'lchamga faylning haqiqiy pikselini yozing: ekrandagi 260 pikselni CSS o'zi hal qiladi.
- Bezak rasmda alt atributi bor, lekin qiymati bo'sh.
- figcaption figure ichida, img dan keyin turadi.
