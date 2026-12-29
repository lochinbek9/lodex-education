`?.` — **ixtiyoriy zanjir**. U yo'lda biror obyekt bo'lmasa ham, ichki xossani xatosiz o'qish imkonini beradi.

## Muammo

Foydalanuvchilarning ko'pida manzil bor, ayrimlarida esa ko'rsatilmagan:

```js run error
const foydalanuvchi = { ism: "Sardor" };
console.log(foydalanuvchi.manzil.kocha);
```

`foydalanuvchi.manzil` — `undefined`, uning xossasini o'qish esa xato. Oldin buni shart yoki `&&` bilan yozishardi:

```js run
const foydalanuvchi = { ism: "Sardor" };
console.log(foydalanuvchi && foydalanuvchi.manzil && foydalanuvchi.manzil.kocha); // undefined
```

Ishlaydi, lekin nom uch marta takrorlanyapti.

## Yechim

`?.` dan oldingi qiymat `null` yoki `undefined` bo'lsa, hisoblash to'xtaydi va `undefined` qaytadi. Aks holda oddiy nuqta kabi davom etadi:

```js run
const foydalanuvchi = { ism: "Sardor" };
console.log(foydalanuvchi.manzil?.kocha); // undefined

const mehmon = null;
console.log(mehmon?.manzil?.kocha); // undefined
```

U faqat o'zidan **oldingi** qiymatni ixtiyoriy qiladi. `mehmon?.manzil.kocha` da `mehmon` bo'lmasligi mumkin, lekin u bor bo'lsa, `manzil` ham bo'lishi shart.

`0`, `""` va `false` da zanjir to'xtamaydi, u faqat `null` va `undefined` ni tekshiradi:

```js run
console.log(""?.length); // 0
```

## Qisqa tutashuv

Zanjir uzilsa, o'ng tomondagi hech narsa bajarilmaydi:

```js run
let sanoq = 0;
const royxat = null;
royxat?.push(++sanoq);
console.log(sanoq); // 0
```

## Metod va kvadrat qavs

`?.()` funksiya bor bo'lsa chaqiradi, `?.[]` esa o'zgaruvchidagi kalit bilan o'qiydi:

```js run
const admin = { tozala() { return "tozalandi"; } };
const oddiy = {};
console.log(admin.tozala?.()); // tozalandi
console.log(oddiy.tozala?.()); // undefined

const kalit = "ism";
const topilgan = undefined;
console.log(topilgan?.[kalit]); // undefined
```

`?.()` da funksiya bo'lmagan qiymat (masalan, satr) turgan bo'lsa, baribir xato chiqadi: u faqat borligini tekshiradi.

`delete obyekt?.xossa` ham ishlaydi. **Yozish** uchun esa ishlatib bo'lmaydi:

```js run error
const f = null;
f?.ism = "Ali";
```

## Zaxira qiymat bilan

`?.` va `??` juftligi — server javobini o'qishda eng ko'p uchraydigan yozuv:

```js run
const javob = { foydalanuvchi: { sozlama: { ovoz: 0 } } };
console.log(javob.foydalanuvchi?.sozlama?.ovoz ?? 50); // 0
console.log(javob.foydalanuvchi?.sozlama?.mavzu ?? "kunduz"); // kunduz
```

## Haddan oshirmang

`?.` ni **bo'lmasligi tabiiy** bo'lgan joyda ishlating. `foydalanuvchi` albatta bo'lishi kerak-u, manzil ixtiyoriy bo'lsa, `foydalanuvchi.manzil?.kocha` yozing. Hamma nuqtani `?.` ga almashtirsangiz, haqiqiy xato yashirinadi: dastur to'xtamaydi, sahifada esa bo'sh joy paydo bo'ladi va sababini topish qiyinlashadi.

O'zgaruvchining o'zi e'lon qilingan bo'lishi shart, e'lon qilinmagan nomda `?.` ham `ReferenceError` beradi.

## Xulosa

- `o?.x`, `o?.[k]`, `o.f?.()` — oldingi qiymat `null`/`undefined` bo'lsa, `undefined`.
- Faqat o'qish, chaqirish va o'chirish uchun, yozish uchun emas.
- Faqat bo'lmasligi me'yor bo'lgan joyda ishlating.

--- task
Serverdan kelgan `javob` dan yetkazish shahrini oling. `shahar(javob)` funksiyasi `javob.buyurtma.manzil.shahar` ni qaytarsin. Yo'lning istalgan qismi bo'lmasa yoki shahar `null` bo'lsa — `"Noma'lum"`. Bo'sh satr esa o'z holicha qaytsin.
--- starter
function shahar(javob) {
  return javob.buyurtma.manzil.shahar;
}

console.log(shahar({ buyurtma: { manzil: { shahar: "Buxoro" } } }));
--- checks
teng(shahar({ buyurtma: { manzil: { shahar: "Buxoro" } } }), "Buxoro", "To'liq javob");
teng(shahar({ buyurtma: { manzil: null } }), "Noma'lum", "manzil: null");
teng(shahar({ buyurtma: {} }), "Noma'lum", "manzil yo'q");
teng(shahar({}), "Noma'lum", "buyurtma yo'q");
teng(shahar(null), "Noma'lum", "javob: null");
teng(shahar({ buyurtma: { manzil: { shahar: null } } }), "Noma'lum", "shahar: null");
teng(shahar({ buyurtma: { manzil: { shahar: "" } } }), "", "Bo'sh satr");
--- solution
function shahar(javob) {
  return javob?.buyurtma?.manzil?.shahar ?? "Noma'lum";
}

console.log(shahar({ buyurtma: { manzil: { shahar: "Buxoro" } } }));
--- expected
Buxoro
--- hints
- Yo'ldagi uchala bo'g'in ham bo'lmasligi mumkin, javobning o'zi ham.
- Zaxira uchun || emas, ?? kerak: bo'sh satr saqlanishi shart.
