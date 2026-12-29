CSS yetmaydigan joylar bor: murakkab yo'l bo'ylab harakat, canvas, o'yin, raqamlarning sanalishi, foydalanuvchi harakatiga bog'liq animatsiya. Bunda har kadrni o'zimiz chizamiz.

## setInterval emas

`setInterval(chiz, 16)` uch sababdan yomon: ekran yangilanishiga moslashmaydi (kadrlar tushib qoladi), har animatsiya alohida qayta chizadi, yashirin varaqda ham ishlayveradi.

`requestAnimationFrame(callback)` keyingi kadr chizilishidan **oldin** bir marta chaqiradi: odatda soniyasiga 60 marta, 120 Hz ekranda — 120. Argument — vaqt, millisekundda:

```html run height=0
<script>
  let kadr = 0, boshi;
  requestAnimationFrame(function qadam(vaqt) {
    boshi ??= vaqt;
    kadr++;
    if (vaqt - boshi < 100) requestAnimationFrame(qadam);
    else console.log("kadrlar:", kadr > 2); // kadrlar: true
  });
</script>
```

Bekor qilish — `cancelAnimationFrame(id)`. Yashirin varaqda chaqirilmaydi, batareya tejaladi.

## Vaqtga tayaning, kadrga emas

`x += 2` deb yozilsa, 120 Hz ekranda harakat **ikki barobar tez** bo'ladi. To'g'risi: o'tgan vaqtdan ulushni hisoblash:

```html run height=100
<div id="q" style="width:40px;height:40px;background:#2563eb;border-radius:8px"></div>
<button id="t">Boshlash</button>
<script>
  function animatsiya({ davomi, shakl, chiz }) {
    const boshi = performance.now();
    requestAnimationFrame(function qadam(vaqt) {
      const ulush = Math.min(1, Math.max(0, (vaqt - boshi) / davomi));
      chiz(shakl(ulush));
      if (ulush < 1) requestAnimationFrame(qadam);
    });
  }

  t.onclick = () => animatsiya({
    davomi: 500,
    shakl: u => u ** 2,
    chiz: p => {
      q.style.transform = `translateX(${p * 200}px)`;
      if (p === 1) console.log("yetib keldi"); // yetib keldi
    },
  });
</script>
```
<!-- sinov: t.click(); -->

Uch qism: **davomi** — qancha vaqt, **shakl** — vaqt ulushidan bajarilgan qismga funksiya (0 → 0, 1 → 1), **chiz** — natijani ekranga chiqarish. `Math.max(0, ...)` kerak: birinchi kadr vaqti `performance.now()` dan sal oldinroq bo'lishi mumkin.

## Shakl funksiyalari

```js run
const tezlanish = n => u => u ** n;                         // sekin boshlanadi
const teskari = f => u => 1 - f(1 - u);                     // sekin tugaydi
const ikkala = f => u => (u < 0.5 ? f(2 * u) / 2 : 1 - f(2 * (1 - u)) / 2);

const kv = tezlanish(2);
console.log(kv(0.5), teskari(kv)(0.5), ikkala(kv)(0.25)); // 0.25 0.75 0.125
```

`teskari` va `ikkala` istalgan shaklni o'zgartiradi: bitta funksiyadan `ease-in`, `ease-out`, `ease-in-out` chiqadi. Qaytib tushish, prujina kabi shakllar ham shunday funksiya, faqat formulasi boshqa.

## Kadr byudjeti

60 Hz da bitta kadrga 16,7 ms, undan brauzerning o'z ishi ham bor. Kadr ichida og'ir hisob va o'lcham o'qish (`offsetWidth`) bilan yozishni navbatlashtirmang. Ko'p element harakatlansa, hammasini **bitta** `requestAnimationFrame` da yangilang.

## Web Animations API

CSS animatsiyani JavaScript'dan boshqarishning tayyor yo'li:

```html run height=60
<div id="q" style="width:30px;height:30px;background:#16a34a"></div>
<script>
  const a = q.animate(
    [{ transform: "none" }, { transform: "translateX(150px) rotate(180deg)" }],
    { duration: 300, easing: "ease-out", fill: "forwards" },
  );
  a.finished.then(() => console.log(a.playState)); // finished
</script>
```

`pause()`, `play()`, `reverse()`, `cancel()`, `playbackRate` bor. Ikki holat orasidagi oddiy harakatga shu yetadi, `requestAnimationFrame` esa canvas va o'z mantig'ingiz uchun.

## Xulosa

- `requestAnimationFrame`, hisob — **o'tgan vaqtdan**.
- Davomi, shakl, chiz — uchta mustaqil qism.
- Tayyor holatlar uchun `element.animate`.

