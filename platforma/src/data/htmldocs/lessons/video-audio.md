Bir paytlar vebda video ko'rish uchun alohida Flash dasturi kerak edi. Hozir bitta teg yetadi, lekin tugmalari yo'q, baland ovozda birdan boshlanadigan yoki telefon trafigini yeb qo'yadigan video hali ham ko'p uchraydi.

## video

```html run height=320
<video controls width="480" height="270" preload="metadata" poster="/darslik/tog.jpg">
  <source src="/darslik/tog.mp4" type="video/mp4">
  <source src="/darslik/tog.webm" type="video/webm">
  <p>Brauzeringiz videoni ko'rsata olmadi. <a href="/darslik/tog.mp4">Faylni yuklab oling</a>.</p>
</video>
```

- `controls` — ijro, ovoz va to'liq ekran tugmalari. **Yozilmasa, hech qanday tugma chiqmaydi.**
- `width`, `height` — rasmdagi kabi, sahifa sakramasligi uchun.
- `poster` — ijro boshlanguncha ko'rinadigan rasm.
- Ichidagi `<source>` lar yuqoridan tekshiriladi, brauzer o'qiy oladigan birinchisi olinadi.
- Eng ichidagi matn — `<video>` ni umuman bilmaydigan brauzer uchun.

`<source>` da `type` yozilsa, brauzer mos kelmaydigan faylni yuklab ham o'tirmaydi.

## Format

- **MP4 (H.264 va AAC)** — hamma joyda ishlaydi. Bittasini tanlasangiz, shuni tanlang.
- **WebM (VP9 yoki AV1)** — hajmi kichikroq, qo'shimcha sifatida birinchi qo'yiladi.

«MP4» — faqat quti nomi, ichidagi siqish usuli (kodek) har xil bo'ladi. iPhone'da olingan `.mov` yoki HEVC ko'p brauzerda ochilmaydi, uni avval H.264 ga o'tkazish kerak.

## preload: qancha yuklansin

| Qiymat | Nima yuklanadi |
| --- | --- |
| `none` | Hech narsa, foydalanuvchi bosguncha |
| `metadata` | Davomiyligi va o'lchami |
| `auto` | Brauzer xohlaganicha, butun fayl ham bo'lishi mumkin |

Sahifada bir nechta video bo'lsa, `none` va `poster` eng tejamlisi.

## O'zi boshlanadigan video

Brauzerlar **ovozli** videoni o'zi boshlashga yo'l qo'ymaydi. Faqat ovozsizi ishlaydi:

```html run height=260
<video autoplay muted loop playsinline width="400" height="225">
  <source src="/darslik/tog.mp4" type="video/mp4">
</video>
```

- `muted` bo'lmasa, `autoplay` e'tiborsiz qoldiriladi.
- `playsinline` bo'lmasa, iPhone videoni to'liq ekranda ochadi.
- `loop` — tugagach qaytadan.

Bunday video — GIF o'rniga yaxshi almashtirish, lekin ehtiyot bo'ling: harakat ba'zi odamlarda bosh aylanishiga olib keladi. Besh soniyadan uzun davom etadigan harakatni to'xtatish yo'li bo'lishi kerak, ya'ni `controls` yoki o'z tugmangiz.

## audio

```html run height=130
<p id="nom">Qo'ng'iroq ohangi</p>
<audio controls aria-labelledby="nom" src="/darslik/ohang.wav"></audio>
```

Hammasi `video` dagidek, faqat ko'rinadigan qismi yo'q. `controls` yozilmasa, `audio` sahifada umuman **ko'rinmaydi**. Format: MP3 yoki AAC hamma joyda ishlaydi. WAV siqilmagan, faqat juda qisqa tovush uchun.

## Subtitr

```html
<video controls width="640" height="360">
  <source src="dars.mp4" type="video/mp4">
  <track kind="captions" src="dars-uz.vtt" srclang="uz" label="O'zbekcha" default>
  <track kind="subtitles" src="dars-ru.vtt" srclang="ru" label="Русский">
</video>
```

- `captions` — eshitmaydiganlar uchun: gap ham, muhim tovush ham (`[eshik taqilladi]`).
- `subtitles` — tarjima.

Fayl **WebVTT** formatida, oddiy matn:

```text
WEBVTT

00:00:01.000 --> 00:00:04.000
Assalomu alaykum. Bugun jadval yasaymiz.

00:00:04.500 --> 00:00:07.000
[klaviatura tovushi]
```

Subtitr faqat eshitmaydiganlar uchun emas: transportda yoki ishxonada ko'p odam videoni ovozsiz ko'radi. Audio va podkast uchun esa sahifaga to'liq matnini (transkript) qo'ying: uni Google ham o'qiydi.

## iframe: boshqa sahifa ichkarida

`<iframe>` — sahifa ichidagi oyna, unda boshqa sahifa ochiladi: xarita, YouTube, to'lov shakli.

```html run height=190
<iframe title="Ob-havo vidjeti" width="300" height="150"
  srcdoc="<h3>Toshkent</h3><p>Bugun +8°, quyoshli</p>"></iframe>
```

YouTube videosini qo'yish uchun uning ostidagi «Ulashish → Joylash» dan tayyor kodni olasiz. U taxminan shunday:

