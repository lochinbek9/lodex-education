`fetch` ning ikkinchi argumentida `method`, `headers`, `body`, `signal` dan tashqari yana o'nga yaqin sozlama bor. Ko'pi kamdan-kam kerak, lekin borligini bilish foydali.

```js
fetch(url, {
  method: "GET",
  headers: {},
  body: undefined,
  mode: "cors",               // same-origin, no-cors
  credentials: "same-origin", // omit, include
  cache: "default",           // no-store, reload, no-cache, force-cache, only-if-cached
  redirect: "follow",         // manual, error
  referrerPolicy: "strict-origin-when-cross-origin",
  integrity: "",
  keepalive: false,
  priority: "auto",           // high, low
  signal: undefined,
});
```

## Request obyekti

Sozlamalarni `Request` ga yig'ib, tekshirish, nusxalash va qayta ishlatish mumkin:

```js run
const s = new Request("https://lodex.uz/api", {
  method: "POST",
  body: JSON.stringify({ a: 1 }),
  headers: { "Content-Type": "application/json" },
});
console.log(s.method, s.headers.get("content-type"), s.redirect); // POST application/json follow
s.clone().json().then(x => console.log(x)); // { a: 1 }
```

`fetch(s)` uni yuboradi. Tana bir marta o'qiladi, qayta yuborish kerak bo'lsa `clone()`.

## cache

HTTP kesh odatda serverning `Cache-Control` sarlavhasiga bo'ysunadi. O'zgartirish mumkin:

- `"no-store"` — keshga umuman qaramaydi va yozmaydi: balans, kurslar;
- `"reload"` — serverdan oladi, keshni yangilaydi;
- `"no-cache"` — keshdagini ishlatishdan oldin serverdan «o'zgardimi?» deb so'raydi;
- `"force-cache"` — eskirgan bo'lsa ham keshdan.

Nomlar chalg'itadi: `no-cache` «keshsiz» degani **emas**.

Manzilga `?t=${Date.now()}` qo'shish ham uchraydi, lekin u keshni keraksiz nusxalar bilan to'ldiradi.

## credentials

Cookie va HTTP kirish ma'lumotlari: `"same-origin"` (sukut) — faqat o'z saytimizga, `"include"` — boshqasiga ham, `"omit"` — hech qachon.

## redirect

`"follow"` — server yo'naltirsa, brauzer o'zi boradi; `javob.redirected` va `javob.url` yakuniy manzilni aytadi. `"error"` — yo'naltirish xato hisoblanadi. `"manual"` — brauzerda javob o'qib bo'lmaydigan holda keladi, asosan service worker uchun.

## referrerPolicy

So'rov bilan `Referer` sarlavhasi ketadi: qaysi sahifadan kelgani. Manzilda maxfiy narsa bo'lsa (`/parol-tiklash?kod=...`), uni cheklash kerak. Sukut holat o'z saytiga to'liq manzilni, boshqasiga faqat manbani yuboradi. `"no-referrer"` — hech narsa.

## integrity

Fayl kutilganidan o'zgarmaganini tekshirish: `integrity: "sha256-..."`. Xesh mos kelmasa, `fetch` rad etiladi. `<script integrity>` ham shu, CDN'dan kutubxona ulaganda foydali.

## keepalive

Sahifa yopilayotganda yuborilgan so'rov odatda uziladi. `keepalive: true` uni oxiriga yetkazadi:

```js
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    fetch("/statistika", { method: "POST", body: JSON.stringify(hisobot), keepalive: true });
  }
});
```

Tana hajmi 64 KB bilan cheklangan va javobni o'qiy olmaysiz. `navigator.sendBeacon(url, malumot)` ham shu ish uchun.

## Xulosa

- Kundalik: `method`, `headers`, `body`, `signal`, ba'zan `credentials` va `cache`.
- `no-store` — keshsiz, `no-cache` — tekshirib ishlatish.
- Sahifa yopilishida — `keepalive`.

