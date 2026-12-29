Manzilni yozib Enter bosasiz va bir soniyadan keyin sahifa ochiladi. Shu bir soniyada nima bo'lganini bilsangiz, keyin «nega rasmim chiqmayapti», «nega o'zgarishim ko'rinmayapti» kabi savollarga javobni o'zingiz topasiz.

## Brauzer va server

Vebda ikki tomon bor:

- **brauzer** (Chrome, Safari, Firefox, Edge) — so'raydi va ko'rsatadi;
- **server** — doim yoqilgan, internetga ulangan kompyuter. Unda sayt fayllari yoki ularni tayyorlaydigan dastur turadi.

Brauzer **so'rov** yuboradi, server **javob** qaytaradi. Server o'zi birinchi bo'lib hech narsa yubormaydi: har narsa brauzerning so'rovidan boshlanadi. Bu suhbatning qoidalari **HTTP** deb ataladi, `https` esa uning shifrlangan ko'rinishi: yo'lda hech kim matnni o'qiy ham, o'zgartira ham olmaydi.

## Manzil qismlari

`https://misol.uz/kurslar/html?til=uz#boshlash` manzilini bo'laklarga ajratamiz:

| Qism | Nomi | Vazifasi |
| --- | --- | --- |
| `https` | protokol | Qanday gaplashish kerak |
| `misol.uz` | domen | Qaysi serverga murojaat qilinadi |
| `/kurslar/html` | yo'l | Serverdagi qaysi sahifa kerak |
| `?til=uz` | so'rov qismi | Serverga qo'shimcha ma'lumot |
| `#boshlash` | langar | Sahifaning qaysi joyi. Serverga **yuborilmaydi** |

Kompyuterlar bir-birini nom bilan emas, raqamli **IP manzil** bilan topadi. Domen nomini IP manzilga **DNS** tizimi aylantiradi, u telefon kitobiga o'xshaydi: ismni beribsiz, raqamini olasiz.

## Sahifa ochilishi qadamma-qadam

1. Brauzer DNS orqali `misol.uz` ning IP manzilini topadi.
2. Serverga ulanadi va so'rov yuboradi: «menga `/kurslar/html` ni bering».
3. Server **holat kodi** va HTML matnini qaytaradi.
4. Brauzer HTML'ni yuqoridan pastga o'qiydi. Unda rasm, uslub yoki skript manzili uchrasa, har biri uchun **yangi so'rov** yuboradi.
5. Hammasini birlashtirib, ekranga chizadi.

To'rtinchi qadam muhim: bitta sahifa ko'pincha o'nlab so'rovdan iborat. Shuning uchun HTML kelgan, lekin bitta rasm kelmagan bo'lishi mumkin. Unda sahifa ochiladi, faqat o'sha rasm o'rni bo'sh qoladi.

## Holat kodlari

Javobning boshida uch xonali son keladi. Birinchi raqamiga qarash yetadi:

| Kod | Ma'nosi | Ko'p uchraydigani |
| --- | --- | --- |
| 2xx | Joyida | `200` — mana sahifa |
| 3xx | Boshqa joyda | `301` — butunlay ko'chgan, `304` — o'zgarmagan, eskisini ishlating |
| 4xx | So'rovda xato | `404` — bunday sahifa yo'q, `403` — ruxsat yo'q |
| 5xx | Serverda xato | `500` — dastur buzildi, `503` — server band |

`404` chiqsa, avval **o'zingiz yozgan manzilni** tekshiring. `500` chiqsa, xato server tomonda.

## Uch til, uch vazifa

Brauzer uch tilni tushunadi va har birining o'z ishi bor:

- **HTML** — nima bor: sarlavha, matn, rasm, tugma. Bu sahifaning tuzilmasi va ma'nosi.
- **CSS** — qanday ko'rinadi: rang, o'lcham, joylashuv.
- **JavaScript** — nima qiladi: bosilganda, yozilganda, vaqt o'tganda.

Quyida uchalasi bitta sahifada. `▶ Ishga tushirish` ni bosing, keyin kodni o'zgartirib yana sinang:

```html run height=170
<h1>Obuna bo'ling</h1>
<p id="holat">Haftada bitta xat yuboramiz.</p>
<button id="tugma">Obuna bo'lish</button>

<style>
  h1 { color: #1d4ed8; }
  button { padding: 8px 16px; border-radius: 8px; }
</style>

<script>
  tugma.onclick = () => { holat.textContent = "Rahmat, obuna bo'ldingiz!"; };
</script>
```
<!-- sinov: tugma.click(); teng(holat.textContent, "Rahmat, obuna bo'ldingiz!", "holat"); -->

