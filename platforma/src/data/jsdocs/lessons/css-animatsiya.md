Ko'p animatsiyaga JavaScript kerak emas: CSS'da boshlang'ich va yakuniy holat beriladi, oradagi kadrlarni brauzer o'zi, ko'pincha videokarta yordamida chizadi. JavaScript'ning vazifasi — klass almashtirish va tugaganini bilish.

## transition

Xossa o'zgarganda yangi qiymatga **silliq** o'tadi:

```html run height=100
<style>
  #q { width: 60px; height: 40px; background: #2563eb; border-radius: 8px;
       transition: transform 400ms ease-out, background-color 400ms; }
  #q.ong { transform: translateX(180px); background-color: #16a34a; }
</style>
<div id="q"></div>
<button id="t">Surish</button>
<script>
  t.onclick = () => q.classList.toggle("ong");
  q.ontransitionend = e => console.log(e.propertyName, e.elapsedTime); // transform 0.4
</script>
```
<!-- sinov: t.click(); -->

To'rt qism: `transition-property` (nima), `transition-duration` (qancha), `transition-timing-function` (qanday), `transition-delay` (qachondan). `all` deb yozish qulay, lekin kutilmagan xossalarni ham harakatlantiradi.

## Harakat shakli

- `linear` — bir xil tezlikda;
- `ease` (sukut), `ease-in` (sekin boshlanadi), `ease-out` (sekin tugaydi), `ease-in-out`;
- `cubic-bezier(.3, 1.6, .6, 1)` — o'zingizniki, maqsaddan sal o'tib qaytishi ham mumkin;
- `steps(10, jump-end)` — bo'lib-bo'lib, soat mili yoki raqamlar uchun.

Paydo bo'lishga `ease-out`, ketishga `ease-in` tabiiy ko'rinadi. Interfeysda 150–300 ms yetadi, 500 ms dan ko'pi sekin tuyuladi.

## transitionend

Tugaganini `setTimeout` bilan taxmin qilmang, hodisa bor. Uning uch nozik joyi:

- **har xossa** uchun alohida keladi: `event.propertyName` ni tekshiring;
- **bolalardan** ham ko'tariladi: `event.target` ni tekshiring;
- animatsiya bo'lmasa (qiymat o'zgarmadi, element yashirin, davomiylik 0) — **kelmaydi**, o'rtada to'xtatilsa `transitioncancel` keladi.

Ishonchliroq yo'l — `element.getAnimations()` va har birining `finished` promise'i, buni mashqda ko'rasiz.

## Nega boshida ishlamaydi

Element qo'shilishi bilan klass berilsa, silliq o'tish bo'lmaydi: brauzer ikkala o'zgarishni bitta kadrda ko'radi. Orada uslubni hisoblatish kerak:

```js
document.body.append(el);
el.getBoundingClientRect(); // brauzer boshlang'ich holatni hisoblaydi
el.classList.add("korindi");
```

Yangi brauzerlarda buning uchun `@starting-style` bor.

## @keyframes

Bir nechta bosqich yoki takror kerak bo'lsa:

```html run height=70
<style>
  @keyframes puls { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.3); } }
  #n { width: 24px; height: 24px; margin: 10px; border-radius: 50%; background: #dc2626;
       animation: puls 200ms ease-in-out 2; }
</style>
<div id="n"></div>
<script>
  n.onanimationiteration = () => console.log("takror");
  n.onanimationend = e => console.log("tugadi:", e.animationName); // tugadi: puls
</script>
```

`infinite` — cheksiz, `alternate` — borib qaytadi, `forwards` — oxirgi kadrda qoladi, `animation-play-state: paused` — to'xtatib turish.

## Tezlik

Xossa o'zgarganda brauzer uch bosqichni bajarishi mumkin: joylashuv → bo'yash → qatlamlarni birlashtirish. `transform` va `opacity` faqat **oxirgisini** talab qiladi, shuning uchun 60 kadrda silliq ishlaydi. `width`, `top`, `margin` esa butun sahifani qayta hisoblatadi. `left` o'rniga `translate`, `width` o'rniga `scale` ishlating.

`will-change: transform` brauzerni oldindan tayyorlaydi, lekin hamma elementga qo'yilsa xotirani yeydi.