--- task
Loyiha uchun `mijoz(asos, umumiy)` yarating: u `sorov(yol, sozlama)` funksiyasini qaytarsin. U `fetch` ni **`Request` obyekti** bilan chaqirsin: manzil `asos` va `yol` dan (`new URL(yol, asos)`), sozlamalar `umumiy` ustiga `sozlama` qo'yilib; `headers` esa **birlashsin** (nomlar registriga qaramay, `sozlama` dagisi ustun). `sozlama.json` berilsa: tana JSON, `Content-Type` JSON va usul ko'rsatilmagan bo'lsa `POST`. Kirish obyektlari o'zgarmasin.
--- starter
function mijoz(asos, umumiy = {}) {

}

const sorov = mijoz("https://mashq.uz/api/", { cache: "no-store", headers: { "X-Til": "uz" } });
sorov?.("aks", { json: { a: 1 }, headers: { "x-til": "ru" } }).then(async j => console.log(await j.json()));
--- checks
const asl = globalThis.fetch, k = [];
globalThis.fetch = async r => { k.push(r); return new Response("ok"); };
try {
  const umumiy = { redirect: "error", headers: { "X-Til": "uz", Accept: "text/x" } }, nusxa = structuredClone(umumiy);
  const s = mijoz("https://a.uz/api/", umumiy);
  tekshir(typeof s === "function", "mijoz funksiya qaytarmadi");
  const j = await s("kurs?id=1");
  tekshir(j instanceof Response, "sorov fetch javobini qaytarmadi");
  teng(await j.text(), "ok", "sorov fetch javobini qaytarishi");
  tekshir(k[0] instanceof Request, "fetch ga Request obyekti berilmadi");
  teng([k[0].url, k[0].method, k[0].redirect, k[0].headers.get("x-til")], ["https://a.uz/api/kurs?id=1", "GET", "error", "uz"], "Oddiy so'rov [url, usul, redirect, x-til]");
  const soz = { json: { a: 1 }, headers: { "x-til": "ru" }, redirect: "follow" }, n2 = structuredClone(soz);
  await s("kurs", soz);
  const r = k[1];
  teng([r.method, r.redirect, r.headers.get("x-til"), r.headers.get("accept"), r.headers.get("content-type"), await r.text()], ["POST", "follow", "ru", "text/x", "application/json", '{"a":1}'], "JSON so'rov [usul, redirect, x-til, accept, content-type, tana]");
  await s("kurs", { json: [], method: "PUT" });
  teng(k[2].method, "PUT", "Ko'rsatilgan usul saqlanishi");
  teng([umumiy, soz], [nusxa, n2], "Kirish obyektlari o'zgarmasligi");
  await mijoz("https://a.uz")("/x");
  teng(k[3].url, "https://a.uz/x", "Umumiy sozlamasiz mijoz");
} finally { globalThis.fetch = asl; }
--- solution
function mijoz(asos, umumiy = {}) {
  return (yol, { json, ...sozlama } = {}) => {
    const headers = new Headers(umumiy.headers);
    new Headers(sozlama.headers).forEach((qiymat, nom) => headers.set(nom, qiymat));

    const hammasi = { ...umumiy, ...sozlama, headers };
    if (json !== undefined) {
      headers.set("Content-Type", "application/json");
      hammasi.body = JSON.stringify(json);
      hammasi.method ??= "POST";
    }
    return fetch(new Request(new URL(yol, asos), hammasi));
  };
}

const sorov = mijoz("https://mashq.uz/api/", { cache: "no-store", headers: { "X-Til": "uz" } });
sorov?.("aks", { json: { a: 1 }, headers: { "x-til": "ru" } }).then(async j => console.log(await j.json()));
--- expected
{ usul: 'POST', sorov: {}, turi: 'application/json', tana: '{"a":1}' }
--- hints
- Headers nomlarni registrsiz solishtiradi: umumiy.headers dan yangi Headers yasab, ustiga set bilan yozing.
- { json, ...sozlama } bilan json ni ajratib oling, u Request sozlamasi emas.
- hammasi.method ??= "POST" faqat ko'rsatilmagan bo'lsa qo'yadi.
