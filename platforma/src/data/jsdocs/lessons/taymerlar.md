Funksiyani hozir emas, keyinroq bajarish — **rejalashtirish**. Buning ikki vositasi bor: `setTimeout` (bir marta) va `setInterval` (takror). Ular til standartida emas, muhitda (brauzer, Node.js), lekin hamma joyda bor.

## setTimeout

```js run
function salom(ism) { console.log(`Salom, ${ism}`); } // — 0,3 soniyadan keyin
setTimeout(salom, 300, "Aziza");
console.log("Bu avval chiqadi"); // Bu avval chiqadi
```

Argumentlari: funksiya, kechikish (millisekund), funksiyaga beriladigan argumentlar.

Ko'p uchraydigan xato — funksiyani **chaqirib** qo'yish: `setTimeout(salom(), 300)`. Bu `salom` ni darhol ishlatadi va uning natijasini (`undefined`) rejalashtiradi. Qavssiz yozing yoki o'rang: `() => salom("Aziza")`.

### Bekor qilish

`setTimeout` taymer identifikatorini qaytaradi:

```js run
const id = setTimeout(() => console.log("hech qachon"), 100);
clearTimeout(id);
console.log("bekor qilindi"); // bekor qilindi
```

Tugagan yoki yo'q taymerni bekor qilish xato bermaydi.

## setInterval

```js run
let n = 0;
const id = setInterval(() => {
  n++;
  console.log("tik", n); // tik 3
  if (n === 3) clearInterval(id);
}, 100);
```

`clearInterval` ni unutsangiz, sahifa yopilguncha davom etadi.

## Rekursiv setTimeout

Takrorlashning moslashuvchanroq usuli — har safar keyingisini o'zi rejalashtirish:

```js run
let kechikish = 50, urinish = 0;
function sorov() {
  urinish++;
  const ok = urinish === 3;           // uchinchi urinishda server javob berdi
  console.log(`${urinish}-urinish: ${ok ? "javob keldi" : "band"}`); // 3-urinish: javob keldi
  if (!ok) {
    kechikish *= 2;                   // server band bo'lsa, siyrakroq so'raymiz
    setTimeout(sorov, kechikish);
  }
}
setTimeout(sorov, kechikish);
```

Ikki afzalligi bor:

- keyingi kechikishni vaziyatga qarab o'zgartirish mumkin;
- chaqiruvlar orasidagi **tanaffus** kafolatlanadi. `setInterval` da funksiyaning o'z ishlash vaqti oraliqdan yeyiladi: 100 ms oraliqda 70 ms ishlasa, tanaffus 30 ms qoladi.

## Nol kechikish

`setTimeout(f, 0)` — «darhol» emas, «joriy kod tugashi bilan»:

```js run
setTimeout(() => console.log("3: taymer"), 0); // 3: taymer
console.log("1"); // 1
console.log("2"); // 2
```

Sababi: JavaScript bitta oqimda ishlaydi. Taymer vaqti kelganda funksiya navbatga qo'yiladi va joriy kod **to'liq tugagach** bajariladi. Shu sababli kechikish aniq emas, u — **eng kamida**:

```js run
const boshi = Date.now();
setTimeout(() => {
  console.log(Date.now() - boshi >= 200); // true — 10 emas, kamida 200
}, 10);
while (Date.now() - boshi < 200) {} // oqimni 200 ms band qildik
```

Brauzer ichma-ich taymerlarda beshinchisidan boshlab kamida 4 ms kutadi. Orqa fondagi varaqlarda esa oraliq bir soniya va undan ko'pga cho'ziladi. Aniq vaqt kerak bo'lsa (soat, musobaqa), taymerlar sonini sanamang, har safar `Date.now()` dan hisoblang.

## Uzun ishni bo'laklash

Og'ir hisob sahifani qotiradi: tugmalar bosilmaydi, animatsiya to'xtaydi. Uni bo'laklab, orasida brauzerga navbat berish mumkin:

```js run
let i = 0, jami = 0;
function bolak() {
  const oxiri = Math.min(i + 250000, 1000000);
  while (i < oxiri) jami += i++;
  if (i < 1000000) setTimeout(bolak);
  else console.log("tayyor", jami); // tayyor 499999500000
}
bolak();
```

Bundan ham og'ir ishlar uchun veb-worker bor.

## this yo'qolishi

