**WebSocket** — brauzer va server orasidagi doimiy ulanish. Ikkala tomon ham istalgan paytda xabar yubora oladi, har safar yangi so'rov ochilmaydi. Suhbat, birgalikda tahrirlash, o'yin, birja narxlari uchun mos.

## Ulanish

```js run
const ws = new WebSocket("wss://mashq.uz/aks"); // kelgan xabarni qaytaradigan mashq serveri

ws.onopen = () => {
  console.log("ulandi", ws.readyState); // ulandi 1
  ws.send("Salom");
};
ws.onmessage = e => {
  console.log("keldi:", e.data); // keldi: Salom
  ws.close(1000, "ish tugadi");
};
ws.onclose = e => console.log(e.code, e.reason, e.wasClean); // 1000 ish tugadi true
ws.onerror = () => console.log("xato");
```

`wss://` — shifrlangan, `ws://` — ochiq. Doim `wss`: xavfsizlikdan tashqari, ochiq ulanishni eski proksi serverlar uzib qo'yadi. `https` sahifada `ws://` ga ruxsat yo'q.

Ulanish oddiy HTTP so'rovi bilan boshlanib, `Upgrade: websocket` sarlavhasi orqali boshqa protokolga o'tadi. **CORS bu yerda ishlamaydi**: istalgan sayt ulana oladi, server `Origin` sarlavhasini o'zi tekshirishi kerak.

## Yuborish

`send` satr, `Blob`, `ArrayBuffer` qabul qiladi. Obyekt uchun `JSON.stringify`. Kelgan matn satr bo'ladi, baytlar esa `Blob` (`ws.binaryType = "arraybuffer"` bilan o'zgaradi).

Ikki tuzoq:

- ulanish ochilmasdan `send` — **xato**, yopilgandan keyin esa jim yo'qoladi;
- internet sekin bo'lsa, xabarlar xotirada yig'iladi. Navbat hajmi `ws.bufferedAmount` da: katta oqimda u nolga tushishini kuting.

`readyState`: 0 — ulanmoqda, 1 — ochiq, 2 — yopilmoqda, 3 — yopiq.

## Yopilish

`close(kod, sabab)`. Muhim kodlar: `1000` — odatdagi, `1001` — server o'chdi yoki sahifa yopildi, `1006` — ulanish uzildi (buni qo'lda yuborib bo'lmaydi), `1011` — serverda xato. Oddiy yopishda o'zingizning 4000–4999 oralig'idagi kodlaringizni ishlatish mumkin.

## O'zi qayta ulanmaydi

WebSocket uzilsa, brauzer **hech narsa qilmaydi**. Qayta ulanish, kutish oralig'ini oshirish, uzilish paytidagi xabarlarni navbatga olish — sizning ishingiz. Bundan tashqari, telefon tarmog'i almashganda ulanish «o'lik», lekin ochiq ko'rinishi mumkin. Shuning uchun har 20–30 soniyada kichik «ping» xabari yuborilib, javob tekshiriladi.

Tayyor kutubxonalar (`Socket.IO` va boshqalar) shularni qo'shib beradi, lekin server ham o'sha kutubxonada bo'lishi kerak.

## Server

Brauzer tomoni oddiy, server esa maxsus kerak. Node.js'da `ws` paketi:

```js
import { WebSocketServer } from "ws";

const server = new WebSocketServer({ port: 8080 });
server.on("connection", ws => {
  ws.on("message", malumot => {
    for (const mijoz of server.clients) mijoz.send(String(malumot)); // hammaga tarqatish
  });
});
```

## Xulosa

- `open`, `message`, `close`, `error` hodisalari, `send` va `close` metodlari.
- Faqat `wss://`, obyekt uchun JSON.
- Qayta ulanishni o'zingiz yozasiz, `Origin` ni server tekshiradi.

--- task
Qayta ulanadigan mijoz yozing: `ulanish(url, { xabar, oraliq })` → `{ yubor(obyekt), yop() }`. Kelgan xabarlar JSON'dan ochilib `xabar(obyekt)` ga berilsin (buzuq JSON o'tkazib yuborilsin). `yubor` JSON qilib yuborsin; ulanish ochiq bo'lmasa, xabar navbatda turib, ochilganda **tartibi bilan** ketsin. Ulanish uzilsa (`yop()` chaqirilmagan bo'lsa), `oraliq` ms dan keyin qayta ulansin; ketma-ket muvaffaqiyatsiz urinishda oraliq ikki barobar oshsin, ochilganda boshlang'ichiga qaytsin. `yop()` dan keyin qayta ulanilmasin.
--- starter
function ulanish(url, { xabar, oraliq = 1000 }) {

}

