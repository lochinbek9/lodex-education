Forma yuborilishidan oldin `submit` hodisasi keladi. Unda ma'lumotni tekshirib, yuborishni to'xtatish yoki serverga sahifani yangilamasdan o'zimiz yuborish mumkin.

## submit

Uni ikki amal chaqiradi: yuborish tugmasini bosish va maydonda Enter. Shuning uchun tugmaning `click` ini emas, **formaning** `submit` ini tinglang:

```html run height=100
<form id="f">
  <input name="ism" placeholder="Ism"> <button>Yuborish</button>
</form>
<script>
  document.getElementById("f").addEventListener("submit", e => {
    e.preventDefault(); // sahifa yangilanmasin
    const { ism } = Object.fromEntries(new FormData(e.currentTarget));
    console.log("yuborildi:", ism); // yuborildi: Aziza
  });
</script>
```
<!-- sinov: const f = document.getElementById("f"); f.elements.ism.value = "Aziza"; f.requestSubmit(); -->

- `<button>` ning `type` i yozilmasa, u `submit`. Forma ichidagi oddiy tugmaga `type="button"` yozing, aks holda u formani yuborib yuboradi.
- `e.submitter` — qaysi tugma bilan yuborilgani: «Saqlash» yoki «Saqlab, yana qo'shish».

## submit() va requestSubmit()

`forma.submit()` **darhol** yuboradi: `submit` hodisasi ham, brauzer tekshiruvi ham bo'lmaydi. `forma.requestSubmit()` esa tugma bosilgandek ishlaydi. Deyarli doim ikkinchisi kerak.

## Brauzerning o'z tekshiruvi

Ko'p qoidani HTML'da yozish yetadi: `required`, `type="email"`, `minlength`, `min`, `max`, `pattern`. Ular buzilsa, forma yuborilmaydi va brauzer xatoni ko'rsatadi. JavaScript'da ham o'qiladi:

```html run height=90
<form id="f"><input name="yosh" type="number" min="18" required> <button>OK</button></form>
<script>
  const y = document.getElementById("f").elements.yosh;
  console.log(y.checkValidity(), y.validity.valueMissing); // false true
  y.value = "15";
  console.log(y.validity.rangeUnderflow); // true
  y.value = "20";
  console.log(y.checkValidity()); // true
</script>
```

O'z qoidamiz uchun `setCustomValidity(matn)`: bo'sh bo'lmagan matn maydonni xato qiladi, **bo'sh satr** esa tozalaydi. Tozalash unutilsa, forma hech qachon yuborilmaydi:

```html run height=90
<form id="f">
  <input name="p1" type="password" value="salom123"> <input name="p2" type="password" value="salom"> <button>OK</button>
</form>
<script>
  const { p1, p2 } = document.getElementById("f").elements;
  const solishtir = () => p2.setCustomValidity(p1.value === p2.value ? "" : "Parollar mos emas");
  p1.oninput = p2.oninput = solishtir;
  solishtir();
  console.log(p2.validationMessage); // Parollar mos emas
</script>
```

Brauzerning xabar oynachasi o'rniga o'z matningizni ko'rsatmoqchi bo'lsangiz, formaga `novalidate` qo'yib, `checkValidity()` ni o'zingiz chaqiring. CSS'da `:user-invalid` faqat foydalanuvchi tekkan maydonni belgilaydi.

## Yuborish jarayoni

Haqiqiy formada yana uch narsa kerak:

1. **Ikki marta yuborilmasin.** So'rov ketayotganda tugmani o'chirib turing.
2. **Xato bo'lsa, kiritilgani yo'qolmasin.** Formani faqat muvaffaqiyatdan keyin `reset()` qiling.
3. **Tugma qaytib yoqilsin**, xato bo'lganda ham: `finally`.

```js
forma.addEventListener("submit", async e => {
  e.preventDefault();
  tugma.disabled = true;
  try {
    await yubor(new FormData(forma));
    forma.reset();
  } catch (xato) {
    xabar.textContent = xato.message;
  } finally {
    tugma.disabled = false;
  }
});
```

**Brauzerdagi tekshiruv — qulaylik, himoya emas.** Uni chetlab o'tish oson. Server hamma narsani yana bir marta tekshirishi shart.

## Xulosa

- Formaning `submit` ini tinglang, `requestSubmit()` bilan yuboring.
- Oddiy qoidalar HTML'da, o'zingizniki `setCustomValidity` da.
- `try / catch / finally`: xatoda ma'lumot saqlanadi, tugma qaytadi.

