Bitta rasmni telefon ham, katta monitor ham ochadi. 1600 pikselli fayl monitorga kerak, telefonga esa ortiqcha: u sekin internetda bekorga kutadi va trafik to'laydi. Yechim: bir nechta o'lchamdagi faylni tayyorlab, tanlashni brauzerga qoldirish.

## Piksel zichligi

Avval bitta tushuncha. Telefonning CSS'dagi kengligi 390 piksel, ekranida esa 1170 ta haqiqiy nuqta bor: har CSS pikselga uch qatordan nuqta to'g'ri keladi. Bu nisbat **DPR** (device pixel ratio) deyiladi, hozir u uchga teng.

Demak, 300 piksel kenglikda ko'rinadigan rasm bunday telefonda tiniq bo'lishi uchun 900 piksel kerak. Oddiy monitorda esa 300 yetadi. Shu hisobni brauzer o'zi qiladi.

## srcset va sizes

```html run height=290
<img
  src="/darslik/tog-800.jpg"
  srcset="/darslik/tog-400.jpg 400w, /darslik/tog-800.jpg 800w, /darslik/tog-1600.jpg 1600w"
  sizes="(max-width: 600px) 100vw, 400px"
  alt="Tog' manzarasi, ustida fayl kengligi yozilgan"
  width="800" height="450">
<style>
  img { width: 100%; max-width: 400px; height: auto; }
</style>
<script>
  document.querySelector("img").onload = e => console.log(e.target.currentSrc.split("/").pop(), "DPR:", devicePixelRatio);
</script>
```

Rasm ustida qaysi fayl kelgani yozilgan. Telefonda va kompyuterda ochib solishtiring: natija har xil bo'ladi.

- `srcset` — **qanday fayllar bor**: manzil va uning haqiqiy kengligi. `400w` — «eni 400 piksel».
- `sizes` — **sahifada qancha joy egallaydi**: ekran 600 pikseldan tor bo'lsa, butun eni (`100vw`), aks holda 400 piksel. Shartlar chapdan o'ngga tekshiriladi, oxirgisi shartsiz.
- `src` — `srcset` ni tushunmaydigan eski brauzerlar uchun.

Brauzer hisobi: joy 400 piksel, DPR 2 bo'lsa, 800 nuqta kerak — `tog-800.jpg`. DPR 1 bo'lsa — `tog-400.jpg`.

## Nega sizes kerak, axir CSS bor-ku

Brauzer rasmni CSS kelishidan **oldin** so'ray boshlaydi, shu tufayli sahifa tez ochiladi. O'sha paytda rasm qancha joy egallashini bilmaydi, `sizes` shuni oldindan aytadi. Yozilmasa, `100vw` deb hisoblanadi va kichik rasm uchun ham eng katta fayl yuklanadi.

`sizes` rasm o'lchamini **o'zgartirmaydi**, u faqat ma'lumot. Ko'rinadigan o'lchamni CSS belgilaydi, ikkalasi bir-biriga mos bo'lsin. `loading="lazy"` rasmlarda yangi brauzerlar `sizes="auto"` ni ham tushunadi.

Tanlov brauzerniki: keshda kattasi bo'lsa, o'shani ko'rsatishi mumkin. Shuning uchun fayllar **bir xil rasmning** har xil o'lchami bo'lsin.

## O'lchami o'zgarmaydigan rasm: 1x va 2x

Logotip yoki avatar hamma ekranda bir xil joy egallasa, zichlikning o'zi yetadi:

```html
<img src="avatar-80.jpg" srcset="avatar-80.jpg 1x, avatar-160.jpg 2x" alt="Aziza Karimova" width="80" height="80">
```

`w` va `x` ni bitta `srcset` da aralashtirib bo'lmaydi.

## picture: boshqa rasm yoki format

`srcset` da tanlov brauzerda. `<picture>` da esa **siz buyurasiz**. Ikki holatda kerak.

**1. Boshqa kadr.** Keng manzara telefonda mayda bo'lib qoladi, u yerga tik kadr yaxshiroq:

```html run height=290
<picture>
  <source media="(max-width: 500px)" srcset="/darslik/tog-tik.jpg" width="400" height="500">
  <img src="/darslik/tog.jpg" alt="Quyosh ostidagi tog'lar" width="800" height="450">
</picture>
<style>
  img { max-width: 100%; max-height: 260px; width: auto; height: auto; }
</style>
```

**2. Yangi format.** Brauzer tushunadigan birinchi formatni oladi:

```html run height=250
<picture>
  <source type="image/webp" srcset="/darslik/tog.webp">
  <img src="/darslik/tog.jpg" alt="Quyosh ostidagi tog'lar" width="400" height="225">
</picture>
<script>
  document.querySelector("img").onload = e => console.log(e.target.currentSrc.split("/").pop()); // tog.webp
</script>
```

Uch qoida:

