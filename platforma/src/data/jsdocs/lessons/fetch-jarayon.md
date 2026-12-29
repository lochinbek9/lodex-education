Katta fayl yuklanayotganda foydalanuvchi foizni ko'rishi kerak. `javob.json()` hammasi kelguncha jim turadi, lekin `javob.body` — **oqim**, uni qism-qism o'qish mumkin.

## Oqimni o'qish

```js run
async function hajm() {
  const javob = await fetch("/api/katta");
  const jami = Number(javob.headers.get("Content-Length"));
  const oquvchi = javob.body.getReader();
  let keldi = 0;

  while (true) {
    const { done, value } = await oquvchi.read();
    if (done) break;
    keldi += value.length;
    console.log(`${Math.round((keldi / jami) * 100)}%`); // 100%
  }
  return keldi;
}
hajm().then(n => console.log(n)); // 10000
```

`read()` har safar `{ done, value }` beradi: `value` — `Uint8Array`, `done` — oqim tugagani. Qismlar o'lchami oldindan ma'lum emas, tarmoqqa bog'liq.

`getReader()` oqimni egallaydi: endi `javob.json()` ishlamaydi. Ikkalasi kerak bo'lsa, `javob.clone()`.

## Natijani yig'ish

Baytlarni o'zimiz birlashtiramiz. Eng qulayi — qismlar massivini `Blob` yoki `Response` ga berish:

```js run
async function yukla(url) {
  const javob = await fetch(url);
  const qismlar = [];
  const oquvchi = javob.body.getReader();
  for (let q; !(q = await oquvchi.read()).done; ) qismlar.push(q.value);
  return new Response(new Blob(qismlar)).json();
}
yukla("/api/foydalanuvchilar/2").then(x => console.log(x.shahar)); // Samarqand
```

Matnni qism kelishi bilan ko'rsatish kerak bo'lsa (sun'iy intellekt javoblari shunday chiqadi), `TextDecoder` va `stream: true`:

```js run
async function matn() {
  const javob = await fetch("/api/matn");
  const dec = new TextDecoder();
  const oquvchi = javob.body.getReader();
  let natija = "";
  for (let q; !(q = await oquvchi.read()).done; ) natija += dec.decode(q.value, { stream: true });
  return natija + dec.decode();
}
matn().then(s => console.log(s.length)); // 32
```

## Content-Length bo'lmasa

Bu sarlavha bo'lmasligi mumkin: server javobni oqim qilib yuborsa yoki boshqa manbadan kelganda ruxsat berilmasa. Unda `Number(null)` nol bo'lib, foiz `Infinity` chiqadi. Foiz o'rniga kelgan kilobaytlarni ko'rsating.

Yana bir nozik joy: javob **siqilgan** (gzip, br) bo'lsa, `Content-Length` siqilgan hajm, siz sanayotganingiz esa ochilgan baytlar. Foiz 100 dan oshib ketishi mumkin, uni `Math.min` bilan cheklang.

## Yuborish jarayoni

`fetch` **yuborish** jarayonini ko'rsata olmaydi. Buning uchun `XMLHttpRequest` kerak, u alohida mavzuda.

## Xulosa

- `javob.body.getReader()` va `read()` — qism-qism o'qish.
- Jami hajm `Content-Length` da, lekin u bo'lmasligi mumkin.
- Yuborish jarayoni — faqat `XMLHttpRequest`.

--- task
`yukla(url, jarayon)` ni yozing. Javob `ok` bo'lmasa — `HTTP 404` ko'rinishidagi xato. Aks holda tanani qism-qism o'qib, har qismdan keyin `jarayon({ keldi, jami, foiz })` ni chaqirsin: `jami` — `Content-Length` (bo'lmasa `null`), `foiz` — butun son, 100 dan oshmaydi (`jami` noma'lum bo'lsa `null`). Oxirida hamma baytlardan iborat, turi javob `Content-Type` iga teng `Blob` qaytarsin.
--- starter
async function yukla(url, jarayon) {

}

yukla("/api/katta", x => console.log(x)).then(b => console.log(b?.size));
--- checks
const holat = [];
const b = await yukla("/api/katta", x => holat.push(x));
tekshir(b instanceof Blob, "yukla Blob qaytarmadi");
teng([b.size, b.type], [10000, "text/plain"], "Blob [hajmi, turi]");
teng((await b.text()).slice(1999, 2001), "12", "Qismlar tartibi (1999–2000-belgilar)");
teng(holat.map(x => x.foiz), [20, 40, 60, 80, 100], "Foizlar");
teng(holat[0], { keldi: 2000, jami: 10000, foiz: 20 }, "Birinchi jarayon qiymati");
let e1; try { await yukla("/api/yoq", () => {}); } catch (e) { e1 = e.message; }
teng(e1, "HTTP 404", "404 dagi xato");
const asl = globalThis.fetch;
const yasa = h => async () => new Response("abcd", { headers: h });
const h2 = [];
globalThis.fetch = yasa({ "Content-Type": "text/x" });
await yukla("/x", x => h2.push(x));
globalThis.fetch = yasa({ "Content-Length": "2" });
await yukla("/x", x => h2.push(x));
globalThis.fetch = asl;
teng(h2, [{ keldi: 4, jami: null, foiz: null }, { keldi: 4, jami: 2, foiz: 100 }], "Content-Length bo'lmaganda va kam bo'lganda");
--- solution
async function yukla(url, jarayon) {
  const javob = await fetch(url);
  if (!javob.ok) throw new Error(`HTTP ${javob.status}`);

  const uzunlik = javob.headers.get("Content-Length");
  const jami = uzunlik === null ? null : Number(uzunlik);
  const oquvchi = javob.body.getReader();
  const qismlar = [];
  let keldi = 0;

  while (true) {
    const { done, value } = await oquvchi.read();
    if (done) break;
    qismlar.push(value);
    keldi += value.length;
    const foiz = jami ? Math.min(100, Math.round((keldi / jami) * 100)) : null;
    jarayon({ keldi, jami, foiz });
  }
  return new Blob(qismlar, { type: javob.headers.get("Content-Type") ?? "" });
}

yukla("/api/katta", x => console.log(x)).then(b => console.log(b?.size));
--- expected
{ keldi: 2000, jami: 10000, foiz: 20 }
{ keldi: 4000, jami: 10000, foiz: 40 }
{ keldi: 6000, jami: 10000, foiz: 60 }
{ keldi: 8000, jami: 10000, foiz: 80 }
{ keldi: 10000, jami: 10000, foiz: 100 }
10000
--- hints
- headers.get yo'q sarlavha uchun null beradi. Number(null) esa 0, shuning uchun oldin null ni tekshiring.
- while (true) ichida const { done, value } = await oquvchi.read().
- new Blob(qismlar, { type }) hamma qismni birlashtiradi.
