**IndexedDB** — brauzer ichidagi haqiqiy ma'lumotlar bazasi. Yuzlab megabayt saqlaydi, obyekt va fayllarni aylantirmasdan qabul qiladi, indeks bo'yicha qidiradi va asinxron ishlaydi. Internetsiz ishlaydigan ilovalar (hujjat muharriri, pochta) shunga tayanadi.

Bu mavzudagi misollar brauzeringizda **haqiqiy** baza ochadi va oxirida uni o'chiradi.

## Ochish va versiya

```js run
const sorov = indexedDB.open("dokon", 1);

sorov.onupgradeneeded = () => { // baza yangi yoki versiyasi oshgan
  const baza = sorov.result;
  baza.createObjectStore("kitoblar", { keyPath: "id" });
};
sorov.onsuccess = () => {
  const baza = sorov.result;
  console.log(baza.name, baza.version, [...baza.objectStoreNames]); // dokon 1 [ 'kitoblar' ]
  baza.close();
  indexedDB.deleteDatabase("dokon");
};
sorov.onerror = () => console.log(sorov.error.name);
```

**Tuzilma faqat `upgradeneeded` da o'zgaradi.** Keyinroq yangi omborxona yoki indeks kerak bo'lsa, versiyani oshirasiz (`open("dokon", 2)`) va ichida `event.oldVersion` ga qarab yetishmaganini qo'shasiz: foydalanuvchi 1-versiyadan ham, noldan ham kelishi mumkin.

Boshqa varaqda eski versiya ochiq tursa, yangilash kutib qoladi (`blocked`). Shuning uchun `baza.onversionchange = () => baza.close()` qo'yish odat.

## Omborxona va kalit

Omborxona (object store) — jadvalga o'xshaydi. Kalit yo obyekt ichida (`keyPath: "id"`), yo o'zi oshadi (`autoIncrement: true`), yo alohida beriladi. Kalit son, sana, satr, baytlar yoki massiv bo'ladi.

Obyektlar `structuredClone` kabi nusxalanadi: `Date`, `Map`, `Blob` bo'ladi, funksiya va DOM element bo'lmaydi.

## Tranzaksiya

Hamma amal tranzaksiya ichida: yo hammasi bajariladi, yo hech biri. Metodlar so'rov obyekti qaytaradi, uni promise'ga o'rash kodni ancha soddalashtiradi:

```js run
const kut = sorov => new Promise((ok, xato) => {
  sorov.onsuccess = () => ok(sorov.result);
  sorov.onerror = () => xato(sorov.error);
});

async function asosiy() {
  const sorov = indexedDB.open("dokon", 1);
  sorov.onupgradeneeded = () => {
    const o = sorov.result.createObjectStore("kitoblar", { keyPath: "id" });
    o.createIndex("narx", "narx");
  };
  const baza = await kut(sorov);

  const yozish = baza.transaction("kitoblar", "readwrite").objectStore("kitoblar");
  yozish.put({ id: 1, nomi: "O'tkan kunlar", narx: 45000 });
  yozish.put({ id: 2, nomi: "Kecha va kunduz", narx: 38000 });
  await kut(yozish.put({ id: 3, nomi: "Shum bola", narx: 25000 }));

  const oqish = baza.transaction("kitoblar").objectStore("kitoblar");
  console.log((await kut(oqish.get(2))).nomi, await kut(oqish.count())); // Kecha va kunduz 3

  const arzon = await kut(oqish.index("narx").getAll(IDBKeyRange.upperBound(40000)));
  console.log(arzon.map(k => k.nomi)); // [ 'Shum bola', 'Kecha va kunduz' ]

  baza.close();
  await kut(indexedDB.deleteDatabase("dokon"));
}
asosiy();
```

- `add` — kalit bor bo'lsa xato (`ConstraintError`), `put` — ustiga yozadi;
- `get`, `getAll`, `getAllKeys`, `count`, `delete`, `clear`;
- **indeks** boshqa maydon bo'yicha qidiradi va natijani shu maydon bo'yicha **tartiblab** beradi;
- oraliq: `IDBKeyRange.lowerBound(x)`, `upperBound(x)`, `bound(a, b)`, `only(x)`.

## Tranzaksiya tuzog'i

Tranzaksiya navbatda so'rov qolmasa, **o'zi yopiladi**. Uning o'rtasida `fetch` kutib bo'lmaydi:

```js
const o = baza.transaction("kitoblar", "readwrite").objectStore("kitoblar");
const kitob = await (await fetch("/kitob")).json(); // tranzaksiya shu yerda yopiladi
o.put(kitob); // TransactionInactiveError
```

Avval hamma ma'lumotni oling, keyin tranzaksiya oching. `await kut(o.get(1))` kabi bazaning o'z so'rovini kutish mumkin.

Yozilganiga ishonch — so'rovning `success` i emas, tranzaksiyaning `complete` hodisasi. Bekor qilish — `tranzaksiya.abort()`.

## Kursor

Ko'p yozuvni xotiraga birdan olmasdan bittalab ko'rish:

```js
const s = baza.transaction("kitoblar").objectStore("kitoblar").openCursor();
s.onsuccess = () => {
  const kursor = s.result;
  if (!kursor) return; // tugadi
  console.log(kursor.key, kursor.value);
  kursor.continue();
};
```

## Amalda

