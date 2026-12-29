Server yangilik paydo bo'lganda brauzerga xabar berishi kerak: yangi xabar, buyurtma holati. Oddiy HTTP'da esa so'rovni faqat brauzer boshlaydi. Buni WebSocket'siz hal qilishning eng sodda yo'li — **uzoq so'rov** (long polling).

## Oddiy so'roq (polling)

Har 10 soniyada «yangilik bormi?» deb so'rash:

- xabar 10 soniyagacha kechikadi;
- yangilik bo'lmasa ham har mijoz serverni bezovta qiladi: 6 000 foydalanuvchi — soniyasiga 600 so'rov.

Kam foydalanuvchili ichki panel uchun yetadi, undan kattasiga yo'q.

## Uzoq so'rov

1. Brauzer so'rov yuboradi.
2. Server yangilik bo'lguncha **javob bermay ushlab turadi**.
3. Yangilik paydo bo'ldi — server javob beradi.
4. Brauzer javobni olib, **darhol** yangi so'rov yuboradi.

Xabar kechikmaydi, bo'sh so'rovlar ham yo'q. Ulanish vaqti tugasa yoki uzilsa, brauzer shunchaki qayta ulanadi:

```js
async function tingla() {
  while (true) {
    try {
      const javob = await fetch("/yangiliklar");
      if (javob.status === 502 || javob.status === 504) continue; // muddat tugadi, qaytadan
      if (!javob.ok) throw new Error(`HTTP ${javob.status}`);
      korsat(await javob.json());
    } catch {
      await kut(1000); // xatodan keyin nafas olamiz
    }
  }
}
```

Xato bo'lganda kutish shart: aks holda ishlamayotgan serverga soniyasiga yuzlab so'rov ketadi.

## Xabar yo'qolmasin

Javob kelgan payt bilan yangi so'rov orasida ham yangilik bo'lishi mumkin. Shuning uchun mijoz **oxirgi ko'rgan raqamini** yuboradi (`/yangiliklar?keyin=42`), server esa undan keyingilarning hammasini beradi.

## Server tomoni

Har kutayotgan so'rov — ochiq ulanish. Node.js kabi serverlar minglab ulanishni arzon ushlaydi, har ulanishga alohida jarayon ajratadigan eski serverlar esa tez to'lib qoladi. Vercel kabi «serverless» muhitda uzoq kutish vaqti cheklangan va pullik.

## Qaysi usul

| Vaziyat | Usul |
| --- | --- |
| Yangilik kam, oddiy yechim kerak | Uzoq so'rov |
| Bir tomonlama tez-tez oqim | Server hodisalari (`EventSource`) |
| Ikki tomonlama, tez almashinuv: suhbat, o'yin | WebSocket |

## Xulosa

- Server javobni yangilik bo'lguncha ushlaydi, mijoz javobdan keyin darhol qayta so'raydi.
- Xatodan keyin kuting, oxirgi raqamni yuboring.
- Tez-tez xabar almashinuvi uchun WebSocket yaxshiroq.

--- task
`obuna(sorov, ishlov, { oraliq })` ni yozing: `sorov(keyin, signal)` — `keyin` raqamidan keyingi xabarlar massivini (`[{ id, matn }]`, ba'zan bo'sh) qaytaradigan promise. Boshida `keyin = 0`. Har xabar uchun `ishlov(xabar)` chaqirilsin, keyin **eng katta** `id` bilan darhol qayta so'ralsin. Bir `id` ikki marta kelsa, ikkinchisi o'tkazib yuborilsin. `sorov` xato bersa, `oraliq` ms kutib, o'sha raqamdan qaytarilsin. `obuna` **to'xtatish funksiyasini** qaytarsin: u signalni bekor qiladi, shundan keyin `ishlov` ham, `sorov` ham chaqirilmaydi.
--- starter
function obuna(sorov, ishlov, { oraliq = 1000 } = {}) {

}

const navbat = [[{ id: 1, matn: "Salom" }], [], [{ id: 2, matn: "Yangi dars" }]];
const toxtat = obuna(
  async () => {
    await new Promise(r => setTimeout(r, 10));
    return navbat.shift() ?? [];
  },
  x => console.log(x.id, x.matn),
);
setTimeout(() => toxtat?.(), 100);
--- checks
const uxla = ms => new Promise(r => setTimeout(r, ms));
const keyin = [], keldi = [], vaqt = []; let sig;
const reja = [[{ id: 1 }, { id: 3 }], "xato", [], [{ id: 3 }, { id: 5 }, { id: 4 }]];
const t = obuna(async (k, signal) => {
  sig = signal; keyin.push(k); vaqt.push(performance.now()); await uxla(5);
  const r = reja.shift();
  if (r === "xato") throw new Error("uzildi");
  if (!r) return new Promise((ok, no) => signal.addEventListener("abort", () => no(signal.reason)));
  return r;
}, x => keldi.push(x.id), { oraliq: 80 });
tekshir(typeof t === "function", "obuna to'xtatish funksiyasini qaytarmadi");
await uxla(220);
teng(keyin, [0, 3, 3, 3, 5], "sorov ga berilgan raqamlar");
teng([...keldi].sort(), [1, 3, 4, 5], "ishlov olgan xabarlar (takrorsiz)");
tekshir(vaqt[2] - vaqt[1] >= 75, "Xatodan keyin oraliq kutilmadi");
tekshir(vaqt[3] - vaqt[2] < 70, "Bo'sh javobdan keyin ortiqcha kutildi");
t(); teng(sig?.aborted, true, "To'xtatilganda signal.aborted");
await uxla(120); teng(keyin.length, 5, "To'xtatilgandan keyin so'rovlar soni");
const k2 = []; let n = 0;
const t2 = obuna(async () => { n++; await uxla(20); return [{ id: n }]; }, x => k2.push(x));
t2(); await uxla(60);
teng([k2.length, n], [0, 1], "So'rov paytida to'xtatilsa [ishlov, sorov] soni");
--- solution
function obuna(sorov, ishlov, { oraliq = 1000 } = {}) {
  const c = new AbortController();
  const { signal } = c;
  const korilgan = new Set();
  let keyin = 0;

  async function tingla() {
    while (!signal.aborted) {
      try {
        const xabarlar = await sorov(keyin, signal);
        for (const x of xabarlar) {
          if (signal.aborted) return;
          if (korilgan.has(x.id)) continue;
          korilgan.add(x.id);
          keyin = Math.max(keyin, x.id);
          ishlov(x);
        }
      } catch {
        if (signal.aborted) return;
        await new Promise(r => setTimeout(r, oraliq));
      }
    }
  }

  tingla();
  return () => c.abort();
}

const navbat = [[{ id: 1, matn: "Salom" }], [], [{ id: 2, matn: "Yangi dars" }]];
const toxtat = obuna(
  async () => {
    await new Promise(r => setTimeout(r, 10));
    return navbat.shift() ?? [];
  },
  x => console.log(x.id, x.matn),
);
setTimeout(() => toxtat?.(), 100);
--- expected
1 Salom
2 Yangi dars
--- hints
- Ichkarida async funksiya va while (!signal.aborted) sikli, tashqarida uni kutmasdan ishga tushirib, () => c.abort() qaytaring.
- Bir javobda id lar tartibsiz kelishi mumkin: takrorni Set bilan, raqamni Math.max bilan hisoblang.
- await dan keyin har safar signal.aborted ni qayta tekshiring.
