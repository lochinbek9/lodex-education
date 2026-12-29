Butun sahifani `<div>` lardan yasash mumkin va u xuddi shunday ko'rinadi. Farqi ko'rinishda emas: `<div class="menyu">` ning menyu ekanini faqat siz bilasiz, `<nav>` ni esa brauzer, ekran o'quvchi va qidiruv tizimi ham biladi. **Semantik teg** — nomi vazifasini aytadigan teg.

## Sahifa qismlari

```html run height=330
<header>
  <p><a href="/">Non do'koni</a></p>
  <nav aria-label="Asosiy">
    <a href="/narxlar">Narxlar</a>
    <a href="/aloqa">Aloqa</a>
  </nav>
</header>

<main>
  <h1>Bugungi nonlar</h1>
  <p>Har kuni soat 6:00 dan.</p>
</main>

<footer>
  <p>© 2027 Non do'koni</p>
</footer>

<style>
  header, main, footer { border: 1px solid #94a3b8; border-radius: 8px; padding: 4px 14px; margin-bottom: 8px; }
</style>
```

| Teg | Ichida nima turadi |
| --- | --- |
| `<header>` | Kirish qismi: logotip, menyu, sarlavha |
| `<nav>` | Asosiy havolalar guruhi |
| `<main>` | Shu sahifaning **o'ziga xos** mazmuni. Sahifada bitta |
| `<footer>` | Yakuniy qism: aloqa, mualliflik huquqi |
| `<section>` | Mavzusi bir bo'lgan bo'lim, odatda sarlavhasi bor |
| `<article>` | Mustaqil parcha: maqola, izoh, mahsulot kartochkasi |
| `<aside>` | Asosiy mazmunga bilvosita bog'liq: maslahat, reklama |

Brauzer bularga deyarli hech qanday ko'rinish bermaydi, hammasi oddiy blok. Ko'rinishni CSS beradi.

## Amalda nima foydasi bor

- Ekran o'quvchida foydalanuvchi bitta tugma bilan to'g'ri `main` ga o'tadi va har sahifada menyuni qayta eshitmaydi.
- Brauzerning «o'qish rejimi» maqolani menyu va reklamadan shu teglar yordamida ajratadi.
- Kodni o'qigan hamkasbingiz `</div></div></div>` o'rniga `</article></section></main>` ni ko'radi.

## main

- Ko'rinadigan `<main>` **bitta** bo'ladi.
- Har sahifada takrorlanadigan narsa (menyu, footer) unga kirmaydi.
- `<header>`, `<nav>`, `<article>` ichida turmaydi, aksincha, ular uning ichida bo'lishi mumkin.

## section, article yoki div

Uchalasi orasida tanlash eng ko'p savol tug'diradi. Shu tartibda so'rang:

1. Bu parchani olib, **boshqa saytga yoki xabarnomaga qo'ysam**, o'zicha ma'no beradimi? Ha — `<article>`.
2. Unga **sarlavha qo'yish** o'rinlimi, sahifa mundarijasiga kiradimi? Ha — `<section>`.
3. Faqat **uslub yoki joylashuv** uchun kerakmi? — `<div>`.

```html run height=370
<main>
  <h1>Yangiliklar</h1>
  <article>
    <header>
      <h2>Yangi filial ochildi</h2>
      <p><time datetime="2027-02-10">10-fevral</time></p>
    </header>
    <p>Endi Chilonzorda ham ishlaymiz.</p>
    <section>
      <h3>Izohlar</h3>
      <article>
        <p><b>Aziza:</b> Ish vaqti qanday?</p>
      </article>
    </section>
  </article>
</main>
```

- `<header>` va `<footer>` faqat butun sahifaga emas, `<article>` yoki `<section>` ga ham tegishli bo'lishi mumkin.
- Izoh ham mustaqil parcha, shuning uchun `<article>` ichida `<article>` — to'g'ri.
- Ichma-ich `<section>` sarlavha darajasini **o'zgartirmaydi**: `<h2>`, `<h3>` ni o'zingiz tanlaysiz.

## nav

Har havola guruhi `<nav>` emas: faqat asosiy menyu, mundarija, sahifalar raqami. Footerdagi ikki-uch havolaga shart emas.

Bir nechta `<nav>` bo'lsa, ularni `aria-label` bilan farqlang: `aria-label="Asosiy"`, `aria-label="Mundarija"`. «Menyu» so'zini qo'shmang, ekran o'quvchi buni o'zi aytadi.

Hozirgi sahifa havolasi `aria-current="page"` bilan belgilanadi. Uni CSS'da ham ishlatsa bo'ladi: `a[aria-current] { font-weight: bold; }`.

## Mazmunga o'tish havolasi

Klaviatura bilan yuradigan odam har sahifada butun menyudan `Tab` bilan o'tib chiqadi. Shuning uchun birinchi element qilib yashirin havola qo'yiladi. U faqat fokus tushganda ko'rinadi:

```html run height=170
<a class="otish" href="#asosiy">Asosiy mazmunga o'tish</a>
<header><nav aria-label="Asosiy"><a href="/a">Kurslar</a> <a href="/b">Narxlar</a> <a href="/c">Aloqa</a></nav></header>
<main id="asosiy" tabindex="-1">
  <h1>Kurslar</h1>
</main>
<style>
  .otish { position: absolute; left: -9999px; }
  .otish:focus { position: static; }
</style>
```
<!-- sinov: const o = document.querySelector(".otish"); o.focus(); tekshir(document.activeElement === o, "havola fokus olmadi"); o.click(); teng(__lodex.lines.length, 0, "langar topilmadi"); -->

Oynani bosib, `Tab` ni bosib ko'ring.

