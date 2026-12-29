Katta dasturda xatolar turlicha: tarmoq, tekshiruv, topilmagan sahifa. Har biriga alohida klass yozilsa, `catch` ularni ajrata oladi va kerakli ma'lumotni xato obyektidan oladi.

## Error ni kengaytirish

```js run
class TekshiruvXatosi extends Error {
  constructor(xabar) {
    super(xabar);
    this.name = "TekshiruvXatosi";
  }
}
try {
  throw new TekshiruvXatosi("Yosh kiritilmagan");
} catch (e) {
  console.log(e.name, "/", e.message, "/", e instanceof Error); // TekshiruvXatosi / Yosh kiritilmagan / true
}
```

`super(xabar)` `message` va `stack` ni o'rnatadi. `name` ni o'zimiz yozamiz, aks holda u `"Error"` bo'lib qoladi.

## Aniqlashtirish

Umumiy klassdan aniqrog'ini chiqaramiz va foydali maydon qo'shamiz:

```js run
class DasturXatosi extends Error {
  constructor(xabar, opts) {
    super(xabar, opts);
    this.name = this.constructor.name; // har vorisda qayta yozmaslik uchun
  }
}
class TekshiruvXatosi extends DasturXatosi {}
class MaydonYoq extends TekshiruvXatosi {
  constructor(maydon) {
    super(`Maydon yo'q: ${maydon}`);
    this.maydon = maydon;
  }
}
function oqi(json) {
  const u = JSON.parse(json);
  if (!u.ism) throw new MaydonYoq("ism");
  return u;
}
try {
  oqi("{}");
} catch (e) {
  if (e instanceof TekshiruvXatosi) console.log(e.name, e.maydon); // MaydonYoq ism
  else throw e;
}
```

`instanceof` `e.name === "..."` dan yaxshiroq: vorislarni ham taniydi. Keyin yangi tekshiruv xatosi qo'shilsa, `catch` ga tegish shart emas.

Bir nozik joy: kod siqilganda klass nomlari qisqaradi va `constructor.name` `"a"` bo'lib qolishi mumkin. Nom jurnalda muhim bo'lsa, uni satr qilib yozing.

## Xatoni o'rash

`foydalanuvchiniOqi` ichida ko'p narsa buzilishi mumkin: sintaksis, maydon, tarmoq. Uni chaqirgan kod har birini bilishi shartmi? Ko'pincha unga bitta savol muhim: «o'qildimi?». Tafsiloti esa kerak bo'lganda topilsin.

Shuning uchun quyi darajadagi xato yuqori darajadagisiga **o'raladi**, asl sabab `cause` da saqlanadi:

```js run
class OqishXatosi extends Error {
  constructor(xabar, opts) {
    super(xabar, opts);
    this.name = "OqishXatosi";
  }
}
function foydalanuvchiniOqi(json) {
  try {
    return JSON.parse(json);
  } catch (e) {
    if (e instanceof SyntaxError) throw new OqishXatosi("Foydalanuvchi o'qilmadi", { cause: e });
    throw e;
  }
}
try {
  foydalanuvchiniOqi("{buzuq");
} catch (e) {
  console.log(e.message, "—", "sababi:", e.cause.name); // — sababi: SyntaxError
}
```

`cause` — standart imkoniyat, konsol uni zanjir qilib ko'rsatadi. Eski kodda o'rniga `this.cause = e` yozilgan.

## Xato matni kim uchun?

Xato obyektidagi matn **dasturchi** uchun. Foydalanuvchiga ko'rsatiladigan matnni alohida tuzing: unga «Cannot read properties of undefined» hech narsa bermaydi, ba'zan esa ichki ma'lumotni ham ochib qo'yadi.

```js run
class ApiXatosi extends Error {
  constructor(holat) {
    super(`HTTP ${holat}`);
    this.name = "ApiXatosi";
    this.holat = holat;
  }
}
const matnlar = { 404: "Bunday sahifa yo'q", 403: "Ruxsatingiz yo'q" };
const foydalanuvchiga = e =>
  (e instanceof ApiXatosi && matnlar[e.holat]) || "Nimadir xato ketdi, birozdan keyin urinib ko'ring";
