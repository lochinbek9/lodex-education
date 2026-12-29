Sahifani qayta yuklamasdan serverdan ma'lumot olish yoki yuborish uchun `fetch` ishlatiladi. Ro'yxatni yangilash, qidiruv takliflari, formani yuborish — hammasi shu.

Bu bo'limdagi misollar darslikning **mashq serveri** bilan ishlaydi: `/api/...` manzillari haqiqiy serverdek javob beradi, lekin tarmoqqa chiqilmaydi. Kodning o'zi haqiqiy saytdagidek.

## Oddiy so'rov

Javob ikki bosqichda olinadi:

```js run
async function yukla() {
  const javob = await fetch("/api/foydalanuvchilar/1"); // 1: holat va sarlavhalar keldi
  console.log(javob.status, javob.ok); // 200 true
  const odam = await javob.json();     // 2: tana to'liq o'qildi
  console.log(odam.ism);               // Aziza
}
yukla();
```

Birinchi `await` dan keyin tana hali kelayotgan bo'lishi mumkin, shuning uchun uni o'qish ham promise.

## Xatolar: eng ko'p adashiladigan joy

`fetch` 404 yoki 500 da **xato bermaydi**! U faqat javob umuman kelmasa (internet yo'q, manzil noto'g'ri, CORS) rad etiladi. Shuning uchun `ok` (status 200–299) ni o'zingiz tekshirasiz:

```js run
async function sinab(url) {
  try {
    const javob = await fetch(url);
    if (!javob.ok) throw new Error(`Server javobi: ${javob.status}`);
    console.log("keldi");
  } catch (e) {
    console.log(e.name, e.message);
  }
}

sinab("/api/yoq")                      // Error Server javobi: 404
  .then(() => sinab("/api/uzilgan"));  // TypeError Failed to fetch
```

Tarmoq xatosining matni brauzerga qarab farq qiladi, unga emas, `TypeError` turiga tayaning.

## Tanani o'qish

| Metod | Natija |
| --- | --- |
| `javob.json()` | JSON'dan obyekt |
| `javob.text()` | Matn |
| `javob.blob()` | Fayl, rasm |
| `javob.arrayBuffer()` | Baytlar |
| `javob.formData()` | Forma ma'lumoti |
| `javob.body` | Oqim, qism-qism o'qish uchun |

Tana faqat **bir marta** o'qiladi. Ikki marta kerak bo'lsa, oldin `javob.clone()`:

```js run
fetch("/api/matn")
  .then(async javob => {
    console.log(await javob.text()); // Salom, bu serverdan kelgan matn.
    console.log(javob.bodyUsed);     // true
    await javob.text();
  })
  .catch(e => console.log(e.name)); // TypeError
```

## Sarlavhalar

`javob.headers` — `Map` ga o'xshash obyekt, nomlar registrga bog'liq emas:

```js run
fetch("/api/foydalanuvchilar").then(j => {
  console.log(j.headers.get("content-type")); // application/json; charset=utf-8
});
```

So'rovga sarlavha qo'shish — `headers` sozlamasi. `Host`, `Cookie`, `Referer`, `Content-Length` kabilarni o'zgartirib bo'lmaydi, ularni brauzer boshqaradi.

## Ma'lumot yuborish

```js run
async function qosh(odam) {
  const javob = await fetch("/api/foydalanuvchilar", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(odam),
  });
  console.log(javob.status, await javob.json()); // 201 { id: 4, ism: 'Jasur' }
}
qosh({ ism: "Jasur" });
```

`Content-Type` ni unutmang: satr yuborilganda brauzer `text/plain` deb qo'yadi va ko'p serverlar uni JSON deb o'qimaydi. `body` ga obyektning o'zini berish ham tez-tez uchraydigan xato: serverga `[object Object]` ketadi.

Usullar: `GET` — olish, `POST` — yaratish, `PUT` — to'liq almashtirish, `PATCH` — qisman o'zgartirish, `DELETE` — o'chirish. `GET` da `body` bo'lmaydi.

## Bir vaqtda bir nechta so'rov

Bir-biriga bog'liq bo'lmagan so'rovlarni ketma-ket kutmang:

```js run
async function ismlar(idlar) {
  const javoblar = await Promise.all(idlar.map(id => fetch(`/api/foydalanuvchilar/${id}`)));
  const odamlar = await Promise.all(javoblar.map(j => j.json()));
  return odamlar.map(x => x.ism);
}
ismlar([1, 2, 3]).then(x => console.log(x)); // [ 'Aziza', 'Bobur', 'Dilnoza' ]
```

## Xulosa

- `await fetch` — javob boshi, `await javob.json()` — tanasi.
- 404 va 500 xato emas: `javob.ok` ni tekshiring.
- JSON yuborish: `method`, `Content-Type`, `JSON.stringify`.

--- task
`sorov(url, { usul, tana })` yordamchisini yozing (ikkinchi argument ixtiyoriy). `usul` berilmasa: `tana` bor bo'lsa `POST`, yo'q bo'lsa `GET`. `tana` JSON qilib, to'g'ri `Content-Type` bilan yuborilsin. Muvaffaqiyatda JSON natija, 204 da `null` qaytsin. `ok` bo'lmasa — xato tashlansin: `status` xossasi bilan, xabari server JSON'idagi `xato` matni, u bo'lmasa (yoki tana JSON bo'lmasa) `HTTP 500` ko'rinishida. `hammasi(idlar)` foydalanuvchilarni **bir vaqtda** so'rab, topilmaganlari o'rniga `null` qo'ysin; boshqa xatolar tashqariga chiqsin.
--- starter
async function sorov(url, { usul, tana } = {}) {

}

async function hammasi(idlar) {

}

async function sina() {
  console.log(await sorov("/api/foydalanuvchilar", { tana: { ism: "Jasur" } }));
  console.log(await hammasi([1, 99]));
}
sina();
--- checks
teng((await sorov("/api/foydalanuvchilar/2"))?.ism, "Bobur", "GET natijasidagi ism");
teng(await sorov("/api/foydalanuvchilar", { tana: { ism: "Jasur" } }), { id: 4, ism: "Jasur" }, "POST natijasi");
const aks = await sorov("/api/aks", { usul: "PUT", tana: { a: 1 } });
teng([aks.usul, aks.turi, aks.tana], ["PUT", "application/json", '{"a":1}'], "PUT so'rovi [usul, Content-Type, tana]");
teng((await sorov("/api/aks")).usul, "GET", "Tanasiz so'rov usuli");
teng(await sorov("/api/foydalanuvchilar/1", { usul: "DELETE" }), null, "204 javob");
const xato = async (...a) => { try { await sorov(...a); return "xato chiqmadi"; } catch (e) { return [e.message, e.status]; } };
teng(await xato("/api/foydalanuvchilar/99"), ["Topilmadi", 404], "404 dagi xato [xabar, status]");
teng(await xato("/api/foydalanuvchilar", { tana: {} }), ["ism kiritilmagan", 400], "400 dagi xato [xabar, status]");
teng(await xato("/api/xato"), ["HTTP 500", 500], "JSON bo'lmagan 500 [xabar, status]");
teng((await hammasi([1, 99, 3])).map(x => x?.ism ?? null), ["Aziza", null, "Dilnoza"], "hammasi([1, 99, 3])");
const asl = globalThis.fetch; let ochiq = 0, eng = 0;
globalThis.fetch = async (...a) => { eng = Math.max(eng, ++ochiq); try { return await asl(...a); } finally { ochiq--; } };
await hammasi([1, 2, 3]);
teng(eng, 3, "Bir vaqtda ochiq so'rovlar soni");
globalThis.fetch = async () => { throw new TypeError("uzildi"); };
let t; try { await hammasi([1]); } catch (e) { t = e.message; }
globalThis.fetch = asl;
teng(t, "uzildi", "Tarmoq xatosi tashqariga chiqishi");
--- solution
async function sorov(url, { usul, tana } = {}) {
  const sozlama = { method: usul ?? (tana === undefined ? "GET" : "POST") };
  if (tana !== undefined) {
    sozlama.headers = { "Content-Type": "application/json" };
    sozlama.body = JSON.stringify(tana);
  }
  const javob = await fetch(url, sozlama);

  if (!javob.ok) {
    const malumot = await javob.json().catch(() => null);
    const xato = new Error(malumot?.xato ?? `HTTP ${javob.status}`);
    xato.status = javob.status;
    throw xato;
  }
  return javob.status === 204 ? null : javob.json();
}

async function hammasi(idlar) {
  return Promise.all(idlar.map(async id => {
    try {
      return await sorov(`/api/foydalanuvchilar/${id}`);
    } catch (e) {
      if (e.status === 404) return null;
      throw e;
    }
  }));
}

async function sina() {
  console.log(await sorov("/api/foydalanuvchilar", { tana: { ism: "Jasur" } }));
  console.log(await hammasi([1, 99]));
}
sina();
--- expected
{ id: 4, ism: 'Jasur' }
[ { id: 1, ism: 'Aziza', shahar: 'Toshkent' }, null ]
--- hints
- Xato tanasi JSON bo'lmasligi mumkin: javob.json().catch(() => null).
- throw dan oldin new Error(...) yaratib, status xossasini qo'shing.
- hammasi: Promise.all va map, har so'rov ichida alohida try/catch. 404 da null, boshqasini qayta throw qiling.
