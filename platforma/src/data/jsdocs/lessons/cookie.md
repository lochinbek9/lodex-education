**Cookie** — brauzer saqlaydigan va **har so'rovda** serverga o'zi yuboradigan kichik matn. Asosiy vazifasi — foydalanuvchini tanish: server kirishdan keyin `Set-Cookie` sarlavhasi bilan sessiya raqamini beradi, brauzer uni keyingi so'rovlarga qo'shib yuboradi.

Darslik oynasi saytdan ajratilgan, shuning uchun bu yerdagi misollarda cookie vaqtinchalik xotirada turadi va qayta ishga tushirilganda o'chadi. Yozish va o'qish qoidalari haqiqiydagidek.

## O'qish va yozish

`document.cookie` oddiy xossaga o'xshaydi, lekin yozish faqat **bitta** cookie'ni o'zgartiradi:

```html run height=0
<script>
  document.cookie = "til=uz";
  document.cookie = "mavzu=tungi";
  document.cookie = "til=ru";
  console.log(document.cookie); // til=ru; mavzu=tungi
</script>
```

O'qiganda hammasi bitta satrda keladi, sozlamalari (muddat, yo'l) ko'rinmaydi. Nom va qiymatdagi maxsus belgilar kodlanadi:

```html run height=0
<script>
  const qiymat = "a; b = o'zbek";
  document.cookie = "izoh=" + encodeURIComponent(qiymat);
  console.log(document.cookie); // izoh=a%3B%20b%20%3D%20o'zbek
</script>
```

Bitta cookie 4 KB dan oshmaydi, bitta saytga 150 atrofida cookie sig'adi.

## Sozlamalar

Qiymatdan keyin `;` bilan yoziladi:

```js
document.cookie = "til=uz; path=/; max-age=31536000; samesite=lax; secure";
```

- **`max-age=soniya`** yoki `expires=sana` — muddat. Bo'lmasa, brauzer yopilguncha. `max-age=0` — o'chirish.
- **`path=/`** — qaysi yo'llarda ko'rinadi. Sukut bo'yicha joriy papka, odatda `/` kerak.
- **`domain=lodex.uz`** — quyi domenlarda ham (`blog.lodex.uz`). Bo'lmasa, faqat shu domenda. Boshqa saytga cookie qo'yib bo'lmaydi.
- **`secure`** — faqat HTTPS orqali.
- **`samesite`** — begona saytdan kelgan so'rovda yuborilsinmi.
- **`httponly`** — JavaScript'ga ko'rinmaydi. Buni faqat **server** qo'ya oladi.

O'chirishda `path` va `domain` yozilgandagi bilan bir xil bo'lishi shart, aks holda eski cookie qolaveradi.

## samesite va XSRF

Foydalanuvchi bankka kirgan. Yovuz saytda yashirin forma bor: `<form action="https://bank.uz/otkaz" method="POST">`. Yuborilsa, brauzer bank cookie'sini ham qo'shadi va bank so'rovni haqiqiy deb o'ylaydi. Bu **XSRF** hujumi.

- `samesite=strict` — begona saytdan kelgan hech qanday so'rovda yuborilmaydi, hatto havola bosilganda ham;
- `samesite=lax` — havola orqali o'tishda (GET) yuboriladi, begona forma va `fetch` da yo'q. Chrome'da sukut holat;
- `samesite=none; secure` — doim. Faqat ataylab boshqa saytga joylanadigan xizmatlar uchun.

Muhim amallarda qo'shimcha himoya — formadagi bir martalik XSRF token.

## httponly va XSS

Sahifaga begona skript tushib qolsa, u `document.cookie` ni o'g'irlashi mumkin. Sessiya cookie'si shuning uchun doim `HttpOnly; Secure; SameSite=Lax` bo'lsin. JavaScript uni ko'rmaydi, brauzer esa serverga yuboraveradi.

## Nimani cookie'da saqlash

Faqat serverga har so'rovda kerak bo'ladiganini. Qolgani uchun `localStorage`: cookie har rasm va skript so'roviga ham qo'shilib, sahifani sekinlashtiradi. Kuzatuv cookie'lari uchun ko'p mamlakatlarda foydalanuvchi roziligi talab qilinadi.

