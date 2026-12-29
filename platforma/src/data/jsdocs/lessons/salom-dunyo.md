Brauzerda ishlaydigan birinchi skriptdan boshlaymiz. Serverda (Node.js) esa fayl `node fayl.js` buyrug'i bilan ishga tushadi, tilning o'zi ikkala joyda ham bir xil.

## script tegi

JavaScript HTML sahifaning istalgan joyiga `<script>` tegi bilan qo'shiladi:

```html run height=150
<!DOCTYPE HTML>
<html>
<body>
  <p>Skriptdan oldin.</p>

  <script>
    document.body.append("Salom, dunyo!");
  </script>

  <p>Skriptdan keyin.</p>
</body>
</html>
```

Brauzer tegga yetganda uning ichidagi kodni **shu zahoti** bajaradi. Yozuv ikki xatboshining orasida chiqqani shundan: skript ishlagan paytda ikkinchi `<p>` hali yaratilmagan edi.

Bundan muhim oqibat kelib chiqadi: skript o'zidan **pastdagi** elementlarni ko'rmaydi.

```html run height=90
<script>
  console.log(document.querySelector("h2")); // null
</script>

<h2>Sarlavha</h2>

<script>
  console.log(document.querySelector("h2").textContent); // Sarlavha
</script>
```

## Eski atributlar

Eski sahifalarda `<script>` ning hozir kerak bo'lmaydigan ko'rinishlarini uchratasiz:

- `type="text/javascript"` — HTML4 davrida shart edi. Bugun yozilmaydi. `type="module"` esa butunlay boshqa narsa: u modullarni yoqadi.
- `language="JavaScript"` — ma'nosini yo'qotgan, chunki bu til shundoq ham standart.
- `<!-- ... //-->` ichiga olingan kod — `<script>` ni bilmaydigan brauzerlar uchun hiyla. Bunday brauzerlar o'n besh yildan beri yo'q.

## Tashqi fayl

Kod ko'p bo'lsa, u alohida faylga chiqariladi va `src` bilan ulanadi:

```html
<script src="/js/script.js"></script>
```

Yo'lning uch ko'rinishi bor:

| Yozuv | Ma'nosi |
| --- | --- |
| `/js/script.js` | Sayt ildizidan boshlab |
| `script.js` yoki `./script.js` | Joriy sahifa turgan papkadan |
| `https://cdn.example.com/lib.js` | To'liq manzil, boshqa saytdan |

Bir nechta skript bo'lsa, ular yozilgan tartibda bajariladi va bir-birining o'zgaruvchilarini ko'radi.

Alohida faylning asosiy foydasi — **kesh**. Brauzer uni bir marta yuklab oladi va shu fayl ulangan boshqa sahifalarda qayta yuklamaydi. Shuning uchun HTML ichida faqat juda qisqa kod qoldiriladi.

> `src` berilgan tegning ichidagi kod **e'tiborga olinmaydi**. `<script src="a.js">alert(1)</script>` da `alert` hech qachon ishlamaydi. Ikkalasi kerak bo'lsa, ikkita alohida `<script>` yoziladi.

## Skriptni qayerga qo'yish kerak?

Oddiy `<script src>` sahifa chizilishini to'xtatib turadi: fayl yuklanib bajarilmaguncha pastdagi HTML ko'rinmaydi. Yechimlari:

- `<body>` ning eng oxiriga qo'yish — eski, ishonchli usul;
- `<head>` da `defer` bilan — **zamonaviy tavsiya**. Fayl orqa fonda yuklanadi, HTML to'liq o'qilgach, yozilgan tartibda bajariladi;
- `async` — yuklanishi bilan, tartibsiz bajariladi. Mustaqil skriptlar, masalan, statistika uchun.

```html
<head>
  <script defer src="/js/kutubxona.js"></script>
  <script defer src="/js/script.js"></script>
</head>
```

`defer` va `async` faqat `src` bor tegda ishlaydi.

## Bu darslikdagi oynalar

Tilning o'zini o'rganayotganda HTML shart emas. Shuning uchun misollarning ko'pi faqat JavaScript koddan iborat, natijasi `console.log` bilan chiqadi. `//` belgisidan keyingi yozuv — izoh, u bajarilmaydi. Biz unda ko'pincha kutilgan natijani ko'rsatamiz:

```js run
console.log("Salom, dunyo!"); // Salom, dunyo!
console.log(2 + 3, "yig'indi"); // 5 yig'indi
```

## Xulosa

- Sahifaga kod `<script>` tegi bilan qo'shiladi va o'sha joyda darhol bajariladi.
- Tashqi fayl `src` bilan ulanadi. Unda teg ichiga kod yozib bo'lmaydi.
- `<head>` dagi `defer` — ko'p hollarda eng to'g'ri tanlov.

--- task
Dastur ikki satr chiqarsin:

1. `Salom, dunyo!`
2. `Mening ismim: ` va undan keyin ismingiz (kamida ikki harf).

Har satr uchun alohida `console.log` yozing.
--- starter
console.log("Salom");
--- checks
const satrlar = chiqish.split("\n");
teng(satrlar.length, 2, "Chiqqan satrlar soni");
teng(satrlar[0], "Salom, dunyo!", "Birinchi satr");
tekshir(satrlar[1].startsWith("Mening ismim: "), "Ikkinchi satr «Mening ismim: » bilan boshlanishi kerak");
tekshir(/[\p{L}]{2}/u.test(satrlar[1].slice(14)), "Ikkinchi satrda ismingiz ham bo'lsin");
--- solution
console.log("Salom, dunyo!");
console.log("Mening ismim: Aziza");
--- expected
Salom, dunyo!
Mening ismim: Aziza
--- hints
- Matn qo'shtirnoq ichida yoziladi. Vergul va undov belgisini unutmang.
- Ikkinchi satrda ikki nuqtadan keyin bitta bo'sh joy bor.
