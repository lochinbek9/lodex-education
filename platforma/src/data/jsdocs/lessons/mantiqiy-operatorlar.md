JavaScriptda to'rtta mantiqiy operator bor: `||` (yoki), `&&` (va), `!` (emas), `??` (keyingi mavzuda). Nomi «mantiqiy» bo'lsa ham, ular istalgan turdagi qiymatga qo'llanadi va natijasi ham istalgan turda bo'lishi mumkin.

## || (yoki)

Oddiy holatda: tomonlardan kamida biri rost bo'lsa, natija rost.

```js run
const soat = 9, damOlishKuni = true;
if (soat < 10 || soat > 18 || damOlishKuni) {
  console.log("Ofis yopiq"); // Ofis yopiq
}
```

### Birinchi rost qiymatni qaytaradi

JavaScript `||` ni aslida shunday bajaradi:

1. Operandlarni chapdan o'ngga hisoblaydi.
2. Har birini mantiqiy qiymatga aylantirib ko'radi. Rost bo'lsa, to'xtaydi va uning **asl** qiymatini qaytaradi.
3. Hammasi yolg'on bo'lsa, oxirgisini qaytaradi.

```js run
console.log(1 || 0);              // 1
console.log(null || "zaxira");    // zaxira
console.log(undefined || null || 0); // 0
```

Bundan ikki amaliy usul chiqadi.

**Zaxira qiymat.** Bir nechta manbadan birinchi to'ldirilganini olish:

```js run
const taxallus = "", ism = "", email = "mehmon@example.uz";
console.log(taxallus || ism || email || "Noma'lum"); // mehmon@example.uz
```

**Qisqa tutashuv.** Birinchi rost topilgach, qolgan operandlar **umuman hisoblanmaydi**:

```js run
true || console.log("chiqmaydi");
false || console.log("chiqadi"); // chiqadi
```

## && (va)

Hamma tomon rost bo'lsagina natija rost:

```js run
const soat = 12, daqiqa = 30;
if (soat === 12 && daqiqa === 30) {
  console.log("Tushlik vaqti"); // Tushlik vaqti
}
```

### Birinchi yolg'on qiymatni qaytaradi

`&&` — `||` ning ko'zgusi: chapdan o'ngga yurib, birinchi **yolg'on** qiymatda to'xtaydi va uni qaytaradi. Hammasi rost bo'lsa, oxirgisini qaytaradi:

```js run
console.log(1 && 5);                // 5
console.log(null && 5);             // null
console.log(1 && 2 && 0 && 3);      // 0
```

Bu xossa «avval bormi, keyin ishlat» uslubida ishlatiladi:

```js run
const foydalanuvchi = null;
console.log(foydalanuvchi && foydalanuvchi.ism); // null
```

Obyekt bo'lmasa, o'ng tomon hisoblanmaydi va xato chiqmaydi. Hozir buning uchun [ixtiyoriy zanjir](/javascript/ixtiyoriy-zanjir) qulayroq.

> `&&` ni `if` o'rnida ishlatmang. `x > 0 && salomlash()` ishlaydi, lekin o'qigan odam natija qayerga ketayotganini qidiradi. `if (x > 0) salomlash();` esa niyatni ochiq aytadi.

## Ustuvorlik: && oldin

`&&` ning ustuvorligi `||` dan baland. `a && b || c && d` aslida `(a && b) || (c && d)`:

```js run
console.log(true || false && false);   // true
console.log((true || false) && false); // false
```

Aralash yozganda har doim qavs qo'ying.

## ! (emas)

Mantiqiy qiymatga aylantiradi va teskarisini qaytaradi:

```js run
console.log(!true); // false
console.log(!0);    // true
console.log(!!"matn", !!null); // true false
```

Ikkita `!!` qiymatni `boolean` ga aylantirishning qisqa yozuvi. `!` mantiqiy operatorlar ichida eng balandi: `!a === b` aslida `(!a) === b`. «Teng emas» uchun `a !== b` yozing.

## Shartni soddalashtirish

Inkorni qavs ichiga kiritish qoidasi (de Morgan) chigal shartlarni tushunarli qiladi:

| Yozuv | Teng kuchli |
| --- | --- |
| `!(a && b)` | `!a \|\| !b` |
| `!(a \|\| b)` | `!a && !b` |

