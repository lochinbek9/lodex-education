**Proxy** — boshqa obyektni o'rab turadigan obyekt. U o'qish, yozish, o'chirish kabi amallarni **tutib olib**, o'zicha bajarishi yoki o'tkazib yuborishi mumkin. Vue kabi kutubxonalarda ma'lumot o'zgarganda ekran o'zi yangilanishi shunga tayanadi.

## Birinchi misol

```js run
const nishon = { ism: "Aziza" };
const p = new Proxy(nishon, {
  get(obyekt, xossa) {
    console.log(`o'qildi: ${String(xossa)}`); // o'qildi: ism
    return obyekt[xossa];
  },
});
console.log(p.ism); // Aziza
```

- **nishon** (target) — o'raladigan obyekt, funksiya ham bo'lishi mumkin;
- **ishlovchi** (handler) — tutqichlar to'plami. Tutqich yozilmagan amal to'g'ridan-to'g'ri nishonga o'tadi.

## Asosiy tutqichlar

| Tutqich | Qachon ishlaydi |
| --- | --- |
| `get(t, x, qabul)` | `p.x` |
| `set(t, x, q, qabul)` | `p.x = q` |
| `has(t, x)` | `x in p` |
| `deleteProperty(t, x)` | `delete p.x` |
| `ownKeys(t)` | `Object.keys`, `for..in` |
| `apply(t, bu, arglar)` | `p(...)` |
| `construct(t, arglar)` | `new p(...)` |

## get: standart qiymat

```js run
const lugat = new Proxy({ salom: "hello" }, {
  get: (t, x) => (x in t ? t[x] : `[${String(x)}]`),
});
console.log(lugat.salom, lugat.kitob); // hello [kitob]
```

## set: tekshiruv

`set` muvaffaqiyatda `true` qaytarishi **shart**. Aks holda qat'iy rejimda `TypeError` chiqadi:

```js run
const yoshlar = new Proxy({}, {
  set(t, x, q) {
    if (!Number.isInteger(q) || q < 0) throw new RangeError(`${x}: noto'g'ri yosh`);
    t[x] = q;
    return true;
  },
});
yoshlar.aziza = 30;
try { yoshlar.bobur = "o'ttiz"; } catch (e) { console.log(e.message); } // bobur: noto'g'ri yosh
console.log(yoshlar.aziza, yoshlar.bobur); // 30 undefined
```

## has va oraliq

`in` operatoriga yangi ma'no berish mumkin:

```js run
const oraliq = (a, b) => new Proxy({}, { has: (_, x) => x >= a && x <= b });
console.log(5 in oraliq(1, 10), 50 in oraliq(1, 10)); // true false
```

## apply: funksiyani o'rash

Dekorator funksiyasidan farqi: Proxy `name`, `length` va boshqa xossalarni ham o'tkazadi.

```js run
function qosh(a, b) { return a + b; }
const kuzat = new Proxy(qosh, {
  apply(f, bu, arglar) {
    console.log(`${f.name}(${arglar})`); // qosh(2,3)
    return Reflect.apply(f, bu, arglar);
  },
});
console.log(kuzat(2, 3), kuzat.length); // 5 2
```

## Reflect

`Reflect` — har tutqichga mos tayyor funksiya: `Reflect.get`, `Reflect.set`, `Reflect.has`... Ular amalning **odatiy** ishini bajaradi, shuning uchun tutqich ichida eng to'g'ri yo'l shu.

`t[x]` bilan farq getter va merosda seziladi. Oxirgi argument `qabul` (receiver) getter ichidagi `this` ni to'g'ri uzatadi:

```js run
const user = { _ism: "Mehmon", get ism() { return this._ism; } };
const xato = new Proxy(user, { get: (t, x) => t[x] });
const togri = new Proxy(user, { get: (t, x, r) => Reflect.get(t, x, r) });
console.log(Object.create(xato, { _ism: { value: "Admin" } }).ism); // Mehmon
console.log(Object.create(togri, { _ism: { value: "Admin" } }).ism); // Admin
```

Qoida: tutqichda `Reflect` ga hamma argumentni uzating.

## Cheklovlari

**Ichki uyali obyektlar.** `Map`, `Set`, `Date` ma'lumotni ichki uyada saqlaydi, proksida u yo'q. Metodni nishonga bog'lash kerak:

```js run
const m = new Map([["a", 1]]);
const yomon = new Proxy(m, {});
try { yomon.get("a"); } catch (e) { console.log(e.name); } // TypeError
const yaxshi = new Proxy(m, {
  get(t, x) {
    const q = Reflect.get(t, x, t);
    return typeof q === "function" ? q.bind(t) : q;
  },
});
console.log(yaxshi.get("a"), yaxshi.size); // 1 1
```

`#maxfiy` maydonli klasslar bilan ham xuddi shunday muammo bor.

**Proksi — boshqa obyekt.** `proksi === nishon` yolg'on, `Map` yoki `Set` da ular ikki xil kalit. Shuning uchun nishonni darhol proksi bilan almashtirib, asl havolani tarqatmang.

**Tezlik.** Har murojaat qo'shimcha funksiya chaqiruvi. Kuniga million marta aylanadigan ichki siklga qo'ymang.

**O'zgarmas xossalar.** Nishondagi muzlatilgan xossa uchun `get` boshqa qiymat qaytarsa, dvigatel `TypeError` beradi: proksi til qoidalarini buza olmaydi.

`Proxy.revocable(nishon, ishlovchi)` o'chirib qo'ysa bo'ladigan proksi beradi: `revoke()` dan keyin har amal xato bo'ladi.

