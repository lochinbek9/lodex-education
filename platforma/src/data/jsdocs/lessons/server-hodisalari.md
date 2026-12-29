Ma'lumot faqat **serverdan brauzerga** oqadigan bo'lsa (narxlar, bildirishnomalar, jarayon holati, sun'iy intellekt javobi), WebSocket ortiqcha. `EventSource` oddiy HTTP ustida ishlaydi va **o'zi qayta ulanadi**.

## Ishlatish

```js run
const oqim = new EventSource("/api/oqim");
let soni = 0;

oqim.onmessage = e => {
  console.log(e.data, e.lastEventId); // 1-xabar 1
  if (++soni === 3) oqim.close();
};
oqim.addEventListener("narx", e => {
  console.log("dollar:", JSON.parse(e.data).dollar); // dollar: 12003
});
oqim.onerror = () => console.log("uzildi, qayta ulanmoqda", oqim.readyState); // uzildi, qayta ulanmoqda 0
```

Mashq serveri har uch xabardan keyin ulanishni uzadi. Kodda qayta ulanish yo'q, lekin xabarlar davom etdi: buni brauzer qildi.

`close()` qilinmasa, oqim sahifa yopilguncha davom etadi.

## Server nima yuboradi

`Content-Type: text/event-stream` va oddiy matn. Xabarlar **bo'sh qator** bilan ajraladi:

```
data: Birinchi xabar

data: Ikkinchi xabar,
data: ikki qatorli

event: narx
id: 42
data: {"dollar": 12003}

retry: 5000

: bu izoh, ulanish uzilmasligi uchun yuboriladi
```

- `data:` — mazmun, bir nechta bo'lsa `\n` bilan birlashadi;
- `event:` — hodisa nomi. Bo'lmasa `message`. Nomli hodisa `onmessage` ga **tushmaydi**, `addEventListener` kerak;
- `id:` — raqam. Uzilgandan keyin brauzer `Last-Event-ID` sarlavhasida yuboradi, server davomidan boshlaydi;
- `retry:` — qayta ulanish oralig'i, millisekundda.

## Holatlar

`readyState`: 0 — ulanmoqda, 1 — ochiq, 2 — yopiq. Server `204` qaytarsa yoki `Content-Type` noto'g'ri bo'lsa, brauzer qayta ulanmaydi, holat 2 bo'ladi. `error` hodisasida shu farqni `readyState` dan bilasiz.

## Cheklovlari

- Faqat `GET`, o'z sarlavhangizni (`Authorization`) qo'shib bo'lmaydi. Cookie yuborish: `new EventSource(url, { withCredentials: true })`.
- Faqat matn.
- HTTP/1.1 da bitta saytga 6 ta ulanish chegarasi bor, ko'p varaq ochilsa tugaydi. HTTP/2 da bu muammo yo'q.

`POST` yoki sarlavha kerak bo'lsa, xuddi shu formatni `fetch` va `javob.body` bilan o'zingiz o'qiysiz. Sun'iy intellekt xizmatlari API'lari aynan shunday ishlaydi. Mashqda shuni yozamiz.

| | `EventSource` | `WebSocket` |
| --- | --- | --- |
| Yo'nalish | Serverdan | Ikki tomon |
| Protokol | HTTP | O'ziniki |
| Qayta ulanish | O'zi | Qo'lda |
| Ma'lumot | Matn | Matn va baytlar |

## Xulosa

- `new EventSource(url)`, `message` va nomli hodisalar, `close()`.
- Uzilsa o'zi qayta ulanadi, `id` orqali davom etadi.
- Sarlavha yoki `POST` kerak bo'lsa — `fetch` oqimi.

--- task
`text/event-stream` o'quvchisini yozing: `oquvchi(ishlov)` → `qosh(matn)` funksiyasi. Matn **istalgan joydan** bo'linib keladi. Bo'sh qator kelganda yig'ilgan hodisa `ishlov({ tur, malumot, id })` ga beriladi: `tur` — `event:` (bo'lmasa `"message"`), `malumot` — `data:` qatorlari `\n` bilan, `id` — oxirgi ko'rilgan `id:` (keyingi hodisalarda ham saqlanadi, boshida `""`). `data` bo'lmagan hodisa berilmaydi. `:` bilan boshlangan qator — izoh. Ikki nuqtadan keyingi **bitta** bo'shliq tashlanadi. Qatorlar `\n` yoki `\r\n`.
--- starter
function oquvchi(ishlov) {

}

const qosh = oquvchi(x => console.log(x));
qosh?.("data: Sal");
qosh?.("om\n\nevent: narx\nid: 7\ndata: 120");
qosh?.("03\n\n");
--- checks
tekshir(typeof oquvchi(() => {}) === "function", "oquvchi funksiya qaytarmadi");
const oqi = (matn, n) => { const r = [], q = oquvchi(x => r.push(x)); for (let i = 0; i < matn.length; i += n) q(matn.slice(i, i + n)); return r; };
const M = ": izoh\n\ndata: Salom\n\nevent: narx\nid: 7\ndata: a\ndata:  b\n\nevent: bosh\n\ndata:x:y\n\ndata\n\nretry: 5\ndata: tugamagan";
const J = [
  { tur: "message", malumot: "Salom", id: "" }, { tur: "narx", malumot: "a\n b", id: "7" },
  { tur: "message", malumot: "x:y", id: "7" }, { tur: "message", malumot: "", id: "7" },
];
for (const n of [1000, 1, 7]) teng(oqi(M, n), J, `${n} belgidan bo'lib berilganda`);
for (const n of [1000, 1, 3]) teng(oqi(M.replaceAll("\n", "\r\n"), n), J, `\\r\\n qatorlar, ${n} belgidan`);
--- solution
function oquvchi(ishlov) {
  let qoldiq = "", id = "", tur = "", malumot = [];

  function qator(q) {
    if (q === "") {
      if (malumot.length) ishlov({ tur: tur || "message", malumot: malumot.join("\n"), id });
      tur = "";
      malumot = [];
      return;
    }
    const [, nom, qiymat = ""] = q.match(/^([^:]*)(?:: ?(.*))?$/);
    if (nom === "data") malumot.push(qiymat);
    if (nom === "event") tur = qiymat;
    if (nom === "id") id = qiymat;
  }

  return matn => {
    const qatorlar = (qoldiq + matn).split("\n");
    qoldiq = qatorlar.pop();
    for (const q of qatorlar) qator(q.replace(/\r$/, ""));
  };
}

const qosh = oquvchi(x => console.log(x));
qosh?.("data: Sal");
qosh?.("om\n\nevent: narx\nid: 7\ndata: 120");
qosh?.("03\n\n");
--- expected
{ tur: 'message', malumot: 'Salom', id: '' }
{ tur: 'narx', malumot: '12003', id: '7' }
--- hints
- split("\n") dan keyin oxirgi bo'lak tugamagan qator: uni pop() bilan olib, keyingi matnga qo'shing.
- Bo'sh qatorda hodisani bering va tur bilan malumot ni tozalang, id ni emas.
- Qatorni birinchi ikki nuqtadan ajrating: /^([^:]*)(?:: ?(.*))?$/. Izohda nom bo'sh chiqadi.
