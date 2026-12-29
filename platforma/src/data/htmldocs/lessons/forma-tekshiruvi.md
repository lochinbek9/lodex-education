Odam pochtasini `aziza@gmail` deb yozdi va yubordi. Xatoni bir hafta keyin emas, shu zahoti aytish kerak. Buning katta qismini brauzer JavaScript'siz bajaradi.

## Tayyor qoidalar

```html run height=250
<form action="/royxat">
  <p><label>Ism <input name="ism" required minlength="2"></label></p>
  <p><label>Pochta <input name="email" type="email" required></label></p>
  <p><label>Yosh <input name="yosh" type="number" min="16" max="99"></label></p>
  <p><label>Indeks <input name="indeks" pattern="[0-9]{6}" title="6 ta raqam, masalan 100000"></label></p>
  <button>Yuborish</button>
</form>
```
<!-- sinov: const b = document.querySelector("button"), f = document.querySelector("form"); b.click(); teng(__lodex.lines.length, 0, "bo'sh forma yuborildi"); f.elements.ism.value = "Ali"; f.elements.email.value = "ali@misol.uz"; b.click(); tekshir(__lodex.lines.at(-1)?.startsWith("[yuborildi]"), "to'g'ri forma yuborilmadi"); -->

Bo'sh holda yuborib ko'ring: brauzer birinchi xato maydonga o'tkazadi va sababini aytadi, forma **yuborilmaydi**.

| Atribut | Qoida |
| --- | --- |
| `required` | To'ldirilishi shart |
| `minlength`, `maxlength` | Belgilar soni |
| `min`, `max`, `step` | Son yoki sana chegarasi |
| `type="email"`, `type="url"` | Ko'rinishi |
| `pattern` | Regulyar ifoda |

E'tibor bering:

- Bo'sh va `required` bo'lmagan maydon **doim to'g'ri** hisoblanadi, `pattern` bo'lsa ham. «Ixtiyoriy, lekin yozilsa to'g'ri bo'lsin» shunday chiqadi.
- `maxlength` ortiqchasini yozdirmaydi. Nusxalab qo'yilgan matn jimgina qirqiladi, shuning uchun chegarani matnda ham ayting.
- `type="email"` faqat umumiy ko'rinishni tekshiradi: `a@b` ham o'tadi. Pochta haqiqiyligini faqat unga xat yuborib bilish mumkin.

## pattern

`pattern` **butun qiymatga** mos kelishi kerak, boshiga `^` va oxiriga `$` shart emas. Tili — [regulyar ifodalar](/javascript/regex-kirish).

| Namuna | Nimaga mos |
| --- | --- |
| `[0-9]{6}` | Olti raqam |
| `[A-Z]{2}[0-9]{7}` | Ikki katta harf va yetti raqam |
| `\+998[0-9]{9}` | `+998` va to'qqiz raqam |

Brauzer xatoda faqat «so'ralgan ko'rinishga moslang» deydi, unga `title` matni qo'shiladi. Lekin bunga tayanib qolmang, kerakli ko'rinishni maydon yonida oldindan yozing.

Haddan tashqari qattiq qoida to'g'ri odamni ham to'xtatadi. Ismda tire, apostrof, bo'sh joy bo'ladi. Telefonni odam `90 123-45-67` deb yozadi: bo'sh joylarni rad etmang, keyin dasturda tozalang.

## Qoidani oldindan ayting

```html run height=150
<p>
  <label for="p">Parol</label>
  <input id="p" name="parol" type="password" required minlength="8" autocomplete="new-password" aria-describedby="p-izoh">
</p>
<p id="p-izoh">Kamida 8 ta belgi. Uzun ibora qisqa murakkab so'zdan yaxshi.</p>
```

`aria-describedby` izohni maydonga bog'laydi: ekran o'quvchi maydon nomidan keyin uni ham o'qiydi.

Majburiy maydonni qanday belgilash kerak? Yulduzcha ishlatilsa, forma boshida «* — majburiy» deb yozing. Ko'pi majburiy bo'lsa, aksincha, qolganiga «(ixtiyoriy)» deb qo'shish tushunarliroq.

