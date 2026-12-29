Sahifa bir lahzada emas, bosqichma-bosqich tayyor bo'ladi. Har bosqichning o'z hodisasi bor:

| Hodisa | Qayerda | Qachon |
| --- | --- | --- |
| `DOMContentLoaded` | `document` | HTML o'qildi, DOM daraxti tayyor. Rasmlar hali yuklanayotgan bo'lishi mumkin |
| `load` | `window` | Hamma narsa: rasm, uslub, freymlar |
| `visibilitychange` | `document` | Sahifa yashirildi yoki yana ko'rindi |
| `pagehide` | `window` | Sahifadan ketilmoqda |
| `beforeunload` | `window` | Ketishdan oldin so'rash imkoni |

## DOMContentLoaded

Kod elementlar bilan ishlashi mumkin bo'lgan eng erta payt:

```html run height=60
<script>
  document.addEventListener("DOMContentLoaded", () => {
    console.log(document.getElementById("p").textContent); // Matn
  });
  console.log(document.getElementById("p")); // null
</script>
<p id="p">Matn</p>
```

- Faqat `addEventListener` bilan ishlaydi, `ondomcontentloaded` xossasi yo'q.
- Oddiy `<script>` lar tugashini **kutadi**: sahifadagi sekin tashqi skript bu hodisani ham kechiktiradi.
- Uslub fayli (`<link>`) o'zi uni ushlab turmaydi, lekin undan keyin turgan skript uslubni kutadi.

`<script type="module">` va `defer` li skriptlar DOM tayyor bo'lgandan keyin, shu hodisadan **oldin** ishlaydi. Ular uchun bu hodisani tinglash shart emas.

## load

Rasmning haqiqiy o'lchami kerak bo'lsa:

```html run height=80
<img id="r" src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='40'%3E%3Crect width='60' height='40' fill='teal'/%3E%3C/svg%3E" alt="Yashil to'rtburchak">
<script>
  window.addEventListener("load", () => {
    const r = document.getElementById("r");
    console.log(r.naturalWidth, r.naturalHeight); // 60 40
  });
</script>
```

Oddiy tugmalarni `load` da ulamang: foydalanuvchi og'ir rasm yuklanguncha ishlamaydigan sahifani ko'radi.

## readyState

Kodingiz hodisadan **keyin** ishga tushishi mumkin, masalan, keyinroq qo'shilgan skriptda. O'tib ketgan hodisa qayta kelmaydi, shuning uchun holat tekshiriladi:

```html run height=0
<script>
  function tayyorda(ish) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ish);
    else ish();
  }
  console.log(document.readyState); // loading
  tayyorda(() => console.log(document.readyState)); // interactive
</script>
```

`loading` → `interactive` (DOM tayyor) → `complete` (hammasi yuklandi).

## Ketish paytida saqlash

Telefonda sahifa ko'pincha «yopilmaydi»: foydalanuvchi boshqa ilovaga o'tadi va tizim sahifani jimgina o'chiradi. Shuning uchun ma'lumotni saqlashning ishonchli payti — `visibilitychange`:

```js
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    navigator.sendBeacon("/statistika", JSON.stringify(malumot));
  }
});
```

`sendBeacon` so'rovni sahifa yopilgandan keyin ham yetkazadi. `unload` hodisasini ishlatmang: u ishonchsiz, brauzerlar undan voz kechmoqda va u «Orqaga» tugmasidagi tez ochilishni (bfcache) buzadi.

## beforeunload

Saqlanmagan o'zgarish bor bo'lsa, brauzer «Rostdan chiqasizmi?» deb so'raydi:

```js
window.addEventListener("beforeunload", e => {
  if (saqlanmagan) e.preventDefault();
});
```

O'z matningizni yozib bo'lmaydi, firibgarlar tufayli brauzer uni ko'rsatmaydi. Oyna foydalanuvchi sahifada biror narsa bosgan bo'lsagina chiqadi. Uni **faqat** saqlanmagan ma'lumot borligida ishlating.

