Oddiy `import` faylning tepasida turadi, yo'li o'zgarmas satr va modul har doim yuklanadi. Ba'zan esa modul **faqat kerak bo'lganda** yuklanishi lozim: og'ir muharrir, kam ochiladigan sahifa, foydalanuvchi tilidagi lug'at.

## import()

`import(yol)` modulni yuklaydi va eksportlari bor obyekt bilan tugaydigan **promise** qaytaradi. Uni istalgan joyda chaqirish mumkin:

```js
async function grafikOch(malumot) {
  const { chiz } = await import("./grafik.js");
  chiz(malumot);
}
```

```html run height=70
<script type="importmap">
{ "imports": {
  "og'ir": "data:text/javascript,console.log('modul yuklandi'); export const hisobla = x => x * 2; export default 'asosiy';"
} }
</script>
<button id="b">Hisoblash</button>
<script type="module">
  console.log("sahifa tayyor, modul hali yo'q"); // sahifa tayyor, modul hali yo'q
  document.getElementById("b").onclick = async () => {
    const m = await import("og'ir");
    console.log(m.hisobla(21), m.default);
  };
</script>
```

Tugmani ikki marta bosing: «modul yuklandi» bir marta chiqadi. Modul keshlanadi.

Default eksport `default` xossasida: `const { default: User } = await import("./User.js")`.

`import()` funksiyaga o'xshaydi, lekin maxsus yozuv: uni o'zgaruvchiga olib yoki `call` bilan chaqirib bo'lmaydi. Oddiy (modul bo'lmagan) skriptda ham ishlaydi.

## Qachon ishlatiladi?

- **Sahifalar bo'yicha bo'lish.** Foydalanuvchi ochmagan bo'lim kodini yuklamaydi. React'dagi `lazy(() => import("./Sahifa.jsx"))` aynan shu.
- **Shart bo'yicha.** Eski brauzerga polifil, kerakli til:

```js
const lugat = await import(`./tillar/${til}.js`);
```

- **Og'ir kutubxona.** PDF yoki jadval kutubxonasini tugma bosilganda yuklash.

Yig'uvchi (Vite, Webpack) har `import()` ni alohida faylga ajratadi. Yo'lda o'zgaruvchi bo'lsa, u qaysi fayllar kerakligini taxmin qilishi kerak, shuning uchun yo'lning boshi va kengaytmasini aniq yozing.

Foydalanuvchidan kelgan matnni yo'lga tekshirmasdan qo'ymang: ruxsat etilgan nomlar ro'yxatidan tanlang.

## Xato va kutish

Tarmoq uzilsa yoki saytning yangi versiyasi chiqib, eski fayl o'chirilgan bo'lsa, promise rad etiladi. Buni hisobga oling:

```js
try {
  const { chiz } = await import("./grafik.js");
  chiz(malumot);
} catch {
  xabar("Grafik yuklanmadi. Sahifani yangilab ko'ring.");
}
```

Kutish vaqtini kamaytirish uchun modulni oldindan, masalan sichqoncha tugma ustiga kelganda yuklab qo'yish mumkin: `tugma.onpointerenter = () => import("./grafik.js")`.

## Oddiy import bilan solishtirish

| | `import ... from` | `import()` |
| --- | --- | --- |
| Joyi | Yuqori daraja | Istalgan joy |
| Yo'l | O'zgarmas satr | Istalgan ifoda |
| Yuklanish | Modul bajarilishidan oldin | Chaqirilganda |
| Natija | Nomlar | Promise |

Odatda birinchisini yozing. `import()` — hajm yoki shart talab qilganda.

## Xulosa

- `await import(yol)` — modul obyekti, default — `.default`.
- Kodni bo'lish va shartli yuklash uchun.
- Yuklanmaslik ehtimolini `try..catch` bilan qoplang.

--- task
`dangasa(yukla)` ni yozing. `yukla` — modulni yuklab, promise qaytaradigan funksiya (`() => import("...")` kabi). `dangasa` funksiya qaytarsin: birinchi chaqiruvgacha hech narsa yuklanmaydi; bir vaqtdagi va keyingi chaqiruvlar **bitta** yuklashdan foydalanadi; yuklash xato bersa, bu chaqiruv rad etiladi, lekin **keyingisi qaytadan urinadi**.
--- starter
function dangasa(yukla) {
  return yukla;
}

const ol = dangasa(() => {
  console.log("yuklanmoqda");
  return Promise.resolve({ default: "modul" });
});
Promise.all([ol(), ol()]).then(([a, b]) => console.log(a === b));
--- checks
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
let n = 0;
const f = dangasa(() => { n++; return kut(10, { n }); });
teng(n, 0, "Chaqirilguncha yuklashlar soni");
const [a, b] = await Promise.all([f(), f()]);
const c = await f();
teng(n, 1, "Uch chaqiruvdan keyin yuklashlar soni");
tekshir(a === b && b === c, "Hammaga bitta modul obyekti qaytsin");
let u = 0;
const g = dangasa(() => { u++; return u < 2 ? Promise.reject(new Error("tarmoq")) : Promise.resolve("ok"); });
const r = await Promise.allSettled([g(), g()]);
teng([r.map(x => x.status), u], [["rejected", "rejected"], 1], "Bir vaqtdagi xato");
teng([await g(), await g(), u], ["ok", "ok", 2], "Xatodan keyin qayta urinish");
--- solution
function dangasa(yukla) {
  let promise = null;
  return () => {
    promise ??= yukla().catch(xato => {
      promise = null;
      throw xato;
    });
    return promise;
  };
}

const ol = dangasa(() => {
  console.log("yuklanmoqda");
  return Promise.resolve({ default: "modul" });
});
Promise.all([ol(), ol()]).then(([a, b]) => console.log(a === b));
--- expected
yuklanmoqda
true
--- hints
- Natijani emas, promise ning o'zini saqlang: shunda bir vaqtdagi chaqiruvlar ham bitta yuklashni bo'lishadi.
- Xatoda saqlangan promise ni tozalang va xatoni qayta tashlang.
