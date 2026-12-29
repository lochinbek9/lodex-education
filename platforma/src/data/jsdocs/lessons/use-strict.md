JavaScript uzoq vaqt eski kodni buzmasdan rivojlandi. Yangi imkoniyat qo'shilardi, eskisi esa o'zgarmasdi. Buning bahosi — dastlabki noto'g'ri qarorlar tilda abadiy qoldi.

2009-yilda ES5 ayrim eski xatti-harakatlarni tuzatdi. Mavjud saytlar buzilmasligi uchun tuzatishlar faqat maxsus ko'rsatma bilan yoqiladi: `"use strict"`.

## Yoqish

Ko'rsatma faylning **eng tepasida** turadi va butun skriptga ta'sir qiladi:

```js run error
"use strict";

hisob = 10; // e'lon qilinmagan
console.log(hisob);
```

Shu satrsiz `hisob = 10` jimgina global o'zgaruvchi yaratadi. Nomda bitta harf xato bo'lsa ham dastur xato bermay, noto'g'ri ishlaydi:

```js run
let jamiNarx = 100;
jamiNrax = 200;         // harflar almashib qoldi, xato chiqmadi
console.log(jamiNarx);  // 100
```

Tepasida faqat izoh bo'lishi mumkin. Boshqa ko'rsatmadan keyin yozilsa, `"use strict"` oddiy satr bo'lib qoladi va hech narsa qilmaydi:

```js run
console.log("avval shu satr bajarildi");
"use strict"; // kech qoldi
x = 5;
console.log(x); // 5
```

Uni funksiya tanasining boshiga ham yozish mumkin, unda faqat shu funksiya qat'iy rejimda ishlaydi. Orqaga qaytaradigan ko'rsatma yo'q: yoqilgan rejim o'chirilmaydi.

## Nimalar o'zgaradi?

**1. E'lon qilinmagan nomga qiymat berish** — `ReferenceError`. Yuqorida ko'rdik.

**2. Jim qoladigan xatolar ovoz chiqaradi.** Faqat o'qiladigan xossaga yozish oddiy rejimda e'tiborsiz qoladi, qat'iy rejimda `TypeError` beradi:

```js run error
"use strict";
const sozlama = Object.freeze({ til: "uz" });
sozlama.til = "ru";
```

**3. `this` global obyektga aylanib qolmaydi.** Metod emas, oddiy funksiya sifatida chaqirilganda `this` — `undefined`:

```js run
function oddiy() { return this === globalThis; }
function qatiy() { "use strict"; return this; }
console.log(oddiy()); // true
console.log(qatiy()); // undefined
```

**4. Chalkash sintaksis taqiqlanadi:** bir xil nomli parametrlar, `with`, `010` ko'rinishidagi sakkizlik son, `delete x`.

**5. Kelajakdagi kalit so'zlar band qilinadi:** `interface`, `private`, `public`, `static` va boshqalarni o'zgaruvchi nomi qilib bo'lmaydi.

## Konsolda

Brauzer konsolida `use strict` odatda yoqilmagan. Tekshirish uchun `Shift+Enter` bilan ko'p satrli qilib yozing yoki kodni funksiyaga o'rang:

```js run
(function () {
  "use strict";
  try {
    y = 1;
  } catch (xato) {
    console.log(xato.name); // ReferenceError
  }
})();
```

## Qachon yozish kerak?

**Klasslar va modullar** qat'iy rejimni o'zi yoqadi. Zamonaviy loyihada kod deyarli har doim modul bo'ladi (`type="module"`, Vite, webpack, Node.js'dagi `import`), shuning uchun u yerda `"use strict"` yozilmaydi.

Oddiy `<script>` bilan ulangan faylda esa birinchi satrga qo'ying.

Bu darslikdagi oynalar oddiy skript sifatida ishlaydi, shuning uchun farqni ko'rsatish kerak bo'lgan joyda ko'rsatma ochiq yozilgan. Misollarning o'zi ikkala rejimda ham bir xil ishlaydi.

## Xulosa

- `"use strict"` tilni zamonaviy qoidalarga o'tkazadi va yashirin xatolarni ko'rsatadi.
- Faylning yoki funksiyaning eng boshida turmasa, ishlamaydi.
- Modul va klass ichida avtomatik yoqilgan.

--- task
`chegirma` funksiyasi noto'g'ri natija beryapti, chunki ichida nom xato yozilgan. Faylning boshiga qat'iy rejimni yoqing, xabarga qarab xatoni toping va tuzating. `chegirma(200000, 10)` natijasi `180000` bo'lishi kerak.
--- starter
function chegirma(narx, foiz) {
  let natija = narx;
  natja = narx - (narx * foiz) / 100;
  return natija;
}

console.log(chegirma(200000, 10));
--- checks
tekshir(/^\s*(\/\/.*\s*|\/\*[\s\S]*?\*\/\s*)*["']use strict["']/.test(kod), '"use strict" kodning eng boshida tursin');
teng(chegirma(200000, 10), 180000, "chegirma(200000, 10)");
teng(chegirma(50000, 50), 25000, "chegirma(50000, 50)");
tekshir(typeof natja === "undefined", "natja degan global o'zgaruvchi qolmasin");
--- solution
"use strict";

function chegirma(narx, foiz) {
  let natija = narx;
  natija = narx - (narx * foiz) / 100;
  return natija;
}

console.log(chegirma(200000, 10));
--- expected
180000
--- hints
- "use strict" birinchi satrda, qo'shtirnoq ichida yoziladi.
- Endi ReferenceError chiqadi va e'lon qilinmagan nomni aytadi.