## Xulosa

- Yozish bittasini o'zgartiradi, o'qish hammasini beradi.
- `path=/`, `max-age`, `samesite`, `secure`.
- Sessiya — serverda, `HttpOnly` bilan.

--- task
Uchta funksiya yozing: `ol(nom)` — qiymat yoki `undefined`; `qoy(nom, qiymat, sozlamalar)` — sukut bo'yicha `path=/` va `samesite=lax`, ustiga sozlamalar (`{ "max-age": 3600, secure: true }`: `true` — qiymatsiz yoziladi, `false` — umuman yozilmaydi, `Date` — `toUTCString()`); `ochir(nom)`. Nom va qiymat kodlansin. `ol("til")` `eskitil=...` cookie'sini olib qo'ymasin, qiymat ichida `=` bo'lishi mumkin.
--- page
height=60
--- starter
<p id="holat"></p>
<script>
  function ol(nom) {

  }

  function qoy(nom, qiymat, sozlamalar = {}) {

  }

  function ochir(nom) {

  }

  qoy("til", "o'zbek; lotin");
  holat.textContent = ol("til");
</script>
--- checks
const d = Object.getOwnPropertyDescriptor(document, "cookie"), yozuv = [];
Object.defineProperty(document, "cookie", { configurable: true, get: () => d.get.call(document), set: s => { yozuv.push(s); d.set.call(document, s); } });
const qism = s => s.split(";").map(x => x.trim().toLowerCase());
qoy("eskitil", "ru"); qoy("til", "a; b=c&d");
teng([ol("til"), ol("eskitil"), ol("yoq")], ["a; b=c&d", "ru", undefined], "ol natijalari");
tekshir(qism(yozuv[1]).includes("path=/") && qism(yozuv[1]).includes("samesite=lax"), "Sukut sozlamalar (path=/ va samesite=lax) yozilmadi");
qoy("ism familiya", "Ўткир"); teng(ol("ism familiya"), "Ўткир", "Bo'shliqli nom va kirill qiymat");
const sana = new Date(Date.now() + 1e6);
qoy("x", 1, { path: "/kurs", secure: true, partitioned: false, expires: sana });
const q = qism(yozuv.at(-1));
teng([q.includes("path=/kurs"), q.includes("path=/"), q.includes("secure"), q.some(y => y.startsWith("partitioned")), q.includes(`expires=${sana.toUTCString().toLowerCase()}`)], [true, false, true, false, true], "Sozlamalar [path=/kurs, path=/, secure, partitioned, expires]");
document.cookie = "teng=a=b"; teng(ol("teng"), "a=b", "Qiymat ichidagi =");
ochir("til"); teng([ol("til"), ol("eskitil")], [undefined, "ru"], "ochir dan keyin [til, eskitil]");
delete document.cookie; Object.defineProperty(document, "cookie", d);
--- solution
<p id="holat"></p>
<script>
  function ol(nom) {
    const boshi = encodeURIComponent(nom) + "=";
    const juft = document.cookie.split("; ").find(x => x.startsWith(boshi));
    return juft === undefined ? undefined : decodeURIComponent(juft.slice(boshi.length));
  }

  function qoy(nom, qiymat, sozlamalar = {}) {
    let satr = `${encodeURIComponent(nom)}=${encodeURIComponent(qiymat)}`;
    for (const [k, v] of Object.entries({ path: "/", samesite: "lax", ...sozlamalar })) {
      if (v === false) continue;
      satr += `; ${k}`;
      if (v !== true) satr += `=${v instanceof Date ? v.toUTCString() : v}`;
    }
    document.cookie = satr;
  }

  function ochir(nom) {
    qoy(nom, "", { "max-age": 0 });
  }

  qoy("til", "o'zbek; lotin");
  holat.textContent = ol("til");
</script>
--- hints
- document.cookie.split("; ") juftlarni beradi, startsWith("til=") esa eskitil ni o'tkazmaydi.
- Qiymatni slice(boshi.length) bilan oling: split("=") qiymat ichidagi = da buziladi.
- { path: "/", samesite: "lax", ...sozlamalar } — berilgani sukutdagidan ustun.
