HTML formani, ayniqsa **fayl** bilan birga yuborish uchun `FormData` qulay: u maydonlarni o'zi yig'adi va to'g'ri kodlaydi.

## Formadan

```html run height=110
<form id="forma">
  <input name="ism" value="Aziza">
  <input type="checkbox" name="til" value="js" checked>
  <input type="checkbox" name="til" value="css" checked>
  <button>Yuborish</button>
</form>
<script>
  forma.onsubmit = async e => {
    e.preventDefault();
    const fd = new FormData(forma);
    console.log(fd.get("ism"), fd.getAll("til")); // Aziza [ 'js', 'css' ]

    const javob = await fetch("/api/aks", { method: "POST", body: fd });
    const { turi } = await javob.json();
    console.log(turi.split(";")[0]); // multipart/form-data
  };
</script>
```
<!-- sinov: forma.requestSubmit(); -->

FormData'ga faqat **`name` bor**, o'chirilmagan (`disabled` emas) maydonlar kiradi. Belgilanmagan checkbox kirmaydi.

`body` ga FormData berilsa, brauzer `Content-Type: multipart/form-data; boundary=...` ni **o'zi** qo'yadi. Uni qo'lda yozmang: `boundary` qismi tushib qoladi va server tanani o'qiy olmaydi. Bu eng ko'p uchraydigan xato.

## Metodlari

```js run
const fd = new FormData();
fd.append("teg", "yangi");
fd.append("teg", "arzon"); // ikkinchisi qo'shiladi
fd.set("narx", 5000);      // bor bo'lsa almashtiradi
console.log(fd.getAll("teg"), fd.get("narx") === "5000"); // [ 'yangi', 'arzon' ] true
fd.delete("teg");
console.log([...fd.keys()], fd.has("teg")); // [ 'narx' ] false
```

- `append` — qo'shadi, bir nomdagi bir nechta maydon bo'lishi mumkin;
- `set` — shu nomdagi hammasini o'chirib, bittasini qo'yadi;
- qiymatlar doim **satr** yoki `File`. Son yozsangiz ham satr bo'ladi.

Obyektga aylantirish: `Object.fromEntries(fd)`. Bir nomli bir nechta maydondan faqat oxirgisi qoladi, ular uchun `getAll` kerak.

## Fayl

`<input type="file" name="rasm">` maydoni o'zi kiradi. Xotirada yaratilgan Blob'ni qo'shish uchun uchinchi argument — fayl nomi:

```js run
const fd = new FormData();
fd.append("rasm", new Blob(["..."], { type: "image/png" }), "avatar.png");
const f = fd.get("rasm");
console.log(f.name, f.type, f.size); // avatar.png image/png 3
```

Rasm yoki faylni base64 qilib JSON'ga joylashdan ko'ra shu yo'l afzal: hajm uchdan birga kam.

## Qaysi formatda yuborish?

- Fayl bor — `FormData`.
- Ichma-ich tuzilmali ma'lumot — JSON.
- Oddiy qisqa maydonlar — `URLSearchParams`: `body: new URLSearchParams(fd)`, u `application/x-www-form-urlencoded` bo'lib ketadi. Eski serverlar shuni kutadi.

## Xulosa

- `new FormData(forma)` — `name` li maydonlar.
- `Content-Type` ni qo'lda **yozmang**.
- `append` qo'shadi, `set` almashtiradi, fayl uchun uchinchi argument — nom.

--- task
Forma yuborilganda `fetch` bilan `/api/ariza` ga `POST` qilinsin, tana — `FormData`. Oldin: `ism` chetidagi bo'shliqlar kesilsin; `yonalish` nomli belgilanganlar bitta `yonalishlar` maydoniga vergul bilan yig'ilib, `yonalish` maydonlari o'chirilsin; `manba` maydoni `"sayt"` qiymati bilan qo'shilsin. So'rov davomida tugma `disabled` bo'lsin va oxirida (xato bo'lsa ham) ochilsin. `#holat` da: javob `ok` bo'lsa `Yuborildi`, aks holda yoki tarmoq uzilsa `Yuborilmadi`.
--- page
height=150
--- starter
<form id="ariza">
  <input name="ism" value="  Aziza " required>
  <label><input type="checkbox" name="yonalish" value="python" checked> Python</label>
  <label><input type="checkbox" name="yonalish" value="js" checked> JavaScript</label>
  <button>Yuborish</button>
</form>
<p id="holat"></p>

<script>
  ariza.onsubmit = async e => {
    e.preventDefault();

  };
</script>
--- checks
const asl = window.fetch, ketgan = [], tugma = ariza.querySelector("button");
let javob = () => new Response("{}", { status: 201 });
window.fetch = async (url, s) => { ketgan.push({ url: String(url), usul: s?.method, tana: s?.body, sarlavha: s?.headers, yopiq: tugma.disabled }); await kut(20); return javob(); };
ariza.requestSubmit(); await kut(80);
teng(ketgan.length, 1, "Yuborilgan so'rovlar soni");
const k = ketgan[0];
teng([k.url, k.usul, k.tana instanceof FormData], ["/api/ariza", "POST", true], "So'rov [manzil, usul, tana FormData mi]");
teng([...k.tana].sort(), [["ism", "Aziza"], ["manba", "sayt"], ["yonalishlar", "python,js"]], "FormData maydonlari");
tekshir(!new Headers(k.sarlavha).has("content-type"), "Content-Type ni qo'lda yozmang, brauzer o'zi qo'yadi");
teng([k.yopiq, tugma.disabled, holat.textContent], [true, false, "Yuborildi"], "[so'rov paytida disabled, keyin disabled, holat]");
javob = () => new Response("", { status: 500 });
ariza.requestSubmit(); await kut(80);
teng([holat.textContent, tugma.disabled], ["Yuborilmadi", false], "500 javobda [holat, disabled]");
javob = () => new Response("{}"); ariza.requestSubmit(); await kut(80);
javob = () => { throw new TypeError("uzildi"); };
ariza.requestSubmit(); await kut(80);
teng([holat.textContent, tugma.disabled], ["Yuborilmadi", false], "Tarmoq uzilganda [holat, disabled]");
window.fetch = asl;
--- solution
<form id="ariza">
  <input name="ism" value="  Aziza " required>
  <label><input type="checkbox" name="yonalish" value="python" checked> Python</label>
  <label><input type="checkbox" name="yonalish" value="js" checked> JavaScript</label>
  <button>Yuborish</button>
</form>
<p id="holat"></p>

<script>
  ariza.onsubmit = async e => {
    e.preventDefault();
    const tugma = ariza.querySelector("button");
    const fd = new FormData(ariza);
    fd.set("ism", fd.get("ism").trim());
    fd.set("yonalishlar", fd.getAll("yonalish").join(","));
    fd.delete("yonalish");
    fd.set("manba", "sayt");

    tugma.disabled = true;
    try {
      const javob = await fetch("/api/ariza", { method: "POST", body: fd });
      holat.textContent = javob.ok ? "Yuborildi" : "Yuborilmadi";
    } catch {
      holat.textContent = "Yuborilmadi";
    } finally {
      tugma.disabled = false;
    }
  };
</script>
--- hints
- set bor maydonni almashtiradi: fd.set("ism", fd.get("ism").trim()).
- getAll("yonalish").join(",") ni o'chirishdan oldin oling.
- disabled = false ni finally ga yozing. FormData ni tugma o'chirilishidan qat'i nazar oldin yarating.
