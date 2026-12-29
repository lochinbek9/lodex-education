`async/await` — promise'larning qulay yozuvi. Asinxron kod oddiy, yuqoridan pastga o'qiladigan ko'rinishga keladi.

## async funksiya

`async` funksiya **har doim promise** qaytaradi. Oddiy qiymat o'zi o'raladi, `throw` esa rad etishga aylanadi:

```js run
async function salom() { return "Salom"; }
salom().then(x => console.log(x)); // Salom
console.log(salom() instanceof Promise); // true
```

## await

`await promise` funksiyani promise tugaguncha **to'xtatib turadi** va natijasini beradi:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
async function hisobot() {
  const user = await kut(30, { ism: "Aziza", id: 7 });
  const xarid = await kut(30, ["non", "sut"]);
  console.log(`${user.ism}: ${xarid.length} ta`); // Aziza: 2 ta
}
hisobot();
console.log("dastur band emas"); // dastur band emas
```

Faqat shu funksiya kutadi, dvigatel boshqa ishlar bilan davom etadi. Oldingi mavzudagi «ikkala natija ham kerak» muammosi yo'qoldi: ular oddiy o'zgaruvchilar.

`await` faqat `async` funksiya ichida ishlaydi:

```js run error
function f() {
  const x = await Promise.resolve(1);
}
```

Modullarda yuqori darajada ham yozish mumkin. Oddiy skriptda esa hammasini `(async () => { ... })()` ga o'rang.

Klass metodi: `async yukla() {}`, strelka: `async x => {}`.

## Xatolar

`await` rad etilgan promise'da xatoni **tashlaydi**, uni odatdagi `try..catch` ushlaydi:

```js run
const yukla = async ok => { if (!ok) throw new Error("tarmoq yo'q"); return "ma'lumot"; };
async function korsat() {
  try {
    await yukla(true);
    await yukla(false);
    console.log("bu yerga yetmaydi");
  } catch (e) {
    console.log("Xato:", e.message); // Xato: tarmoq yo'q
  } finally {
    console.log("tugadi"); // tugadi
  }
}
korsat();
```

Funksiya ichida ushlanmasa, u qaytargan promise rad etiladi. Chaqiruvchi ushlashi kerak: `korsat().catch(...)`.

**Nozik joy:** `try` ichida `return yukla()` yozilsa, xato **ushlanmaydi**, chunki funksiya promise tugashini kutmay chiqib ketadi. `return await yukla()` yozing.

## Ketma-ket yoki parallel?

Eng ko'p uchraydigan samarasizlik — bir-biriga bog'liq bo'lmagan ishlarni navbat bilan kutish:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
(async () => {
  let t = Date.now();
  await kut(60); await kut(60);
  console.log("ketma-ket ≥ 110:", Date.now() - t >= 110); // ketma-ket ≥ 110: true
  t = Date.now();
  const [a, b] = await Promise.all([kut(60, 1), kut(60, 2)]);
  console.log("parallel < 110:", Date.now() - t < 110, a + b); // parallel < 110: true 3
})();
```

## Sikllarda

`forEach` promise'ni kutmaydi, `await` li callback bilan ishlatmang:

```js run
const kut = (ms, q) => new Promise(r => setTimeout(() => r(q), ms));
(async () => {
  [1, 2].forEach(async x => { await kut(10); console.log("kech:", x); }); // — keyin chiqadi
  console.log("forEach kutmadi"); // forEach kutmadi
  await kut(40);
  for (const x of [1, 2]) { await kut(10); console.log("navbat:", x); } // navbat: 2
  console.log("for..of kutdi"); // for..of kutdi
})();
```

- Navbat bilan kerak bo'lsa — `for..of`.
- Parallel kerak bo'lsa — `await Promise.all(massiv.map(async x => ...))`.

`filter` ga ham `async` callback bermang: u promise qaytaradi, promise esa doim rost.

## then hali ham kerakmi?

Asosan `await` yoziladi. `then`/`catch` oddiy koddan (async emas) promise'ni ishga tushirganda va qisqa zaxira qiymat uchun qulay: `await yukla().catch(() => null)`.

## Xulosa

- `async` — funksiya promise qaytaradi, `await` — natijani kutadi.
- Xato — `try..catch`.
- Mustaqil ishlarni `Promise.all` bilan birga kuting, `forEach` da `await` ishlatmang.

--- task
`hisobot(idlar)` ishlaydi, lekin sekin va mo'rt. Qayta yozing: foydalanuvchilar **parallel** yuklansin; har biri uchun buyurtmasi foydalanuvchi kelgach yuklansin; yuklanmagan foydalanuvchi ro'yxatga `"id: xato"` bo'lib tushsin, qolganlariga xalaqit bermasin. Tartib `idlar` bo'yicha. `then` ishlatmang.
--- starter
const kut = ms => new Promise(r => setTimeout(r, ms));
async function yuklaUser(id) {
  await kut(40);
  if (id === 3) throw new Error("topilmadi");
  return { id, ism: `U${id}` };
}
async function yuklaBuyurtma(user) {
  await kut(20);
  return user.id * 2;
}

async function hisobot(idlar) {
  const natija = [];
  for (const id of idlar) {
    const user = await yuklaUser(id);
    natija.push(`${user.ism}: ${await yuklaBuyurtma(user)} ta`);
  }
  return natija;
}

hisobot([1, 2]).then(r => console.log(r));
--- checks
const t0 = Date.now();
teng(await hisobot([5, 1, 3, 2]), ["U5: 10 ta", "U1: 2 ta", "3: xato", "U2: 4 ta"], "hisobot([5, 1, 3, 2])");
tekshir(Date.now() - t0 < 130, "Hali ham ketma-ket: foydalanuvchilarni Promise.all bilan birga yuklang");
teng(await hisobot([]), [], "Bo'sh ro'yxat");
tekshir(!/\.then\(/.test(kod.slice(kod.indexOf("function hisobot"), kod.lastIndexOf("hisobot(["))), "hisobot ichida then ishlatmang");
--- solution
const kut = ms => new Promise(r => setTimeout(r, ms));
async function yuklaUser(id) {
  await kut(40);
  if (id === 3) throw new Error("topilmadi");
  return { id, ism: `U${id}` };
}
async function yuklaBuyurtma(user) {
  await kut(20);
  return user.id * 2;
}

async function hisobot(idlar) {
  return Promise.all(idlar.map(async id => {
    try {
      const user = await yuklaUser(id);
      return `${user.ism}: ${await yuklaBuyurtma(user)} ta`;
    } catch {
      return `${id}: xato`;
    }
  }));
}

hisobot([1, 2]).then(r => console.log(r));
--- expected
[ 'U1: 2 ta', 'U2: 4 ta' ]
--- hints
- idlar.map(async id => ...) promise'lar massivini beradi, ularni Promise.all kutadi.
- try..catch ni map callback'i ichiga yozing: shunda bitta xato hammasini to'xtatmaydi.