```html
<iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="HTML darsi: jadvallar"
  width="560" height="315" loading="lazy" allowfullscreen></iframe>
```

- `title` **shart**: ekran o'quvchi oyna nimaligini shundan biladi.
- `loading="lazy"`: bitta YouTube oynasi yuzlab kilobayt skript yuklaydi.
- `youtube-nocookie.com` — foydalanuvchi ijroni bosguncha kuzatuv kamroq.

### Xavfsizlik

- Begona sahifani `sandbox` bilan cheklash mumkin: `<iframe sandbox="allow-scripts">`. Bu kursdagi kod oynalari ham shunday ishlaydi.
- Ko'p saytlar o'zini `iframe` da ochishni taqiqlaydi. Bank sahifasini ichkarida ochib, ustiga soxta tugma qo'yib aldash (clickjacking) shu bilan to'xtatiladi. «Refused to connect» yozuvi — sizning xatoyingiz emas, o'sha sayt taqiqi.

## O'z serveringizdami yoki YouTube'da

| | O'zingizda | YouTube yoki Vimeo |
| --- | --- | --- |
| Tezlik | Bitta sifat, sekin internetda to'xtaydi | Internetga qarab sifatni o'zi almashtiradi |
| Trafik | Siz to'laysiz | Ular |
| Reklama, begona tavsiyalar | Yo'q | Bor |
| Qachon | Qisqa rolik, fon, ichki material | Uzun dars, ko'p tomoshabin |

## Xulosa

- `controls` yozilmasa tugmalar yo'q. MP4 (H.264) hamma joyda ishlaydi.
- O'zi boshlanishi uchun `autoplay muted playsinline`.
- Subtitr — `<track>` va WebVTT fayl.
- `iframe` ga `title` va `loading="lazy"`.

--- task
Kurs sahifasida video va xarita bor. Tuzating:

1. Video tugmalar bilan boshqarilsin, o'zi boshlanmasin, foydalanuvchi bosguncha faqat ma'lumoti (`metadata`) yuklansin. Kengligi `400`, bo'yi `225`, boshlang'ich rasmi `/darslik/tog.jpg`.
2. Ichida ikki manba: avval `/darslik/tog.webm`, keyin `/darslik/tog.mp4`, ikkalasida to'g'ri `type`.
3. O'zbekcha `captions` treki: fayl `/darslik/tog-uz.vtt`, `srclang="uz"`, `label="O'zbekcha"`.
4. `iframe` ga mazmunli `title` va keyin yuklash.
--- page
height=430
--- starter
<h2>Kirish videosi</h2>
<video src="/darslik/tog.mp4" autoplay></video>

<h2>Qayerdamiz</h2>
<iframe width="300" height="100" srcdoc="<p>Amir Temur ko'chasi, 12</p>"></iframe>
--- checks
const v = document.querySelector("video");
tekshir(v, "<video> joyida qolsin");
tekshir(v.hasAttribute("controls"), "Tugmalar yo'q: controls qo'shing");
tekshir(!v.hasAttribute("autoplay"), "Video o'zi boshlanmasin: autoplay ni olib tashlang");
teng(v.getAttribute("preload"), "metadata", "preload");
teng([v.getAttribute("width"), v.getAttribute("height"), v.getAttribute("poster")], ["400", "225", "/darslik/tog.jpg"], "width, height, poster");
tekshir(!v.hasAttribute("src"), "Manbalar <source> da bo'lsa, <video> dagi src ni olib tashlang: u ustun turadi");
const s = [...v.querySelectorAll("source")].map(x => `${x.getAttribute("src")} ${(x.getAttribute("type") || "").split(";")[0]}`);
teng(s, ["/darslik/tog.webm video/webm", "/darslik/tog.mp4 video/mp4"], "<source> lar");
const t = v.querySelector("track");
tekshir(t, "Subtitr uchun <track> kerak");
teng([t.getAttribute("kind"), t.getAttribute("src"), t.getAttribute("srclang")], ["captions", "/darslik/tog-uz.vtt", "uz"], "<track>: kind, src, srclang");
tekshir(/^O['’‘ʻ]zbekcha$/.test(t.getAttribute("label") || ""), "<track> label=\"O'zbekcha\" bo'lsin");
const f = document.querySelector("iframe");
tekshir(f && (f.getAttribute("title") || "").trim().length >= 4, "iframe ga title bering");
teng(f.getAttribute("loading"), "lazy", "iframe loading");
--- solution
<h2>Kirish videosi</h2>
<video controls preload="metadata" width="400" height="225" poster="/darslik/tog.jpg">
  <source src="/darslik/tog.webm" type="video/webm">
  <source src="/darslik/tog.mp4" type="video/mp4">
  <track kind="captions" src="/darslik/tog-uz.vtt" srclang="uz" label="O'zbekcha">
</video>

<h2>Qayerdamiz</h2>
<iframe title="Manzil xaritasi" loading="lazy" width="300" height="100" srcdoc="<p>Amir Temur ko'chasi, 12</p>"></iframe>
--- hints
- autoplay mantiqiy atribut: "false" yozish yordam bermaydi, butunlay o'chiring.
- src video tegidan source teglariga ko'chadi.
- track ham source kabi yopilmaydi, video ichida oxirida turadi.
