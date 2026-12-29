Ko'p ish darhol tugamaydi: serverdan javob, fayl yuklash, taymer. Bunday ish **asinxron** deyiladi: uni boshlab qo'yamiz, dastur esa davom etadi. Savol — natija tayyor bo'lganda nima qilishni qanday aytamiz?

## Muammo

```js run
function yukla(nomi) {
  let natija;
  setTimeout(() => { natija = `${nomi} mazmuni`; }, 100);
  return natija; // hali tayyor emas!
}
console.log(yukla("hisobot")); // undefined
```

`return` natijani kutmaydi. Funksiya allaqachon tugagan, ma'lumot keyin keladi.

## Callback

Eng eski yechim: «tayyor bo'lganda shu funksiyani chaqir» deb funksiya berish:

```js run
function yukla(nomi, callback) {
  setTimeout(() => callback(`${nomi} mazmuni`), 100);
}
yukla("hisobot", matn => console.log(matn)); // hisobot mazmuni
console.log("kutmasdan davom etdik"); // kutmasdan davom etdik
```

Ikkinchi satr oldin chiqadi: `yukla` faqat ishni **boshladi**.

Brauzerda skript yuklash ham shunday ishlaydi, `onload` va `onerror` — callback'lar:

```js
function skriptYukla(src, callback) {
  const s = document.createElement("script");
  s.src = src;
  s.onload = () => callback(null, s);
  s.onerror = () => callback(new Error(`Yuklanmadi: ${src}`));
  document.head.append(s);
}
```

## Xatoni uzatish

Asinxron ishdagi xatoni tashqaridagi `try..catch` ushlamaydi. Shuning uchun kelishuv paydo bo'lgan: callback'ning **birinchi argumenti — xato**, muvaffaqiyatda `null`:

```js run
function yukla(nomi, callback) {
  setTimeout(() => {
    if (nomi === "yoq") callback(new Error("Fayl topilmadi"));
    else callback(null, `${nomi} mazmuni`);
  }, 50);
}
yukla("yoq", (xato, matn) => {
  if (xato) console.log("Xato:", xato.message); // Xato: Fayl topilmadi
  else console.log(matn);
});
```

Bu uslub «error-first callback» deyiladi, eski Node.js kutubxonalarida hamma joyda uchraydi.

## Ichma-ich callback

Ishlar ketma-ket bo'lsa (avval foydalanuvchi, keyin buyurtmalari, keyin tafsiloti), har keyingisi oldingisining ichida:

```js run
const ish = (nomi, cb) => setTimeout(() => cb(null, nomi), 20);
ish("foydalanuvchi", (x1, a) => {
  if (x1) return console.log(x1);
  ish(a + " > buyurtma", (x2, b) => {
    if (x2) return console.log(x2);
    ish(b + " > tafsilot", (x3, c) => {
      if (x3) return console.log(x3);
      console.log(c); // foydalanuvchi > buyurtma > tafsilot
    });
  });
});
```

Kod o'ngga qarab surilib boradi, xato tekshiruvi har qadamda takrorlanadi. Bunga «callback do'zaxi» nomi berilgan. Har qadamni alohida nomli funksiyaga chiqarish chekinishni yo'qotadi, ammo o'quvchi fayl bo'ylab sakrab yurishga majbur bo'ladi.

## Callback'ning boshqa kamchiliklari

- Uni **necha marta** chaqirishni hech kim kafolatlamaydi: ikki marta ham, umuman chaqirmaslik ham mumkin.
- Bir necha parallel ishning hammasi tugashini kutish uchun hisoblagichni qo'lda yuritish kerak.
- Funksiya goh darhol, goh keyin chaqirsa, tartibni bashorat qilib bo'lmaydi.

Keyingi mavzudagi **Promise** shularni hal qiladi. Callback'lar yo'qolib ketmaydi: hodisa ishlovchisi, taymer, `map` va `sort` hamon shunday ishlaydi.

## Xulosa

- Asinxron natijani `return` bilan qaytarib bo'lmaydi.
- Callback — tayyor bo'lganda chaqiriladigan funksiya, xato birinchi argumentda.
- Ketma-ket ko'p qadamda callback'lar o'qib bo'lmas holga keladi.

--- task
`hammasi(ishlar, callback)` ni callback uslubida yozing. `ishlar` — `ish(cb)` ko'rinishidagi funksiyalar massivi, `cb(xato, natija)`. Hammasi **parallel** boshlansin. Hammasi tugagach `callback(null, natijalar)` chaqirilsin, natijalar **massiv tartibida** bo'lsin. Birortasi xato bersa, darhol `callback(xato)`. `callback` faqat bir marta chaqirilsin. Bo'sh massivda `callback(null, [])`.
--- starter
function hammasi(ishlar, callback) {

}

const ish = (qiymat, ms) => cb => setTimeout(() => cb(null, qiymat), ms);
hammasi([ish("a", 60), ish("b", 20)], (xato, r) => console.log(xato, r));
--- checks
const ish1 = (q, ms) => cb => setTimeout(() => cb(null, q), ms);
const xatoli = (m, ms) => cb => setTimeout(() => cb(new Error(m)), ms);
const sina = ishlar => new Promise(r => { const k = []; hammasi(ishlar, (x, n) => k.push([x && x.message, n])); setTimeout(() => r(k), 150); });
const t0 = Date.now();
teng(await sina([ish1("a", 60), ish1("b", 20), ish1("c", 40)]), [[null, ["a", "b", "c"]]], "Uchta ish");
teng(await sina([]), [[null, []]], "Bo'sh massiv");
const r = await sina([ish1("a", 10), xatoli("buzildi", 30), xatoli("yana", 40), ish1("d", 50)]);
teng([r.length, r[0]?.[0]], [1, "buzildi"], "Xatoli holat: [callback chaqiruvlari soni, xato matni]");
teng(await sina([ish1(undefined, 10)]), [[null, [undefined]]], "Natijasi undefined bo'lgan ish");
let p = 0; const parallel = await new Promise(r2 => hammasi([1, 2, 3].map(() => cb => { p++; setTimeout(() => cb(null, p), 20); }), (x, n) => r2(n)));
teng(parallel, [3, 3, 3], "Hammasi bir vaqtda boshlanishi (birinchisi tugaganda boshlanganlar soni)");
--- solution
function hammasi(ishlar, callback) {
  const natijalar = [];
  let qoldi = ishlar.length;
  let tugadi = false;

  if (qoldi === 0) return callback(null, []);

  ishlar.forEach((ish, i) => {
    ish((xato, natija) => {
      if (tugadi) return;
      if (xato) {
        tugadi = true;
        return callback(xato);
      }
      natijalar[i] = natija;
      qoldi--;
      if (qoldi === 0) {
        tugadi = true;
        callback(null, natijalar);
      }
    });
  });
}

const ish = (qiymat, ms) => cb => setTimeout(() => cb(null, qiymat), ms);
hammasi([ish("a", 60), ish("b", 20)], (xato, r) => console.log(xato, r));
--- expected
null [ 'a', 'b' ]
--- hints
- Qolgan ishlar sonini alohida o'zgaruvchida sanang. natijalar.length ga ishonmang: oxirgi element birinchi kelishi mumkin.
- Natijani push emas, natijalar[i] = natija bilan yozing.
- «Tugadi» bayrog'i callback ikkinchi marta chaqirilishining oldini oladi.
