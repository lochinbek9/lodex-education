Promise allaqachon tayyor bo'lsa ham, `then` ishlovchisi **darhol** ishlamaydi:

```js run
Promise.resolve().then(() => console.log("promise")); // promise
console.log("kod tugadi"); // kod tugadi
```

Avval «kod tugadi», keyin «promise» chiqadi. Sababi — mikrovazifalar navbati.

## Navbat

Promise ishlovchilari **mikrovazifalar navbatiga** (microtask queue) qo'yiladi:

- navbat tartib bilan bajariladi: birinchi kirgan birinchi chiqadi;
- u faqat **joriy kod to'liq tugaganda** boshlanadi.

Shu tufayli `then` ning ishlash tartibi doim bir xil: promise tayyor bo'ladimi, yo'qmi, ishlovchi hech qachon joriy kod o'rtasida ishga tushmaydi. Callback'larda bunday ishonch yo'q edi.

Tartib muhim bo'lsa, keyingi ishni ham `then` ichiga yozing:

```js run
Promise.resolve()
  .then(() => console.log("1")) // 1
  .then(() => console.log("2")); // 2
```

## Taymerlar bilan munosabati

Taymer va hodisalar boshqa navbatda, ular **makrovazifalar**. Tartib shunday:

1. bitta makrovazifa (masalan, skriptning o'zi) oxirigacha;
2. **hamma** mikrovazifa, yo'l-yo'lakay qo'shilganlari ham;
3. kerak bo'lsa, ekran chiziladi;
4. keyingi makrovazifa.

```js run
setTimeout(() => console.log("4: taymer"), 0);              // 4: taymer
Promise.resolve().then(() => console.log("2: promise"));    // 2: promise
queueMicrotask(() => console.log("3: queueMicrotask"));     // 3: queueMicrotask
console.log("1: oddiy kod");                                // 1: oddiy kod
```

Bu — ish suhbatlarining sevimli savoli. Qoida bitta: sinxron kod → mikrovazifalar → taymer.

`queueMicrotask(f)` funksiyani promise yaratmay shu navbatga qo'yadi: joriy koddan keyin, lekin ekran chizilishi va hodisalardan oldin bajarish kerak bo'lsa.

## Bir necha zanjir

Zanjirning har qadami navbatga alohida kiradi, shuning uchun ikki zanjir **navbatma-navbat** yuradi:

```js run
const iz = [];
Promise.resolve().then(() => iz.push("a1")).then(() => iz.push("a2"));
Promise.resolve().then(() => iz.push("b1")).then(() => iz.push("b2"));
setTimeout(() => console.log(iz.join(" "))); // a1 b1 a2 b2
```

## await ham mikrovazifa

`await` dan keyingi qism ham shu navbatga tushadi. Funksiya `await` gacha **sinxron** ishlaydi:

```js run
async function f() {
  console.log("B"); // B
  await null;
  console.log("D"); // D
}
console.log("A"); // A
f();
console.log("C"); // C
```

Natija: A, B, C, D.

## Ushlanmagan xato qachon aniqlanadi?

Mikrovazifalar navbati tugaganda promise hali ham ishlovchisiz rad etilgan bo'lsa, `unhandledrejection` yuboriladi. `catch` ni taymer ichida, kechikib qo'shsangiz, hodisa allaqachon yuborilgan bo'ladi.

## Navbatni to'ldirib yubormang

Mikrovazifa o'zidan keyin yana mikrovazifa qo'shaversa, navbat hech qachon bo'shamaydi: taymerlar ham, ekran ham to'xtab qoladi. Uzun ishni bo'laklashda `setTimeout` ishlating, u brauzerga nafas beradi.

## Xulosa

- `then`, `catch`, `finally`, `await` dan keyingi kod — mikrovazifa.
- Tartib: joriy kod → hamma mikrovazifalar → chizish → keyingi taymer yoki hodisa.

--- task
`guruhla(ishla)` ni yozing. U `qosh(x)` funksiyasini qaytarsin: bir sinxron kod davomida qo'shilgan hamma qiymat yig'ilib, joriy kod tugagach `ishla(massiv)` **bir marta** chaqirilsin (taymerlardan oldin). Keyin qo'shilganlari yangi guruh bo'lsin. (Kutubxonalar ko'p o'zgarishni bitta ekran yangilanishiga shunday yig'adi.)
--- starter
function guruhla(ishla) {
  return x => ishla([x]);
}

const qosh = guruhla(r => console.log("yangilandi:", r));
qosh("a");
qosh("b");
setTimeout(() => qosh("c"), 20);
console.log("kod tugadi");
--- checks
teng(chiqish, "kod tugadi\nyangilandi: [ 'a', 'b' ]\nyangilandi: [ 'c' ]", "Dastur natijasi");
const iz = [];
const q = guruhla(r => iz.push(r));
q(1); q(2);
setTimeout(() => iz.push("taymer"), 0);
q(3);
teng(iz, [], "Sinxron kod davomida");
await new Promise(r => setTimeout(r, 30));
teng(iz, [[1, 2, 3], "taymer"], "Guruh taymerdan oldin, bitta bo'lib");
const iz2 = []; let marta = 0;
const z = guruhla(r => { iz2.push(r); if (marta++ === 0) z("ichkaridan"); });
z("x");
await new Promise(r => setTimeout(r, 20));
teng(iz2, [["x"], ["ichkaridan"]], "ishla ichidan qo'shilgani yangi guruh");
--- solution
function guruhla(ishla) {
  let navbat = [];
  return x => {
    navbat.push(x);
    if (navbat.length === 1) {
      queueMicrotask(() => {
        const guruh = navbat;
        navbat = [];
        ishla(guruh);
      });
    }
  };
}

const qosh = guruhla(r => console.log("yangilandi:", r));
qosh("a");
qosh("b");
setTimeout(() => qosh("c"), 20);
console.log("kod tugadi");
--- expected
kod tugadi
yangilandi: [ 'a', 'b' ]
yangilandi: [ 'c' ]
--- hints
- Birinchi qiymat qo'shilganda queueMicrotask bilan reja tuzing, keyingilari faqat massivga tushsin.
- ishla ni chaqirishdan oldin massivni yangisiga almashtiring, shunda ichkaridan qo'shilgani yangi guruh bo'ladi.