1. `<source>` lar **yuqoridan pastga** tekshiriladi, birinchi mosi olinadi. Eng kichik format (AVIF) birinchi, keyin WebP.
2. `<img>` **shart** va oxirida turadi: `alt`, `loading`, o'lchamlar va uslub unga beriladi. `<picture>` va `<source>` ning o'zi hech narsa ko'rsatmaydi.
3. `media` — ekran sharti, `type` — format. Ikkalasini bitta `<source>` da birga yozish mumkin.

`<source media="(prefers-color-scheme: dark)">` bilan tungi rejim uchun alohida rasm ham berish mumkin.

## Qaysi birini tanlash

| Vaziyat | Yechim |
| --- | --- |
| Bir xil rasm, joyi ekranga qarab o'zgaradi | `srcset` (`w`) va `sizes` |
| Bir xil rasm, joyi o'zgarmaydi | `srcset` (`1x`, `2x`) |
| Telefonda boshqacha kesilgan kadr | `<picture>` va `media` |
| AVIF yoki WebP, eskisiga JPEG | `<picture>` va `type` |
| Logotip, ikonka | SVG, hech qaysisi kerak emas |

## Nechta o'lcham kerak

Odatda uch-to'rttasi yetadi: 400, 800, 1200, 1600. Orasidagi farq kamida bir necha o'n kilobayt bo'lsin, aks holda foydasi yo'q. Fayllarni qo'lda emas, Squoosh, `sharp` kabi vosita yoki sayt yig'uvchi dastur bilan tayyorlanadi.

## Xulosa

- `srcset` — qanday fayllar bor, `sizes` — qancha joy egallaydi, tanlov brauzerda.
- `sizes` yozilmasa `100vw` deb olinadi.
- `picture` — boshqa kadr yoki format, ichida `img` shart.

--- task
Blog rasmini moslashuvchan qiling:

1. `<picture>` ichida tungi rejim uchun `<source>`: `media="(prefers-color-scheme: dark)"`, fayl `/darslik/tog-tun.jpg`.
2. `<img>` da `src="/darslik/tog-800.jpg"` va uch fayldan iborat `srcset`: `tog-400.jpg`, `tog-800.jpg`, `tog-1600.jpg`, kengliklari `w` bilan.
3. `sizes`: ekran 700 pikselgacha bo'lsa `100vw`, aks holda `350px`.
4. `alt`, `width="800"` va `height="450"` saqlansin.
--- page
height=230
--- starter
<img src="/darslik/tog-1600.jpg" alt="Tog' manzarasi" width="800" height="450">

<style>
  img { width: 100%; max-width: 350px; height: auto; }
</style>
--- checks
const p = document.querySelector("picture"), i = document.querySelector("img");
tekshir(p, "<picture> kerak");
tekshir(i && i.parentElement === p, "<img> <picture> ichida bo'lsin");
tekshir(p.lastElementChild === i, "<img> <picture> ning oxirgi elementi bo'lsin");
const s = p.querySelector("source");
tekshir(s, "Tungi rejim uchun <source> kerak");
teng((s.getAttribute("media") || "").replace(/\s/g, ""), "(prefers-color-scheme:dark)", "<source> media");
teng(s.getAttribute("srcset"), "/darslik/tog-tun.jpg", "<source> srcset (src emas)");
teng(i.getAttribute("src"), "/darslik/tog-800.jpg", "<img> src");
const juft = (i.getAttribute("srcset") || "").split(",").map(x => x.trim().split(/\s+/).join(" ")).filter(Boolean).sort((a, b) => parseInt(a.split(" ")[1]) - parseInt(b.split(" ")[1]));
teng(juft, ["/darslik/tog-400.jpg 400w", "/darslik/tog-800.jpg 800w", "/darslik/tog-1600.jpg 1600w"], "<img> srcset");
teng((i.getAttribute("sizes") || "").replace(/\s+/g, ""), "(max-width:700px)100vw,350px", "sizes (bo'sh joylarsiz)");
tekshir(i.alt.trim().length > 3 && i.getAttribute("width") === "800" && i.getAttribute("height") === "450", "alt, width=\"800\" va height=\"450\" qolsin");
--- solution
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="/darslik/tog-tun.jpg">
  <img
    src="/darslik/tog-800.jpg"
    srcset="/darslik/tog-400.jpg 400w, /darslik/tog-800.jpg 800w, /darslik/tog-1600.jpg 1600w"
    sizes="(max-width: 700px) 100vw, 350px"
    alt="Tog' manzarasi" width="800" height="450">
</picture>

<style>
  img { width: 100%; max-width: 350px; height: auto; }
</style>
--- hints
- source da manzil src emas, srcset atributida yoziladi.
- srcset da manzil, bo'sh joy, kenglik (400w), keyin vergul.
- sizes: shart qavsda, undan keyin bo'sh joy va o'lcham. Oxirgi o'lcham shartsiz.