--- task
Ro'yxatdan o'tish formasini yozing. `submit` da: email'da `@` bo'lmasa — `#x-email` ga `Email noto'g'ri`, parol 8 belgidan qisqa bo'lsa — `#x-parol` ga `Kamida 8 ta belgi` yozilsin (ikkalasi birga ham), eski xatolar tozalansin va fokus **birinchi** xato maydonga tushsin. Hammasi to'g'ri bo'lsa, `yubor({ email, parol })` chaqirilsin (email bo'shliqlarsiz va kichik harflarda). Yuborilayotganda `#tugma` o'chiq tursin va ikkinchi so'rov ketmasin. Muvaffaqiyatda `#holat` ga `Tayyor`, forma tozalansin; xatoda `#holat` ga xato matni yozilib, kiritilgani saqlansin.
--- page
height=220
--- starter
<form id="f" novalidate>
  <p><input name="email" placeholder="Email"> <small id="x-email" style="color: crimson"></small></p>
  <p><input name="parol" type="password" placeholder="Parol"> <small id="x-parol" style="color: crimson"></small></p>
  <button id="tugma">Ro'yxatdan o'tish</button>
</form>
<p id="holat"></p>

<script>
  let yubor = async malumot => {
    await new Promise(ok => setTimeout(ok, 800));
    if (malumot.email.startsWith("band")) throw new Error("Bu email band");
  };

  const f = document.getElementById("f");

</script>
--- checks
const el = id => document.getElementById(id), F = el("f").elements, iz = [];
let hal, rad;
yubor = m => { iz.push(m); return new Promise((a, b) => { hal = a; rad = b; }); };
let bekor; addEventListener("submit", e => { bekor = e.defaultPrevented; e.preventDefault(); });
const yub = (email, parol) => { F.email.value = email; F.parol.value = parol; el("f").requestSubmit(); return [el("x-email").textContent, el("x-parol").textContent]; };
teng(yub("aziza", "123"), ["Email noto'g'ri", "Kamida 8 ta belgi"], "Ikkalasi xato bo'lganda");
tekshir(bekor, "submit ning standart amali bekor qilinsin");
teng([document.activeElement.name, iz.length], ["email", 0], "[fokusdagi maydon, yuborilganlar soni]");
teng(yub("a@b.uz", "123"), ["", "Kamida 8 ta belgi"], "Faqat parol xato");
teng(document.activeElement.name, "parol", "Fokusdagi maydon");
teng(yub("  Aziza@Misol.UZ ", "12345678"), ["", ""], "Hammasi to'g'ri");
await kut(10);
teng([iz.length, iz[0], el("tugma").disabled], [1, { email: "aziza@misol.uz", parol: "12345678" }, true], "Yuborilayotganda: [so'rovlar, ma'lumot, tugma o'chiqmi]");
hodisa(el("f"), "submit"); await kut(10);
teng(iz.length, 1, "Yuborilayotganda ikkinchi submit");
rad(new Error("Bu email band")); await kut(20);
teng([el("holat").textContent, F.parol.value, el("tugma").disabled], ["Bu email band", "12345678", false], "Xatodan keyin: [#holat, parol, tugma o'chiqmi]");
el("f").requestSubmit(); await kut(10); hal(); await kut(20);
teng([el("holat").textContent, F.email.value, F.parol.value, el("tugma").disabled], ["Tayyor", "", "", false], "Muvaffaqiyatdan keyin");
--- solution
<form id="f" novalidate>
  <p><input name="email" placeholder="Email"> <small id="x-email" style="color: crimson"></small></p>
  <p><input name="parol" type="password" placeholder="Parol"> <small id="x-parol" style="color: crimson"></small></p>
  <button id="tugma">Ro'yxatdan o'tish</button>
</form>
<p id="holat"></p>

<script>
  let yubor = async malumot => {
    await new Promise(ok => setTimeout(ok, 800));
    if (malumot.email.startsWith("band")) throw new Error("Bu email band");
  };

  const f = document.getElementById("f");
  const tugma = document.getElementById("tugma");
  const holat = document.getElementById("holat");

  const qoidalar = {
    email: q => (q.includes("@") ? "" : "Email noto'g'ri"),
    parol: q => (q.length >= 8 ? "" : "Kamida 8 ta belgi"),
  };

  function tekshirForma(malumot) {
    let birinchi = null;
    for (const [nom, qoida] of Object.entries(qoidalar)) {
      const xato = qoida(malumot[nom]);
      document.getElementById(`x-${nom}`).textContent = xato;
      if (xato) birinchi ??= f.elements[nom];
    }
    birinchi?.focus();
    return !birinchi;
  }

  f.addEventListener("submit", async e => {
    e.preventDefault();
    if (tugma.disabled) return;

    const malumot = {
      email: f.elements.email.value.trim().toLowerCase(),
      parol: f.elements.parol.value,
    };
    if (!tekshirForma(malumot)) return;

    tugma.disabled = true;
    holat.textContent = "Yuborilmoqda…";
    try {
      await yubor(malumot);
      holat.textContent = "Tayyor";
      f.reset();
    } catch (xato) {
      holat.textContent = xato.message;
    } finally {
      tugma.disabled = false;
    }
  });
</script>
--- hints
- Har maydon uchun qoida funksiyasi yozing: xato matni yoki bo'sh satr qaytarsin. Bo'sh satr eski xatoni ham tozalaydi.
- Enter bilan yuborish tugma o'chiq bo'lganda ham urinib ko'rilishi mumkin: submit boshida holatni tekshiring.
- reset() ni try ichida, muvaffaqiyatdan keyin chaqiring, tugmani esa finally da yoqing.
