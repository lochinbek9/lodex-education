Xossalar ikki xil: odatdagi **ma'lumot** xossasi qiymat saqlaydi, **hisoblanadigan** xossa (accessor) esa o'qilganda va yozilganda funksiya ishlatadi. Tashqaridan ikkalasi bir xil ko'rinadi.

## get va set

```js run
const user = {
  ism: "Aziza",
  familiya: "Karimova",
  get toliqIsm() {
    return `${this.ism} ${this.familiya}`;
  },
  set toliqIsm(qiymat) {
    [this.ism, this.familiya] = qiymat.split(" ");
  },
};
console.log(user.toliqIsm); // Aziza Karimova — qavssiz
user.toliqIsm = "Laylo Umarova";
console.log(user.ism);      // Laylo
```

Getter argument olmaydi, setter aynan bitta oladi. Hisoblangan qiymat hech qayerda saqlanmaydi, demak `ism` o'zgarsa, `toliqIsm` ham o'z-o'zidan yangi.

Faqat getter bo'lsa, xossa **o'qish uchun** bo'lib qoladi:

```js run error
"use strict";
const doira = { r: 2, get yuza() { return Math.PI * this.r ** 2; } };
doira.yuza = 10;
```

## Deskriptori

Bunday xossada `value` va `writable` o'rniga `get` va `set` bor:

```js run
const doira = { r: 2 };
Object.defineProperty(doira, "diametr", {
  get() { return this.r * 2; },
  set(d) { this.r = d / 2; },
  enumerable: true,
});
doira.diametr = 10;
console.log(doira.r, Object.keys(doira)); // 5 [ 'r', 'diametr' ]
```

Bitta xossa ikkala turda bo'la olmaydi: `value` va `get` birga berilsa, xato chiqadi.

## Tekshiruvchi setter

Qiymatni ichki xossada saqlab, yozishda tekshirish:

```js run
const hisob = {
  _yosh: 0,
  get yosh() { return this._yosh; },
  set yosh(q) {
    if (!Number.isInteger(q) || q < 0) throw new RangeError(`Yosh noto'g'ri: ${q}`);
    this._yosh = q;
  },
};
hisob.yosh = 30;
try { hisob.yosh = -5; } catch (e) { console.log(e.message); } // Yosh noto'g'ri: -5
console.log(hisob.yosh); // 30
```

Pastki chiziq — «tashqaridan tegmang» degan **kelishuv**, til uni himoyalamaydi. Haqiqiy himoya — klassdagi `#maydon`.

Setter ichida o'sha xossaning o'ziga yozmang: `set yosh(q) { this.yosh = q; }` o'zini cheksiz chaqiradi va stek to'ladi.

## Moslikni saqlash

Dastlab yosh oddiy xossa edi. Keyin tug'ilgan yilni saqlash to'g'riroq ekani ma'lum bo'ldi. Eski kod esa hamon `user.yosh` ni o'qiydi. Getter ikkalasini ham qondiradi:

```js run
class User {
  constructor(ism, tugilganYil) {
    this.ism = ism;
    this.tugilganYil = tugilganYil;
  }
  get yosh() { return 2026 - this.tugilganYil; } // haqiqiy kodda — new Date().getFullYear()
}
console.log(new User("Bobur", 1996).yosh); // 30
```

Shu sababli JavaScriptda Java uslubidagi `getYosh()`/`setYosh()` ni oldindan yozib qo'yish shart emas: kerak bo'lganda xossani hisoblanadigan qilasiz, uni ishlatgan kod o'zgarmaydi.

## Qachon ishlatmaslik kerak?

- Hisob og'ir yoki vaqt oladigan bo'lsa: `o.x` arzon ko'rinadi, o'quvchi buni kutmaydi. Metod yozing.
- O'qish biror narsani o'zgartirsa. Getter faqat qiymat berishi kerak.

## Xulosa

- `get` o'qilganda, `set` yozilganda ishlaydi, qavssiz.
- Tekshirish, hosila qiymat va eski nomni saqlab qolish uchun qulay.
- Setter ichida ichki maydonga (`_x` yoki `#x`) yozing.

--- task
`harorat` obyektini yozing: ichida Selsiy bo'yicha `_c` saqlansin. `c` va `f` xossalari ham o'qilsin, ham yozilsin (`f = c * 9 / 5 + 32`), biri o'zgarsa ikkinchisi moslashsin. Mutlaq noldan (−273.15 °C) past qiymat yozilsa, `RangeError` chiqsin va eski qiymat qolsin.
--- starter
const harorat = {
  _c: 0,
};

harorat.c = 100;
console.log(harorat.f);
harorat.f = 32;
console.log(harorat.c);
--- checks
harorat.c = 100;
teng(harorat.f, 212, "c = 100 bo'lganda f");
harorat.f = 32;
teng(harorat.c, 0, "f = 32 bo'lganda c");
harorat.c = 25;
const xatoTuri = f => { try { f(); } catch (e) { return e.name; } return "xato chiqmadi"; };
teng(xatoTuri(() => { harorat.c = -300; }), "RangeError", "c = -300");
teng(xatoTuri(() => { harorat.f = -500; }), "RangeError", "f = -500");
teng(harorat.c, 25, "Xatodan keyingi qiymat");
--- solution
const harorat = {
  _c: 0,
  get c() {
    return this._c;
  },
  set c(q) {
    if (q < -273.15) throw new RangeError("Mutlaq noldan past bo'lmaydi");
    this._c = q;
  },
  get f() {
    return this._c * 9 / 5 + 32;
  },
  set f(q) {
    this.c = (q - 32) * 5 / 9;
  },
};

harorat.c = 100;
console.log(harorat.f);
harorat.f = 32;
console.log(harorat.c);
--- expected
212
0
--- hints
- Bitta qiymat saqlang (_c), f ni undan hisoblang.
- set f ichida this.c ga yozsangiz, tekshiruv takrorlanmaydi: u set c da bor.