--- task
`sanash(el, dan, gacha, { davomi, shakl })` sonni `dan` dan `gacha` animatsiya bilan o'zgartirib, `el.textContent` ga **yaxlitlab** yozsin (sukut: 1000 ms, chiziqli). Birinchi qiymat darhol yozilsin, oxirida aniq `gacha` tursin. Obyekt qaytarsin: `{ tugadi, toxtat() }`: `tugadi` — promise, oxiriga yetsa `true`, to'xtatilsa `false`. O'sha element uchun yangi `sanash` chaqirilsa, avvalgisi to'xtasin. Foydalanuvchi harakatni kamaytirgan bo'lsa (`matchMedia("(prefers-reduced-motion: reduce)").matches`), darhol yakuniy qiymat yozilsin.
--- page
height=100
--- starter
<p id="son" style="font-size:28px;margin:0">0</p>
<button id="boshla">Sanash</button>

<script>
  function sanash(el, dan, gacha, { davomi = 1000, shakl = u => u } = {}) {

  }

  boshla.onclick = () => sanash(son, 0, 1500);
</script>
--- checks
const M = window.matchMedia; let kam = false;
window.matchMedia = s => (s.includes("reduced-motion") ? { matches: kam } : M.call(window, s));
const yoz = []; const kuz = new MutationObserver(() => yoz.push(Number(son.textContent))); kuz.observe(son, { childList: true, characterData: true, subtree: true });
const s1 = sanash(son, 100, 200, { davomi: 200 });
tekshir(s1 && typeof s1.toxtat === "function" && s1.tugadi instanceof Promise, "sanash { tugadi, toxtat } qaytarmadi");
teng(son.textContent, "100", "Darhol yozilgan qiymat");
const t0 = performance.now(), r1 = await s1.tugadi, ms = performance.now() - t0; await kut(0);
teng([r1, son.textContent, ms > 150 && ms < 600], [true, "200", true], "Tugaganda [natija, matn, 200 ms atrofida]");
tekshir(yoz.length > 3 && yoz.every((x, i) => Number.isInteger(x) && (!i || x >= yoz[i - 1])), "Oraliq qiymatlar butun va o'sib borishi kerak");
const s2 = sanash(son, 0, 1000, { davomi: 500 }); await kut(120); s2.toxtat();
const q = son.textContent; await kut(80);
teng([await s2.tugadi, son.textContent === q, Number(q) < 1000], [false, true, true], "To'xtatilganda [natija, o'zgarmadi, oxiriga yetmadi]");
const s3 = sanash(son, 0, 10, { davomi: 300 }), s4 = sanash(son, 50, 20, { davomi: 100 });
teng([await s3.tugadi, await s4.tugadi, son.textContent], [false, true, "20"], "Ustma-ust ikki sanash [birinchisi, ikkinchisi, matn]");
const s5 = sanash(son, 0, 100, { davomi: 200, shakl: () => 0.5 }); await kut(80); teng(son.textContent, "50", "shakl funksiyasi qo'llanishi"); s5.toxtat();
kam = true; const s6 = sanash(son, 0, 7, { davomi: 5000 });
teng([son.textContent, await Promise.race([s6.tugadi, kut(300)])], ["7", true], "Harakat kamaytirilganda [matn, natija]");
window.matchMedia = M; kuz.disconnect();
--- solution
<p id="son" style="font-size:28px;margin:0">0</p>
<button id="boshla">Sanash</button>

<script>
  const joriy = new WeakMap();

  function sanash(el, dan, gacha, { davomi = 1000, shakl = u => u } = {}) {
    joriy.get(el)?.toxtat();
    const { promise: tugadi, resolve } = Promise.withResolvers();
    let id = 0;
    const boshqaruv = {
      tugadi,
      toxtat() {
        cancelAnimationFrame(id);
        resolve(false);
      },
    };
    joriy.set(el, boshqaruv);

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = gacha;
      resolve(true);
      return boshqaruv;
    }

    el.textContent = dan;
    const boshi = performance.now();
    id = requestAnimationFrame(function qadam(vaqt) {
      const ulush = Math.min(1, Math.max(0, (vaqt - boshi) / davomi));
      if (ulush === 1) {
        el.textContent = gacha;
        resolve(true);
        return;
      }
      el.textContent = Math.round(dan + (gacha - dan) * shakl(ulush));
      id = requestAnimationFrame(qadam);
    });
    return boshqaruv;
  }

  boshla.onclick = () => sanash(son, 0, 1500);
</script>
--- hints
- Qiymat: dan + (gacha - dan) * shakl(ulush). Kamayish uchun ham shu formula ishlaydi.
- Har elementning joriy sanashini WeakMap da saqlab, yangisidan oldin toxtat() ni chaqiring.
- Promise bir marta bajariladi: tugagandan keyingi toxtat() dagi resolve(false) natijani o'zgartirmaydi.
