Maktabdan tanish `+`, `-`, `*` dan tashqari JavaScriptning o'ziga xos jihatlari bor: satrlarni qo'shish, o'zlashtirish ifodasi, `++` ning ikki shakli.

Uch atama kerak bo'ladi. **Operand** — amal qo'llanadigan qiymat: `5 * 2` da `5` va `2`. Bitta operandli amal **unar** (`-x`), ikkitalisi **binar** (`x - y`) deyiladi.

## Arifmetik amallar

```js run
console.log(7 + 2, 7 - 2, 7 * 2, 7 / 2); // 9 5 14 3.5
console.log(7 % 2);  // 1 — bo'lishdagi qoldiq
console.log(-7 % 2); // -1 — ishora birinchi sondan olinadi
console.log(2 ** 10); // 1024 — daraja
console.log(9 ** 0.5); // 3 — kvadrat ildiz
```

Bo'lish har doim kasr natija beradi, butun qismi `Math.trunc(7 / 2)` bilan olinadi. Nolga bo'lish xato emas, `Infinity` beradi.

Qoldiq amali ko'p joyda kerak: juftlikni aniqlash (`n % 2 === 0`), aylanma ro'yxat, vaqtni bo'laklash:

```js run
const daqiqa = 135;
console.log(`${Math.trunc(daqiqa / 60)} soat ${daqiqa % 60} daqiqa`); // 2 soat 15 daqiqa
const kunlar = ["Du", "Se", "Ch", "Pa", "Ju", "Sh", "Ya"];
console.log(kunlar[(5 + 10) % 7]); // Se — shanbadan 10 kun keyin
```

## Binar + satrlarni ulaydi

Operandlardan biri satr bo'lsa, `+` ikkinchisini ham satrga aylantiradi:

```js run
console.log("1" + 2);      // 12
console.log(2 + "1");      // 21
console.log(2 + 2 + "1");  // 41
console.log(6 - "2");      // 4 — qolgan amallar satrni songa aylantiradi
```

**Unar** `+` esa qiymatni songa aylantiradi, `Number(...)` ning qisqa yozuvi:

```js run
const olma = "2", anor = "3";
console.log(olma + anor);   // 23
console.log(+olma + +anor); // 5
```

## Ustuvorlik

Bir ifodada bir nechta amal bo'lsa, tartibni **ustuvorlik** belgilaydi. Son katta bo'lsa, oldin bajariladi. Jadvaldan parcha:

| Ustuvorlik | Amal |
| --- | --- |
| 14 | unar `+`, `-`, `!`, `typeof` |
| 13 | `**` |
| 12 | `*`, `/`, `%` |
| 11 | binar `+`, `-` |
| 9 | `<`, `>`, `<=`, `>=` |
| 8 | `==`, `===`, `!=`, `!==` |
| 2 | `=`, `+=` va boshqalar |

Unar plyus ko'paytirishdan ham baland, shuning uchun `+olma + +anor` da avval ikkalasi songa aylanadi. Jadvalni yodlash shart emas, shubha bo'lsa qavs qo'ying: u keyingi o'quvchiga ham yordam beradi.

Teng ustuvorlikdagi amallar chapdan o'ngga ketadi. Istisno — `**` va `=`:

```js run
console.log(2 ** 3 ** 2); // 512 — 2 ** (3 ** 2)
```

## O'zlashtirish

`=` ham operator va u **qiymat qaytaradi**: o'zlashtirilgan qiymatning o'zini. Shuning uchun zanjir ishlaydi:

```js run
let a, b, c;
a = b = c = 2 + 2; // o'ngdan chapga
console.log(a, b, c); // 4 4 4
```

Bu xususiyatni ifoda ichida ishlatmang: `c = 3 - (a = b + 1)` to'g'ri kod, lekin uni tushunish qiyin.

**Amal bilan o'zlashtirish** — «hisobla va o'sha joyga yoz»:

```js run
let n = 2;
n += 5; // n = n + 5
n *= 2 + 1; // avval o'ng tomon hisoblanadi
console.log(n); // 21
```

`-=`, `/=`, `%=`, `**=` ham shunday.

## Oshirish va kamaytirish