## Harakatni kamaytirish

Ba'zi odamlarda harakat bosh aylanishiga sabab bo'ladi, tizim sozlamasida uni o'chirib qo'yishadi:

```css
@media (prefers-reduced-motion: reduce) {
  * { animation: none !important; transition: none !important; }
}
```

Demak kodingiz `transitionend` kelmasa ham ishlashi kerak.

## Xulosa

- `transition` — ikki holat orasi, `@keyframes` — bosqichlar.
- `transform` va `opacity` — eng silliq.
- `transitionend` kelmasligi mumkin, unga yagona tayanch qilmang.

--- task
`yop(el)` ni yozing: elementga `ketdi` klassini qo'shib, uning **o'z** transition'lari tugagach elementni DOM'dan olib tashlasin va shundagina bajariladigan promise qaytarsin. Bolalar elementidagi animatsiya xalaqit bermasin. Transition umuman bo'lmasa (davomiylik 0), element kutmasdan o'chsin. Bir element uchun ikki marta chaqirilsa ham xato bo'lmasin. Maslahat: `el.getAnimations()` klass qo'shilgandan keyin ishga tushgan animatsiyalarni beradi.
--- page
height=170
--- starter
<style>
  .xabar { padding: 8px 12px; margin: 6px 0; background: #dbeafe; border-radius: 8px; transition: opacity 200ms, transform 300ms; }
  .xabar.ketdi { opacity: 0; transform: translateX(60px); }
  .xabar button { transition: color 900ms; }
  .xabar.ketdi button { color: red; }
  .xabar.tez { transition: none; }
</style>
<div class="xabar" id="a">Saqlandi <button>×</button></div>
<div class="xabar tez" id="b">Internet yo'q <button>×</button></div>

<script>
  async function yop(el) {

  }

  document.addEventListener("click", e => {
    if (e.target.matches(".xabar button")) yop(e.target.closest(".xabar"));
  });
</script>
--- checks
const A = document.getElementById("a"), B = document.getElementById("b");
A.getBoundingClientRect();
const t0 = performance.now(); let tugadi = 0;
const p = Promise.all([yop(A), yop(A)]).then(() => { tugadi = performance.now() - t0; });
tekshir(A.classList.contains("ketdi"), "ketdi klassi darhol qo'shilmadi");
await kut(240); teng(A.isConnected, true, "240 ms da element hali sahifada (transform 300 ms davom etadi)");
await Promise.race([p, kut(1000)]);
teng([A.isConnected, tugadi > 280, tugadi > 0 && tugadi < 800], [false, true, true], "Tugaganda [sahifada, 280 ms dan keyin, bola animatsiyasini kutmasdan]");
const t1 = performance.now(); await Promise.race([yop(B), kut(1000)]);
teng([B.isConnected, performance.now() - t1 < 150], [false, true], "Transition'siz element [sahifada, darhol o'chdi]");
--- solution
<style>
  .xabar { padding: 8px 12px; margin: 6px 0; background: #dbeafe; border-radius: 8px; transition: opacity 200ms, transform 300ms; }
  .xabar.ketdi { opacity: 0; transform: translateX(60px); }
  .xabar button { transition: color 900ms; }
  .xabar.ketdi button { color: red; }
  .xabar.tez { transition: none; }
</style>
<div class="xabar" id="a">Saqlandi <button>×</button></div>
<div class="xabar tez" id="b">Internet yo'q <button>×</button></div>

<script>
  async function yop(el) {
    el.classList.add("ketdi");
    await Promise.allSettled(el.getAnimations().map(x => x.finished));
    el.remove();
  }

  document.addEventListener("click", e => {
    if (e.target.matches(".xabar button")) yop(e.target.closest(".xabar"));
  });
</script>
--- hints
- getAnimations() sukut bo'yicha faqat elementning o'zinikini beradi, bolalarnikini emas.
- Har animatsiyada finished promise'i bor. Animatsiya bekor qilinsa u rad etiladi, shuning uchun Promise.allSettled.
- Bo'sh massiv uchun allSettled darhol bajariladi, ya'ni transition'siz holat o'zi hal bo'ladi.