```js run
const yosh = 16;
console.log(!(yosh >= 14 && yosh <= 90)); // false
console.log(yosh < 14 || yosh > 90);      // false — xuddi shu ma'no, o'qilishi oson
```

Murakkab shartga nom bering:

```js run
const yosh = 25, guvohnoma = true, jarima = 0;
const haydayOladi = yosh >= 18 && guvohnoma && jarima === 0;
if (haydayOladi) console.log("Kalitni oling"); // Kalitni oling
```

## Mantiqiy o'zlashtirish

`||=` va `&&=` qiymatni faqat kerak bo'lsa yozadi:

```js run
let sarlavha = "";
sarlavha ||= "Nomsiz";   // bo'sh edi, yozildi
console.log(sarlavha);   // Nomsiz
let sessiya = { foydalanuvchi: "aziza" };
sessiya &&= null;        // bor edi, tozalandi
console.log(sessiya);    // null
```

## Xulosa

- `||` birinchi rost, `&&` birinchi yolg'on qiymatni **asl holida** qaytaradi. Topilmasa, oxirgisini.
- Natija ma'lum bo'lgach, qolgan operandlar hisoblanmaydi.
- `&&` ustuvorligi `||` dan baland, aralash ifodada qavs qo'ying.

--- task
Kirish tekshiruvini yozing: `kira(login, parol)`.

- Login `null` yoki bo'sh bo'lsa — `"Bekor qilindi"`.
- Login `"admin"` bo'lmasa — `"Siz notanishsiz"`.
- Parol `null` yoki bo'sh bo'lsa — `"Bekor qilindi"`.
- Parol `"Kalit-7"` bo'lsa — `"Xush kelibsiz"`, aks holda — `"Parol noto'g'ri"`.
--- starter
function kira(login, parol) {

}

console.log(kira("admin", "Kalit-7"));
--- checks
teng(kira("admin", "Kalit-7"), "Xush kelibsiz", 'kira("admin", "Kalit-7")');
teng(kira("admin", "123"), "Parol noto'g'ri", 'kira("admin", "123")');
teng(kira("admin", null), "Bekor qilindi", 'kira("admin", null)');
teng(kira("admin", ""), "Bekor qilindi", 'kira("admin", "")');
teng(kira("vali", "Kalit-7"), "Siz notanishsiz", 'kira("vali", "Kalit-7")');
teng(kira("", null), "Bekor qilindi", 'kira("", null)');
teng(kira(null, "Kalit-7"), "Bekor qilindi", 'kira(null, "Kalit-7")');
--- solution
function kira(login, parol) {
  if (!login) return "Bekor qilindi";
  if (login !== "admin") return "Siz notanishsiz";
  if (!parol) return "Bekor qilindi";
  return parol === "Kalit-7" ? "Xush kelibsiz" : "Parol noto'g'ri";
}

console.log(kira("admin", "Kalit-7"));
--- expected
Xush kelibsiz
--- hints
- null ham, "" ham yolg'on: ikkalasini !login bir yo'la tekshiradi.
- Shartlarni topshiriqdagi tartibda, erta qaytish bilan yozing.

--- task
`javoblar` ga har ifoda nima **qaytarishini** yozing (ishga tushirmasdan).

1. `null || 2 || undefined`
2. `1 && null && 2`
3. `null || 2 && 3 || 4`
4. `"" || 0`
5. `"a" && "b"`
6. `!!"false"`
--- starter
const javoblar = [undefined, undefined, undefined, undefined, undefined, undefined];
console.log(javoblar);
--- checks
const togri = [null || 2 || undefined, 1 && null && 2, null || (2 && 3) || 4, "" || 0, "a" && "b", !!"false"];
teng(javoblar.length, 6, "Javoblar soni");
togri.forEach((t, i) => tekshir(javoblar[i] === t, `${i + 1}-javob noto'g'ri`));
--- solution
const javoblar = [2, null, 3, 0, "b", true];
console.log(javoblar);
--- expected
[ 2, null, 3, 0, 'b', true ]
--- hints
- 3-misolda avval && bajariladi: 2 && 3.
- 4-misolda rost qiymat yo'q, shuning uchun || oxirgisini qaytaradi.
- 6-misolda "false" — bo'sh bo'lmagan satr.