## Xulosa

- `new Proxy(nishon, { get, set, has, ... })`.
- `set` va `deleteProperty` `true` qaytarsin.
- Odatiy ishni `Reflect` bajaradi, `receiver` ni unutmang.

--- task
`kuzatiladigan(obyekt, xabar)` proksi qaytarsin. Xossa **haqiqatan** o'zgarganda (`Object.is` bo'yicha) yoki yangi qo'shilganda `xabar(xossa, yangi, eski)` chaqirilsin; mavjud xossa o'chirilganda `xabar(xossa, undefined, eski)`. Setter'lar meros bilan ham to'g'ri ishlashi uchun `Reflect` ishlating.
--- starter
function kuzatiladigan(obyekt, xabar) {
  return obyekt;
}

const s = kuzatiladigan({ son: 1 }, (x, yangi, eski) => console.log(`${x}: ${eski} → ${yangi}`));
s.son = 2;
s.son = 2;
delete s.son;
--- checks
const iz = [];
const asl = { a: 1, n: NaN };
const k = kuzatiladigan(asl, (...x) => iz.push(x));
k.a = 1; k.n = NaN;
teng(iz, [], "Qiymat o'zgarmaganda xabarlar");
k.a = 5; k.b = undefined;
teng(iz, [["a", 5, 1], ["b", undefined, undefined]], "O'zgarish va yangi (undefined) xossa");
teng([asl.a, "b" in asl], [5, true], "Asl obyekt ham yangilanishi");
iz.length = 0;
delete k.a; delete k.yoq;
teng([iz, "a" in asl], [[["a", undefined, 5]], false], "O'chirish");
const g = kuzatiladigan({ _x: 1, set x(v) { this._x = v; }, get x() { return this._x; } }, () => {});
const bola = Object.create(g); bola.x = 9;
teng([bola.x, g.x], [9, 1], "Merosxo'rdagi setter");
tekshir(kuzatiladigan(asl, () => {}) !== asl, "Proxy qaytaring");
--- solution
function kuzatiladigan(obyekt, xabar) {
  return new Proxy(obyekt, {
    set(t, x, yangi, qabul) {
      const bor = Object.hasOwn(t, x);
      const eski = Reflect.get(t, x, qabul);
      const ok = Reflect.set(t, x, yangi, qabul);
      if (ok && (!bor || !Object.is(eski, yangi))) xabar(x, yangi, eski);
      return ok;
    },
    deleteProperty(t, x) {
      const bor = Object.hasOwn(t, x);
      const eski = t[x];
      const ok = Reflect.deleteProperty(t, x);
      if (ok && bor) xabar(x, undefined, eski);
      return ok;
    },
  });
}

const s = kuzatiladigan({ son: 1 }, (x, yangi, eski) => console.log(`${x}: ${eski} → ${yangi}`));
s.son = 2;
s.son = 2;
delete s.son;
--- expected
son: 1 → 2
son: 2 → undefined
--- hints
- Eski qiymatni yozishdan OLDIN o'qib oling, bor-yo'qligini esa Object.hasOwn bilan tekshiring.
- Reflect.set(t, x, yangi, qabul) natijasini qaytaring.
- NaN ni NaN bilan solishtirish uchun === emas, Object.is.

--- task
`manfiyIndeks(massiv)` proksi qaytarsin: `m[-1]` oxirgi element, `m[-2]` undan oldingisi. Yozish ham ishlasin (`m[-1] = 5`), chegaradan tashqaridagi manfiy indeksga yozishda `RangeError` chiqsin. Qolgan hamma narsa (metodlar, `length`, `for..of`) oddiy massivdagidek ishlasin.
--- starter
function manfiyIndeks(massiv) {
  return massiv;
}

const m = manfiyIndeks([10, 20, 30]);
console.log(m[-1], m[0], m.length);
--- checks
const asl = [1, 2, 3];
const q = manfiyIndeks(asl);
teng([q[-1], q[-3], q[0], q[-4], q[9]], [3, 1, 1, undefined, undefined], "O'qish");
q[-1] = 30; q.push(4);
teng(asl, [1, 2, 30, 4], "Yozish va push");
teng([q.map(x => x * 2), [...q].length, q.length], [[2, 4, 60, 8], 4, 4], "Metodlar va for..of");
let e; try { q[-9] = 1; } catch (x) { e = x.name; }
teng(e, "RangeError", "Chegaradan tashqariga yozish");
teng(Object.keys(asl), ["0", "1", "2", "3"], "Massivga '-1' kabi xossa qo'shilib qolmasin");
--- solution
function manfiyIndeks(massiv) {
  const aniqla = (t, x) => {
    if (typeof x !== "string" || !/^-\d+$/.test(x)) return x;
    return t.length + Number(x);
  };
  return new Proxy(massiv, {
    get(t, x, qabul) {
      return Reflect.get(t, aniqla(t, x), qabul);
    },
    set(t, x, q, qabul) {
      const i = aniqla(t, x);
      if (i < 0) throw new RangeError(`Indeks chegaradan tashqarida: ${x}`);
      return Reflect.set(t, i, q, qabul);
    },
  });
}

const m = manfiyIndeks([10, 20, 30]);
console.log(m[-1], m[0], m.length);
--- expected
30 10 3
--- hints
- Tutqichga xossa nomi doim satr yoki Symbol bo'lib keladi: "-1". Symbol ni songa aylantirsangiz, xato chiqadi.
- "-1" ko'rinishini aniqlab, t.length + Number(x) ga almashtiring, qolganini o'zgartirmay Reflect ga bering.