console.log(foydalanuvchiga(new ApiXatosi(404))); // Bunday sahifa yo'q
console.log(foydalanuvchiga(new TypeError("x"))); // Nimadir xato ketdi, birozdan keyin urinib ko'ring
```

## Xulosa

- `class X extends Error`, konstruktorda `super(xabar)` va `name`.
- `instanceof` bilan ajrating, notanishini qayta tashlang.
- Quyi darajadagi xatoni `{ cause: e }` bilan o'rang.

--- task
Ro'yxatdan o'tish tekshiruvini yozing. `TekshiruvXatosi` (`Error` vorisi, `name` to'g'ri) `maydon` xossasiga ega bo'lsin. `tekshirForma(forma)` birinchi topilgan muammoda uni tashlasin: `ism` bo'sh yoki yo'q → maydon `"ism"`; `yosh` 18 dan kichik yoki butun son emas → `"yosh"`. To'g'ri bo'lsa `true`.
`saqla(forma, yoz)` avval tekshirsin, keyin `yoz(forma)` ni chaqirsin. Tekshiruv xatosida `{ ok: false, maydon }`, muvaffaqiyatda `{ ok: true }` qaytarsin. `yoz` ichidagi xato esa `SaqlashXatosi` ga o'ralib (`cause` bilan) tashlansin.
--- starter
class TekshiruvXatosi extends Error {}

class SaqlashXatosi extends Error {}

function tekshirForma(forma) {
  return true;
}

function saqla(forma, yoz) {
  yoz(forma);
  return { ok: true };
}

console.log(saqla({ ism: "", yosh: 20 }, () => {}));
--- checks
const ushlaX = f => { try { return f(); } catch (e) { return e; } };
const e1 = ushlaX(() => tekshirForma({ yosh: 20 }));
tekshir(e1 instanceof TekshiruvXatosi && e1 instanceof Error, "tekshirForma TekshiruvXatosi tashlashi kerak");
teng([e1.name, e1.maydon], ["TekshiruvXatosi", "ism"], "Ism yo'q: [name, maydon]");
teng([17, 20.5, "20", undefined].map(yosh => ushlaX(() => tekshirForma({ ism: "A", yosh })).maydon), Array(4).fill("yosh"), "Noto'g'ri yoshlar");
teng(tekshirForma({ ism: "A", yosh: 18 }), true, "To'g'ri forma");
let n = 0;
teng(saqla({ ism: "  ", yosh: 20 }, () => n++), { ok: false, maydon: "ism" }, "Faqat bo'sh joydan iborat ism");
teng(n, 0, "Xato formada yoz chaqiruvlari soni");
teng(saqla({ ism: "A", yosh: 30 }, () => n++), { ok: true }, "Muvaffaqiyatli saqlash");
const asl = new Error("disk to'la");
const e2 = ushlaX(() => saqla({ ism: "A", yosh: 30 }, () => { throw asl; }));
tekshir(e2 instanceof SaqlashXatosi, "yoz xatosi SaqlashXatosi ga o'ralishi kerak");
teng(e2.name, "SaqlashXatosi", "O'ralgan xatoning name xossasi");
tekshir(e2.cause === asl, "cause da asl xato bo'lishi kerak");
--- solution
class TekshiruvXatosi extends Error {
  constructor(maydon) {
    super(`Maydon noto'g'ri: ${maydon}`);
    this.name = "TekshiruvXatosi";
    this.maydon = maydon;
  }
}

class SaqlashXatosi extends Error {
  constructor(xabar, opts) {
    super(xabar, opts);
    this.name = "SaqlashXatosi";
  }
}

function tekshirForma({ ism, yosh }) {
  if (!ism?.trim()) throw new TekshiruvXatosi("ism");
  if (!Number.isInteger(yosh) || yosh < 18) throw new TekshiruvXatosi("yosh");
  return true;
}

function saqla(forma, yoz) {
  try {
    tekshirForma(forma);
  } catch (e) {
    if (e instanceof TekshiruvXatosi) return { ok: false, maydon: e.maydon };
    throw e;
  }
  try {
    yoz(forma);
  } catch (e) {
    throw new SaqlashXatosi("Forma saqlanmadi", { cause: e });
  }
  return { ok: true };
}

console.log(saqla({ ism: "", yosh: 20 }, () => {}));
--- expected
{ ok: false, maydon: 'ism' }
--- hints
- Ikki alohida try yozing: biri tekshiruv uchun, ikkinchisi yoz uchun. Shunda xatolar aralashmaydi.
- Number.isInteger satrni ham, kasrni ham, undefined ni ham rad etadi.
- O'rash: throw new SaqlashXatosi("...", { cause: e }), konstruktorda super(xabar, opts).