`<style>` qismini o'chirsangiz, sahifa oddiy ko'rinadi, lekin o'qiladi va ishlaydi. `<script>` ni o'chirsangiz, tugma jim turadi, matn esa baribir joyida. HTML'ni o'chirsangiz — hech narsa qolmaydi. Shuning uchun o'rganishni HTML'dan boshlaymiz.

## HTML — dasturlash tili emas

HTML — **belgilash tili**. Unda shart ham, sikl ham yo'q, u «bu — sarlavha», «bu — havola» deb belgilaydi. Bundan ikki natija chiqadi:

- HTML **xato bilan to'xtamaydi**. Tegni yopmasangiz ham, brauzer taxmin qilib davom etadi. Qulay tuyuladi, aslida xavfli: sahifa «ishlayapti», lekin taxmin siz o'ylagandek emas.
- HTML — **ma'no** haqida. Matnni katta va qalin qilishni CSS bajaradi, HTML esa uning sarlavha ekanini bildiradi. Shu ma'noni Google, ko'zi ojizlar uchun ekran o'qiydigan dasturlar va boshqa dasturlar ishlatadi.

## Statik va dinamik sahifa

- **Statik** — server tayyor HTML faylni o'zidek beradi. Tez, arzon, xavfsiz: portfolio, kompaniya sahifasi, hujjatlar.
- **Dinamik** — server har so'rovga HTML'ni dastur yordamida yig'adi: ijtimoiy tarmoq, bank kabineti.

Brauzer uchun farqi yo'q: ikkala holda ham unga HTML matni keladi. Shu sababli bu kursda o'rganganingiz qaysi texnologiya bilan ishlashingizdan qat'i nazar kerak bo'ladi.

## Kesh: o'zgarishim nega ko'rinmayapti

Brauzer bir marta olgan rasm va uslub fayllarini **keshda** saqlaydi va qayta so'ramaydi. Faylni o'zgartirdingiz-u, sahifada eskisi turgan bo'lsa, birinchi gumon — kesh. To'liq yangilash: Windows'da `Ctrl+Shift+R`, Mac'da `⌘+Shift+R`.

## Xulosa

- Brauzer so'raydi, server javob beradi. Bitta sahifa — ko'p so'rov.
- `4xx` — manzil yoki ruxsat, `5xx` — server xatosi.
- HTML — ma'no va tuzilma, CSS — ko'rinish, JavaScript — harakat.
- HTML xatoda to'xtamaydi, shuning uchun to'g'ri yozilganini o'zimiz tekshiramiz.

--- task
Quyidagi sahifada uch til birga ishlaydi. Har birini o'z joyida o'zgartiring:

1. **HTML**: `<h1>` ichidagi matn `Kitob klubi` bo'lsin.
2. **CSS**: sarlavha rangi `green` bo'lsin.
3. **JavaScript**: tugma bosilganda paragrafda `Siz ro'yxatdasiz` chiqsin.
--- page
height=170
--- starter
<h1>Sarlavha</h1>
<p id="holat">Har shanba soat 11:00 da yig'ilamiz.</p>
<button id="tugma">Qo'shilish</button>

<style>
  h1 { color: black; }
</style>

<script>
  tugma.onclick = () => { holat.textContent = "..."; };
</script>
--- checks
const h = document.querySelector("h1");
tekshir(h, "Sahifada <h1> topilmadi");
teng(h.textContent.trim(), "Kitob klubi", "<h1> matni");
teng(getComputedStyle(h).color, "rgb(0, 128, 0)", "Sarlavha rangi (green)");
const b = document.getElementById("tugma"), p = document.getElementById("holat");
tekshir(b && p, "id=\"tugma\" va id=\"holat\" li elementlar joyida qolsin");
b.click();
teng(p.textContent.trim().replace(/[’‘ʻ]/g, "'"), "Siz ro'yxatdasiz", "Tugma bosilgandan keyingi matn");
--- solution
<h1>Kitob klubi</h1>
<p id="holat">Har shanba soat 11:00 da yig'ilamiz.</p>
<button id="tugma">Qo'shilish</button>

<style>
  h1 { color: green; }
</style>

<script>
  tugma.onclick = () => { holat.textContent = "Siz ro'yxatdasiz"; };
</script>
--- hints
- Matn ikki teg orasida turadi: ochiluvchi va yopiluvchi h1 orasidagi so'zni almashtiring.
- Rang style ichida, "color:" dan keyin yoziladi.
- JavaScript'da faqat qo'shtirnoq ichidagi uch nuqta o'rniga yangi matn yozing, qo'shtirnoqlar qolsin.