Metodni rejalashtirsangiz, `this` yo'qoladi:

```js run
const user = { ism: "Aziza", salom() { console.log("Salom,", this?.ism); } }; // — this kim?
setTimeout(user.salom, 0);        // — Salom, undefined
setTimeout(() => user.salom(), 0); // — Salom, Aziza
```

Yechimlari «Funksiyani bog'lash» mavzusida.

## Xulosa

- `setTimeout(f, ms, ...args)`, `setInterval(f, ms, ...args)`, bekor qilish — `clearTimeout`, `clearInterval`.
- Kechikish — eng kam vaqt, aniq vaqt emas.
- Takrorlash uchun ko'pincha rekursiv `setTimeout` qulayroq.

--- task
`sanoq(dan, gacha, oraliq, tugadi)` — `dan` dan `gacha` sonlarni har `oraliq` ms da bittadan `console.log` qilsin, birinchisi ham bitta oraliqdan keyin chiqsin. Oxirgi son chiqqach, `tugadi()` bir marta chaqirilsin va taymer qolmasin.
--- starter
function sanoq(dan, gacha, oraliq, tugadi) {

}

sanoq(1, 3, 50, () => console.log("tamom"));
console.log("boshlandi");
--- checks
teng(chiqish, "boshlandi\n1\n2\n3\ntamom", "Dastur natijasi");
let marta = 0;
const satrlar = await ushla(() => new Promise(r => {
  sanoq(5, 6, 20, () => { marta++; });
  setTimeout(r, 200);
}));
teng([satrlar, marta], [["5", "6"], 1], "sanoq(5, 6, 20)");
const bitta = await ushla(() => new Promise(r => sanoq(7, 7, 10, r)));
teng(bitta, ["7"], "sanoq(7, 7, 10)");
--- solution
function sanoq(dan, gacha, oraliq, tugadi) {
  let joriy = dan;
  setTimeout(function qadam() {
    console.log(joriy);
    if (joriy >= gacha) {
      tugadi();
      return;
    }
    joriy++;
    setTimeout(qadam, oraliq);
  }, oraliq);
}

sanoq(1, 3, 50, () => console.log("tamom"));
console.log("boshlandi");
--- expected
boshlandi
1
2
3
tamom
--- hints
- Nomli funksiya ifodasi qulay: setTimeout(function qadam() { ... setTimeout(qadam, oraliq); }, oraliq).
- Chiqargandan keyin oxirgi sonmi, tekshiring: ha bo'lsa tugadi(), yo'q bo'lsa keyingisini rejalashtiring.

--- task
`kutish(f, ms)` obyekt qaytarsin: `boshla()` — `ms` dan keyin `f` ni bajarishni rejalashtirsin, avvalgi reja bo'lsa, uni bekor qilib, vaqtni qaytadan boshlasin; `toxtat()` — rejani bekor qilsin. (Bu «harakatsizlik taymeri»: foydalanuvchi faol bo'lsa, vaqt yangilanaveradi.)
--- starter
function kutish(f, ms) {
  return {
    boshla() { setTimeout(f, ms); },
    toxtat() {},
  };
}

const t = kutish(() => console.log("Uzoq harakatsizlik"), 100);
t.boshla();
t.boshla();
--- checks
const kut = ms => new Promise(r => setTimeout(r, ms));
let n = 0;
const k = kutish(() => { n++; }, 60);
k.boshla(); k.boshla(); k.boshla();
await kut(150);
teng(n, 1, "Uch marta boshla(), f chaqiruvlari soni");
k.boshla(); k.toxtat();
await kut(120);
teng(n, 1, "boshla() va toxtat() dan keyin");
k.toxtat();
k.boshla();
await kut(120);
teng(n, 2, "Qayta boshlangandan keyin");
--- solution
function kutish(f, ms) {
  let id;
  return {
    boshla() {
      clearTimeout(id);
      id = setTimeout(f, ms);
    },
    toxtat() {
      clearTimeout(id);
    },
  };
}

const t = kutish(() => console.log("Uzoq harakatsizlik"), 100);
t.boshla();
t.boshla();
--- expected
Uzoq harakatsizlik
--- hints
- Taymer id sini yopilmada saqlang, ikkala metod ham uni ko'rsin.
- boshla avval clearTimeout(id) qilsin. id undefined bo'lsa ham xato bermaydi.