## Xulosa

- DOM bilan ishlash — `DOMContentLoaded` (yoki `defer`, modul), rasm o'lchami — `load`.
- Kech qo'shilgan kod `readyState` ni tekshirsin.
- Ketishda saqlash — `visibilitychange` va `sendBeacon`.

--- task
`tayyor()` va'da qaytarsin: DOM tayyor bo'lganda bajarilsin, **allaqachon** tayyor bo'lsa ham osilib qolmasin. Yana qoralama saqlagich yozing: `#matn` ga yozilganda hech narsa saqlanmasin, sahifa yashirilganda (`visibilitychange`, `hidden`) matn o'zgargan bo'lsa `saqla(matn)` chaqirilsin, o'zgarmagan bo'lsa chaqirilmasin. Saqlanmagan o'zgarish bor paytdagina `beforeunload` bekor qilinsin.
--- page
height=130
--- starter
<script>
  let saqla = matn => console.log("Saqlandi:", matn);

  function tayyor() {

  }

  tayyor()?.then(() => {
    const maydon = document.getElementById("matn");

  });
</script>
<textarea id="matn" rows="3">Boshlang'ich</textarea>
--- checks
const iz = [], m = document.getElementById("matn");
saqla = x => iz.push(x);
let holat = "visible";
Object.defineProperty(document, "visibilityState", { get: () => holat, configurable: true });
Object.defineProperty(document, "hidden", { get: () => holat === "hidden", configurable: true });
const almash = x => { holat = x; hodisa(document, "visibilitychange"); return iz.splice(0); };
const ket = () => { const e = new Event("beforeunload", { cancelable: true }); dispatchEvent(e); return e.defaultPrevented; };
const yoz = x => { m.value = x; hodisa(m, "input"); };
tekshir(tayyor() instanceof Promise, "tayyor() va'da qaytarsin");
teng(await Promise.race([tayyor().then(() => "bajarildi"), kut(300).then(() => "osilib qoldi")]), "bajarildi", "Yuklanib bo'lgan sahifada tayyor()");
teng([almash("hidden"), ket()], [[], false], "O'zgarishsiz: [saqlangan, beforeunload bekor qilindimi]");
almash("visible"); yoz("Yangi matn");
teng([iz.splice(0), ket()], [[], true], "Yozilganda: [saqlangan, beforeunload bekor qilindimi]");
teng(almash("visible"), [], "Sahifa ko'rinib turganda");
teng([almash("hidden"), ket()], [["Yangi matn"], false], "Yashirilganda");
almash("visible");
teng(almash("hidden"), [], "Yana yashirilganda (o'zgarish yo'q)");
--- solution
<script>
  let saqla = matn => console.log("Saqlandi:", matn);

  function tayyor() {
    return new Promise(bajar => {
      if (document.readyState !== "loading") bajar();
      else document.addEventListener("DOMContentLoaded", () => bajar(), { once: true });
    });
  }

  tayyor()?.then(() => {
    const maydon = document.getElementById("matn");
    let saqlangan = maydon.value;

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState !== "hidden" || maydon.value === saqlangan) return;
      saqlangan = maydon.value;
      saqla(saqlangan);
    });

    window.addEventListener("beforeunload", e => {
      if (maydon.value !== saqlangan) e.preventDefault();
    });
  });
</script>
<textarea id="matn" rows="3">Boshlang'ich</textarea>
--- hints
- readyState "loading" bo'lmasa, DOM allaqachon tayyor: va'dani darhol bajaring.
- Oxirgi saqlangan matnni o'zgaruvchida tuting va maydon qiymati bilan solishtiring. Alohida «o'zgardi» belgisi ham, input ishlovchisi ham kerak emas.
- visibilitychange ko'ringanda ham keladi: visibilityState ni tekshiring.