const u = ulanish("wss://mashq.uz/aks", { xabar: x => { console.log(x); u.yop(); } });
u?.yubor({ matn: "Salom" });
--- checks
const uxla = ms => new Promise(r => setTimeout(r, ms));
const Asl = globalThis.WebSocket, W = [];
class Soxta extends EventTarget {
  static CONNECTING = 0; static OPEN = 1; static CLOSING = 2; static CLOSED = 3;
  readyState = 0; ketdi = []; vaqt = performance.now();
  constructor(u) { super(); this.url = u; W.push(this); }
  ot(tur, x = {}) { const e = Object.assign(new Event(tur), {}); for (const k in x) Object.defineProperty(e, k, { value: x[k] }); this[`on${tur}`]?.(e); this.dispatchEvent(e); }
  och() { this.readyState = 1; this.ot("open"); }
  uz() { if (this.readyState === 3) return; this.readyState = 3; this.ot("close", { code: 1006 }); }
  send(x) { if (this.readyState !== 1) throw new Error("InvalidStateError"); this.ketdi.push(x); }
  close() { this.uz(); }
}
globalThis.WebSocket = Soxta;
try {
  const keldi = [];
  const m = ulanish("wss://x", { xabar: x => keldi.push(x), oraliq: 30 });
  tekshir(m && typeof m.yubor === "function" && typeof m.yop === "function", "ulanish { yubor, yop } qaytarmadi");
  m.yubor({ a: 1 }); m.yubor({ a: 2 });
  W[0].och(); m.yubor({ a: 3 });
  teng(W[0].ketdi, ['{"a":1}', '{"a":2}', '{"a":3}'], "Yuborilgan xabarlar tartibi");
  W[0].ot("message", { data: '{"b":1}' }); W[0].ot("message", { data: "{buzuq" }); W[0].ot("message", { data: "[2]" });
  teng(keldi, [{ b: 1 }, [2]], "xabar ga berilganlar");
  W[0].uz(); m.yubor({ a: 4 });
  teng(W.length, 1, "Uzilgan zahoti ulanishlar soni (oraliq kutilsin)");
  await uxla(50); teng(W.length, 2, "30 ms dan keyin ulanishlar soni");
  const t1 = performance.now(); W[1].uz();
  await uxla(35); teng(W.length, 2, "Ikkinchi oraliq ikki barobar bo'lsin");
  for (let i = 0; i < 20 && W.length < 3; i++) await uxla(10);
  tekshir(W.length === 3 && W[2].vaqt - t1 >= 55, "Ikkinchi urinish 60 ms atrofida bo'lishi kerak");
  W[2].och(); teng(W[2].ketdi, ['{"a":4}'], "Uzilish paytidagi xabar qayta ulangach ketishi");
  W[2].uz(); await uxla(48); teng(W.length, 4, "Ochilgandan keyin oraliq boshlang'ichiga qaytishi");
  W[3].och(); m.yop(); teng(W[3].readyState, 3, "yop() ulanishni yopishi");
  await uxla(80); teng(W.length, 4, "yop() dan keyin qayta ulanmaslik");
  const m2 = ulanish("wss://x", { xabar() {}, oraliq: 20 }); W.at(-1).uz(); m2.yop();
  await uxla(60); teng(W.length, 5, "Kutish paytida yop() chaqirilsa");
} finally { globalThis.WebSocket = Asl; }
--- solution
function ulanish(url, { xabar, oraliq = 1000 }) {
  const navbat = [];
  let ws, taymer, kutish = oraliq, yopildi = false;

  function ulan() {
    ws = new WebSocket(url);
    ws.onopen = () => {
      kutish = oraliq;
      while (navbat.length) ws.send(navbat.shift());
    };
    ws.onmessage = e => {
      let obyekt;
      try {
        obyekt = JSON.parse(e.data);
      } catch {
        return;
      }
      xabar(obyekt);
    };
    ws.onclose = () => {
      if (yopildi) return;
      taymer = setTimeout(ulan, kutish);
      kutish *= 2;
    };
  }

  ulan();
  return {
    yubor(obyekt) {
      const matn = JSON.stringify(obyekt);
      if (ws.readyState === WebSocket.OPEN) ws.send(matn);
      else navbat.push(matn);
    },
    yop() {
      yopildi = true;
      clearTimeout(taymer);
      ws.close(1000);
    },
  };
}

const u = ulanish("wss://mashq.uz/aks", { xabar: x => { console.log(x); u.yop(); } });
u?.yubor({ matn: "Salom" });
--- expected
{ matn: 'Salom' }
--- hints
- Ulanishni ulan() funksiyasiga ajrating va onclose dan setTimeout(ulan, kutish) qiling, keyin kutish *= 2.
- onopen da kutish = oraliq va navbatni shift() bilan bo'shating.
- yop() bayroq qo'ysin va taymerni ham tozalasin: uzilish va qayta ulanish orasida chaqirilishi mumkin.