`++` o'zgaruvchini birga oshiradi, `--` kamaytiradi. Faqat o'zgaruvchiga qo'llanadi, `5++` xato.

Belgi oldinda ham, keyin ham turishi mumkin. O'zgaruvchi ikkalasida ham oshadi, farqi — ifodaning **qiymatida**:

```js run
let i = 1;
console.log(++i); // 2 — oldin oshirdi, keyin yangi qiymatni berdi
let j = 1;
console.log(j++); // 1 — eski qiymatni berdi, keyin oshirdi
console.log(j);   // 2
```

Alohida satrda yozilsa, farqi yo'q. Hisob ichiga aralashtirmang: `2 * i++` o'rniga ikki satr yozing.

## Bit amallari

Ular sonni 32 bitli butun son deb qaraydi: `&`, `|`, `^`, `~`, `<<`, `>>`, `>>>`. Veb-dasturlashda kam uchraydi, asosan ruxsatlar to'plamini bitta songa joylashda:

```js run
const OQISH = 1, YOZISH = 2, OCHIRISH = 4;
let ruxsat = OQISH | YOZISH;
console.log(ruxsat);                         // 3
console.log((ruxsat & OCHIRISH) !== 0);      // false
ruxsat |= OCHIRISH;
console.log((ruxsat & OCHIRISH) !== 0);      // true
```

## Vergul

Vergul bir nechta ifodani hisoblab, **oxirgisini** qaytaradi. Asosan `for` sarlavhasida uchraydi:

```js run
const x = (1 + 2, 3 + 4);
console.log(x); // 7
```

Uning ustuvorligi `=` dan ham past, qavssiz ma'nosi o'zgaradi.

## Xulosa

- Binar `+` satr uchrasa ulaydi, boshqa arifmetik amallar songa aylantiradi.
- `=` ham ifoda, u qiymat qaytaradi va o'ngdan chapga bajariladi.
- `++i` yangi, `i++` eski qiymatni beradi.
- Ustuvorlikka shubha qilsangiz, qavs qo'ying.

--- task
`vaqt(soniya)` funksiyasini yozing. U soniyani `soat:daqiqa:soniya` ko'rinishiga keltirsin. `vaqt(3725)` → `"1:2:5"`, `vaqt(59)` → `"0:0:59"`.
--- starter
function vaqt(soniya) {
  // Math.trunc va % yordam beradi
}

console.log(vaqt(3725));
--- checks
teng(vaqt(3725), "1:2:5", "vaqt(3725)");
teng(vaqt(59), "0:0:59", "vaqt(59)");
teng(vaqt(0), "0:0:0", "vaqt(0)");
teng(vaqt(86399), "23:59:59", "vaqt(86399)");
teng(vaqt(90000), "25:0:0", "vaqt(90000)");
--- solution
function vaqt(soniya) {
  const soat = Math.trunc(soniya / 3600);
  const daqiqa = Math.trunc((soniya % 3600) / 60);
  return `${soat}:${daqiqa}:${soniya % 60}`;
}

console.log(vaqt(3725));
--- expected
1:2:5
--- hints
- Bir soatda 3600 soniya bor. To'liq soatlar soni — soniya / 3600 ning butun qismi.
- Soatlardan ortgan soniyalar: soniya % 3600. Daqiqani shundan hisoblang.

--- task
Kodni ishga tushirmasdan `a`, `b`, `c`, `d` ning oxirgi qiymatlarini toping va `javob` massiviga shu tartibda yozing.

```js
let a = 1, b = 1;
let c = ++a;
let d = b++;
a += c * 2;
```
--- starter
const javob = [0, 0, 0, 0];
console.log(javob);
--- checks
teng(javob.length, 4, "Javoblar soni");
["a", "b", "c", "d"].forEach((nom, i) => tekshir(javob[i] === [6, 2, 2, 1][i], `${nom} ning qiymati noto'g'ri`));
--- solution
const javob = [6, 2, 2, 1];
console.log(javob);
--- expected
[ 6, 2, 2, 1 ]
--- hints
- ++a yangi qiymatni beradi, b++ esa eskisini. Lekin ikkala o'zgaruvchi ham oshadi.
- Oxirgi satr: a = a + c * 2. Bu paytda a nechaga teng?