## CSS bilan ko'rsatish

```html run height=130
<p><label>Pochta <input type="email" required value="aziza@"></label></p>
<style>
  input:user-invalid { border: 2px solid #dc2626; background: #fef2f2; }
  input:user-valid { border: 2px solid #16a34a; }
</style>
```

`:invalid` sahifa ochilishi bilanoq ishlaydi: odam hali hech narsa yozmagan, forma esa qip-qizil. `:user-invalid` faqat foydalanuvchi maydon bilan ishlab bo'lganidan keyin yonadi. Rangning o'ziga tayanmang: ayrim odamlar qizil va yashilni ajratmaydi, matn ham kerak.

## O'z xabaringiz

Brauzer xabari foydalanuvchining **brauzer tilida** chiqadi, saytingiz tilida emas. O'zbekcha matn uchun bir necha qator JavaScript kerak:

```html run height=130
<form action="/kod">
  <label>Kupon <input name="kupon" required pattern="[A-Z]{4}"></label>
  <button>Qo'llash</button>
</form>
<script>
  const k = document.querySelector("input");
  k.oninvalid = () => {
    k.setCustomValidity("");
    if (k.validity.valueMissing) k.setCustomValidity("Kuponni yozing");
    else if (k.validity.patternMismatch) k.setCustomValidity("4 ta katta harf kerak, masalan BAHR");
    console.log(k.validationMessage);
  };
  k.oninput = () => k.setCustomValidity("");
</script>
```
<!-- sinov: const i = document.querySelector("input"), b = document.querySelector("button"); b.click(); teng(__lodex.lines.at(-1), "Kuponni yozing", "bo'sh"); i.value = "abc"; i.oninput(); b.click(); teng(__lodex.lines.at(-1), "4 ta katta harf kerak, masalan BAHR", "xato"); i.value = "BAHR"; i.oninput(); b.click(); teng(__lodex.lines.at(-1), "[yuborildi] GET /kod?kupon=BAHR", "to'g'ri"); -->

`setCustomValidity` ga bo'sh bo'lmagan matn berilsa, maydon **xato** hisoblanadi. Shuning uchun yozish boshlanganda uni tozalash shart, aks holda forma hech qachon yuborilmaydi.

## Yaxshi xato matni

| Yomon | Yaxshi |
| --- | --- |
| Xato! | Pochta manzilida `@` belgisi yo'q |
| Noto'g'ri format | Sana kun.oy.yil ko'rinishida: 21.03.2027 |
| Maydon to'ldirilmagan | Kuryer qo'ng'iroq qilishi uchun telefon raqamingizni yozing |

Uch qoida: nima noto'g'ri ekanini ayting, qanday tuzatishni ko'rsating, foydalanuvchini ayblamang. Yozib bo'lingan ma'lumotni hech qachon o'chirib yubormang.

## novalidate va formnovalidate

- `<form novalidate>` — brauzer tekshiruvi o'chadi: o'zingiz to'liq JavaScript tekshiruvi yozganda.
- `<button formnovalidate>` — faqat shu tugma tekshirmaydi: «Qoralama saqlash» uchun.

## Server baribir tekshiradi

Brauzer tekshiruvi — **qulaylik**, himoya emas. Uni chetlab o'tish uchun DevTools'da `required` ni o'chirish yoki so'rovni brauzersiz yuborish yetarli. Shuning uchun **har qoida serverda qaytadan** tekshiriladi. Faqat brauzerda tekshirilgan narx, miqdor yoki rol — ochiq eshik.

## Xulosa

- `required`, `min`, `max`, `minlength`, `pattern`, `type` — JavaScript'siz tekshiruv.
- Bo'sh ixtiyoriy maydon doim to'g'ri.
- `:invalid` emas, `:user-invalid`.
- Qoida oldindan aytiladi, xato matni tuzatish yo'lini ko'rsatadi.
- Server hammasini qaytadan tekshiradi.

--- task
Ro'yxatdan o'tish formasiga tekshiruv qo'shing. JavaScript kerak emas:

