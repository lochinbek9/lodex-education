Hodisalarni faqat brauzer emas, kod ham yaratishi mumkin: o'z komponentimiz «menyu ochildi» yoki «savat o'zgardi» deb xabar beradi, kim xohlasa eshitadi.

## Event

```html run height=60
<button id="b">Tugma</button>
<script>
  const b = document.getElementById("b");
  b.addEventListener("click", e => console.log(e.type, e.isTrusted)); // click false
  b.dispatchEvent(new Event("click", { bubbles: true, cancelable: true }));
</script>
```

- `bubbles` — ko'tarilsinmi (standart `false`!);
- `cancelable` — `preventDefault` ishlasinmi (standart `false`);
- `isTrusted` — foydalanuvchi amali `true`, kod yaratgani `false`.

`document` da tinglayotgan bo'lsangiz-u hodisa kelmasa, sababi deyarli doim unutilgan `bubbles: true`.

Brauzer hodisalari uchun o'z klassi bor: `MouseEvent`, `KeyboardEvent`, `FocusEvent`. `new Event("click", { clientX: 1 })` koordinatani tashlab yuboradi, `new MouseEvent(...)` saqlaydi.

## CustomEvent

O'z hodisangiz uchun. `detail` da istalgan ma'lumot:

```html run height=70
<div id="savat"></div>
<script>
  document.addEventListener("savat:ozgardi", e => {
    console.log(`Savatda ${e.detail.soni} ta, joyi: ${e.target.id}`); // Savatda 3 ta, joyi: savat
  });
  document.getElementById("savat").dispatchEvent(
    new CustomEvent("savat:ozgardi", { bubbles: true, detail: { soni: 3 } }),
  );
</script>
```

Nomga ikki nuqtali old qo'shimcha (`savat:`) qo'yilsa, brauzer hodisalari bilan to'qnashmaydi. Bunday hodisaga faqat `addEventListener` ishlaydi: `onsavat...` xossasi yo'q.

## Tinglovchi bekor qila olsin

`dispatchEvent` natija qaytaradi: birorta ishlovchi `preventDefault` chaqirgan bo'lsa — `false`. Komponent shu bilan «ruxsat bormi?» deb so'raydi:

```html run height=90
<div id="oyna">Saqlanmagan matn</div>
<script>
  const oyna = document.getElementById("oyna");
  function yop() {
    const ruxsat = oyna.dispatchEvent(new CustomEvent("oyna:yopilmoqda", { cancelable: true }));
    if (ruxsat) oyna.hidden = true;
    return ruxsat;
  }
  oyna.addEventListener("oyna:yopilmoqda", e => e.preventDefault(), { once: true });
  console.log(yop(), oyna.hidden); // false false
  console.log(yop(), oyna.hidden); // true true
</script>
```

## Ichma-ich hodisa sinxron

Odatda hodisalar navbat bilan ishlanadi. `dispatchEvent` esa **darhol**, joriy kodning ichida bajariladi:

```html run height=60
<button id="b">Bosing</button>
<script>
  const b = document.getElementById("b"), iz = [];
  b.addEventListener("click", () => {
    iz.push(1);
    b.dispatchEvent(new CustomEvent("ich"));
    iz.push(2);
    console.log(iz.join(" ")); // 1 ich 2
  });
  b.addEventListener("ich", () => iz.push("ich"));
</script>
```
<!-- sinov: document.getElementById("b").click(); -->

Avval o'z ishingizni tugatib, keyin xabar bermoqchi bo'lsangiz, `dispatchEvent` ni funksiya **oxirida** chaqiring yoki `setTimeout(..., 0)` ga o'rang.

## Qachon brauzer hodisasini yaratmaslik kerak

`click` yuborib boshqa kodni «aldash» — yomon belgi. Yaxshisi umumiy ishni funksiyaga chiqarib, ikkala joydan chaqiring. Bunday hodisalar asosan testlarda va boshqa yo'li yo'q begona kutubxona bilan ishlaganda o'rinli. Bu darslikdagi mashqlar ham sizning kodingizni shunday tekshiradi.

DOM'dan tashqarida ham ishlaydi: `class Ombor extends EventTarget` yozsangiz, obyektingizda `addEventListener` va `dispatchEvent` paydo bo'ladi.

## Xulosa

- `new CustomEvent(nom, { detail, bubbles, cancelable })` va `el.dispatchEvent(...)`.
- Natijasi `false` — kimdir bekor qildi.
- Ishlovchilar darhol, sinxron chaqiriladi.

