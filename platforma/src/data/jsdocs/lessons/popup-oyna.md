`window.open` yangi oyna yoki varaq ochadi. Bugun u asosan tashqi xizmat orqali kirish («Google bilan kirish»), to'lov sahifasi va chop etish oynasi uchun ishlatiladi. Oddiy ma'lumot ko'rsatish uchun sahifa ichidagi `<dialog>` yaxshiroq.

## Brauzer cheklovi

Reklama oynalari suiiste'mol qilingani uchun brauzerlar oynani faqat **foydalanuvchi harakatiga** (bosish, tugma) javoban ochadi. Aks holda oyna to'siladi va `null` qaytadi:

```js
window.open("https://lodex.uz"); // sahifa yuklanganda — to'siladi

tugma.onclick = () => {
  window.open("https://lodex.uz"); // bosishga javob — ochiladi
};
```

Harakatdan keyin biroz vaqt o'tsa ham ruxsat saqlanadi, lekin uzoq emas (Chrome'da taxminan 5 soniya). `await fetch(...)` dan keyin ochish shuning uchun ba'zan ishlaydi, ba'zan yo'q. Ishonchli yo'l: oynani darhol bo'sh ochib, manzilni keyin berish.

## window.open(url, nom, parametrlar)

- **url** — manzil, bo'sh satr bo'lsa `about:blank`.
- **nom** — oyna nomi. Shu nomli oyna ochiq bo'lsa, yangisi ochilmaydi, manzil o'shanda yuklanadi. `_blank` — doim yangi.
- **parametrlar** — vergul bilan, bo'shliqsiz: `"width=500,height=600,left=100,top=80"`.

Parametr berilmasa odatda yangi varaq, o'lcham berilsa alohida oyna ochiladi. Telefonlarda har doim varaq.

O'rtaga joylash uchun hisob:

```js run
function orta(eni, boyi, ekran) {
  const left = Math.round(ekran.left + (ekran.eni - eni) / 2);
  const top = Math.round(ekran.top + (ekran.boyi - boyi) / 2);
  return `width=${eni},height=${boyi},left=${left},top=${top}`;
}
console.log(orta(500, 600, { left: 0, top: 0, eni: 1440, boyi: 900 })); // width=500,height=600,left=470,top=150
```

Amalda `ekran` o'rniga `screenX`, `screenY`, `outerWidth`, `outerHeight` olinadi.

## Ochilgan oynani boshqarish

`open` yangi oynaning `window` obyektini qaytaradi:

```js
const oyna = window.open("/tolov", "tolov", "width=500,height=600");

oyna.focus();      // oldinga chiqarish
oyna.close();      // yopish (faqat skript ochgan oyna)
oyna.closed;       // yopilganmi
oyna.location = "/tolov/karta"; // boshqa manzil
```

Shu saytning o'z sahifasi bo'lsa, `oyna.document` ga ham to'liq kirish mumkin. Boshqa sayt bo'lsa — faqat `close`, `focus`, `closed`, `postMessage` va `location` ga **yozish**.

Oyna yopilganini bildiradigan hodisa yo'q, shuning uchun `closed` vaqti-vaqti bilan tekshiriladi:

```html run height=80
<button id="och">Oyna ochish</button> <span id="holat"></span>
<script>
  och.onclick = () => {
    const oyna = window.open("", "sinov", "width=300,height=200");
    if (!oyna) {
      holat.textContent = "Brauzer oynani to'sdi";
      return;
    }
    holat.textContent = "Ochiq. Uni yopib ko'ring";
    const id = setInterval(() => {
      if (!oyna.closed) return;
      clearInterval(id);
      holat.textContent = "Yopildi";
    }, 300);
  };
</script>
```

## opener

Ochilgan sahifada `window.opener` — uni ochgan oyna. Bu ikki tomonlama aloqa beradi, lekin **xavf** ham: begona sayt `opener.location = "https://soxta-sayt..."` deb, sizning sahifangizni foydalanuvchi sezmasdan almashtirib qo'yishi mumkin. Aloqa kerak bo'lmasa, uzing:

```js
window.open(url, "_blank", "noopener");
```

`noopener` bilan `open` doim `null` qaytaradi, ya'ni `null` bu yerda «to'sildi» degani emas. `<a target="_blank">` havolalarida zamonaviy brauzerlar `opener` ni o'zi uzadi, `rel="noopener"` ni yozib qo'yish esa eskilar uchun foydali.