Ko'pchilik kichik `idb` kutubxonasidan foydalanadi: xuddi shu API, promise bilan. Brauzer joy kam qolganda ma'lumotni o'chirishi mumkin, muhim narsa uchun `navigator.storage.persist()` so'raladi.

## Xulosa

- `open` → `upgradeneeded` da tuzilma → tranzaksiyada o'qish va yozish.
- Tranzaksiya ichida begona narsani kutmang.
- Indeks — boshqa maydon bo'yicha tez qidiruv va tartib.

--- task
`eslatmalar(nom)` ni yozing: u `nom` li bazani (1-versiya) ochib, promise orqali `{ qosh(matn, vaqt), hammasi(), oralig(dan, gacha), ochir(id), yop() }` qaytarsin. Omborxona `eslatmalar`: `id` o'zi oshadi, `vaqt` (son) bo'yicha indeks. `qosh` — tranzaksiya **tugagach** yangi `id` ni bersin. `hammasi` — `{ id, matn, vaqt }` lar `vaqt` bo'yicha o'sish tartibida; `oralig` — `dan <= vaqt <= gacha`. Hamma metod (`yop` dan tashqari) promise qaytaradi, baza xatosi promise'ni rad etsin.
--- starter
async function eslatmalar(nom) {

}

async function sina() {
  const b = await eslatmalar("sinov-eslatma");
  await b?.qosh("Dars", 200);
  await b?.qosh("Nonushta", 100);
  console.log(await b?.hammasi());
  b?.yop();
  indexedDB.deleteDatabase("sinov-eslatma");
}
sina();
--- checks
const NOM = "tekshiruv-" + Math.random().toString(36).slice(2);
const b = await eslatmalar(NOM);
tekshir(b && ["qosh", "hammasi", "oralig", "ochir", "yop"].every(k => typeof b[k] === "function"), "eslatmalar beshta metodli obyekt bermadi");
try {
  const id = [await b.qosh("c", 300), await b.qosh("a", 100), await b.qosh("b", 200)];
  teng(id, [1, 2, 3], "qosh bergan id lar");
  teng(await b.hammasi(), [{ id: 2, matn: "a", vaqt: 100 }, { id: 3, matn: "b", vaqt: 200 }, { id: 1, matn: "c", vaqt: 300 }], "hammasi natijasi");
  teng((await b.oralig(100, 200)).map(x => x.matn), ["a", "b"], "oralig(100, 200)");
  await b.ochir(3); teng((await b.hammasi()).map(x => x.id), [2, 1], "ochir(3) dan keyin");
  let rad = false; try { await b.oralig(5, 1); } catch { rad = true; }
  teng(rad, true, "Noto'g'ri oraliqda promise rad etilishi");
  b.yop();
  const b2 = await eslatmalar(NOM);
  teng((await b2.hammasi()).length, 2, "Qayta ochilganda yozuvlar soni");
  b2.yop();
  const tuz = await new Promise((ok, no) => { const s = indexedDB.open(NOM); s.onerror = no; s.onsuccess = () => { const d = s.result, o = d.transaction("eslatmalar").objectStore("eslatmalar"); const r = [d.version, o.autoIncrement, [...o.indexNames].length]; d.close(); ok(r); }; });
  teng(tuz, [1, true, 1], "Baza tuzilmasi [versiya, autoIncrement, indekslar soni]");
} finally { b.yop(); indexedDB.deleteDatabase(NOM); }
--- solution
const kut = sorov => new Promise((ok, xato) => {
  sorov.onsuccess = () => ok(sorov.result);
  sorov.onerror = () => xato(sorov.error);
});

async function eslatmalar(nom) {
  const ochish = indexedDB.open(nom, 1);
  ochish.onupgradeneeded = () => {
    const o = ochish.result.createObjectStore("eslatmalar", { keyPath: "id", autoIncrement: true });
    o.createIndex("vaqt", "vaqt");
  };
  const baza = await kut(ochish);

  const oqi = () => baza.transaction("eslatmalar").objectStore("eslatmalar").index("vaqt");
  const yoz = amal => new Promise((ok, xato) => {
    const t = baza.transaction("eslatmalar", "readwrite");
    const sorov = amal(t.objectStore("eslatmalar"));
    t.oncomplete = () => ok(sorov.result);
    t.onerror = t.onabort = () => xato(t.error);
  });

  return {
    qosh: (matn, vaqt) => yoz(o => o.add({ matn, vaqt })),
    hammasi: async () => kut(oqi().getAll()),
    oralig: async (dan, gacha) => kut(oqi().getAll(IDBKeyRange.bound(dan, gacha))),
    ochir: id => yoz(o => o.delete(id)),
    yop: () => baza.close(),
  };
}

async function sina() {
  const b = await eslatmalar("sinov-eslatma");
  await b?.qosh("Dars", 200);
  await b?.qosh("Nonushta", 100);
  console.log(await b?.hammasi());
  b?.yop();
  indexedDB.deleteDatabase("sinov-eslatma");
}
sina();
--- expected
[
  { matn: 'Nonushta', vaqt: 100, id: 2 },
  { matn: 'Dars', vaqt: 200, id: 1 }
]
--- hints
- So'rovni promise'ga o'raydigan kichik kut(sorov) yordamchisidan boshlang.
- index("vaqt").getAll() natijani o'zi vaqt bo'yicha tartiblab beradi, sort kerak emas.
- Yozishda oncomplete ni kuting, id esa add so'rovining result ida. async funksiya ichidagi xato promise'ni o'zi rad etadi.