## details: ochiladigan qism

Bosilganda ochiladigan blok JavaScript'siz ham bor:

```html run height=130
<details>
  <summary>Yetkazib berish qancha turadi?</summary>
  <p>Toshkent bo'ylab 20 000 so'm, 200 000 so'mdan yuqori buyurtmada bepul.</p>
</details>
<details open>
  <summary>To'lov usullari</summary>
  <p>Karta yoki naqd.</p>
</details>
```
<!-- sinov: document.querySelector("summary").click(); await kut(50); tekshir(document.querySelector("details").open, "details ochilmadi"); -->

- `open` atributi — boshida ochiq.
- Bir nechtasiga bir xil `name` bersangiz, bittasi ochilganda qolgani yopiladi.
- Klaviatura va ekran o'quvchi bilan o'zi ishlaydi. Savol-javob uchun ayni muddao.

## div xastaligi

```html
<!-- Noto'g'ri: hech qaysi qismning vazifasi aytilmagan -->
<div class="header">
  <div class="menu">
    <div class="item" onclick="ochish()">Narxlar</div>
  </div>
</div>
```

Bu yerda eng yomoni — oxirgi qator: `div` ga `Tab` bilan yetib bo'lmaydi, `Enter` ishlamaydi, o'ng tugma bilan yangi oynada ochilmaydi. To'g'risi — `<nav>` ichida `<a href>`.

Lekin teskarisiga ham o'tib ketmang: `<div>` — normal teg. Kartochkalarni yonma-yon qo'yish uchun o'rayotgan bo'lsangiz, unga `<section>` kerak emas.

## Xulosa

- `header`, `nav`, `main`, `footer` — sahifa karkasi, `main` bitta.
- Mustaqil parcha — `article`, sarlavhali bo'lim — `section`, faqat uslub uchun — `div`.
- Bir nechta `nav` `aria-label` bilan farqlanadi.
- `details` va `summary` — tayyor ochiladigan blok.

--- task
Blog sahifasi `<div>` lardan yasalgan. Mazmunni o'zgartirmay, har `<div>` ni mos teg bilan almashtiring:

- `tepa` — sahifaning kirish qismi, ichidagi `menyu` — `Asosiy` nomli navigatsiya;
- `asosiy` — sahifaning o'ziga xos mazmuni;
- ikki `post` — mustaqil maqolalar;
- `yon` — qo'shimcha maslahat, `asosiy` ning ichida qoladi;
- `past` — yakuniy qism.

Hech bir `<div>` qolmasin.
--- page
height=440
--- starter
<div class="tepa">
  <div class="menyu"><a href="/">Bosh sahifa</a> <a href="/blog">Blog</a></div>
</div>

<div class="asosiy">
  <h1>Blog</h1>
  <div class="post">
    <h2>Xamirturush siri</h2>
    <p>Suv harorati 30 daraja bo'lsin.</p>
  </div>
  <div class="post">
    <h2>Tandir tanlash</h2>
    <p>Kichik oila uchun 60 litr yetadi.</p>
  </div>
  <div class="yon">
    <p>Maslahat: unni muzlatkichda saqlang.</p>
  </div>
</div>

<div class="past">
  <p>© 2027 Nonvoy blogi</p>
</div>
--- checks
const bitta = (t, o) => { const x = document.querySelectorAll(t); tekshir(x.length === 1, `${o}: bitta <${t}> kerak, hozir ${x.length} ta`); return x[0]; };
const h = bitta("header", "tepa"), n = bitta("nav", "menyu"), m = bitta("main", "asosiy"), f = bitta("footer", "past"), a = bitta("aside", "yon");
tekshir(h.contains(n) && n.querySelectorAll("a").length === 2, "<nav> <header> ichida bo'lsin, ikki havolasi bilan");
teng((n.getAttribute("aria-label") || "").trim(), "Asosiy", "<nav> ning aria-label qiymati");
tekshir(m.querySelector("h1"), "<h1> <main> ichida qolsin");
const p = [...document.querySelectorAll("article")];
teng(p.length, 2, "<article> lar soni");
teng(p.map(x => x.querySelector("h2")?.textContent.trim()), ["Xamirturush siri", "Tandir tanlash"], "Maqola sarlavhalari");
tekshir(p.every(x => m.contains(x)) && m.contains(a), "Maqolalar va <aside> <main> ichida bo'lsin");
tekshir(!m.contains(f) && !m.contains(h), "<header> va <footer> <main> dan tashqarida bo'lsin");
tekshir(/Maslahat/.test(a.textContent) && /Nonvoy/.test(f.textContent), "Matnlar o'z joyida qolsin");
teng(document.querySelectorAll("div").length, 0, "Qolgan <div> lar soni");
--- solution
<header>
  <nav aria-label="Asosiy"><a href="/">Bosh sahifa</a> <a href="/blog">Blog</a></nav>
</header>

<main>
  <h1>Blog</h1>
  <article>
    <h2>Xamirturush siri</h2>
    <p>Suv harorati 30 daraja bo'lsin.</p>
  </article>
  <article>
    <h2>Tandir tanlash</h2>
    <p>Kichik oila uchun 60 litr yetadi.</p>
  </article>
  <aside>
    <p>Maslahat: unni muzlatkichda saqlang.</p>
  </aside>
</main>

<footer>
  <p>© 2027 Nonvoy blogi</p>
</footer>
--- hints
- Ochiluvchi tegni almashtirsangiz, yopiluvchisini ham almashtiring.
- Mustaqil parcha — article, bilvosita bog'liq parcha — aside.
- Navigatsiya nomi aria-label="Asosiy" bilan beriladi.
