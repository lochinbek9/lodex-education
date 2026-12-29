Har brauzerda sahifaning ichini ko'rsatadigan **dasturchi asboblari** (DevTools) bor. Tajribali dasturchi ish vaqtining katta qismini shu oynada o'tkazadi: xatoni taxmin qilmaydi, ko'radi.

## Qanday ochiladi

- **F12** yoki `Ctrl+Shift+I` (Mac'da `⌘+Option+I`);
- eng qulayi: kerakli joyni o'ng tugma bilan bosib, **Tekshirish** (Inspect) ni tanlash. Oyna aynan o'sha elementda ochiladi.

Mac'dagi Safari'da avval sozlamalardan «Show features for web developers» yoqiladi.

Asosiy bo'limlar:

| Bo'lim | Nimani ko'rsatadi |
| --- | --- |
| **Elements** (Firefox'da Inspector) | Sahifa tuzilmasi va uslublari |
| **Console** | Xatolar va JavaScript buyruqlari |
| **Network** | Har bir so'rov: manzili, holat kodi, hajmi, vaqti |
| **Lighthouse** (Chrome) | Tezlik, qulaylik va qidiruv bo'yicha baho |

Konsol haqida batafsil: [Brauzer konsoli](/javascript/brauzer-konsoli).

## Manba kodi va DOM — boshqa narsalar

Bu mavzuning eng muhim joyi:

- **Manba kodi** (`Ctrl+U`) — server yuborgan matn, harfma-harf.
- **Elements** — brauzer shu matndan yig'gan **DOM** daraxti: hozirgi, jonli holat.

Ular farq qiladi. Birinchidan, brauzer xatolarni tuzatadi. Ikkinchidan, JavaScript sahifani o'zgartiradi. Quyidagi kodda ikkala farq ham bor:

```html run bad height=150
<ul id="r">
  <li>Birinchi
  <li>Ikkinchi
</ul>
<p>Paragraf ichida <div>div bo'lmaydi</div></p>
<script>
  r.insertAdjacentHTML("beforeend", "<li>Skript qo'shgan</li>");
  console.log(r.children.length); // 3
  console.log(document.querySelector("div").parentElement.tagName); // BODY
</script>
```

- Yopilmagan `<li>` larni brauzer o'zi yopdi.
- `<div>` ni `<p>` ichiga yozdik, lekin paragraf ichida blok turolmaydi. Brauzer paragrafni `<div>` dan oldin yopdi, `div` esa tashqarida qoldi.
- Uchinchi band manba kodida umuman yo'q, uni skript qo'shgan.

Amaliy qoida: «kodda bor, sahifada boshqacha» bo'lsa, **Elements** ga qarang. Brauzer haqiqatan nima qurganini faqat u ko'rsatadi.

## Element ustida ishlash

Elements oynasida:

- element ustiga kelsangiz, sahifada uning o'rni va o'lchami bo'yaladi;
- matnini ikki marta bosib **joyida o'zgartirish** mumkin;
- `Delete` — elementni o'chiradi, `H` — yashiradi;
- o'ng tomonda shu elementga tegishli CSS qoidalari turadi, belgisini olib qoidani o'chirib ko'rish mumkin.

Bu o'zgarishlar faqat sizning ekraningizda va sahifa yangilanguncha yashaydi. Boshqa odam uchun ham, server uchun ham hech narsa o'zgarmaydi. Shuning uchun bemalol sinang, lekin yoqqan natijani **faylga ko'chirishni** unutmang.

Aynan shu sabab «sayt skrinshoti» hech narsani isbotlamaydi: har kim narx yoki yozuvni o'z ekranida o'zgartirib, rasmga olishi mumkin.

## Rasm chiqmayapti: Network bilan tekshirish

1. **Network** bo'limini oching.
2. Sahifani yangilang: ro'yxat faqat oyna ochiq turganda to'ladi.
3. Qizil satrni toping va bosing.

| Ko'rgan narsangiz | Sababi |
| --- | --- |
| `404` | Manzil yoki fayl nomi noto'g'ri. **Request URL** ga qarang: brauzer aslida qayerdan so'ragan |
| So'rov umuman yo'q | Teg yozilmagan yoki atribut nomida xato, masalan `scr` |
| `200`, lekin rasm yo'q | Fayl buzilgan yoki CSS uni yashirgan |
| Eski fayl keldi | Kesh. **Disable cache** ni belgilang |

## Telefon ko'rinishi

`Ctrl+Shift+M` (Mac'da `⌘+Shift+M`) sahifani telefon o'lchamida ko'rsatadi. Bu haqiqiy telefon emas, faqat o'lcham, lekin joylashuv xatolarining ko'pini shu yerda topasiz. Yakuniy tekshiruvni haqiqiy telefonda qiling.

## Boshqa saytdan o'rganish

Sizga yoqqan saytni oching, qiziq joyini **Tekshirish** bilan ko'ring: qaysi teglar, qanday tuzilma. Bu o'rganishning eng foydali usullaridan biri. Faqat farqini biling: usulni o'rganish mumkin, boshqaning matni, rasmi va tayyor kodini ko'chirib olish esa mualliflik huquqini buzadi.

## Xatoni topish tartibi

1. **Console** ga qarang: qizil satr bormi?
2. Kerakli joyni **Tekshirish** bilan oching: element bormi, to'g'ri otaning ichidami?
3. Element yo'q bo'lsa, manba kodini ko'ring: server uni yuborganmi?
4. Fayl kelmagan bo'lsa — **Network**.
5. Taxminni shu yerning o'zida o'zgartirib sinang, keyin faylga yozing.

## Xulosa

- `Ctrl+U` — server yuborgani, **Elements** — brauzer qurgani.
- Brauzer noto'g'ri HTML'ni jimgina tuzatadi, natijasini Elements ko'rsatadi.
- Oynadagi o'zgarish faqat sizning ekraningizda, yangilaguncha.
- Fayl kelmasa, Network'dagi holat kodi va to'liq manzilga qarang.

--- task
Kod «ishlayapti», lekin brauzer uni siz o'ylagandek qurmagan: ro'yxat paragraf ichidan chiqib ketgan, izoh esa kartochkadan tashqarida qolgan. Avval kodni ishga tushirib, sahifani o'ng tugma bilan **Tekshirish** orqali ko'ring, keyin tuzating.

`#karta` elementining ichida **aynan uchta bola** bo'lsin, shu tartibda: `<p>` (matni `Bizda bor:`), `<ul>` (ikkita `<li>`), `<p>` (matni `Yetkazib berish bepul.`). Bo'sh paragraf qolmasin.
--- page
height=190
--- starter
<div id="karta">
  <p>Bizda bor:
    <ul>
      <li>Non</li>
      <li>Patir</li>
    </ul>
  </p>
</div>
  <p>Yetkazib berish bepul.</p>
</div>
--- checks
const k = document.getElementById("karta");
tekshir(k, "id=\"karta\" li element joyida qolsin");
const tuz = [...k.children].map(x => x.tagName.toLowerCase());
teng(tuz, ["p", "ul", "p"], "#karta bolalari");
teng(k.children[0].textContent.trim(), "Bizda bor:", "Birinchi paragraf matni");
teng([...k.children[1].children].map(x => x.textContent.trim()), ["Non", "Patir"], "Ro'yxat bandlari");
teng(k.children[2].textContent.trim(), "Yetkazib berish bepul.", "Oxirgi paragraf matni");
teng((kod.match(/<div/g) || []).length, (kod.match(/<\/div>/g) || []).length, "Yopiluvchi </div> lar soni");
teng((kod.match(/<p>/g) || []).length, (kod.match(/<\/p>/g) || []).length, "Yopiluvchi </p> lar soni");
--- solution
<div id="karta">
  <p>Bizda bor:</p>
  <ul>
    <li>Non</li>
    <li>Patir</li>
  </ul>
  <p>Yetkazib berish bepul.</p>
</div>
--- hints
- Paragraf ichida ro'yxat turolmaydi. Paragrafni ro'yxatdan oldin yoping.
- Ro'yxatdan keyingi yopiluvchi p endi ortiqcha, u bo'sh paragraf yaratadi.
- Birinchi yopiluvchi div juda erta turibdi, faqat oxirgisi qolsin.