1. `ism` — majburiy, kamida 2 ta belgi.
2. `yosh` — ixtiyoriy, son, 14 dan 100 gacha.
3. `telefon` — majburiy, `+998` va undan keyin aynan 9 ta raqam (`pattern`). `title` da namuna.
4. `parol` — majburiy, kamida 8 ta belgi. `Kamida 8 ta belgi` izohi unga `aria-describedby` bilan bog'lansin.
5. `Qoralama` tugmasi tekshiruvsiz yuborsin.
--- page
height=310
--- starter
<form action="/royxat" method="post">
  <p><label>Ism <input name="ism"></label></p>
  <p><label>Yosh (ixtiyoriy) <input name="yosh"></label></p>
  <p><label>Telefon <input name="telefon" type="tel"></label></p>
  <p><label>Parol <input name="parol" type="password" autocomplete="new-password"></label></p>
  <p>Kamida 8 ta belgi</p>
  <button>Yuborish</button>
  <button name="amal" value="qoralama">Qoralama</button>
</form>
--- checks
const f = document.querySelector("form");
tekshir(f, "<form> joyida qolsin");
const m = n => { const x = f.querySelector(`[name="${n}"]`); tekshir(x, `name="${n}" li maydon yo'q`); return x; };
const ism = m("ism"), yosh = m("yosh"), tel = m("telefon"), parol = m("parol");
for (const [x, n] of [[ism, "ism"], [tel, "telefon"], [parol, "parol"]]) tekshir(x.required, `${n} majburiy: required`);
teng(ism.getAttribute("minlength"), "2", "ism minlength");
tekshir(!yosh.required, "yosh ixtiyoriy, required kerak emas");
teng([yosh.type, yosh.getAttribute("min"), yosh.getAttribute("max")], ["number", "14", "100"], "yosh: type, min, max");
tekshir(tel.pattern, "telefon uchun pattern kerak");
const sina = v => { tel.value = v; return !tel.validity.patternMismatch; };
tekshir(sina("+998901234567"), "+998901234567 to'g'ri raqam, lekin pattern uni rad etdi (+ oldiga \\ kerakmi?)");
for (const v of ["998901234567", "+99890123456", "+9989012345678", "+998abcdefghi"]) tekshir(!sina(v), `${v} noto'g'ri raqam, lekin pattern o'tkazib yubordi`);
tel.value = "";
tekshir((tel.getAttribute("title") || "").trim().length > 5, "telefon ga title da namuna yozing");
teng(parol.getAttribute("minlength"), "8", "parol minlength");
const iz = parol.getAttribute("aria-describedby"), el = iz && document.getElementById(iz);
tekshir(el, "parol dagi aria-describedby izohning id siga teng bo'lsin");
tekshir(/Kamida 8 ta belgi/.test(el.textContent), "aria-describedby \"Kamida 8 ta belgi\" izohiga olib borsin");
const q = f.querySelector('[value="qoralama"]');
tekshir(q && q.formNoValidate, "Qoralama tugmasiga formnovalidate qo'shing");
tekshir(!f.noValidate, "Butun formadagi tekshiruvni o'chirmang: novalidate kerak emas");
--- solution
<form action="/royxat" method="post">
  <p><label>Ism <input name="ism" required minlength="2"></label></p>
  <p><label>Yosh (ixtiyoriy) <input name="yosh" type="number" min="14" max="100"></label></p>
  <p><label>Telefon <input name="telefon" type="tel" required pattern="\+998[0-9]{9}" title="Masalan: +998901234567"></label></p>
  <p><label>Parol <input name="parol" type="password" autocomplete="new-password" required minlength="8" aria-describedby="parol-izoh"></label></p>
  <p id="parol-izoh">Kamida 8 ta belgi</p>
  <button>Yuborish</button>
  <button name="amal" value="qoralama" formnovalidate>Qoralama</button>
</form>
--- hints
- Regulyar ifodada plyus maxsus belgi, oldiga teskari chiziq qo'yiladi: \+998
- Aynan 9 ta raqam: [0-9]{9}. pattern butun qiymatga moslashadi.
- Izoh paragrafiga id bering va shu id ni aria-describedby ga yozing.