--- task
Miqdor tanlagichni yozing. `.miqdor` ichida `−`, son va `+` bor; chegara `data-min` va `data-max` da. Tugma bosilganda: avval `miqdor:ozgarmoqda` hodisasi (`detail: { eski, yangi }`, bekor qilsa bo'ladigan) yuborilsin; bekor qilinmasa, `<output>` dagi son yangilansin va `miqdor:ozgardi` (`detail: { eski, yangi }`) yuborilsin. Ikkalasi `.miqdor` elementidan chiqsin va ko'tarilsin. Chegaradan chiqadigan bosishda hech qanday hodisa bo'lmasin. Kod sahifadagi **hamma** `.miqdor` uchun ishlasin.
--- page
height=140
--- starter
<div class="miqdor" data-min="1" data-max="3"><button data-qadam="-1">−</button> <output>1</output> <button data-qadam="1">+</button></div>
<div class="miqdor" data-min="0" data-max="10"><button data-qadam="-1">−</button> <output>5</output> <button data-qadam="1">+</button></div>
<p>Jami: <b id="jami">6</b></p>

<script>
  document.addEventListener("miqdor:ozgardi", () => {
    const sonlar = [...document.querySelectorAll(".miqdor output")];
    document.getElementById("jami").textContent = sonlar.reduce((s, x) => s + Number(x.textContent), 0);
  });

</script>
--- checks
const [A, B] = document.querySelectorAll(".miqdor"), iz = [];
const bos = (m, q) => m.querySelector(`[data-qadam="${q}"]`).click(), son = m => m.querySelector("output").textContent.trim();
for (const t of ["miqdor:ozgarmoqda", "miqdor:ozgardi"]) document.addEventListener(t, e => iz.push([t.slice(7), e.detail?.eski, e.detail?.yangi, e.target === A ? "A" : e.target === B ? "B" : "boshqa", son(A)]));
bos(A, 1);
teng(iz.splice(0), [["ozgarmoqda", 1, 2, "A", "1"], ["ozgardi", 1, 2, "A", "2"]], "+ bosilganda: [hodisa, eski, yangi, target, o'sha paytdagi son]");
teng(document.getElementById("jami").textContent, "7", "#jami");
bos(A, 1); bos(A, 1);
teng([son(A), iz.splice(0).length], ["3", 2], "Eng katta qiymatdan oshirishga urinish: [son, hodisalar soni]");
document.addEventListener("miqdor:ozgarmoqda", e => e.preventDefault(), { once: true });
bos(B, -1);
teng([son(B), iz.splice(0).map(x => x[0])], ["5", ["ozgarmoqda"]], "Bekor qilinganda: [son, hodisalar]");
bos(B, -1);
teng([son(B), iz.length], ["4", 2], "Keyingi bosishda");
--- solution
<div class="miqdor" data-min="1" data-max="3"><button data-qadam="-1">−</button> <output>1</output> <button data-qadam="1">+</button></div>
<div class="miqdor" data-min="0" data-max="10"><button data-qadam="-1">−</button> <output>5</output> <button data-qadam="1">+</button></div>
<p>Jami: <b id="jami">6</b></p>

<script>
  document.addEventListener("miqdor:ozgardi", () => {
    const sonlar = [...document.querySelectorAll(".miqdor output")];
    document.getElementById("jami").textContent = sonlar.reduce((s, x) => s + Number(x.textContent), 0);
  });

  document.addEventListener("click", e => {
    const tugma = e.target.closest(".miqdor [data-qadam]");
    if (!tugma) return;

    const quti = tugma.closest(".miqdor");
    const chiqish = quti.querySelector("output");
    const eski = Number(chiqish.textContent);
    const yangi = eski + Number(tugma.dataset.qadam);
    if (yangi < Number(quti.dataset.min) || yangi > Number(quti.dataset.max)) return;

    const xabar = nom => quti.dispatchEvent(new CustomEvent(nom, {
      bubbles: true,
      cancelable: true,
      detail: { eski, yangi },
    }));

    if (!xabar("miqdor:ozgarmoqda")) return;
    chiqish.textContent = yangi;
    xabar("miqdor:ozgardi");
  });
</script>
--- hints
- dataset dagi qiymatlar satr: Number(...) bilan aylantiring, aks holda "5" + "1" = "51".
- dispatchEvent false qaytarsa, kimdir preventDefault chaqirgan. Buning uchun cancelable: true shart.
- Ikkinchi hodisani son yangilangandan keyin yuboring: tinglovchi yangi qiymatni o'qiydi.
