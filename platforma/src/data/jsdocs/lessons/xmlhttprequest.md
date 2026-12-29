`XMLHttpRequest` — `fetch` dan oldingi usul. Yangi kodda u ikki holatda kerak: eski loyihani o'qish va **yuborish jarayonini** foizda ko'rsatish, buni `fetch` qila olmaydi. Nomidagi XML tarixiy, u har qanday ma'lumot bilan ishlaydi.

## Oddiy so'rov

```js run
const xhr = new XMLHttpRequest();
xhr.open("GET", "/api/foydalanuvchilar/1"); // sozlash, hali yuborilmadi
xhr.responseType = "json";
xhr.onload = () => console.log(xhr.status, xhr.response.ism); // 200 Aziza
xhr.onerror = () => console.log("Tarmoq xatosi");
xhr.send();
```

To'rt qadam: yaratish, `open(usul, url)`, ishlovchilar, `send(tana)`.

Hodisalar:

- `load` — javob keldi, **404 va 500 ham** shu yerga tushadi, `status` ni tekshiring;
- `error` — so'rov umuman o'tmadi;
- `progress` — javob kelmoqda;
- `timeout` — `xhr.timeout = ms` dan oshdi;
- `abort` — `xhr.abort()` chaqirildi;
- `loadend` — har qanday yakundan keyin.

## Javob

`responseType` ni `send` dan oldin qo'ying: `""` yoki `"text"`, `"json"`, `"blob"`, `"arraybuffer"`. Natija `xhr.response` da. JSON buzuq bo'lsa, xato chiqmaydi, `response` `null` bo'ladi.

Eski kodda `xhr.responseText` va `JSON.parse` uchraydi.

## readyState

Eski kodning yana bir belgisi: holat raqami va `onreadystatechange`:

```js run
const xhr = new XMLHttpRequest();
xhr.onreadystatechange = () => {
  if (xhr.readyState === 4 && xhr.status === 200) console.log(xhr.responseText); // Salom, bu serverdan kelgan matn.
};
xhr.open("GET", "/api/matn");
xhr.send();
```

0 — yaratildi, 1 — ochildi, 2 — sarlavhalar keldi, 3 — tana kelmoqda, 4 — tugadi. Bugun `load` va `error` yetadi.

## Sarlavhalar

`xhr.setRequestHeader("Content-Type", "application/json")` — `open` dan **keyin**. O'qish — `getResponseHeader(nom)` va `getAllResponseHeaders()`. Qo'shilgan sarlavhani olib tashlab bo'lmaydi, qayta chaqiruv qiymat ustiga qo'shiladi.

## Yuborish jarayoni

`xhr.upload` — yuborish qismiga tegishli alohida obyekt:

```js run
const xhr = new XMLHttpRequest();
xhr.upload.onprogress = e => {
  if (e.lengthComputable) console.log(`${Math.round((e.loaded / e.total) * 100)}%`); // 100%
};
xhr.onload = () => console.log("tugadi", xhr.status); // tugadi 200
xhr.open("POST", "/api/aks");
xhr.send(new Blob(["x".repeat(4000)]));
```

`xhr.onprogress` — javobni **olish**, `xhr.upload.onprogress` — **yuborish**. Ko'pincha ikkinchisi kerak bo'lgani holda birinchisi yoziladi.

100 % — ma'lumot ketdi degani, server ishlov berib bo'ldi degani emas. Yakunni `load` aytadi.

## Sinxron so'rov

`open(usul, url, false)` sahifani javob kelguncha qotirib qo'yadi. Eskirgan, ishlatmang.

## Xulosa

- `open` → ishlovchilar → `send`.
- `load` status'dan qat'i nazar ishlaydi, `error` faqat tarmoq xatosi.
- Yuborish foizi — `xhr.upload.onprogress`.

--- task
`yubor(url, tana, { jarayon, signal, muddat })` ni `XMLHttpRequest` bilan yozing (sozlamalar ixtiyoriy). `POST` yuboradi, promise qaytaradi: status 200–299 bo'lsa — JSON'dan ochilgan javob, aks holda `HTTP 500` xatosi. Tarmoq xatosida `Tarmoq xatosi`, muddat o'tsa `Vaqt tugadi` xabarli xato. `jarayon` yuborish foizini (butun son) olsin. `signal` bekor qilinsa, so'rov `abort()` qilinib, promise `signal.reason` bilan rad etilsin (oldindan bekor qilingan bo'lsa, so'rov yuborilmasin).
--- starter
function yubor(url, tana, { jarayon, signal, muddat = 0 } = {}) {

}

yubor("/api/aks", "salom", { jarayon: x => console.log(`${x}%`) })?.then(x => console.log(x.usul, x.tana));
--- checks
const foiz = [];
const p = yubor("/api/aks", "x".repeat(400), { jarayon: x => foiz.push(x) });
tekshir(typeof p?.then === "function", "yubor promise qaytarmadi");
const r = await p;
teng([r?.usul, r?.tana?.length], ["POST", 400], "Javob [usul, tana uzunligi]");
teng(foiz, [25, 50, 75, 100], "Yuborish foizlari");
const xato = async (...a) => { try { await yubor(...a); return "xato chiqmadi"; } catch (e) { return e?.message ?? e; } };
teng(await xato("/api/xato", "a"), "HTTP 500", "500 javob");
teng(await xato("/api/uzilgan", "a"), "Tarmoq xatosi", "Uzilgan tarmoq");
teng(await xato("/api/sekin", "a", { muddat: 120 }), "Vaqt tugadi", "Muddat o'tganda");
const c = new AbortController(); setTimeout(() => c.abort("yetarli"), 60);
teng(await xato("/api/sekin", "a", { signal: c.signal }), "yetarli", "Bekor qilinganda");
let ketdi = 0; const asl = XMLHttpRequest.prototype.send;
XMLHttpRequest.prototype.send = function (...a) { ketdi++; return asl.apply(this, a); };
teng([await xato("/api/aks", "a", { signal: AbortSignal.abort("avval") }), ketdi], ["avval", 0], "Oldindan bekor qilingan signal [xato, yuborilgan so'rovlar]");
XMLHttpRequest.prototype.send = asl;
--- solution
function yubor(url, tana, { jarayon, signal, muddat = 0 } = {}) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(signal.reason);
      return;
    }
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);
    xhr.responseType = "json";
    xhr.timeout = muddat;

    xhr.upload.onprogress = e => {
      if (e.lengthComputable) jarayon?.(Math.round((e.loaded / e.total) * 100));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) resolve(xhr.response);
      else reject(new Error(`HTTP ${xhr.status}`));
    };
    xhr.onerror = () => reject(new Error("Tarmoq xatosi"));
    xhr.ontimeout = () => reject(new Error("Vaqt tugadi"));
    xhr.onabort = () => reject(signal.reason);
    signal?.addEventListener("abort", () => xhr.abort(), { once: true });

    xhr.send(tana);
  });
}

yubor("/api/aks", "salom", { jarayon: x => console.log(`${x}%`) })?.then(x => console.log(x.usul, x.tana));
--- expected
20%
60%
80%
100%
POST salom
--- hints
- Hodisalarga asoslangan API'ni new Promise ichiga o'rang: onload da resolve yoki reject.
- Foiz xhr.upload.onprogress da, xhr.onprogress da emas.
- signal: abort hodisasida xhr.abort(), xhr.onabort da reject(signal.reason).