## Xulosa

- Oyna faqat foydalanuvchi harakatiga javoban ochiladi, natijani `null` ga tekshiring.
- `closed`, `close()`, `focus()`, `postMessage` begona oynada ham ishlaydi.
- Aloqa kerak bo'lmasa — `noopener`.

--- task
«Google bilan kirish» tugmasi uchun `kirishOynasi(url)` ni yozing. U `window.open(url, "kirish", "width=480,height=620")` bilan oyna ochib, **promise** qaytarsin. Oyna to'silsa (`null`) — `"tosildi"` xabarli xato bilan rad etilsin. Oyna yopilishi har 50 ms da tekshirilsin va yopilganda promise `"yopildi"` bilan bajarilsin, tekshiruv to'xtasin. Oyna allaqachon ochiq bo'lsa, yangisi ochilmasin: eskisi `focus()` qilinib, **o'sha promise** qaytsin.
--- page
height=90
--- starter
<button id="kir">Kirish</button> <span id="holat"></span>

<script>
  function kirishOynasi(url) {

  }

  kir.onclick = async () => {
    holat.textContent = "Kutilmoqda...";
    try {
      holat.textContent = await kirishOynasi("about:blank");
    } catch (e) {
      holat.textContent = e.message;
    }
  };
</script>
--- checks
const asl = window.open, chaqiruv = [];
let oyna = { closed: false, fokus: 0, focus() { this.fokus++; } };
window.open = (...a) => { chaqiruv.push(a); return oyna; };
const p = kirishOynasi("/kirish");
tekshir(p instanceof Promise, "kirishOynasi promise qaytarmadi");
teng(chaqiruv, [["/kirish", "kirish", "width=480,height=620"]], "window.open argumentlari");
const p2 = kirishOynasi("/kirish");
teng([chaqiruv.length, oyna.fokus, p2 === p], [1, 1, true], "Ikkinchi chaqiruv: [open soni, focus soni, o'sha promise]");
let natija = null; p.then(x => { natija = x; });
await kut(150);
teng(natija, null, "Oyna hali ochiq paytdagi natija");
let sorov = 0;
Object.defineProperty(oyna, "closed", { get() { sorov++; return true; } });
await kut(150);
teng(natija, "yopildi", "Oyna yopilgandan keyingi natija");
const n = sorov; await kut(150);
teng(sorov, n, "Yopilgandan keyin tekshiruv to'xtashi (closed o'qilishi)");
oyna = { closed: false, focus() {} };
const p3 = kirishOynasi("/kirish");
teng([chaqiruv.length, p3 !== p], [2, true], "Yopilgandan keyin yangi oyna ochilishi");
Object.defineProperty(oyna, "closed", { value: true });
await p3;
oyna = null;
let xato; try { await kirishOynasi("/x"); } catch (e) { xato = e.message; }
teng(xato, "tosildi", "To'silgan oynadagi xato");
window.open = asl;
--- solution
<button id="kir">Kirish</button> <span id="holat"></span>

<script>
  let ochiq = null;

  function kirishOynasi(url) {
    if (ochiq && !ochiq.oyna.closed) {
      ochiq.oyna.focus();
      return ochiq.kutish;
    }
    const oyna = window.open(url, "kirish", "width=480,height=620");
    if (!oyna) return Promise.reject(new Error("tosildi"));

    const kutish = new Promise(resolve => {
      const id = setInterval(() => {
        if (!oyna.closed) return;
        clearInterval(id);
        ochiq = null;
        resolve("yopildi");
      }, 50);
    });
    ochiq = { oyna, kutish };
    return kutish;
  }

  kir.onclick = async () => {
    holat.textContent = "Kutilmoqda...";
    try {
      holat.textContent = await kirishOynasi("about:blank");
    } catch (e) {
      holat.textContent = e.message;
    }
  };
</script>
--- hints
- Ochiq oyna va uning promise'ini tashqi o'zgaruvchida saqlang.
- new Promise ichida setInterval: closed true bo'lsa, clearInterval va resolve.
- async funksiya har safar yangi promise yaratadi. O'sha promise qaytishi uchun oddiy funksiya yozing.
